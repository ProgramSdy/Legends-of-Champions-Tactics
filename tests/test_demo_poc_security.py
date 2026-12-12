"""Focused regression coverage for the disposable Demo Edition PoC."""

from concurrent.futures import ThreadPoolExecutor
from threading import Event

import pytest
from fastapi.testclient import TestClient

from battle_api.demo_app import create_demo_app
from battle_api.demo_models import DemoCreateBattleRequest
from battle_api.demo_service import DemoApiError, DemoConfig, DemoService
from battle_api.models import UseSkillCommand


ORIGIN = "https://itch.example"
TEAM = ["hero.warrior.weapon_master", "hero.mage.comprehensiveness"]


def auth_headers(token: str, *, origin: str = ORIGIN) -> dict[str, str]:
    return {"Origin": origin, "Authorization": f"Bearer {token}"}


class FakeClock:
    def __init__(self) -> None:
        self.value = 100.0

    def __call__(self) -> float:
        return self.value

    def advance(self, seconds: float) -> None:
        self.value += seconds


def create_request(attempt: str = "demo.attempt.1") -> DemoCreateBattleRequest:
    return DemoCreateBattleRequest.model_validate(
        {
            "attemptId": attempt,
            "playerTeam": TEAM,
            "playerFormation": "front-rear",
            "mode": "learner",
        }
    )


def test_sessions_are_unpredictable_isolated_and_do_not_use_public_db() -> None:
    service = DemoService(DemoConfig(allowed_origin=ORIGIN))
    first = service.issue_session("client-a")
    second = service.issue_session("client-b")
    assert first["sessionToken"] != second["sessionToken"]
    assert first["state"]["temporary"] is True
    assert first["state"]["progressIsSaved"] is False

    opening = service.create_stage_battle(
        first["sessionToken"], "warriors-barrack", 1, create_request()
    )
    battle_id = opening["battleId"]
    with pytest.raises(DemoApiError) as denied:
        service.battle_snapshot(second["sessionToken"], battle_id)
    assert denied.value.status_code == 404
    assert denied.value.code == "demoBattleNotFound"


def test_session_expiry_removes_owned_battles_and_rejects_token() -> None:
    clock = FakeClock()
    service = DemoService(
        DemoConfig(allowed_origin=ORIGIN, session_idle_seconds=10, session_max_seconds=20),
        clock=clock,
    )
    issued = service.issue_session("client-a")
    service.create_stage_battle(
        issued["sessionToken"], "warriors-barrack", 1, create_request()
    )
    clock.advance(11)
    assert service.cleanup_expired() == 1
    assert service.active_session_count() == 0
    with pytest.raises(DemoApiError) as expired:
        service.state(issued["sessionToken"])
    assert expired.value.status_code == 401
    assert expired.value.code == "demoSessionInvalid"


def test_session_and_battle_caps_fail_closed() -> None:
    service = DemoService(
        DemoConfig(
            allowed_origin=ORIGIN,
            session_capacity=1,
            battle_capacity=1,
            session_issues_per_minute_per_ip=2,
        )
    )
    first = service.issue_session("same-client")
    with pytest.raises(DemoApiError) as full:
        service.issue_session("other-client")
    assert full.value.status_code == 503
    assert full.value.code == "demoSessionCapacityFull"

    request = create_request()
    service.create_stage_battle(first["sessionToken"], "warriors-barrack", 1, request)
    with pytest.raises(DemoApiError) as duplicate:
        service.create_stage_battle(
            first["sessionToken"], "warriors-barrack", 1, create_request("demo.attempt.2")
        )
    assert duplicate.value.code == "demoBattleAlreadyActive"


def test_concurrent_visitors_cannot_exceed_global_battle_cap(monkeypatch) -> None:
    service = DemoService(DemoConfig(allowed_origin=ORIGIN, battle_capacity=1))
    first = service.issue_session("client-a")["sessionToken"]
    second = service.issue_session("client-b")["sessionToken"]
    entered_create = Event()
    allow_create = Event()
    original_create = service.registry.create

    def delayed_create(*args, **kwargs):
        entered_create.set()
        assert allow_create.wait(timeout=10)
        return original_create(*args, **kwargs)

    monkeypatch.setattr(service.registry, "create", delayed_create)
    with ThreadPoolExecutor(max_workers=2) as executor:
        first_battle = executor.submit(
            service.create_stage_battle,
            first,
            "warriors-barrack",
            1,
            create_request("demo.attempt.first"),
        )
        assert entered_create.wait(timeout=10)
        try:
            with pytest.raises(DemoApiError) as full:
                service.create_stage_battle(
                    second,
                    "warriors-barrack",
                    1,
                    create_request("demo.attempt.second"),
                )
            assert full.value.code == "demoBattleCapacityFull"
        finally:
            allow_create.set()
        assert first_battle.result(timeout=10)["battleId"]

    assert len(service._battle_owners) == 1
    assert not service._pending_battles


def test_failed_battle_creation_releases_capacity_reservation(monkeypatch) -> None:
    service = DemoService(DemoConfig(allowed_origin=ORIGIN, battle_capacity=1))
    token = service.issue_session("client-a")["sessionToken"]
    original_create = service.registry.create

    def fail_create(*args, **kwargs):
        raise RuntimeError("simulated engine creation failure")

    monkeypatch.setattr(service.registry, "create", fail_create)
    with pytest.raises(RuntimeError, match="simulated engine creation failure"):
        service.create_stage_battle(
            token, "warriors-barrack", 1, create_request("demo.attempt.failed")
        )
    assert not service._pending_battles
    monkeypatch.setattr(service.registry, "create", original_create)
    assert service.create_stage_battle(
        token, "warriors-barrack", 1, create_request("demo.attempt.retry")
    )["battleId"]


def test_stage_one_real_engine_battle_can_settle_and_updates_only_temporary_state() -> None:
    service = DemoService(DemoConfig(allowed_origin=ORIGIN), seed_factory=lambda: 7)
    issued = service.issue_session("client-a")
    opening = service.create_stage_battle(
        issued["sessionToken"], "warriors-barrack", 1, create_request()
    )
    battle_id = opening["battleId"]
    snapshot = opening["data"]["snapshot"]
    revision = opening["revision"]

    # Select the first currently legal action. Computer turns are drained by
    # the adapter; this exercises the real engine rather than a fake outcome.
    for turn in range(120):
        if snapshot["phase"] == "ended":
            break
        action = snapshot["legalActions"][0]
        count = action["minimumTargets"]
        command = {
            "type": "useSkill",
            "commandId": f"demo.command.{turn}",
            "expectedRevision": revision,
            "actorId": action["actorId"],
            "skillId": action["skillId"],
            "targetIds": action["validTargetIds"][:count],
        }
        result = service.submit_command(
            issued["sessionToken"], battle_id, UseSkillCommand.model_validate(command)
        )
        assert result["contractVersion"] == "1.0"
        assert result["battleId"] == battle_id
        assert result["revision"] == result["data"]["revision"]
        snapshot = result["data"]["snapshot"]
        revision = result["data"]["revision"]
    else:
        pytest.fail("Demo Stage 1 battle did not settle within the bounded action budget")

    completion = service.complete_battle(issued["sessionToken"], battle_id)
    assert completion["battleId"] == battle_id
    assert completion["state"]["temporary"] is True
    assert completion["state"]["progressIsSaved"] is False
    assert service.active_session_count() == 1


def test_http_boundary_requires_exact_origin_and_bearer_and_preserves_isolation() -> None:
    service = DemoService(DemoConfig(allowed_origin=ORIGIN))
    app = create_demo_app(DemoConfig(allowed_origin=ORIGIN), service=service)
    with TestClient(app) as client:
        assert client.get("/api/demo/v1/health").status_code == 200
        assert client.post("/api/demo/v1/sessions").status_code == 403
        bad_origin = client.post(
            "/api/demo/v1/sessions", headers={"Origin": "https://evil.example"}
        )
        assert bad_origin.status_code == 403
        created = client.post(
            "/api/demo/v1/sessions", headers={"Origin": ORIGIN}
        )
        assert created.status_code == 200
        token = created.json()["sessionToken"]
        missing_auth = client.get(
            "/api/demo/v1/state", headers={"Origin": ORIGIN}
        )
        assert missing_auth.status_code == 401
        state = client.get(
            "/api/demo/v1/state",
            headers={"Origin": ORIGIN, "Authorization": f"Bearer {token}"},
        )
        assert state.status_code == 200
        assert state.json()["state"]["progressIsSaved"] is False


def test_expanded_catalogues_and_progression_are_session_scoped() -> None:
    """Batch 2B must expose authoritative catalogues without Public-store access."""
    service = DemoService(DemoConfig(allowed_origin=ORIGIN))
    app = create_demo_app(DemoConfig(allowed_origin=ORIGIN), service=service)
    with TestClient(app) as client:
        token_a = client.post("/api/demo/v1/sessions", headers={"Origin": ORIGIN}).json()["sessionToken"]
        token_b = client.post("/api/demo/v1/sessions", headers={"Origin": ORIGIN}).json()["sessionToken"]
        for path in ("/progression", "/stages", "/heroes", "/manual/formation-demonstration", "/arena"):
            response = client.get(f"/api/demo/v1{path}", headers=auth_headers(token_a))
            assert response.status_code == 200, (path, response.text)
            assert "playerId" not in response.json()
        first = client.get("/api/demo/v1/progression", headers=auth_headers(token_a)).json()
        second = client.get("/api/demo/v1/progression", headers=auth_headers(token_b)).json()
        assert first["profileId"] != second["profileId"]
        assert first["unlockedHeroDefinitionIds"] == second["unlockedHeroDefinitionIds"]
        assert client.get("/api/demo/v1/progression", headers=auth_headers(token_a, origin="https://evil.example")).status_code == 403


def test_tactics_and_arena_remain_gated_until_authoritative_progression() -> None:
    service = DemoService(DemoConfig(allowed_origin=ORIGIN))
    app = create_demo_app(DemoConfig(allowed_origin=ORIGIN), service=service)
    with TestClient(app) as client:
        token = client.post("/api/demo/v1/sessions", headers={"Origin": ORIGIN}).json()["sessionToken"]
        stages = client.get("/api/demo/v1/stages", headers=auth_headers(token)).json()
        assert any(not stage["modes"]["tactics"]["available"] for stage in stages["stages"])
        arena = client.get("/api/demo/v1/arena", headers=auth_headers(token)).json()
        assert arena["eligibility"]["eligible"] is False
        assert arena["run"] is None


def test_static_demo_packaging_script_has_itch_safe_relative_build_boundary() -> None:
    """Keep the package check structural; the full build is run by the PoC command."""
    from pathlib import Path

    root = Path(__file__).resolve().parents[1]
    script = root / "web-ui" / "scripts" / "build-demo-poc.mjs"
    entry = root / "web-ui" / "demo-poc" / "index.html"
    config = root / "web-ui" / "vite.demo-poc.config.ts"
    source = script.read_text(encoding="utf-8")
    assert entry.exists()
    assert config.exists()
    assert "base: \"./\"" in config.read_text(encoding="utf-8")
    assert "index.html" in source
    assert "archive-relative" in source
    assert "extractedFiles" in source
    assert "500 * 1024 * 1024" in source
    # The packager normalizes path segments before excluding source-only folders.
    assert 'lowerParts.includes("backups")' in source
    assert 'lowerParts.includes("hero_image_origin")' in source

