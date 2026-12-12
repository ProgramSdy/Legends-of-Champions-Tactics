"""Process-local authority for the isolated Demo Edition technical PoC.

No Public identity service or SQLite progression store is used here. Demo
state is disposable memory; combat still executes through the real adapter.
"""

from __future__ import annotations

from collections import deque
from contextlib import contextmanager
from dataclasses import dataclass, field
from datetime import UTC, datetime, timedelta
import hashlib
import re
import secrets
import threading
import time
from typing import Any, Callable, Iterator
import uuid

from game.formation_rules import formation_demonstration_catalogue

from .adapter import BattleAdapterError, BattleRegistry
from .demo_models import DemoCreateArenaBattleRequest, DemoCreateBattleRequest
from .models import BattlePreviewRequest, UseSkillCommand
from .progression import (
    ARENA_NODE_COUNT,
    ARENA_REQUIRED_HERO_COUNT,
    INITIAL_UNLOCKED_HERO_IDS,
    ProgressionStore,
    STAGE_BATTLES,
    hero_unlock_sources,
    reward_dict,
    stage_battle,
    stages_response,
)


DEMO_CONTRACT_VERSION = "demo-poc.1"


class DemoApiError(RuntimeError):
    def __init__(self, status_code: int, code: str, message: str) -> None:
        super().__init__(message)
        self.status_code = status_code
        self.code = code
        self.message = message


@dataclass(frozen=True)
class DemoConfig:
    allowed_origin: str | None
    session_idle_seconds: int = 30 * 60
    session_max_seconds: int = 2 * 60 * 60
    session_capacity: int = 50
    battle_capacity: int = 20
    requests_per_minute: int = 240
    global_requests_per_minute: int = 1000
    session_issues_per_minute_per_ip: int = 10
    battle_history_capacity: int = 32
    cleanup_interval_seconds: float = 5.0

    def __post_init__(self) -> None:
        if self.allowed_origin is not None and not self.allowed_origin.startswith(
            ("https://", "http://localhost:", "http://127.0.0.1:")
        ):
            raise ValueError("Demo allowed origin must be HTTPS or local HTTP.")
        numeric = (
            self.session_idle_seconds,
            self.session_max_seconds,
            self.session_capacity,
            self.battle_capacity,
            self.requests_per_minute,
            self.global_requests_per_minute,
            self.session_issues_per_minute_per_ip,
            self.battle_history_capacity,
            self.cleanup_interval_seconds,
        )
        if any(value <= 0 for value in numeric):
            raise ValueError("Demo capacities and timeouts must be positive.")
        if self.session_max_seconds < self.session_idle_seconds:
            raise ValueError("Demo maximum lifetime cannot be shorter than idle TTL.")


@dataclass
class _Attempt:
    fingerprint: tuple[Any, ...]
    battle_id: str
    opening_envelope: dict[str, Any]


@dataclass
class _DemoArenaRun:
    run_id: str
    squad_definition_ids: list[str]
    nodes: list[dict[str, Any]]
    created_at: str
    status: str = "active"
    current_node_index: int | None = 1
    completed_at: str | None = None


@dataclass
class _DemoSession:
    session_id: str
    issued_at: float
    last_seen: float
    lock: threading.RLock = field(default_factory=threading.RLock)
    requests: deque[float] = field(default_factory=deque)
    unlocked_heroes: set[str] = field(
        default_factory=lambda: set(INITIAL_UNLOCKED_HERO_IDS)
    )
    highest_completed: dict[str, int] = field(
        default_factory=lambda: {stage_id: 0 for stage_id in STAGE_BATTLES}
    )
    completed_modes: dict[tuple[str, str], set[int]] = field(
        default_factory=lambda: {
            (stage_id, mode): set()
            for stage_id in STAGE_BATTLES
            for mode in ("learner", "tactics")
        }
    )
    granted_rewards: set[str] = field(default_factory=set)
    arena_run: _DemoArenaRun | None = None
    battles: set[str] = field(default_factory=set)
    active_battle_id: str | None = None
    attempts: dict[str, _Attempt] = field(default_factory=dict)
    settlements: dict[str, dict[str, Any]] = field(default_factory=dict)
    settled_battle_ids: deque[str] = field(default_factory=deque)


class DemoService:
    """Bounded, process-local Demo session and battle owner."""

    def __init__(
        self,
        config: DemoConfig,
        *,
        registry: BattleRegistry | None = None,
        clock: Callable[[], float] = time.monotonic,
        seed_factory: Callable[[], int] = lambda: secrets.randbits(256),
    ) -> None:
        self.config = config
        self.registry = registry or BattleRegistry()
        self._clock = clock
        self._seed_factory = seed_factory
        self._lock = threading.RLock()
        self._battle_lock = threading.RLock()
        self._sessions: dict[str, _DemoSession] = {}
        self._battle_owners: dict[str, str] = {}
        self._pending_battles: set[str] = set()
        self._issue_attempts: dict[str, deque[float]] = {}
        self._global_requests: deque[float] = deque()

    def admit_request(self) -> None:
        """Apply a process-wide budget before token or Origin validation."""
        now = self._clock()
        with self._lock:
            self._trim_window(self._global_requests, now)
            if len(self._global_requests) >= self.config.global_requests_per_minute:
                raise DemoApiError(429, "demoGlobalRateLimited", "Retry later.")
            self._global_requests.append(now)

    @staticmethod
    def _token_key(token: str) -> str:
        return hashlib.sha256(token.encode("utf-8")).hexdigest()

    def _expiry_seconds(self, session: _DemoSession, now: float) -> float:
        idle_remaining = session.last_seen + self.config.session_idle_seconds - now
        maximum_remaining = session.issued_at + self.config.session_max_seconds - now
        return min(idle_remaining, maximum_remaining)

    def _expires_at(self, session: _DemoSession, now: float) -> str:
        remaining = max(0.0, self._expiry_seconds(session, now))
        return (datetime.now(UTC) + timedelta(seconds=remaining)).isoformat()

    @staticmethod
    def _trim_window(values: deque[float], now: float) -> None:
        while values and values[0] <= now - 60:
            values.popleft()

    def _remove_session_locked(self, key: str, session: _DemoSession) -> None:
        with self._battle_lock:
            for battle_id in tuple(session.battles):
                self.registry.remove(battle_id)
                self._battle_owners.pop(battle_id, None)
        self._sessions.pop(key, None)

    def _cleanup_locked(self, now: float) -> int:
        expired = [
            (key, session)
            for key, session in self._sessions.items()
            if self._expiry_seconds(session, now) <= 0
        ]
        for key, session in expired:
            with session.lock:
                self._remove_session_locked(key, session)
        for client_key, attempts in tuple(self._issue_attempts.items()):
            self._trim_window(attempts, now)
            if not attempts:
                self._issue_attempts.pop(client_key, None)
        return len(expired)

    def cleanup_expired(self) -> int:
        with self._lock:
            return self._cleanup_locked(self._clock())

    def issue_session(self, client_key: str) -> dict[str, Any]:
        now = self._clock()
        with self._lock:
            self._cleanup_locked(now)
            attempts = self._issue_attempts.setdefault(client_key, deque())
            self._trim_window(attempts, now)
            if len(attempts) >= self.config.session_issues_per_minute_per_ip:
                raise DemoApiError(429, "demoSessionRateLimited", "Retry later.")
            attempts.append(now)
            if len(self._sessions) >= self.config.session_capacity:
                raise DemoApiError(503, "demoSessionCapacityFull", "Demo capacity is full.")
            token = secrets.token_urlsafe(32)
            key = self._token_key(token)
            while key in self._sessions:
                token = secrets.token_urlsafe(32)
                key = self._token_key(token)
            session = _DemoSession(
                session_id=f"demo.session.{uuid.uuid4().hex}",
                issued_at=now,
                last_seen=now,
            )
            self._sessions[key] = session
            return {
                "contractVersion": DEMO_CONTRACT_VERSION,
                "sessionToken": token,
                "expiresAt": self._expires_at(session, now),
                "state": self._state(session),
            }

    @contextmanager
    def _authorized(self, token: str) -> Iterator[_DemoSession]:
        if not token or len(token) > 128 or not re.fullmatch(r"[A-Za-z0-9_-]{32,128}", token):
            raise DemoApiError(401, "demoSessionRequired", "Demo session required.")
        now = self._clock()
        key = self._token_key(token)
        with self._lock:
            self._cleanup_locked(now)
            session = self._sessions.get(key)
            if session is None:
                raise DemoApiError(401, "demoSessionInvalid", "Demo session expired or invalid.")
            self._trim_window(session.requests, now)
            if len(session.requests) >= self.config.requests_per_minute:
                raise DemoApiError(429, "demoRequestRateLimited", "Retry later.")
            session.requests.append(now)
            session.last_seen = now
            session.lock.acquire()
        try:
            yield session
        finally:
            session.lock.release()

    @staticmethod
    def _progression(session: _DemoSession) -> dict[str, Any]:
        progress = []
        for stage_id, battles in STAGE_BATTLES.items():
            learner = sorted(session.completed_modes[(stage_id, "learner")])
            tactics = sorted(session.completed_modes[(stage_id, "tactics")])
            total = len(battles)
            progress.append({
                "stageId": stage_id,
                "highestCompletedBattle": session.highest_completed[stage_id],
                "unlockedBattle": min(session.highest_completed[stage_id] + 1, total),
                "completed": session.highest_completed[stage_id] == total,
                "modes": {
                    "learner": {
                        "available": True,
                        "completed": len(learner) == total,
                        "completedBattleIndices": learner,
                    },
                    "tactics": {
                        "available": len(learner) == total,
                        "completed": len(tactics) == total,
                        "completedBattleIndices": tactics,
                    },
                },
            })
        return {
            "profileId": session.session_id,
            "unlockedHeroDefinitionIds": sorted(session.unlocked_heroes),
            "stageProgress": progress,
            "grantedRewards": [
                {"rewardId": reward_id, "count": 1}
                for reward_id in sorted(session.granted_rewards)
            ],
        }

    @staticmethod
    def _arena_state(session: _DemoSession) -> dict[str, Any]:
        run = session.arena_run
        public_run = None
        if run is not None:
            public_run = {
                "runId": run.run_id,
                "status": run.status,
                "squadDefinitionIds": list(run.squad_definition_ids),
                "currentNodeIndex": run.current_node_index,
                "createdAt": run.created_at,
                "completedAt": run.completed_at,
                "nodes": [
                    {
                        "nodeIndex": node["nodeIndex"],
                        "battleSize": node["battleSize"],
                        "enemyFormation": node["enemyFormation"],
                        "enemyDefinitionIds": list(node["enemyDefinitionIds"]),
                        "completed": node["completed"],
                    }
                    for node in run.nodes
                ],
            }
        return {
            "profileId": session.session_id,
            "eligibility": {
                "eligible": len(session.unlocked_heroes) >= ARENA_REQUIRED_HERO_COUNT,
                "unlockedHeroCount": len(session.unlocked_heroes),
                "requiredHeroCount": ARENA_REQUIRED_HERO_COUNT,
            },
            "run": public_run,
        }

    @classmethod
    def _state(cls, session: _DemoSession) -> dict[str, Any]:
        progression = cls._progression(session)
        return {
            "temporary": True,
            "progressIsSaved": False,
            "unlockedHeroDefinitionIds": sorted(session.unlocked_heroes),
            "stages": [{
                "stageId": item["stageId"],
                "highestCompletedBattle": item["highestCompletedBattle"],
                "unlockedBattleIndices": [item["unlockedBattle"]],
            } for item in progression["stageProgress"]],
            "progression": progression,
            "arena": cls._arena_state(session),
        }

    def state(self, token: str) -> dict[str, Any]:
        with self._authorized(token) as session:
            now = self._clock()
            return {
                "contractVersion": DEMO_CONTRACT_VERSION,
                "expiresAt": self._expires_at(session, now),
                "state": self._state(session),
            }

    def progression(self, token: str) -> dict[str, Any]:
        with self._authorized(token) as session:
            return {"contractVersion": "1.0", **self._progression(session)}

    def stages(self, token: str) -> dict[str, Any]:
        with self._authorized(token) as session:
            return stages_response(self._progression(session))

    def heroes(self, token: str) -> dict[str, Any]:
        with self._authorized(token):
            return {
                "contractVersion": "1.0",
                "heroes": self.registry.adapter.roster(hero_unlock_sources()),
            }

    def formation_demonstration(self, token: str) -> dict[str, Any]:
        with self._authorized(token):
            return formation_demonstration_catalogue()

    def arena_state(self, token: str) -> dict[str, Any]:
        with self._authorized(token) as session:
            return {"contractVersion": "1.0", **self._arena_state(session)}

    @staticmethod
    def _valid_formation(battle_size: int, formation: str | None) -> bool:
        return formation in {
            1: {None},
            2: {"front-rear", "side-by-side"},
            3: {"one-front-two-rear", "two-front-one-rear", "all-front"},
        }[battle_size]

    def _release_owned_battle(
        self, session: _DemoSession, battle_id: str, *, keep_receipt: bool = False
    ) -> None:
        session.battles.discard(battle_id)
        if session.active_battle_id == battle_id:
            session.active_battle_id = None
        self.registry.remove(battle_id)
        with self._battle_lock:
            self._battle_owners.pop(battle_id, None)
        if not keep_receipt:
            for attempt_id, attempt in tuple(session.attempts.items()):
                if attempt.battle_id == battle_id:
                    session.attempts.pop(attempt_id, None)

    def _retire_terminal_non_victory(self, session: _DemoSession) -> None:
        battle_id = session.active_battle_id
        if battle_id is None:
            return
        battle = self.registry.get(battle_id)
        if battle is None:
            self._release_owned_battle(session, battle_id)
            return
        with battle.lock:
            snapshot = self.registry.adapter.snapshot(battle)
        if snapshot.get("phase") != "ended":
            return
        if snapshot.get("outcome") == {
            "kind": "victory", "winningSideId": "friendly"
        }:
            return
        self._release_owned_battle(session, battle_id)

    def _create_owned_battle(
        self,
        token: str,
        session: _DemoSession,
        battle_id: str,
        **create_kwargs: Any,
    ) -> dict[str, Any]:
        with self._battle_lock:
            if len(self._battle_owners) + len(self._pending_battles) >= self.config.battle_capacity:
                raise DemoApiError(503, "demoBattleCapacityFull", "Demo battle capacity is full.")
            self._pending_battles.add(battle_id)
        try:
            created, envelope = self.registry.create(
                seed=self._seed_factory(), battle_id=battle_id, **create_kwargs
            )
            if created.battle_id != battle_id:
                self.registry.remove(created.battle_id)
                raise DemoApiError(500, "demoBattleCreationFailed", "Battle creation failed.")
            with self._battle_lock:
                self._battle_owners[battle_id] = self._token_key(token)
        finally:
            with self._battle_lock:
                self._pending_battles.discard(battle_id)
        session.battles.add(battle_id)
        session.active_battle_id = battle_id
        return envelope

    def create_stage_battle(
        self,
        token: str,
        stage_id: str,
        battle_index: int,
        request: DemoCreateBattleRequest,
    ) -> dict[str, Any]:
        with self._authorized(token) as session:
            try:
                configured_battle = stage_battle(stage_id, battle_index)
            except ValueError as exc:
                raise DemoApiError(
                    404, getattr(exc, "code", "demoStageNotFound"), str(exc)
                ) from exc
            total = len(STAGE_BATTLES[configured_battle.stage_id])
            if request.mode == "tactics" and session.highest_completed[stage_id] != total:
                raise DemoApiError(
                    409,
                    "stageModeLocked",
                    "Complete this campaign in Learner mode before starting Tactics.",
                )
            if request.mode == "learner" and battle_index > min(
                session.highest_completed[stage_id] + 1, total
            ):
                raise DemoApiError(409, "stageBattleLocked", "Complete the preceding battle.")
            if not set(request.player_team).issubset(session.unlocked_heroes):
                raise DemoApiError(403, "heroLocked", "The selected hero is locked.")
            if len(request.player_team) != configured_battle.battle_size:
                raise DemoApiError(
                    422,
                    "invalidStageBattleConfiguration",
                    "playerTeam must contain exactly the fixed battle size.",
                )
            if not self._valid_formation(configured_battle.battle_size, request.player_formation):
                raise DemoApiError(
                    422,
                    "invalidStageBattleConfiguration",
                    "playerFormation must be valid for this stage battle size.",
                )

            fingerprint = (
                "stage",
                stage_id,
                battle_index,
                request.mode,
                tuple(request.player_team),
                request.player_formation,
            )
            previous = session.attempts.get(request.attempt_id)
            if previous is not None:
                if previous.fingerprint != fingerprint:
                    raise DemoApiError(
                        409,
                        "demoAttemptConflict",
                        "The attempt ID already belongs to different battle settings.",
                    )
                if previous.battle_id in session.settlements:
                    raise DemoApiError(
                        409,
                        "demoAttemptSettled",
                        "Use a fresh attempt ID for the next Demo battle.",
                    )
                return previous.opening_envelope

            self._retire_terminal_non_victory(session)
            if session.active_battle_id is not None:
                raise DemoApiError(
                    409, "demoBattleAlreadyActive", "Finish the active battle first."
                )
            battle_id = f"demo.battle.{uuid.uuid4().hex}"
            envelope = self._create_owned_battle(
                token,
                session,
                battle_id,
                battle_size=configured_battle.battle_size,
                player_team=list(request.player_team),
                enemy_composition_mode="specified",
                enemy_team=list(configured_battle.enemy_definition_ids),
                enemy_control_mode="computer",
                player_formation=request.player_formation,
                enemy_formation=configured_battle.formation,
                fixed_computer_formation=True,
                stage_id=stage_id,
                stage_battle_index=battle_index,
                stage_mode=request.mode,
                progression_profile_id=session.session_id,
            )
            session.attempts[request.attempt_id] = _Attempt(
                fingerprint=fingerprint,
                battle_id=battle_id,
                opening_envelope=envelope,
            )
            return envelope

    def _owned_battle(self, token: str, session: _DemoSession, battle_id: str):
        with self._battle_lock:
            owner = self._battle_owners.get(battle_id)
        if owner != self._token_key(token) or battle_id not in session.battles:
            raise DemoApiError(404, "demoBattleNotFound", "Battle was not found.")
        battle = self.registry.get(battle_id)
        if battle is None:
            raise DemoApiError(409, "demoBattleUnavailable", "The battle is no longer active.")
        return battle

    def battle_snapshot(self, token: str, battle_id: str) -> dict[str, Any]:
        with self._authorized(token) as session:
            battle = self._owned_battle(token, session, battle_id)
            with battle.lock:
                return self.registry.adapter.envelope(
                    battle, self.registry.adapter.snapshot(battle)
                )

    def submit_command(
        self, token: str, battle_id: str, command: UseSkillCommand
    ) -> dict[str, Any]:
        with self._authorized(token) as session:
            battle = self._owned_battle(token, session, battle_id)
            result = self.registry.adapter.submit(
                battle, command.model_dump(by_alias=True)
            )
            envelope = self.registry.adapter.envelope(battle, result)
            # An idempotent replay may return a cached older revision. Keep
            # the envelope internally consistent with that cached result,
            # matching the established Battle API contract.
            envelope["revision"] = result["revision"]
            return envelope

    def preview(
        self, token: str, battle_id: str, request: BattlePreviewRequest
    ) -> dict[str, Any]:
        with self._authorized(token) as session:
            battle = self._owned_battle(token, session, battle_id)
            try:
                preview = self.registry.adapter.preview(
                    battle, request.model_dump(by_alias=True)
                )
            except BattleAdapterError as exc:
                raise DemoApiError(409, exc.code, exc.message) from exc
            return self.registry.adapter.envelope(battle, preview)

    def complete_battle(self, token: str, battle_id: str) -> dict[str, Any]:
        with self._authorized(token) as session:
            previous = session.settlements.get(battle_id)
            if previous is not None:
                return {**previous, "alreadyCommitted": True}
            battle = self._owned_battle(token, session, battle_id)
            if battle.stage_id is None or battle.stage_battle_index is None:
                raise DemoApiError(
                    409,
                    "battleNotStageScoped",
                    "This battle does not belong to a campaign stage.",
                )
            with battle.lock:
                snapshot = self.registry.adapter.snapshot(battle)
            if snapshot.get("phase") != "ended":
                raise DemoApiError(409, "demoBattleNotEnded", "The battle has not ended.")
            friendly_victory = snapshot.get("outcome") == {
                "kind": "victory", "winningSideId": "friendly"
            }

            stage_id = battle.stage_id
            battle_index = battle.stage_battle_index
            mode = battle.stage_mode or "learner"
            configured_battle = stage_battle(stage_id, battle_index)
            completed = session.completed_modes[(stage_id, mode)]
            already_completed = battle_index in completed
            newly_granted: list[dict[str, Any]] = []
            if friendly_victory and not already_completed:
                completed.add(battle_index)
                if mode == "learner":
                    highest = session.highest_completed[stage_id]
                    if battle_index == highest + 1:
                        session.highest_completed[stage_id] = battle_index
                    reward = configured_battle.reward
                    if reward is not None and reward.reward_id not in session.granted_rewards:
                        session.granted_rewards.add(reward.reward_id)
                        if reward.hero_definition_id is not None:
                            session.unlocked_heroes.add(reward.hero_definition_id)
                        newly_granted.append(reward_dict(reward))

            progression = self._progression(session)
            progression_updated = friendly_victory and not already_completed

            response = {
                "contractVersion": "1.0",
                "battleId": battle_id,
                "alreadyCommitted": friendly_victory and already_completed,
                "progressionUpdated": progression_updated,
                "newlyGrantedRewards": newly_granted,
                "progression": progression,
                "state": self._state(session),
            }
            session.settlements[battle_id] = response
            session.settled_battle_ids.append(battle_id)
            self._release_owned_battle(session, battle_id, keep_receipt=True)
            self._trim_settlement_history(session)
            return response

    def resign_battle(self, token: str, battle_id: str) -> dict[str, Any]:
        with self._authorized(token) as session:
            self._owned_battle(token, session, battle_id)
            self._release_owned_battle(session, battle_id)
            return {
                "contractVersion": "1.0",
                "battleId": battle_id,
                "lifecycleStatus": "abandoned",
                "settlementStatus": "none",
            }

    def create_arena_run(
        self, token: str, squad_definition_ids: list[str]
    ) -> dict[str, Any]:
        with self._authorized(token) as session:
            if len(session.unlocked_heroes) < ARENA_REQUIRED_HERO_COUNT:
                raise DemoApiError(
                    409, "arenaRosterInsufficient", "Arena requires 6 unlocked heroes."
                )
            if (
                len(squad_definition_ids) != ARENA_REQUIRED_HERO_COUNT
                or len(set(squad_definition_ids)) != ARENA_REQUIRED_HERO_COUNT
            ):
                raise DemoApiError(
                    422,
                    "invalidArenaSquad",
                    "Arena squad must contain exactly 6 distinct heroes.",
                )
            if not set(squad_definition_ids).issubset(session.unlocked_heroes):
                raise DemoApiError(
                    409,
                    "arenaSquadHeroLocked",
                    "Arena squad contains an unsupported or locked hero.",
                )
            existing = session.arena_run
            if existing is not None and existing.status == "active":
                if existing.squad_definition_ids == squad_definition_ids:
                    return {"contractVersion": "1.0", **self._arena_state(session)}
                raise DemoApiError(
                    409,
                    "arenaRunAlreadyActive",
                    "Complete the active Arena Run before building another squad.",
                )
            schedule_seed = self._seed_factory() % (2**63)
            nodes = ProgressionStore._generate_arena_nodes(schedule_seed)
            for node in nodes:
                node["completed"] = False
                node["completionBattleId"] = None
            session.arena_run = _DemoArenaRun(
                run_id=f"arena.{uuid.uuid4().hex}",
                squad_definition_ids=list(squad_definition_ids),
                nodes=nodes,
                created_at=datetime.now(UTC).isoformat(),
            )
            return {"contractVersion": "1.0", **self._arena_state(session)}

    def abandon_arena_run(self, token: str, run_id: str) -> dict[str, Any]:
        with self._authorized(token) as session:
            run = session.arena_run
            if run is None or run.run_id != run_id:
                raise DemoApiError(404, "arenaRunNotFound", "The Arena Run was not found.")
            active_id = session.active_battle_id
            if active_id is not None:
                battle = self.registry.get(active_id)
                if battle is not None and battle.arena_run_id == run_id:
                    self._release_owned_battle(session, active_id)
            session.arena_run = None
            return {"contractVersion": "1.0", **self._arena_state(session)}

    def create_arena_battle(
        self,
        token: str,
        run_id: str,
        node_index: int,
        request: DemoCreateArenaBattleRequest,
    ) -> dict[str, Any]:
        with self._authorized(token) as session:
            run = session.arena_run
            if run is None or run.run_id != run_id:
                raise DemoApiError(404, "arenaRunNotFound", "The Arena Run was not found.")
            if run.status != "active":
                raise DemoApiError(409, "arenaRunCompleted", "This Arena Run is complete.")
            if node_index != run.current_node_index:
                raise DemoApiError(
                    409,
                    "arenaNodeOutOfOrder",
                    "Only the current Arena node can be launched.",
                )
            node = run.nodes[node_index - 1]
            size = node["battleSize"]
            if len(request.player_team) != size:
                raise DemoApiError(
                    422,
                    "invalidArenaPlayerTeam",
                    "Player team must contain the node's exact number of heroes.",
                )
            if not set(request.player_team).issubset(set(run.squad_definition_ids)):
                raise DemoApiError(
                    409,
                    "arenaHeroOutsideSquad",
                    "Player team must be selected from the locked Arena squad.",
                )
            if not self._valid_formation(size, request.player_formation):
                raise DemoApiError(
                    422,
                    "invalidArenaPlayerFormation",
                    "Player formation must be valid for the current Arena node.",
                )
            fingerprint = (
                "arena", run_id, node_index, tuple(request.player_team), request.player_formation
            )
            previous = session.attempts.get(request.attempt_id)
            if previous is not None:
                if previous.fingerprint != fingerprint:
                    raise DemoApiError(
                        409,
                        "demoAttemptConflict",
                        "The attempt ID already belongs to different battle settings.",
                    )
                if previous.battle_id in session.settlements:
                    raise DemoApiError(
                        409,
                        "demoAttemptSettled",
                        "Use a fresh attempt ID for the next Demo battle.",
                    )
                return previous.opening_envelope
            self._retire_terminal_non_victory(session)
            if session.active_battle_id is not None:
                raise DemoApiError(
                    409, "demoBattleAlreadyActive", "Finish the active battle first."
                )
            battle_id = f"demo.battle.{uuid.uuid4().hex}"
            envelope = self._create_owned_battle(
                token,
                session,
                battle_id,
                battle_size=size,
                player_team=list(request.player_team),
                enemy_composition_mode="specified",
                enemy_team=list(node["enemyDefinitionIds"]),
                enemy_control_mode="computer",
                player_formation=request.player_formation,
                enemy_formation=node["enemyFormation"],
                fixed_computer_formation=True,
                progression_profile_id=session.session_id,
                arena_run_id=run_id,
                arena_node_index=node_index,
            )
            session.attempts[request.attempt_id] = _Attempt(
                fingerprint=fingerprint, battle_id=battle_id, opening_envelope=envelope
            )
            return envelope

    def complete_arena_battle(self, token: str, battle_id: str) -> dict[str, Any]:
        with self._authorized(token) as session:
            previous = session.settlements.get(battle_id)
            if previous is not None:
                return {**previous, "alreadyCommitted": True}
            battle = self._owned_battle(token, session, battle_id)
            if battle.arena_run_id is None or battle.arena_node_index is None:
                raise DemoApiError(
                    409,
                    "battleNotArenaScoped",
                    "This battle does not belong to an Arena Run.",
                )
            with battle.lock:
                snapshot = self.registry.adapter.snapshot(battle)
            if snapshot.get("phase") != "ended" or snapshot.get("outcome") != {
                "kind": "victory", "winningSideId": "friendly"
            }:
                raise DemoApiError(
                    409,
                    "friendlyVictoryRequired",
                    "Only an authoritative friendly victory can advance Arena.",
                )
            run = session.arena_run
            node_index = battle.arena_node_index
            if run is None or run.run_id != battle.arena_run_id:
                raise DemoApiError(404, "arenaRunNotFound", "The Arena Run was not found.")
            if run.status != "active" or run.current_node_index != node_index:
                raise DemoApiError(
                    409,
                    "arenaNodeOutOfOrder",
                    "Only the current Arena node can advance.",
                )
            node = run.nodes[node_index - 1]
            node["completed"] = True
            node["completionBattleId"] = battle_id
            if node_index == ARENA_NODE_COUNT:
                run.status = "completed"
                run.current_node_index = None
                run.completed_at = datetime.now(UTC).isoformat()
            else:
                run.current_node_index = node_index + 1
            response = {
                "contractVersion": "1.0",
                "battleId": battle_id,
                "alreadyCommitted": False,
                "arena": {"contractVersion": "1.0", **self._arena_state(session)},
            }
            session.settlements[battle_id] = response
            session.settled_battle_ids.append(battle_id)
            self._release_owned_battle(session, battle_id, keep_receipt=True)
            self._trim_settlement_history(session)
            return response

    def _trim_settlement_history(self, session: _DemoSession) -> None:
        while len(session.settled_battle_ids) > self.config.battle_history_capacity:
            expired_battle_id = session.settled_battle_ids.popleft()
            session.settlements.pop(expired_battle_id, None)
            for attempt_id, attempt in tuple(session.attempts.items()):
                if attempt.battle_id == expired_battle_id:
                    session.attempts.pop(attempt_id, None)

    def active_session_count(self) -> int:
        with self._lock:
            self._cleanup_locked(self._clock())
            return len(self._sessions)
