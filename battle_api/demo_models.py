"""Typed transport models for the isolated, disposable Demo API PoC."""

from __future__ import annotations

from typing import Literal

from pydantic import Field, field_validator, model_validator

from .models import FormationId, HeroDefinitionId, StageMode, StrictApiModel


class DemoCreateBattleRequest(StrictApiModel):
    attempt_id: str = Field(
        alias="attemptId",
        min_length=1,
        max_length=128,
        pattern=r"^[A-Za-z0-9._:-]+$",
    )
    player_team: list[HeroDefinitionId] = Field(
        alias="playerTeam", min_length=1, max_length=3
    )
    player_formation: FormationId | None = Field(
        default=None, alias="playerFormation"
    )
    mode: StageMode = "learner"

    @field_validator("player_team")
    @classmethod
    def require_distinct_team(
        cls, value: list[HeroDefinitionId]
    ) -> list[HeroDefinitionId]:
        if len(set(value)) != len(value):
            raise ValueError("playerTeam must contain distinct heroes")
        return value


class DemoCreateArenaRunRequest(StrictApiModel):
    squad_definition_ids: list[HeroDefinitionId] = Field(
        alias="squadDefinitionIds", min_length=6, max_length=6
    )

    @model_validator(mode="after")
    def validate_distinct_squad(self) -> "DemoCreateArenaRunRequest":
        if len(set(self.squad_definition_ids)) != 6:
            raise ValueError("squadDefinitionIds must contain 6 distinct heroes")
        return self


class DemoCreateArenaBattleRequest(StrictApiModel):
    attempt_id: str = Field(
        alias="attemptId",
        min_length=1,
        max_length=128,
        pattern=r"^[A-Za-z0-9._:-]+$",
    )
    player_team: list[HeroDefinitionId] = Field(
        alias="playerTeam", min_length=1, max_length=3
    )
    player_formation: FormationId | None = Field(
        default=None, alias="playerFormation"
    )

    @field_validator("player_team")
    @classmethod
    def require_distinct_team(
        cls, value: list[HeroDefinitionId]
    ) -> list[HeroDefinitionId]:
        if len(set(value)) != len(value):
            raise ValueError("playerTeam must contain distinct heroes")
        return value


class DemoSessionResponse(StrictApiModel):
    contract_version: Literal["demo-poc.1"] = Field(
        default="demo-poc.1", alias="contractVersion"
    )
    session_token: str = Field(alias="sessionToken", min_length=32)
    expires_at: str = Field(alias="expiresAt")
    state: dict


class DemoStateResponse(StrictApiModel):
    contract_version: Literal["demo-poc.1"] = Field(
        default="demo-poc.1", alias="contractVersion"
    )
    expires_at: str = Field(alias="expiresAt")
    state: dict


class DemoCompletionResponse(StrictApiModel):
    contract_version: Literal["1.0"] = Field(
        default="1.0", alias="contractVersion"
    )
    battle_id: str = Field(alias="battleId")
    already_committed: bool = Field(alias="alreadyCommitted")
    progression_updated: bool = Field(alias="progressionUpdated")
    newly_granted_rewards: list[dict] = Field(alias="newlyGrantedRewards")
    progression: dict
    state: dict


class DemoErrorBody(StrictApiModel):
    code: str
    message: str


class DemoErrorResponse(StrictApiModel):
    detail: DemoErrorBody
