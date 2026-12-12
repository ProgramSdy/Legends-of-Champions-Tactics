"""Separate ASGI application for the disposable Demo Edition PoC.

This module does not import ``battle_api.app`` and never opens the Public or
Development progression database.
"""

import asyncio
from contextlib import asynccontextmanager
import os
from typing import Annotated, AsyncIterator

from fastapi import Depends, FastAPI, Header, Path as ApiPath, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .demo_models import (
    DemoCompletionResponse,
    DemoCreateArenaBattleRequest,
    DemoCreateArenaRunRequest,
    DemoCreateBattleRequest,
    DemoErrorResponse,
    DemoSessionResponse,
    DemoStateResponse,
)
from .demo_service import DemoApiError, DemoConfig, DemoService
from .models import (
    ArenaStateResponse,
    ArenaVictoryCommitResponse,
    BattlePreviewRequest,
    FormationDemonstrationResponse,
    HeroRosterResponse,
    PlayerProgressionResponse,
    StructuredStagesResponse,
    UseSkillCommand,
)


def _positive_int(name: str, default: int) -> int:
    raw = os.getenv(name)
    if raw is None:
        return default
    value = int(raw)
    if value <= 0:
        raise ValueError(f"{name} must be positive")
    return value


def demo_config_from_env() -> DemoConfig:
    return DemoConfig(
        allowed_origin=os.getenv("DEMO_API_ALLOWED_ORIGIN") or None,
        session_idle_seconds=_positive_int("DEMO_API_SESSION_IDLE_SECONDS", 1800),
        session_max_seconds=_positive_int("DEMO_API_SESSION_MAX_SECONDS", 7200),
        session_capacity=_positive_int("DEMO_API_SESSION_CAPACITY", 50),
        battle_capacity=_positive_int("DEMO_API_BATTLE_CAPACITY", 20),
        requests_per_minute=_positive_int("DEMO_API_REQUESTS_PER_MINUTE", 240),
        global_requests_per_minute=_positive_int(
            "DEMO_API_GLOBAL_REQUESTS_PER_MINUTE", 1000
        ),
        session_issues_per_minute_per_ip=_positive_int(
            "DEMO_API_SESSION_ISSUES_PER_MINUTE_PER_IP", 10
        ),
        battle_history_capacity=_positive_int("DEMO_API_BATTLE_HISTORY_CAPACITY", 32),
    )


def create_demo_app(
    config: DemoConfig | None = None,
    *,
    service: DemoService | None = None,
) -> FastAPI:
    config = config or demo_config_from_env()
    service = service or DemoService(config)

    @asynccontextmanager
    async def lifespan(_: FastAPI) -> AsyncIterator[None]:
        stop = asyncio.Event()

        async def cleanup_loop() -> None:
            while not stop.is_set():
                try:
                    await asyncio.wait_for(
                        stop.wait(), timeout=config.cleanup_interval_seconds
                    )
                except TimeoutError:
                    await asyncio.to_thread(service.cleanup_expired)

        task = asyncio.create_task(cleanup_loop())
        try:
            yield
        finally:
            stop.set()
            await task
            await asyncio.to_thread(service.cleanup_expired)

    demo = FastAPI(
        title="Legends of Champions Tactics Demo API",
        version="demo-poc.1",
        lifespan=lifespan,
    )
    demo.state.demo_service = service
    demo.add_middleware(
        CORSMiddleware,
        allow_origins=[config.allowed_origin] if config.allowed_origin else [],
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Authorization", "Content-Type"],
    )

    @demo.exception_handler(DemoApiError)
    async def demo_error_handler(_: Request, exc: DemoApiError) -> JSONResponse:
        return JSONResponse(
            status_code=exc.status_code,
            content={"detail": {"code": exc.code, "message": exc.message}},
            headers={"Cache-Control": "no-store"},
        )

    @demo.middleware("http")
    async def no_store(request: Request, call_next):
        response = await call_next(request)
        response.headers["Cache-Control"] = "no-store"
        return response

    def require_origin(request: Request) -> None:
        service.admit_request()
        if config.allowed_origin is None:
            raise DemoApiError(
                503,
                "demoOriginNotConfigured",
                "The Demo API origin is not configured.",
            )
        if request.headers.get("origin") != config.allowed_origin:
            raise DemoApiError(403, "demoOriginInvalid", "Request origin is invalid.")

    def bearer_token(
        authorization: Annotated[str | None, Header()] = None,
    ) -> str:
        scheme, separator, token = (authorization or "").partition(" ")
        if not separator or scheme.lower() != "bearer" or not token.strip():
            raise DemoApiError(401, "demoSessionRequired", "Demo session required.")
        return token.strip()

    @demo.get("/api/demo/v1/health")
    async def health() -> dict[str, str]:
        return {"status": "ok", "contractVersion": "demo-poc.1"}

    @demo.post(
        "/api/demo/v1/sessions",
        response_model=DemoSessionResponse,
        responses={403: {"model": DemoErrorResponse}, 429: {"model": DemoErrorResponse}},
    )
    async def create_session(
        request: Request,
        _: Annotated[None, Depends(require_origin)],
    ) -> dict:
        client_key = request.client.host if request.client is not None else "unknown"
        return await asyncio.to_thread(service.issue_session, client_key)

    @demo.get("/api/demo/v1/state", response_model=DemoStateResponse)
    async def state(
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.state, token)

    @demo.get("/api/demo/v1/progression", response_model=PlayerProgressionResponse)
    async def progression(
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.progression, token)

    @demo.get("/api/demo/v1/stages", response_model=StructuredStagesResponse)
    async def stages(
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.stages, token)

    @demo.get("/api/demo/v1/heroes", response_model=HeroRosterResponse)
    async def heroes(
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.heroes, token)

    @demo.get(
        "/api/demo/v1/manual/formation-demonstration",
        response_model=FormationDemonstrationResponse,
    )
    async def formation_demonstration(
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.formation_demonstration, token)

    @demo.get("/api/demo/v1/arena", response_model=ArenaStateResponse)
    async def arena_state(
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.arena_state, token)

    @demo.post("/api/demo/v1/arena/runs", response_model=ArenaStateResponse)
    async def create_arena_run(
        body: DemoCreateArenaRunRequest,
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(
            service.create_arena_run, token, list(body.squad_definition_ids)
        )

    @demo.post(
        "/api/demo/v1/arena/runs/{run_id}/abandon",
        response_model=ArenaStateResponse,
    )
    async def abandon_arena_run(
        run_id: str,
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.abandon_arena_run, token, run_id)

    @demo.post("/api/demo/v1/arena/runs/{run_id}/nodes/{node_index}/battles")
    async def create_arena_battle(
        run_id: str,
        node_index: Annotated[int, ApiPath(ge=1, le=12)],
        body: DemoCreateArenaBattleRequest,
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(
            service.create_arena_battle, token, run_id, node_index, body
        )

    @demo.post("/api/demo/v1/stages/{stage_id}/battles/{battle_index}")
    async def create_stage_battle(
        stage_id: str,
        battle_index: Annotated[int, ApiPath(ge=1, le=9)],
        body: DemoCreateBattleRequest,
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(
            service.create_stage_battle, token, stage_id, battle_index, body
        )

    @demo.get("/api/demo/v1/battles/{battle_id}")
    async def battle_snapshot(
        battle_id: str,
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.battle_snapshot, token, battle_id)

    @demo.post("/api/demo/v1/battles/{battle_id}/commands")
    async def submit_command(
        battle_id: str,
        body: UseSkillCommand,
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.submit_command, token, battle_id, body)

    @demo.post("/api/demo/v1/battles/{battle_id}/preview")
    async def preview(
        battle_id: str,
        body: BattlePreviewRequest,
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.preview, token, battle_id, body)

    @demo.post("/api/demo/v1/battles/{battle_id}/resign")
    async def resign_battle(
        battle_id: str,
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.resign_battle, token, battle_id)

    @demo.post(
        "/api/demo/v1/battles/{battle_id}/completion",
        response_model=DemoCompletionResponse,
    )
    async def complete_battle(
        battle_id: str,
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.complete_battle, token, battle_id)

    @demo.post(
        "/api/demo/v1/arena/battles/{battle_id}/completion",
        response_model=ArenaVictoryCommitResponse,
    )
    async def complete_arena_battle(
        battle_id: str,
        _: Annotated[None, Depends(require_origin)],
        token: Annotated[str, Depends(bearer_token)],
    ) -> dict:
        return await asyncio.to_thread(service.complete_arena_battle, token, battle_id)

    return demo


app = create_demo_app()
