"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { resolveEnabledStage } from "@/components/stages/stage-config";
import type {
  StructuredStageBattleDefinition,
  StructuredStageDefinition,
} from "@/components/stages/structured-stage-config";
import type {
  BattleCreateConfiguration,
  BattleFormationId,
  BattleSize,
  DuoFormationId,
  EnemyCompositionMode,
  EnemyControlMode,
  HeroDefinitionSummary,
  StructuredBattleCreateConfiguration,
  StructuredBattleMode,
  StructuredStageModeProgress,
  TrioFormationId,
} from "@/lib/battle/types";
import { AssetImage } from "./AssetImage";
import { useTemporaryTeamConfiguration } from "@/components/session/TemporaryTeamConfigurationContext";

interface TeamBuilderBaseProps {
  roster: HeroDefinitionSummary[];
  availableDefinitionIds?: readonly string[];
}

interface ArenaTeamBuilderProps extends TeamBuilderBaseProps {
  mode?: "arena";
  selectedStageId?: string;
  onStart: (configuration: BattleCreateConfiguration) => void;
}

interface DebugTeamBuilderProps extends TeamBuilderBaseProps {
  mode: "debug";
  onStart: (configuration: BattleCreateConfiguration) => void;
}

interface StructuredTeamBuilderProps extends TeamBuilderBaseProps {
  mode: "structured";
  stage: StructuredStageDefinition;
  battle: StructuredStageBattleDefinition;
  highestCompletedBattle?: number;
  highestUnlockedBattle?: number;
  battleMode?: StructuredBattleMode;
  modeProgress?: Record<StructuredBattleMode, StructuredStageModeProgress>;
  onBattleModeChange?: (mode: StructuredBattleMode) => void;
  onSelectBattle?: (battleIndex: number) => void;
  onStart: (configuration: StructuredBattleCreateConfiguration) => void;
}

interface ArenaRunTeamBuilderProps extends TeamBuilderBaseProps {
  mode: "arena-run";
  node: {
    nodeIndex: number;
    battleSize: BattleSize;
    enemyFormation: BattleFormationId | null;
    enemyDefinitionIds: string[];
  };
  squadDefinitionIds: readonly string[];
  arenaProgress: ReadonlyArray<{
    nodeIndex: number;
    battleSize: BattleSize;
    completed: boolean;
    current: boolean;
  }>;
  onStart: (configuration: StructuredBattleCreateConfiguration) => void;
  onGiveUpCurrentRun: () => void;
}

export type TeamBuilderProps = ArenaTeamBuilderProps | DebugTeamBuilderProps | StructuredTeamBuilderProps | ArenaRunTeamBuilderProps;

type StagePreviewStyle = CSSProperties & {
  "--stage-preview-scale": number;
  "--stage-preview-offset-x": string;
  "--stage-preview-offset-y": string;
};

const FIXED_SLOT_INDICES = [0, 1, 2] as const;
const MATRIX_PAGE_SIZE = 6;
const DEFAULT_STRUCTURED_MODE_PROGRESS: Record<StructuredBattleMode, StructuredStageModeProgress> = {
  learner: { available: true, completed: false, completedBattleIndices: [] },
  tactics: { available: false, completed: false, completedBattleIndices: [] },
};
type FormationChoice<T extends BattleFormationId> = { id: T; name: string; positions: string };

const DUO_FORMATIONS: ReadonlyArray<FormationChoice<DuoFormationId>> = [
  { id: "front-rear", name: "Front and Rear", positions: "Hero 1 Front · Hero 2 Rear" },
  { id: "side-by-side", name: "Side by Side", positions: "Hero 1 Front · Hero 2 Front" },
];

const TRIO_FORMATIONS: ReadonlyArray<FormationChoice<TrioFormationId>> = [
  { id: "one-front-two-rear", name: "One Front, Two Rear", positions: "Hero 1 Front · Hero 2 Rear · Hero 3 Rear" },
  { id: "two-front-one-rear", name: "Two Front, One Rear", positions: "Hero 1 Front · Hero 2 Front · Hero 3 Rear" },
  { id: "all-front", name: "All Front", positions: "Hero 1 Front · Hero 2 Front · Hero 3 Front" },
];

function professionLabel(hero: HeroDefinitionSummary) {
  return `${hero.faculty} · ${hero.specialization}`;
}

function StructuredModeIcon({ mode }: { mode: StructuredBattleMode }) {
  return mode === "learner" ? (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M3.5 5.5c3.2-1 5.8-.6 8.5 1.2v12c-2.7-1.8-5.3-2.2-8.5-1.2zM20.5 5.5c-3.2-1-5.8-.6-8.5 1.2v12c2.7-1.8 5.3-2.2 8.5-1.2z" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="m5 4 15 15M19 4 4 19M4 4l3 1-2 2zm16 0-3 1 2 2zM3 20l4-1-2-2zm18 0-4-1 2-2z" />
    </svg>
  );
}

function portraitRequest(hero: HeroDefinitionSummary) {
  return {
    kind: "portrait" as const,
    key: hero.definitionId,
    className: hero.faculty,
    name: `${hero.faculty} ${hero.specialization}`,
  };
}

function nextEmptySlotAfter(team: readonly string[], filledSlot: number, size: BattleSize) {
  for (let offset = 1; offset < size; offset += 1) {
    const candidate = (filledSlot + offset) % size;
    if (!team[candidate]) return candidate;
  }
  return null;
}

function FormationSelector<T extends BattleFormationId>({
  side,
  choices,
  value,
  onChange,
}: {
  side: "friendly" | "enemy";
  choices: ReadonlyArray<FormationChoice<T>>;
  value: T;
  onChange: (formation: T) => void;
}) {
  const sideLabel = side === "friendly" ? "Your" : "Enemy";
  return (
    <fieldset className={`formation-selector ${side}`}>
      <legend>{sideLabel} formation</legend>
      <div className={`formation-choices options-${choices.length}`}>
        {choices.map((formation) => (
          <label key={formation.id}>
            <input
              type="radio"
              name={`${side}-formation`}
              value={formation.id}
              checked={value === formation.id}
              onChange={() => onChange(formation.id)}
            />
            <span>
              <strong>{formation.name}</strong>
              <small>{formation.positions}</small>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function ReadOnlyEnemyFormations<T extends BattleFormationId>({
  choices,
  value,
}: {
  choices: ReadonlyArray<FormationChoice<T>>;
  value: T | null;
}) {
  return (
    <fieldset className="formation-selector enemy read-only" data-formation-known={value !== null}>
      <legend>Enemy formation</legend>
      <div
        className={`formation-choices options-${choices.length}`}
        role="list"
        aria-label={value ? "Known enemy formation" : "Possible enemy formations; selection unknown"}
      >
        {choices.map((formation) => {
          const selected = value === formation.id;
          return (
            <div
              key={formation.id}
              className={`formation-readonly-card${selected ? " selected" : ""}`}
              role="listitem"
              aria-current={selected ? "true" : undefined}
              aria-label={`${formation.name}. ${formation.positions}${selected ? ". Selected enemy formation" : ""}`}
            >
              <strong>{formation.name}</strong>
              <small>{formation.positions}</small>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}

function FixedEnemyTeamSlot({
  index,
  enabled,
  hero,
  battleSize,
}: {
  index: number;
  enabled: boolean;
  hero?: HeroDefinitionSummary;
  battleSize: BattleSize;
}) {
  return (
    <article
      className={`enemy-slot-card fixed-enemy-slot${enabled ? "" : " disabled"}`}
      data-enemy-slot={index}
      data-slot-enabled={enabled}
    >
      <div className="builder-hero-media">
        {enabled && hero ? (
          <AssetImage request={portraitRequest(hero)} className="builder-hero-image" />
        ) : (
          <span className="disabled-slot-mark" aria-hidden="true">◇</span>
        )}
      </div>
      <span className="slot-number">HERO {index + 1}</span>
      <strong>{enabled && hero ? hero.faculty : "UNAVAILABLE"}</strong>
      <small className={enabled && hero ? "hero-specialization" : undefined}>{enabled && hero ? hero.specialization : `${battleSize}v${battleSize}`}</small>
    </article>
  );
}

export function TeamBuilder(props: TeamBuilderProps) {
  const { roster } = props;
  const structuredStage = props.mode === "structured" ? props.stage : null;
  const structuredBattle = props.mode === "structured" ? props.battle : props.mode === "arena-run" ? {
    id: `arena-node-${props.node.nodeIndex}`,
    displayOrder: props.node.nodeIndex,
    battleSize: props.node.battleSize,
    enemyDefinitionIds: props.node.enemyDefinitionIds,
    enemyFormation: props.node.enemyFormation,
    playerFormation: null,
    completionReward: null,
  } as StructuredStageBattleDefinition : null;
  // Arena keeps its server-authored node formation for battle creation, but
  // does not reveal a selected enemy formation during Team Builder.
  const displayedEnemyFormation = props.mode === "structured" ? structuredBattle?.enemyFormation ?? null : null;
  const highestCompletedBattle = props.mode === "structured"
    ? (props.highestCompletedBattle ?? 0)
    : 0;
  const highestUnlockedBattle = props.mode === "structured"
    ? (props.highestUnlockedBattle ?? props.battle.displayOrder)
    : 0;
  const selectStructuredBattle = props.mode === "structured" ? props.onSelectBattle : undefined;
  const structuredMode = props.mode === "structured" ? props.battleMode ?? "learner" : "learner";
  const structuredModes = props.mode === "structured"
    ? props.modeProgress ?? DEFAULT_STRUCTURED_MODE_PROGRESS
    : DEFAULT_STRUCTURED_MODE_PROGRESS;
  const structuredModeProgress = props.mode === "structured"
    ? structuredModes[structuredMode]
    : null;
  const selectedStage = resolveEnabledStage(
    structuredStage?.stageId ?? (props.mode === undefined || props.mode === "arena" ? props.selectedStageId : undefined),
  );
  const builderRoster = useMemo(() => {
    const availableIds = new Set(props.availableDefinitionIds ?? roster.map((hero) => hero.definitionId));
    return roster.filter((hero) => availableIds.has(hero.definitionId));
  }, [props.availableDefinitionIds, roster]);
  const initialBattleSize = structuredBattle?.battleSize ?? 1;
  const temporaryTeamKey = props.mode === "structured"
    ? `stage.${props.stage.stageId}.${props.battle.id}.${structuredMode}`
    : props.mode === "arena-run"
      ? `arena.${props.node.nodeIndex}`
      : `free.${selectedStage.id}.${initialBattleSize}`;
  const temporaryTeams = useTemporaryTeamConfiguration(temporaryTeamKey);
  const rememberedTeam = temporaryTeams?.read(temporaryTeamKey);
  const [battleSize, setBattleSize] = useState<BattleSize>(initialBattleSize);
  const [playerTeam, setPlayerTeam] = useState<string[]>(() => rememberedTeam?.playerTeam.length === initialBattleSize
    ? [...rememberedTeam.playerTeam]
    : Array(initialBattleSize).fill(""));
  const [activePlayerSlot, setActivePlayerSlot] = useState(0);
  const [activeEnemySlot, setActiveEnemySlot] = useState(0);
  const [activeTeamSide, setActiveTeamSide] = useState<"player" | "enemy">("player");
  const [enemyCompositionMode, setEnemyCompositionMode] = useState<EnemyCompositionMode>(structuredBattle ? "specified" : "random");
  const [enemyTeam, setEnemyTeam] = useState<string[]>(structuredBattle ? [...structuredBattle.enemyDefinitionIds] : Array(1).fill(""));
  const [enemyControlMode, setEnemyControlMode] = useState<EnemyControlMode>("computer");
  const [playerDuoFormation, setPlayerDuoFormation] = useState<DuoFormationId>(rememberedTeam?.playerDuoFormation ?? "front-rear");
  const [enemyDuoFormation, setEnemyDuoFormation] = useState<DuoFormationId>("front-rear");
  const [playerTrioFormation, setPlayerTrioFormation] = useState<TrioFormationId>(rememberedTeam?.playerTrioFormation ?? "one-front-two-rear");
  const [enemyTrioFormation, setEnemyTrioFormation] = useState<TrioFormationId>("one-front-two-rear");
  const [seedText, setSeedText] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState("All");
  const [matrixPage, setMatrixPage] = useState(0);
  const temporaryTeamKeyRef = useRef(temporaryTeamKey);

  useEffect(() => {
    if (temporaryTeamKeyRef.current !== temporaryTeamKey) {
      temporaryTeamKeyRef.current = temporaryTeamKey;
      const next = temporaryTeams?.read(temporaryTeamKey);
      setPlayerTeam(next?.playerTeam.length === initialBattleSize
        ? [...next.playerTeam]
        : Array(initialBattleSize).fill(""));
      setPlayerDuoFormation(next?.playerDuoFormation ?? "front-rear");
      setPlayerTrioFormation(next?.playerTrioFormation ?? "one-front-two-rear");
      return;
    }
    temporaryTeams?.write(temporaryTeamKey, { playerTeam, playerDuoFormation, playerTrioFormation });
  }, [initialBattleSize, playerDuoFormation, playerTeam, playerTrioFormation, temporaryTeamKey, temporaryTeams]);

  const resize = (team: string[], size: BattleSize) =>
    Array.from({ length: size }, (_, index) => team[index] ?? "");

  const setSize = (size: BattleSize) => {
    setBattleSize(size);
    setPlayerTeam((team) => resize(team, size));
    setEnemyTeam((team) => resize(team, size));
    setActivePlayerSlot((slot) => Math.min(slot, size - 1));
    setActiveEnemySlot((slot) => Math.min(slot, size - 1));
  };

  const parsedSeed = seedText === "" ? undefined : Number(seedText);
  const validation = useMemo(() => {
    if (playerTeam.length !== battleSize || playerTeam.some((id) => !id)) return "Fill every player-team slot.";
    if (new Set(playerTeam).size !== playerTeam.length) return "Choose a different Hero Profession for each player-team slot.";
    if (playerTeam.some((id) => !builderRoster.some((hero) => hero.definitionId === id))) {
      return "Choose every player hero from your available roster.";
    }
    if (enemyCompositionMode === "specified" && (enemyTeam.length !== battleSize || enemyTeam.some((id) => !id))) {
      return "Fill every specified enemy-team slot.";
    }
    if (seedText !== "" && (!Number.isSafeInteger(parsedSeed) || parsedSeed! < 0)) return "Seed must be a non-negative whole number.";
    return null;
  }, [battleSize, builderRoster, enemyCompositionMode, enemyTeam, parsedSeed, playerTeam, seedText]);

  const updateSlot = (team: string[], index: number, value: string) =>
    team.map((current, slot) => slot === index ? value : current);

  const assignMatrixHero = (definitionId: string) => {
    if (activeTeamSide === "player") {
      const filledSlot = activePlayerSlot;
      if (playerTeam.some((assignedId, index) => assignedId === definitionId && index !== filledSlot)) return;
      const wasEmpty = !playerTeam[filledSlot];
      const nextTeam = updateSlot(playerTeam, filledSlot, definitionId);
      setPlayerTeam(nextTeam);
      if (wasEmpty) {
        setActivePlayerSlot(nextEmptySlotAfter(nextTeam, filledSlot, battleSize) ?? filledSlot);
      }
      return;
    }

    const filledSlot = activeEnemySlot;
    const wasEmpty = !enemyTeam[filledSlot];
    const nextTeam = updateSlot(enemyTeam, filledSlot, definitionId);
    setEnemyTeam(nextTeam);
    if (wasEmpty) {
      setActiveEnemySlot(nextEmptySlotAfter(nextTeam, filledSlot, battleSize) ?? filledSlot);
    }
  };

  const launch = () => {
    if (validation) return;
    if (props.mode === "structured" || props.mode === "arena-run") {
      const structuredConfiguration = {
        ...(props.mode === "structured" ? { mode: props.battleMode ?? "learner" } : {}),
        playerTeam,
        ...(battleSize === 2 ? { playerFormation: playerDuoFormation } : {}),
        ...(battleSize === 3 ? { playerFormation: playerTrioFormation } : {}),
      };
      props.onStart(structuredConfiguration);
      return;
    }
    const arenaConfiguration = {
      playerTeam,
      enemyCompositionMode,
      ...(enemyCompositionMode === "specified" ? { enemyTeam } : {}),
      ...(parsedSeed === undefined ? {} : { seed: parsedSeed }),
    };
    if (battleSize === 2) {
      if (enemyControlMode === "player") {
        props.onStart({ ...arenaConfiguration, battleSize: 2, enemyControlMode, playerFormation: playerDuoFormation, enemyFormation: enemyDuoFormation });
      } else {
        props.onStart({ ...arenaConfiguration, battleSize: 2, enemyControlMode, playerFormation: playerDuoFormation });
      }
      return;
    }
    if (battleSize === 3) {
      if (enemyControlMode === "player") {
        props.onStart({ ...arenaConfiguration, battleSize: 3, enemyControlMode, playerFormation: playerTrioFormation, enemyFormation: enemyTrioFormation });
      } else {
        props.onStart({ ...arenaConfiguration, battleSize: 3, enemyControlMode, playerFormation: playerTrioFormation });
      }
      return;
    }
    props.onStart({ ...arenaConfiguration, battleSize: 1, enemyControlMode });
  };

  const stagePosition = `${selectedStage.previewFocus.xPercent}% ${selectedStage.previewFocus.yPercent}%`;
  const stagePreviewStyle: StagePreviewStyle = {
    "--stage-preview-scale": selectedStage.previewFocus.scale,
    "--stage-preview-offset-x": `${selectedStage.previewFocus.offsetXPercent}%`,
    "--stage-preview-offset-y": `${selectedStage.previewFocus.offsetYPercent}%`,
  };
  const activeHeroId = activeTeamSide === "player"
    ? playerTeam[activePlayerSlot] ?? ""
    : enemyTeam[activeEnemySlot] ?? "";
  const faculties = useMemo(
    () => Array.from(new Set(builderRoster.map((hero) => hero.faculty))),
    [builderRoster],
  );
  const filteredRoster = useMemo(
    () => selectedFaculty === "All"
      ? builderRoster
      : builderRoster.filter((hero) => hero.faculty === selectedFaculty),
    [builderRoster, selectedFaculty],
  );
  const matrixPageCount = Math.max(1, Math.ceil(filteredRoster.length / MATRIX_PAGE_SIZE));
  const visibleMatrixHeroes = filteredRoster.slice(
    matrixPage * MATRIX_PAGE_SIZE,
    (matrixPage + 1) * MATRIX_PAGE_SIZE,
  );

  const selectFaculty = (faculty: string) => {
    setSelectedFaculty(faculty);
    setMatrixPage(0);
  };

  return (
    <main className="team-builder" tabIndex={0} aria-label="Team Builder scroll area">
      <Link className="builder-back" href="/stages">← <span>BACK TO STAGE MAP</span></Link>
      <header className="builder-title">
        <span className="builder-crest" aria-hidden="true">L</span>
        <div>
          <p>{props.mode === "debug" ? "SAVE-INDEPENDENT FULL ROSTER" : props.mode === "arena-run" ? "LOCKED ARENA SQUAD" : "LEGENDS OF CHAMPIONS TACTICS"}</p>
          <h1>{props.mode === "debug" ? "Engineering Test & Debugging" : "Team Builder"}</h1>
        </div>
      </header>

      <section className="current-stage" aria-labelledby="current-stage-heading">
        <div className="current-stage-copy">
          <small>{props.mode === "debug" ? "TEST ENVIRONMENT" : props.mode === "arena-run" ? "CURRENT ARENA NODE" : "CURRENT STAGE"}</small>
          <h2 id="current-stage-heading">{props.mode === "debug" ? "Free-form Battle Lab" : props.mode === "arena-run" ? `Battle ${structuredBattle?.displayOrder} · ${structuredBattle?.battleSize}v${structuredBattle?.battleSize}` : selectedStage.displayName}</h2>
          <span>{props.mode === "debug"
            ? "No save data, progression, or rewards"
            : props.mode === "arena-run"
            ? "Choose from your locked six-hero squad"
            : structuredBattle
            ? `Battle ${structuredBattle.displayOrder} of ${structuredStage?.battles.length}`
            : "Valley of Champions"}</span>
        </div>
        <div className="current-stage-media">
          <Image
            className="current-stage-map"
            src="/game-images/Stage_Map/valley_of_champions.png"
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 1100px) 100vw, 48vw"
            style={{ objectPosition: stagePosition, ...stagePreviewStyle }}
            unoptimized
          />
        </div>
      </section>

      {props.mode === "arena-run" ? (
        <nav className="arena-run-steps" aria-label="Arena Run battle progression">
          {props.arenaProgress.map((node) => (
            <span
              key={node.nodeIndex}
              className={`${node.completed ? "completed" : ""}${node.current ? " current" : ""}`}
              aria-current={node.current ? "step" : undefined}
              data-node-index={node.nodeIndex}
            >
              <strong>{node.nodeIndex}</strong>
              <em>{node.completed ? "Victory" : node.current ? "Current" : "Locked"}</em>
            </span>
          ))}
        </nav>
      ) : null}

      {structuredBattle && structuredStage ? (
        <>
          <section className="structured-battle-summary" aria-labelledby="structured-battle-heading">
            <div>
              <small>STRUCTURED TRAINING</small>
              <h2 id="structured-battle-heading">Battle {structuredBattle.displayOrder}</h2>
              <p>Battle {structuredBattle.displayOrder} of {structuredStage.battles.length}</p>
            </div>
            <strong>{structuredBattle.battleSize}v{structuredBattle.battleSize}</strong>
            <span>
              {structuredBattle.enemyFormation
                ? `Fixed enemy ${structuredBattle.enemyFormation.replaceAll("-", " ")} formation`
                : "Predefined enemy team"}
            </span>
            {structuredMode === "learner" ? (
              <p className="structured-reward-context">
                {structuredBattle.completionReward
                  ? `${highestCompletedBattle >= structuredBattle.displayOrder ? "Earned" : "Victory reward"}: ${structuredBattle.completionReward.notificationMessage}`
                  : "Victory advances training; no reward for this battle."}
              </p>
            ) : null}
          </section>
          <nav className="structured-battle-steps" aria-label={`${structuredStage.displayName} battle progression`}>
            {structuredStage.battles.map((battle, index) => {
              const locked = structuredMode === "learner"
                ? battle.displayOrder > highestUnlockedBattle
                : !structuredModeProgress?.available;
              const completed = props.mode === "structured" && props.modeProgress
                ? structuredModeProgress?.completedBattleIndices.includes(battle.displayOrder) ?? false
                : battle.displayOrder <= highestCompletedBattle;
              const current = battle.id === structuredBattle.id;
              return (
                <button
                  key={battle.id}
                  type="button"
                  className={`${completed ? "completed" : ""}${current ? " current" : ""}`}
                  aria-current={current ? "step" : undefined}
                  aria-label={`Battle ${battle.displayOrder}${locked ? ", locked" : completed ? ", completed" : ", available"}`}
                  disabled={locked || !selectStructuredBattle}
                  onClick={() => selectStructuredBattle?.(index)}
                >
                  <strong>{battle.displayOrder}</strong>
                  <small>{locked ? "Locked" : completed ? "Complete" : "Available"}</small>
                </button>
              );
            })}
          </nav>
        </>
      ) : props.mode === "arena-run" ? null : <section className="builder-options" aria-labelledby="battle-rules-heading">
        <h2 id="battle-rules-heading">Battle rules</h2>
        <fieldset>
          <legend>Battle size</legend>
          <div className="choice-row">
            {([1, 2, 3] as const).map((size) => (
              <label key={size}><input type="radio" name="battle-size" checked={battleSize === size} onChange={() => setSize(size)} /><span>{size}v{size}</span></label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Enemy composition</legend>
          <div className="choice-row">
            {(["random", "specified"] as const).map((mode) => (
              <label key={mode}><input type="radio" name="enemy-composition" checked={enemyCompositionMode === mode} onChange={() => {
                setEnemyCompositionMode(mode);
                if (mode === "random" && activeTeamSide === "enemy") setActiveTeamSide("player");
              }} /><span>{mode === "random" ? "Random" : "Choose team"}</span></label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Enemy control</legend>
          <div className="choice-row">
            {(["computer", "player"] as const).map((mode) => (
              <label key={mode}><input type="radio" name="enemy-control" checked={enemyControlMode === mode} onChange={() => setEnemyControlMode(mode)} /><span>{mode === "computer" ? "Computer" : "Player"}</span></label>
            ))}
          </div>
        </fieldset>
        <label className="seed-field" htmlFor="battle-seed"><span>Seed <small>optional</small></span><input id="battle-seed" inputMode="numeric" value={seedText} onChange={(event) => setSeedText(event.target.value)} placeholder="Random" /></label>
      </section>}

      <section className="team-composer friendly" aria-labelledby="player-team-heading">
        <header><div><small>PLAYER CONTROLLED</small><h2 id="player-team-heading">Your Team</h2></div><strong>{battleSize} HERO{battleSize > 1 ? "ES" : ""}</strong></header>
        {battleSize === 2
          ? <FormationSelector side="friendly" choices={DUO_FORMATIONS} value={playerDuoFormation} onChange={setPlayerDuoFormation} />
          : battleSize === 3
            ? <FormationSelector side="friendly" choices={TRIO_FORMATIONS} value={playerTrioFormation} onChange={setPlayerTrioFormation} />
            : null}
        <div className="visual-team-slots player-slots" data-fixed-slot-count="3">
          {FIXED_SLOT_INDICES.map((index) => {
            const enabled = index < battleSize;
            const hero = enabled ? builderRoster.find((candidate) => candidate.definitionId === playerTeam[index]) : undefined;
            const active = enabled && index === activePlayerSlot;
            return (
              <button
                key={`player-${index}`}
                type="button"
                className={`player-slot-card${active ? " active" : ""}`}
                data-player-slot={index}
                data-slot-enabled={enabled}
                aria-label={enabled && hero
                  ? `Your Hero ${index + 1}: ${professionLabel(hero)}`
                  : enabled
                    ? `Select your Hero ${index + 1}`
                    : `Hero ${index + 1}: unavailable for ${battleSize}v${battleSize}`}
                aria-pressed={active}
                disabled={!enabled}
                onClick={() => { setActivePlayerSlot(index); setActiveTeamSide("player"); }}
              >
                <span className="builder-hero-media">
                  {enabled && hero ? (
                    <AssetImage request={portraitRequest(hero)} className="builder-hero-image" />
                  ) : (
                    <span className="empty-slot-prompt">SELECT YOUR HERO</span>
                  )}
                </span>
                <span className="slot-number">HERO {index + 1}</span>
                <strong>{hero?.faculty ?? (enabled ? "SELECT HERO" : "UNAVAILABLE")}</strong>
                <small className={hero ? "hero-specialization" : undefined}>{hero?.specialization ?? (enabled ? "MATRIX ASSIGNMENT" : `${battleSize}v${battleSize}`)}</small>
              </button>
            );
          })}
        </div>
      </section>

      <section className="team-composer enemy" aria-labelledby="enemy-team-heading">
        <header><div><small>{enemyControlMode === "computer" ? "ENGINE CONTROLLED" : "PLAYER CONTROLLED"}</small><h2 id="enemy-team-heading">Enemy Team</h2></div><strong>{enemyCompositionMode === "random" ? "RANDOM" : `${battleSize} HERO${battleSize > 1 ? "ES" : ""}`}</strong></header>
        {battleSize === 2
          ? !structuredBattle && enemyControlMode === "player"
            ? <FormationSelector side="enemy" choices={DUO_FORMATIONS} value={enemyDuoFormation} onChange={setEnemyDuoFormation} />
            : <ReadOnlyEnemyFormations choices={DUO_FORMATIONS} value={displayedEnemyFormation as DuoFormationId | null} />
          : battleSize === 3
            ? !structuredBattle && enemyControlMode === "player"
              ? <FormationSelector side="enemy" choices={TRIO_FORMATIONS} value={enemyTrioFormation} onChange={setEnemyTrioFormation} />
              : <ReadOnlyEnemyFormations choices={TRIO_FORMATIONS} value={displayedEnemyFormation as TrioFormationId | null} />
            : null}
        {structuredBattle
          ? <div
              className="enemy-slot-list fixed-enemy-team"
              data-fixed-slot-count="3"
              aria-label={`Predefined enemy team: ${structuredBattle.enemyDefinitionIds.map((definitionId) => {
                const hero = roster.find((candidate) => candidate.definitionId === definitionId);
                return hero ? professionLabel(hero) : definitionId;
              }).join(", ")}`}
            >
              {FIXED_SLOT_INDICES.map((index) => (
                <FixedEnemyTeamSlot
                  key={`fixed-enemy-${index}`}
                  index={index}
                  enabled={index < structuredBattle.battleSize}
                  hero={index < structuredBattle.battleSize
                    ? roster.find((candidate) => candidate.definitionId === structuredBattle.enemyDefinitionIds[index])
                    : undefined}
                  battleSize={structuredBattle.battleSize}
                />
              ))}
            </div>
          : enemyCompositionMode === "random"
          ? <div className="random-team-note" aria-label="Enemy composition: Python-selected random team"><div className="enemy-slot-list random-enemy-slots" data-fixed-slot-count="3">{FIXED_SLOT_INDICES.map((index) => { const enabled = index < battleSize; return <article className={`enemy-slot-card random-slot${enabled ? "" : " disabled"}`} data-enemy-slot={index} data-slot-enabled={enabled} key={index}><div className="builder-hero-media"><span className="disabled-slot-mark" aria-hidden="true">{enabled ? "?" : "◇"}</span></div><span className="slot-number">HERO {index + 1}</span><strong>{enabled ? "RANDOM" : "UNAVAILABLE"}</strong><small>{enabled ? "PYTHON SELECTED" : `${battleSize}v${battleSize}`}</small></article>; })}</div></div>
          : <div className="enemy-slot-list" data-fixed-slot-count="3">{FIXED_SLOT_INDICES.map((index) => {
            const enabled = index < battleSize;
            const hero = enabled ? roster.find((candidate) => candidate.definitionId === enemyTeam[index]) : undefined;
            const active = enabled && activeTeamSide === "enemy" && index === activeEnemySlot;
            return <button
              key={`enemy-${index}`}
              type="button"
              className={`enemy-slot-card selectable-enemy-slot${active ? " active" : ""}${enabled ? "" : " disabled"}`}
              data-enemy-slot={index}
              data-slot-enabled={enabled}
              aria-label={enabled && hero
                ? `Enemy Hero ${index + 1}: ${professionLabel(hero)}`
                : enabled
                  ? `Select enemy Hero ${index + 1}`
                  : `Hero ${index + 1}: unavailable for ${battleSize}v${battleSize}`}
              aria-pressed={active}
              disabled={!enabled}
              onClick={() => { setActiveEnemySlot(index); setActiveTeamSide("enemy"); }}
            >
              <span className="builder-hero-media">
                {hero ? <AssetImage request={portraitRequest(hero)} className="builder-hero-image" /> : <span className="empty-slot-prompt">SELECT ENEMY HERO</span>}
              </span>
              <span className="slot-number">HERO {index + 1}</span>
              <strong>{hero?.faculty ?? (enabled ? "SELECT HERO" : "UNAVAILABLE")}</strong>
              <small className={hero ? "hero-specialization" : undefined}>{hero?.specialization ?? (enabled ? "MATRIX ASSIGNMENT" : `${battleSize}v${battleSize}`)}</small>
            </button>;
          })}</div>}
      </section>

      <section className="hero-roster hero-selection-matrix" aria-labelledby="roster-heading">
        <header><div><small id="roster-heading">SELECT {activeTeamSide === "enemy" ? "ENEMY " : ""}HERO {(activeTeamSide === "player" ? activePlayerSlot : activeEnemySlot) + 1}</small></div><span>TOTAL HERO: {builderRoster.length}</span></header>
        <div className="matrix-toolbar">
          <div className="faculty-filter" role="group" aria-label="Filter heroes by faculty">
            {["All", ...faculties].map((faculty) => (
              <button
                key={faculty}
                type="button"
                data-faculty-filter={faculty}
                aria-pressed={selectedFaculty === faculty}
                onClick={() => selectFaculty(faculty)}
              >
                {faculty}
              </button>
            ))}
          </div>
          <div className="matrix-navigation">
            <button type="button" aria-label="Previous heroes" disabled={matrixPage === 0} onClick={() => setMatrixPage((page) => page - 1)}>←</button>
            <span className="matrix-page-status" aria-live="polite">{matrixPage + 1} / {matrixPageCount}</span>
            <button type="button" aria-label="Next heroes" disabled={matrixPage >= matrixPageCount - 1} onClick={() => setMatrixPage((page) => page + 1)}>→</button>
          </div>
        </div>
        <div className="hero-matrix-grid">
          {visibleMatrixHeroes.map((hero) => {
            const assigned = hero.definitionId === activeHeroId;
            const reservedByAnotherPlayerSlot = activeTeamSide === "player"
              && playerTeam.some((definitionId, index) => definitionId === hero.definitionId && index !== activePlayerSlot);
            const assignmentLabel = `Assign ${professionLabel(hero)} to ${activeTeamSide === "player" ? "your" : "enemy"} Hero ${(activeTeamSide === "player" ? activePlayerSlot : activeEnemySlot) + 1}`;
            return (
              <button
                key={hero.definitionId}
                type="button"
                className={`matrix-hero-card${assigned ? " assigned" : ""}${reservedByAnotherPlayerSlot ? " reserved" : ""}`}
                data-hero-id={hero.definitionId}
                aria-label={reservedByAnotherPlayerSlot ? `${assignmentLabel}, already selected in another player slot` : assignmentLabel}
                aria-pressed={assigned}
                aria-disabled={reservedByAnotherPlayerSlot}
                onClick={() => assignMatrixHero(hero.definitionId)}
              >
                <span className="builder-hero-media">
                  <AssetImage request={portraitRequest(hero)} className="builder-hero-image" />
                </span>
                <strong>{hero.faculty}</strong>
                <small className="hero-specialization">{hero.specialization}</small>
                {assigned ? <span className="matrix-assigned" aria-hidden="true">✓</span> : null}
              </button>
            );
          })}
        </div>
      </section>

      <footer className="builder-footer">
        {props.mode === "arena-run" ? <button type="button" className="arena-give-up" onClick={props.onGiveUpCurrentRun}>GIVE UP CURRENT RUN</button> : null}
        {props.mode === "structured" ? (
          <fieldset className="structured-mode-selector">
            <legend className="sr-only">Training mode</legend>
            <label>
              <input
                type="radio"
                name="structured-battle-mode"
                value="learner"
                checked={(props.battleMode ?? "learner") === "learner"}
                onChange={() => props.onBattleModeChange?.("learner")}
              />
              <span><StructuredModeIcon mode="learner" /> Learner</span>
            </label>
            <label className={!structuredModes.tactics.available ? "locked" : undefined}>
              <input
                type="radio"
                name="structured-battle-mode"
                value="tactics"
                checked={props.battleMode === "tactics"}
                disabled={!structuredModes.tactics.available}
                onChange={() => props.onBattleModeChange?.("tactics")}
              />
              <span>
                <StructuredModeIcon mode="tactics" /> Tactics
                {!structuredModes.tactics.available ? <><i aria-hidden="true">🔒</i><span className="sr-only"> Locked</span></> : null}
              </span>
            </label>
          </fieldset>
        ) : null}
        <p className={validation ? "validation-error" : ""} aria-live="polite">{validation ?? `${battleSize}v${battleSize} configuration ready.`}</p>
        <button type="button" onClick={launch} disabled={Boolean(validation)}>ENTER BATTLE</button>
      </footer>
    </main>
  );
}
