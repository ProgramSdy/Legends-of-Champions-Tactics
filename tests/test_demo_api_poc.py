from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor
from threading import Event
import time

from fastapi.testclient import TestClient

from battle_api.demo_app import create_demo_app
from battle_api.demo_service import DemoConfig, DemoService


ORIGIN = "https://demo-frame.example"
TEAM = ["hero.warrior.weapon_master", "hero.mage.comprehensiveness"]


class FakeClock:
    def __init__(self) -> None:
        self.value = 1000.0

    def __call__(self) -> float:
        return self.value

    def advance(self, seconds: float) -> None:
        self.value += seconds


def make_client(
    *, clock: FakeClock | None = None, seed: int = 1, **overrides
) -> tuple[TestClient, DemoService]:
    config = DemoConfig(
        allowed_origin=ORIGIN,
        session_idle_seconds=overrides.pop("session_idle_seconds", 30),
        session_max_seconds=overrides.pop("session_max_seconds", 120),
        session_capacity=overrides.pop("session_capacity", 4),
        battle_capacity=overrides.pop("battle_capacity", 2),
        requests_per_minute=overrides.pop("requests_per_minute", 100),
        global_requests_per_minute=overrides.pop("global_requests_per_minute", 1000),
        session_issues_per_minute_per_ip=overrides.pop(
            "session_issues_per_minute_per_ip", 4
        ),
        battle_history_capacity=overrides.pop("battle_history_capacity", 4),
        cleanup_interval_seconds=60,
    )
    assert not overrides
    service = DemoService(config, clock=clock or FakeClock(), seed_factory=lambda: seed)
    return TestClient(create_demo_app(config, service=service)), service


def issue_session(client: TestClient) -> str:
    response = client.post("/api/demo/v1/sessions", headers={"Origin": ORIGIN})
    assert response.status_code == 200
    return response.json()["sessionToken"]


def headers(token: str, *, origin: str = ORIGIN) -> dict[str, str]:
    return {"Origin": origin, "Authorization": f"Bearer {token}"}


def launch(client: TestClient, token: str, attempt: str = "attempt.1"):
    return client.post(
        "/api/demo/v1/stages/warriors-barrack/battles/1",
        headers=headers(token),
        json={
            "attemptId": attempt,
            "playerTeam": TEAM,
            "playerFormation": "front-rear",
            "mode": "learner",
        },
    )


def play_to_end(client: TestClient, token: str, created: dict) -> tuple[str, dict]:
    battle_id = created["battleId"]
    snapshot = created["data"]["snapshot"]
    revision = created["revision"]
    command_index = 0
    while snapshot["phase"] != "ended":
        action = snapshot["legalActions"][0]
        response = client.post(
            f"/api/demo/v1/battles/{battle_id}/commands",
            headers=headers(token),
            json={
                "type": "useSkill",
                "commandId": f"command.{command_index}",
                "expectedRevision": revision,
                "actorId": snapshot["activeCombatantId"],
                "skillId": action["skillId"],
                "targetIds": action["validTargetIds"][: action["minimumTargets"]],
            },
        )
        assert response.status_code == 200
        envelope = response.json()
        assert envelope["contractVersion"] == "1.0"
        assert envelope["battleId"] == battle_id
        result = envelope["data"]
        assert envelope["revision"] == result["revision"]
        assert result["accepted"] is True
        snapshot = result["snapshot"]
        revision = result["revision"]
        command_index += 1
        assert command_index < 100
    return battle_id, snapshot


def test_configuration_origin_and_bearer_fail_closed():
    unconfigured = TestClient(create_demo_app(DemoConfig(allowed_origin=None)))
    assert unconfigured.post("/api/demo/v1/sessions").status_code == 503

    client, _ = make_client()
    assert client.post(
        "/api/demo/v1/sessions", headers={"Origin": "https://evil.example"}
    ).status_code == 403
    token = issue_session(client)
    assert client.get("/api/demo/v1/state", headers={"Origin": ORIGIN}).status_code == 401
    assert client.get(
        "/api/demo/v1/state", headers=headers(token, origin="https://evil.example")
    ).status_code == 403
    oversized = "A" * 1000
    assert client.get(
        "/api/demo/v1/state", headers=headers(oversized)
    ).status_code == 401

    preflight = client.options(
        "/api/demo/v1/state",
        headers={
            "Origin": ORIGIN,
            "Access-Control-Request-Method": "GET",
            "Access-Control-Request-Headers": "authorization",
        },
    )
    assert preflight.status_code == 200
    assert preflight.headers["access-control-allow-origin"] == ORIGIN
    assert "access-control-allow-credentials" not in preflight.headers


def test_two_sessions_are_isolated_and_attempts_are_idempotent():
    client, _ = make_client()
    token_a = issue_session(client)
    token_b = issue_session(client)
    created = launch(client, token_a)
    assert created.status_code == 200
    battle_id = created.json()["battleId"]
    assert client.get(
        f"/api/demo/v1/battles/{battle_id}", headers=headers(token_b)
    ).status_code == 404

    replay = launch(client, token_a)
    assert replay.status_code == 200
    assert replay.json()["battleId"] == battle_id
    conflict = client.post(
        "/api/demo/v1/stages/warriors-barrack/battles/1",
        headers=headers(token_a),
        json={
            "attemptId": "attempt.1",
            "playerTeam": list(reversed(TEAM)),
            "playerFormation": "front-rear",
            "mode": "learner",
        },
    )
    assert conflict.status_code == 409
    assert conflict.json()["detail"]["code"] == "demoAttemptConflict"


def test_real_stage_battle_settles_and_updates_temporary_progression():
    client, _ = make_client()
    token = issue_session(client)
    battle_id, snapshot = play_to_end(client, token, launch(client, token).json())
    assert snapshot["outcome"] == {"kind": "victory", "winningSideId": "friendly"}

    completed = client.post(
        f"/api/demo/v1/battles/{battle_id}/completion", headers=headers(token)
    )
    assert completed.status_code == 200
    body = completed.json()
    assert body["progressionUpdated"] is True
    warrior_stage = next(
        stage
        for stage in body["state"]["stages"]
        if stage["stageId"] == "warriors-barrack"
    )
    assert warrior_stage["highestCompletedBattle"] == 1
    assert warrior_stage["unlockedBattleIndices"] == [2]

    replay = client.post(
        f"/api/demo/v1/battles/{battle_id}/completion", headers=headers(token)
    )
    assert replay.status_code == 200
    assert replay.json()["alreadyCommitted"] is True
    stale_attempt = launch(client, token)
    assert stale_attempt.status_code == 409
    assert stale_attempt.json()["detail"]["code"] == "demoAttemptSettled"


def test_real_one_on_one_and_three_on_three_battles_resolve_through_demo_api():
    for battle_index, team, formation in (
        (2, ["hero.warrior.weapon_master"], None),
        (3, ["hero.warrior.weapon_master", "hero.mage.comprehensiveness", "hero.rogue.comprehensiveness"], "one-front-two-rear"),
    ):
        client, service = make_client(seed=23, requests_per_minute=1000)
        token = issue_session(client)
        session = service._sessions[service._token_key(token)]
        session.highest_completed["warriors-barrack"] = battle_index - 1
        session.completed_modes[("warriors-barrack", "learner")].update(range(1, battle_index))
        created = client.post(
            f"/api/demo/v1/stages/warriors-barrack/battles/{battle_index}",
            headers=headers(token),
            json={
                "attemptId": f"real.size.{len(team)}",
                "playerTeam": team,
                "playerFormation": formation,
                "mode": "learner",
            },
        )
        assert created.status_code == 200, created.text
        battle_id, snapshot = play_to_end(client, token, created.json())
        assert snapshot["phase"] == "ended"
        receipt = client.post(
            f"/api/demo/v1/battles/{battle_id}/completion", headers=headers(token)
        )
        assert receipt.status_code == 200, receipt.text


def test_command_and_preview_use_browser_compatible_battle_envelopes():
    client, _ = make_client(seed=23)
    token = issue_session(client)
    opening = launch(client, token, attempt="contract.envelope")
    assert opening.status_code == 200, opening.text
    created = opening.json()
    battle_id = created["battleId"]
    snapshot = created["data"]["snapshot"]
    action = snapshot["legalActions"][0]
    target_ids = action["validTargetIds"][: action["minimumTargets"]]

    preview = client.post(
        f"/api/demo/v1/battles/{battle_id}/preview",
        headers=headers(token),
        json={
            "expectedRevision": created["revision"],
            "actorId": action["actorId"],
            "skillId": action["skillId"],
            "targetIds": target_ids,
        },
    )
    assert preview.status_code == 200, preview.text
    preview_envelope = preview.json()
    assert preview_envelope["contractVersion"] == "1.0"
    assert preview_envelope["battleId"] == battle_id
    assert preview_envelope["revision"] == created["revision"]
    assert preview_envelope["data"]["revision"] == created["revision"]
    assert preview_envelope["data"]["actorId"] == action["actorId"]
    assert preview_envelope["data"]["skillId"] == action["skillId"]

    command = client.post(
        f"/api/demo/v1/battles/{battle_id}/commands",
        headers=headers(token),
        json={
            "type": "useSkill",
            "commandId": "contract.command.1",
            "expectedRevision": created["revision"],
            "actorId": action["actorId"],
            "skillId": action["skillId"],
            "targetIds": target_ids,
        },
    )
    assert command.status_code == 200, command.text
    command_envelope = command.json()
    assert command_envelope["contractVersion"] == "1.0"
    assert command_envelope["battleId"] == battle_id
    assert command_envelope["revision"] == command_envelope["data"]["revision"]
    assert command_envelope["data"]["accepted"] is True


def test_expiry_cleans_session_and_owned_battle():
    clock = FakeClock()
    client, service = make_client(clock=clock, session_idle_seconds=5)
    token = issue_session(client)
    battle_id = launch(client, token).json()["battleId"]
    assert service.registry.get(battle_id) is not None

    clock.advance(6)
    response = client.get("/api/demo/v1/state", headers=headers(token))
    assert response.status_code == 401
    assert service.registry.get(battle_id) is None
    assert service.active_session_count() == 0


def test_same_token_requests_serialize_without_cleanup_lock_inversion():
    clock = FakeClock()
    _, service = make_client(clock=clock, session_idle_seconds=5)
    token = service.issue_session("test-client")["sessionToken"]
    entered = Event()
    release = Event()

    def hold_authorized_request() -> None:
        with service._authorized(token):
            entered.set()
            assert release.wait(timeout=2)

    with ThreadPoolExecutor(max_workers=2) as executor:
        first = executor.submit(hold_authorized_request)
        assert entered.wait(timeout=2)
        second = executor.submit(service.state, token)
        time.sleep(0.02)
        assert second.done() is False
        release.set()
        first.result(timeout=2)
        assert second.result(timeout=2)["state"]["temporary"] is True

    entered.clear()
    release.clear()
    with ThreadPoolExecutor(max_workers=2) as executor:
        active = executor.submit(hold_authorized_request)
        assert entered.wait(timeout=2)
        clock.advance(6)
        cleanup = executor.submit(service.cleanup_expired)
        time.sleep(0.02)
        assert cleanup.done() is False
        release.set()
        active.result(timeout=2)
        assert cleanup.result(timeout=2) == 1


def test_caps_locked_heroes_and_unfinished_completion():
    client, _ = make_client(session_capacity=1, battle_capacity=1)
    token = issue_session(client)
    assert client.post(
        "/api/demo/v1/sessions", headers={"Origin": ORIGIN}
    ).status_code == 503

    locked = client.post(
        "/api/demo/v1/stages/warriors-barrack/battles/1",
        headers=headers(token),
        json={
            "attemptId": "locked.1",
            "playerTeam": ["hero.warrior.weapon_master", "hero.warrior.defence"],
            "playerFormation": "front-rear",
            "mode": "learner",
        },
    )
    assert locked.status_code == 403
    battle_id = launch(client, token).json()["battleId"]
    unfinished = client.post(
        f"/api/demo/v1/battles/{battle_id}/completion", headers=headers(token)
    )
    assert unfinished.status_code == 409
    assert unfinished.json()["detail"]["code"] == "demoBattleNotEnded"


def test_enemy_victory_settles_without_advancing_progression():
    client, _ = make_client(seed=3)
    token = issue_session(client)
    created = client.post(
        "/api/demo/v1/stages/warriors-barrack/battles/1",
        headers=headers(token),
        json={
            "attemptId": "loss.1",
            "playerTeam": [
                "hero.priest.comprehensiveness",
                "hero.rogue.comprehensiveness",
            ],
            "playerFormation": "front-rear",
            "mode": "learner",
        },
    ).json()
    battle_id, snapshot = play_to_end(client, token, created)
    assert snapshot["outcome"] == {"kind": "victory", "winningSideId": "enemy"}
    result = client.post(
        f"/api/demo/v1/battles/{battle_id}/completion", headers=headers(token)
    ).json()
    assert result["progressionUpdated"] is False
    warrior_stage = next(
        stage for stage in result["state"]["stages"]
        if stage["stageId"] == "warriors-barrack"
    )
    assert warrior_stage["highestCompletedBattle"] == 0


def test_global_request_budget_covers_invalid_tokens():
    client, _ = make_client(global_requests_per_minute=2)
    assert client.get(
        "/api/demo/v1/state", headers=headers("A" * 43)
    ).status_code == 401
    assert client.get(
        "/api/demo/v1/state", headers=headers("B" * 43)
    ).status_code == 401
    limited = client.get("/api/demo/v1/state", headers=headers("C" * 43))
    assert limited.status_code == 429
    assert limited.json()["detail"]["code"] == "demoGlobalRateLimited"


def test_settlement_history_is_bounded_without_leaving_live_battles():
    client, service = make_client(battle_history_capacity=1)
    token = issue_session(client)

    first = launch(client, token, "history.1").json()
    first_battle_id, _ = play_to_end(client, token, first)
    assert client.post(
        f"/api/demo/v1/battles/{first_battle_id}/completion",
        headers=headers(token),
    ).status_code == 200

    second = launch(client, token, "history.2").json()
    second_battle_id, _ = play_to_end(client, token, second)
    assert client.post(
        f"/api/demo/v1/battles/{second_battle_id}/completion",
        headers=headers(token),
    ).status_code == 200

    evicted_receipt = client.post(
        f"/api/demo/v1/battles/{first_battle_id}/completion",
        headers=headers(token),
    )
    assert evicted_receipt.status_code == 404
    assert service.registry.get(first_battle_id) is None
    assert service.registry.get(second_battle_id) is None


def test_openapi_is_separate_from_public_identity_routes():
    client, _ = make_client()
    paths = client.get("/openapi.json").json()["paths"]
    assert "/api/demo/v1/sessions" in paths
    assert "/api/v1/players" not in paths
    assert "/api/v1/save-slots" not in paths


def test_full_catalogues_and_all_campaign_battles_are_published():
    client, _ = make_client()
    token = issue_session(client)
    progression = client.get("/api/demo/v1/progression", headers=headers(token)).json()
    assert progression["contractVersion"] == "1.0"
    assert progression["profileId"].startswith("demo.session.")
    assert len(progression["unlockedHeroDefinitionIds"]) == 4
    stages = client.get("/api/demo/v1/stages", headers=headers(token)).json()
    assert {stage["stageId"] for stage in stages["stages"]} == {
        "paladins-altar", "warriors-barrack"
    }
    assert all(len(stage["battles"]) == 9 for stage in stages["stages"])
    assert all(stage["battles"][0]["unlocked"] for stage in stages["stages"])
    assert all(not stage["modes"]["tactics"]["available"] for stage in stages["stages"])
    heroes = client.get("/api/demo/v1/heroes", headers=headers(token)).json()
    assert len(heroes["heroes"]) == 10
    manual = client.get(
        "/api/demo/v1/manual/formation-demonstration", headers=headers(token)
    ).json()
    assert manual["contractVersion"] == "1.0"
    assert {item["battleSize"] for item in manual["formations"]} == {2, 3}


def test_campaign_reward_and_tactics_progress_are_temporary(monkeypatch):
    client, service = make_client()
    token = issue_session(client)
    session = service._sessions[service._token_key(token)]
    session.highest_completed["warriors-barrack"] = 2
    session.completed_modes[("warriors-barrack", "learner")].update({1, 2})
    created = client.post(
        "/api/demo/v1/stages/warriors-barrack/battles/3",
        headers=headers(token),
        json={
            "attemptId": "reward.3",
            "playerTeam": [
                "hero.warrior.weapon_master",
                "hero.mage.comprehensiveness",
                "hero.rogue.comprehensiveness",
            ],
            "playerFormation": "two-front-one-rear",
            "mode": "learner",
        },
    )
    assert created.status_code == 200
    battle_id = created.json()["battleId"]
    monkeypatch.setattr(
        service.registry.adapter,
        "snapshot",
        lambda battle: {
            "phase": "ended",
            "outcome": {"kind": "victory", "winningSideId": "friendly"},
        },
    )
    result = client.post(
        f"/api/demo/v1/battles/{battle_id}/completion", headers=headers(token)
    ).json()
    assert result["newlyGrantedRewards"][0]["heroDefinitionId"] == "hero.warrior.berserker"
    assert "hero.warrior.berserker" in result["progression"]["unlockedHeroDefinitionIds"]
    session.highest_completed["warriors-barrack"] = 9
    session.completed_modes[("warriors-barrack", "learner")].update(range(1, 10))
    stages = client.get("/api/demo/v1/stages", headers=headers(token)).json()
    warrior = next(stage for stage in stages["stages"] if stage["stageId"] == "warriors-barrack")
    assert warrior["modes"]["tactics"]["available"] is True


def test_arena_run_is_temporary_ordered_and_resign_releases_active_battle(monkeypatch):
    client, service = make_client(seed=91)
    token = issue_session(client)
    session = service._sessions[service._token_key(token)]
    session.unlocked_heroes.update({"hero.warrior.berserker", "hero.warrior.defence"})
    squad = sorted(session.unlocked_heroes)[:6]
    state = client.post(
        "/api/demo/v1/arena/runs",
        headers=headers(token),
        json={"squadDefinitionIds": squad},
    ).json()
    run = state["run"]
    assert len(run["nodes"]) == 12
    assert sorted(node["battleSize"] for node in run["nodes"]) == [1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3]
    node = run["nodes"][0]
    size = node["battleSize"]
    formation = {1: None, 2: "side-by-side", 3: "all-front"}[size]
    launched = client.post(
        f"/api/demo/v1/arena/runs/{run['runId']}/nodes/1/battles",
        headers=headers(token),
        json={"attemptId": "arena.1", "playerTeam": squad[:size], "playerFormation": formation},
    )
    assert launched.status_code == 200
    battle_id = launched.json()["battleId"]
    wrong_session = issue_session(client)
    assert client.post(
        f"/api/demo/v1/battles/{battle_id}/resign", headers=headers(wrong_session)
    ).status_code == 404
    resigned = client.post(
        f"/api/demo/v1/battles/{battle_id}/resign", headers=headers(token)
    )
    assert resigned.status_code == 200
    assert resigned.json()["lifecycleStatus"] == "abandoned"
    assert service.registry.get(battle_id) is None
    relaunched = client.post(
        f"/api/demo/v1/arena/runs/{run['runId']}/nodes/1/battles",
        headers=headers(token),
        json={"attemptId": "arena.2", "playerTeam": squad[:size], "playerFormation": formation},
    )
    assert relaunched.status_code == 200
    second_battle_id = relaunched.json()["battleId"]
    monkeypatch.setattr(
        service.registry.adapter,
        "snapshot",
        lambda battle: {
            "phase": "ended",
            "outcome": {"kind": "victory", "winningSideId": "friendly"},
        },
    )
    completed = client.post(
        f"/api/demo/v1/arena/battles/{second_battle_id}/completion",
        headers=headers(token),
    )
    assert completed.status_code == 200, completed.text
    assert completed.json()["arena"]["run"]["currentNodeIndex"] == 2
    assert completed.json()["arena"]["run"]["nodes"][0]["completed"] is True


def test_all_twelve_arena_nodes_advance_and_complete_authoritatively(monkeypatch):
    client, service = make_client(
        seed=109, battle_history_capacity=32, requests_per_minute=1000
    )
    token = issue_session(client)
    session = service._sessions[service._token_key(token)]
    session.unlocked_heroes.update({
        "hero.warrior.berserker",
        "hero.warrior.defence",
    })
    squad = sorted(session.unlocked_heroes)[:6]
    created = client.post(
        "/api/demo/v1/arena/runs",
        headers=headers(token),
        json={"squadDefinitionIds": squad},
    )
    assert created.status_code == 200, created.text
    run = created.json()["run"]
    original_snapshot = service.registry.adapter.snapshot
    formations = {1: None, 2: "side-by-side", 3: "all-front"}

    for node in run["nodes"]:
        node_index = node["nodeIndex"]
        battle_size = node["battleSize"]
        launched = client.post(
            f"/api/demo/v1/arena/runs/{run['runId']}/nodes/{node_index}/battles",
            headers=headers(token),
            json={
                "attemptId": f"arena.full.{node_index}",
                "playerTeam": squad[:battle_size],
                "playerFormation": formations[battle_size],
            },
        )
        assert launched.status_code == 200, launched.text
        battle_id = launched.json()["battleId"]
        monkeypatch.setattr(
            service.registry.adapter,
            "snapshot",
            lambda battle: {
                "phase": "ended",
                "outcome": {"kind": "victory", "winningSideId": "friendly"},
            },
        )
        try:
            completed = client.post(
                f"/api/demo/v1/arena/battles/{battle_id}/completion",
                headers=headers(token),
            )
            assert completed.status_code == 200, completed.text
        finally:
            monkeypatch.setattr(
                service.registry.adapter, "snapshot", original_snapshot
            )

    final_arena = client.get(
        "/api/demo/v1/arena", headers=headers(token)
    ).json()
    assert final_arena["run"]["status"] == "completed"
    assert final_arena["run"]["currentNodeIndex"] is None
    assert final_arena["run"]["completedAt"] is not None
    assert all(node["completed"] for node in final_arena["run"]["nodes"])


def test_all_campaign_unlocks_rewards_and_tactics_use_normal_sequence(monkeypatch):
    client, service = make_client(
        battle_history_capacity=64, requests_per_minute=1000
    )
    token = issue_session(client)
    original_snapshot = service.registry.adapter.snapshot
    formations = {1: None, 2: "front-rear", 3: "one-front-two-rear"}

    def commit_friendly_victory(battle_id: str) -> dict:
        monkeypatch.setattr(
            service.registry.adapter,
            "snapshot",
            lambda battle: {
                "phase": "ended",
                "outcome": {"kind": "victory", "winningSideId": "friendly"},
            },
        )
        try:
            response = client.post(
                f"/api/demo/v1/battles/{battle_id}/completion",
                headers=headers(token),
            )
            assert response.status_code == 200, response.text
            return response.json()
        finally:
            monkeypatch.setattr(service.registry.adapter, "snapshot", original_snapshot)

    for mode in ("learner", "tactics"):
        for stage_id in ("warriors-barrack", "paladins-altar"):
            for battle_index in range(1, 10):
                stages = client.get("/api/demo/v1/stages", headers=headers(token)).json()
                stage = next(item for item in stages["stages"] if item["stageId"] == stage_id)
                battle = stage["battles"][battle_index - 1]
                assert stage["modes"][mode]["available"] is True
                progression = client.get(
                    "/api/demo/v1/progression", headers=headers(token)
                ).json()
                team = progression["unlockedHeroDefinitionIds"][: battle["battleSize"]]
                launched = client.post(
                    f"/api/demo/v1/stages/{stage_id}/battles/{battle_index}",
                    headers=headers(token),
                    json={
                        "attemptId": f"{mode}.{stage_id}.{battle_index}",
                        "playerTeam": team,
                        "playerFormation": formations[battle["battleSize"]],
                        "mode": mode,
                    },
                )
                assert launched.status_code == 200, launched.text
                commit_friendly_victory(launched.json()["battleId"])

    progression = client.get("/api/demo/v1/progression", headers=headers(token)).json()
    assert len(progression["unlockedHeroDefinitionIds"]) == 9
    assert "hero.priest.discipline" not in progression["unlockedHeroDefinitionIds"]
    assert len(progression["grantedRewards"]) == 6
    assert all(stage["completed"] for stage in progression["stageProgress"])
    assert all(
        mode["completed"]
        for stage in progression["stageProgress"]
        for mode in stage["modes"].values()
    )
    arena = client.get("/api/demo/v1/arena", headers=headers(token)).json()
    assert arena["eligibility"]["eligible"] is True
