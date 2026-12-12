"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { createPortal } from "react-dom";
import { ManualDialog } from "@/components/manual/ManualDialog";
import { usePresentationQueue } from "@/lib/battle/usePresentationQueue";
import type { BattleAuthorityState, BattleEvent, BattleEventType, BattleOutcome, BattlePreviewSelf, BattlePreviewTarget, BattleProvider, CombatantState, LegalAction, PresentationScript, SideId } from "@/lib/battle/types";
import { AssetImage } from "./AssetImage";
import { HeroCard, Meter } from "./HeroCard";
import { HeroStatsDialog } from "./HeroStatsDialog";
import {
  NoFourthSkillCard,
  PresentationOnlyPassiveCard,
  SkillCard,
  type PresentationOnlyPassiveSkillId,
} from "./SkillCard";
import { formationFor, getBattleFormat } from "@/lib/battle/formations";
import { BATTLE_BACKGROUND, BATTLE_BACKGROUND_DIMENSIONS } from "@/lib/battle/battleBackgrounds";
import { battleSceneRate, BATTLE_SCENE_REFERENCE, type SceneDimensions } from "@/lib/battle/sceneScale";
import { heroFigureScaleFor, statusRegistry } from "@/lib/battle/assets";
import { useBattlePresentationConfig } from "@/lib/battle/presentationConfig";
import { isAuditedPreviewSkill, useBattlePreview } from "@/lib/battle/useBattlePreview";
import { useBattleAudio } from "@/lib/audio/battleAudio";
import { ViewportBoundOverlay } from "./ViewportBoundOverlay";
import { useTemporaryProgressFullGameUrl } from "@/components/session/ProgressPersistenceContext";

const logGlyph: Record<BattleEventType, string> = {
  battleStarted: "◆", roundStarted: "◎", turnStarted: "▶", skillStarted: "✦",
  characterMoved: "➜", projectileLaunched: "◌", damageApplied: "✕", damagePrevented: "⬡",
  healingApplied: "+", statusApplied: "◇", statusRemoved: "○", attackEvaded: "↝",
  characterSummoned: "♟", characterDefeated: "☠", turnEnded: "■", battleEnded: "★",
  battleLog: "›",
};

function useBattleInactivityWarning(provider: BattleProvider) {
  const [authority, setAuthority] = useState<BattleAuthorityState | null>(() => provider.getAuthority?.() ?? null);
  const [warning, setWarning] = useState<string | null>(null);
  const clockRef = useRef({ deadline: "", remainingAtSync: 0, syncedAt: 0 });
  const warnedRef = useRef(new Set<string>());

  useEffect(() => provider.subscribeAuthority?.((next) => {
    setAuthority(next);
    if (!next || next.lifecycleStatus !== "active") {
      setWarning(null);
      return;
    }
    const serverNow = Date.parse(next.serverNow);
    const expiresAt = Date.parse(next.expiresAt);
    if (!Number.isFinite(serverNow) || !Number.isFinite(expiresAt)) return;
    const deadlineChanged = clockRef.current.deadline !== next.expiresAt;
    clockRef.current = {
      deadline: next.expiresAt,
      remainingAtSync: Math.max(0, expiresAt - serverNow),
      syncedAt: Date.now(),
    };
    // Preview and command envelopes may update serverNow repeatedly while the
    // authoritative deadline is unchanged. Preserve an already-issued warning
    // for that deadline; otherwise the once-only guard would suppress it after
    // the next harmless envelope refresh.
    if (deadlineChanged) setWarning(null);
  }) ?? (() => {}), [provider]);

  useEffect(() => {
    if (!authority || authority.lifecycleStatus !== "active") return;
    const tick = () => {
      const clock = clockRef.current;
      if (!clock.deadline) return;
      const remaining = Math.max(0, clock.remainingAtSync - (Date.now() - clock.syncedAt));
      const threshold = remaining <= 60_000 ? 1 : remaining <= 300_000 ? 5 : null;
      if (threshold === null) return;
      const key = `${clock.deadline}.${threshold}`;
      if (warnedRef.current.has(key)) return;
      warnedRef.current.add(key);
      setWarning(threshold === 1
        ? "Battle expires after one more minute without an accepted action."
        : "Battle expires after five more minutes without an accepted action.");
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [authority]);

  return warning;
}

function createCommandId(): string {
  const cryptoApi = globalThis.crypto;
  if (typeof cryptoApi?.randomUUID === "function") {
    return `cmd.${cryptoApi.randomUUID()}`;
  }
  const bytes = new Uint8Array(16);
  if (typeof cryptoApi?.getRandomValues === "function") {
    cryptoApi.getRandomValues(bytes);
  } else {
    const timestamp = Date.now();
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = Math.floor(Math.random() * 256);
    }
    for (let index = 0; index < 6; index += 1) {
      bytes[bytes.length - 1 - index] ^= Math.floor(timestamp / (256 ** index)) & 0xff;
    }
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (value) => value.toString(16).padStart(2, "0")).join("");
  return `cmd.${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function TeamPanel({ side, heroes, activeId, highlightedTargetIds, onViewStats }: { side: "friendly" | "enemy"; heroes: Array<CombatantState | null>; activeId: string | null; highlightedTargetIds: readonly string[]; onViewStats: (hero: CombatantState, trigger: HTMLButtonElement) => void }) {
  return (
    <aside className={`team-panel ${side}`} aria-label={`${side === "friendly" ? "Your" : "Enemy"} team`}>
      <header><span>{side === "friendly" ? "◈" : "◆"}</span>{side === "friendly" ? "YOUR TEAM" : "ENEMY TEAM"}<small>{heroes.filter(Boolean).length}/3</small></header>
      <div className="team-cards">
        {heroes.map((hero, index) => hero ? <HeroCard key={hero.id} hero={hero} active={hero.id === activeId} targetHighlighted={highlightedTargetIds.includes(hero.id)} onViewStats={(trigger) => onViewStats(hero, trigger)} /> : <div className="empty-slot" key={`empty-${index}`}><span>◇</span><small>OPEN SLOT</small></div>)}
      </div>
    </aside>
  );
}

function TurnOrderCard({ hero, order, isCurrent, hasActed }: { hero: CombatantState; order: number; isCurrent: boolean; hasActed: boolean }) {
  const cardRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const [showName, setShowName] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState<{ left: number; top: number } | null>(null);

  useLayoutEffect(() => {
    if (!showName) return;
    const placeTooltip = () => {
      const card = cardRef.current?.getBoundingClientRect();
      const tooltip = tooltipRef.current;
      if (!card || !tooltip) return;
      const left = Math.max(8, Math.min(card.left + card.width / 2 - tooltip.offsetWidth / 2, window.innerWidth - tooltip.offsetWidth - 8));
      setTooltipPosition({ left, top: card.bottom + 10 });
    };
    placeTooltip();
    window.addEventListener("resize", placeTooltip);
    window.addEventListener("scroll", placeTooltip, true);
    return () => {
      window.removeEventListener("resize", placeTooltip);
      window.removeEventListener("scroll", placeTooltip, true);
    };
  }, [showName, order]);

  return <>
    <span
      ref={cardRef}
      className={`${isCurrent ? "current" : ""} ${hasActed ? "acted" : ""}`}
      role="group"
      tabIndex={0}
      aria-label={`${hero.displayName}, action sequence ${order}`}
      onMouseEnter={() => setShowName(true)}
      onMouseLeave={() => setShowName(false)}
      onFocus={() => setShowName(true)}
      onBlur={() => setShowName(false)}
    >
      <span className="turn-order-art" aria-hidden="true"><AssetImage request={{ kind: "sidebarPortrait", key: hero.definitionId, name: hero.displayName, className: hero.faculty }} /></span>
      <b aria-hidden="true">{order}</b>
    </span>
    {showName && typeof document !== "undefined" && createPortal(
      <span ref={tooltipRef} className="turn-order-name-popup" role="tooltip" style={tooltipPosition ?? { visibility: "hidden" }}>{hero.displayName}</span>,
      document.body,
    )}
  </>;
}

type TargetEffect = "healing" | "priest-healing" | "paladin-healing" | "buff" | "debuff" | "damage-prevented";

const FIGURE_FRAME_WIDTH = 172;
const FALLBACK_FIGURE_FRAME_HEIGHT = 202;

function frameHeightFor({ naturalWidth, naturalHeight }: { naturalWidth: number; naturalHeight: number }): number | null {
  if (!Number.isFinite(naturalWidth) || !Number.isFinite(naturalHeight) || naturalWidth <= 0 || naturalHeight <= 0) return null;
  return Math.round((FIGURE_FRAME_WIDTH * naturalHeight / naturalWidth) * 100) / 100;
}

function targetEffectFor(event: BattleEvent | null, combatantId: string, isPriestHealing: boolean, isPaladinHealing: boolean): TargetEffect | null {
  if (!event || event.targetId !== combatantId) return null;
  if (event.type === "healingApplied") return isPriestHealing ? "priest-healing" : isPaladinHealing ? "paladin-healing" : "healing";
  if (event.type === "damagePrevented") return "damage-prevented";
  if (event.type === "statusApplied" && (event.statusPresentation === "buff" || event.statusPresentation === "debuff")) {
    return event.statusPresentation;
  }
  return null;
}

type TargetPreviewPhase = "idle" | "loading" | "ready" | "unavailable";
type TargetCursorIntent = "damage" | "healing";

/**
 * Presentation only: the server already determined this live-state outcome.
 * Keep the wording distinct so a refresh, extension, replacement, or an
 * already-active status is never represented as a new application.
 */
function statusOutcomeLabel(outcome: string): string {
  switch (outcome) {
    case "nextStack": return "Debuff Stack";
    case "durationRefresh": return "Debuff Refresh";
    case "durationExtension": return "Debuff Extend";
    case "sourceReplacement": return "Debuff Replace";
    case "alreadyActive": return "Debuff Active";
    default: return "Debuff Apply";
  }
}

function buffOutcomeLabel(outcome: string): string {
  switch (outcome) {
    case "nextStack": return "Buff Stack";
    case "durationRefresh": return "Buff Refresh";
    case "alreadyActive": return "Buff Active";
    default: return "Buff Apply";
  }
}

function previewConsequenceCopy(
  consequence: BattlePreviewTarget["consequences"][number],
  skillId?: string | null,
  recipientName?: string | null,
): { label: string; value: string } {
  if (consequence.kind === "cold") return { label: "Debuff Apply", value: "Cold" };
  if (consequence.kind === "shadowWordPain") return { label: "Shadow Debuff", value: "100% chance" };
  if (consequence.kind === "bleed" || consequence.kind === "poison") {
    if (consequence.kind === "bleed" && ["skill.warrior.armor_crush", "skill.warrior.moon_slash"].includes(skillId ?? "")) {
      return { label: statusOutcomeLabel(consequence.outcome ?? "firstApplication"), value: "Bleeding" };
    }
    if (consequence.outcome) {
      return {
        label: consequence.kind === "bleed" ? "Bleeding" : "Poison",
        value: consequence.outcome === "durationRefresh" ? "Refreshes on hit" : "Applies on hit",
      };
    }
    return {
      label: consequence.kind === "bleed" ? "Bleed" : "Poison",
      value: consequence.chancePercent === null || consequence.chancePercent === undefined
        ? consequence.certainty === "onHit" ? "On hit" : "Conditional"
        : `${consequence.chancePercent}% chance`,
    };
  }
  if (consequence.kind === "wrathDamageBonus" || consequence.kind === "wrathHealingBonus") {
    return { label: "Wrath bonus", value: `${consequence.amountRange.min}–${consequence.amountRange.max} · ${consequence.stacks} stack${consequence.stacks === 1 ? "" : "s"}` };
  }
  if (consequence.kind === "wrathOfCrusader") {
    return { label: "Buff Self", value: "Wrath of Crusader" };
  }
  if (consequence.kind === "secondaryHealing") {
    return recipientName
      ? { label: `Healing → ${recipientName}`, value: `${consequence.amountRange.min}–${consequence.amountRange.max}` }
      : { label: "Self Healing", value: `${consequence.amountRange.min}–${consequence.amountRange.max}` };
  }
  if (consequence.kind === "armorBreaker") {
    return {
      label: statusOutcomeLabel(consequence.outcome),
      value: `Armor Breaker · ${consequence.resultingStacks} stack${consequence.resultingStacks === 1 ? "" : "s"}`,
    };
  }
  if (consequence.kind === "stun") {
    return {
      label: statusOutcomeLabel(consequence.outcome),
      value: `Stun · ${consequence.resultingDuration} round${consequence.resultingDuration === 1 ? "" : "s"}`,
    };
  }
  if (consequence.kind === "castingInterrupted") return { label: "Casting", value: "Interrupted on hit" };
  if (consequence.kind === "scoff") {
    return { label: statusOutcomeLabel(consequence.outcome), value: "Scoff" };
  }
  if (consequence.kind === "healingReduction") {
    return {
      label: statusOutcomeLabel(consequence.outcome),
      value: `Fatal Strike · ${consequence.percent}% Healing Reduction`,
    };
  }
  if (consequence.kind === "wound") {
    return { label: statusOutcomeLabel(consequence.outcome), value: `Wound · −${consequence.agilityReduction} Agility` };
  }
  if (consequence.kind === "resistanceBoost") {
    if (skillId === "skill.warrior.thunder_pot") {
      return { label: "Buff Self", value: "Shield Defence" };
    }
    const resistances = consequence.resistances.map((item) => `${item[0].toUpperCase()}${item.slice(1)}`).join(" / ");
    return { label: `${resistances} Resistance`, value: `+${consequence.amount} · ${consequence.duration} rounds` };
  }
  if (consequence.kind === "controlImmunity") {
    if (skillId === "skill.warrior.warlust") return { label: "Buff Self", value: "Warlust" };
    return { label: "Control Immunity", value: `${consequence.outcome === "durationRefresh" ? "Refreshes · " : ""}${consequence.duration} rounds` };
  }
  if (consequence.kind === "damageIncrease") return { label: "Damage Increase", value: `+${consequence.amount}` };
  if (consequence.kind === "statusRemoval") {
    const names = consequence.statusIds.map((statusId) => statusRegistry[statusId]?.name ?? "Status effect");
    return { label: "Removes", value: names.join(" / ") };
  }
  if (consequence.kind === "cooldown") return { label: "Cooldown", value: `${consequence.rounds} rounds` };
  if (consequence.kind === "revengeDamageBonus") {
    return {
      label: "Debuff Bonus",
      value: `+${consequence.amountRange.min}–${consequence.amountRange.max} · ${consequence.debuffCount} active debuff${consequence.debuffCount === 1 ? "" : "s"}`,
    };
  }
  if (consequence.kind === "damageReduction") {
    return {
      label: "Debuff Apply",
      value: `Damage −${consequence.percent}% (−${consequence.amount}) · ${consequence.duration} rounds`,
    };
  }
  if (consequence.kind === "defenceIncrease") {
    return {
      label: buffOutcomeLabel(consequence.outcome),
      value: consequence.outcome === "durationRefresh"
        ? `Shield of Righteous · ${consequence.resultingStacks} stacks · ${consequence.duration} rounds`
        : `Shield of Righteous · +${consequence.amount} Defence · ${consequence.resultingStacks} stack${consequence.resultingStacks === 1 ? "" : "s"} · ${consequence.duration} rounds`,
    };
  }
  if (consequence.kind === "controlPrevented") {
    return { label: "Scoff", value: "Blocked by Warlust" };
  }
  if (consequence.kind === "purifyHealing") {
    return {
      label: buffOutcomeLabel(consequence.outcome),
      value: `Purify Healing · ${consequence.duration} rounds`,
    };
  }
  if (consequence.kind === "randomStatusRemoval") {
    return {
      label: "Removes",
      value: consequence.mayRemoveNone
        ? "Up to one eligible status (random)"
        : "One eligible status (random)",
    };
  }
  if (consequence.kind === "damageImmunity") {
    return {
      label: buffOutcomeLabel(consequence.outcome),
      value: `Damage Immunity · ${consequence.duration} rounds`,
    };
  }
  if (consequence.kind === "holyWordRedemption") {
    return {
      label: buffOutcomeLabel(consequence.outcome),
      value: "Holy Word Redemption · linked healing",
    };
  }
  if (consequence.kind === "holyWordPunishment") {
    return {
      label: statusOutcomeLabel(consequence.outcome),
      value: "Holy Word Punishment",
    };
  }
  return { label: "Effect", value: "Applied" };
}

function PreviewConsequenceRows({ consequences, omitSecondaryHealing = false, skillId, recipientNameFor }: {
  consequences: BattlePreviewTarget["consequences"];
  omitSecondaryHealing?: boolean;
  skillId?: string | null;
  recipientNameFor?: (recipientId: string) => string;
}) {
  return consequences
    .filter((consequence) => !omitSecondaryHealing || consequence.kind !== "secondaryHealing")
    .map((consequence, index) => {
    const recipientName = consequence.kind === "secondaryHealing"
      ? recipientNameFor?.(consequence.recipientId) ?? null
      : null;
    const copy = previewConsequenceCopy(consequence, skillId, recipientName);
    return <div className="preview-consequence" key={`${consequence.kind}.${index}`}><dt>{copy.label}</dt><dd>{copy.value}</dd></div>;
  });
}

function TargetPreviewCard({ id, phase, targetName, target, skillId, selfPreview, recipientNameFor, anchorRef }: {
  id: string;
  phase: TargetPreviewPhase;
  targetName: string;
  target: BattlePreviewTarget | null;
  skillId?: string | null;
  selfPreview?: BattlePreviewSelf | null;
  recipientNameFor?: (recipientId: string) => string;
  anchorRef?: RefObject<HTMLElement | null>;
}) {
  const targetSideBuffs = skillId === "skill.warrior.thunder_pot"
    ? selfPreview?.consequences.filter((consequence) => consequence.kind === "resistanceBoost") ?? []
    : [];
  const card = <section className={`target-preview-card ${phase}`} id={anchorRef ? undefined : id} data-battle-layer="world-ui">
    <strong><span className="target-preview-arrow" aria-hidden="true">→</span> {targetName}</strong>
    {phase === "loading" ? <p>Checking outcome…</p>
      : phase === "unavailable" || !target ? <p>Preview unavailable</p>
        : <dl>
          {target.primary ? <div><dt>{target.primary.kind === "healing" ? "Healing" : "Damage"}</dt><dd>{target.primary.kind === "prevented" ? "0 · Blocked" : `${target.primary.amountRange.min}–${target.primary.amountRange.max}`}</dd></div> : null}
          {target.primary?.kind === "damage" && target.directHitChancePercent !== null ? <div><dt>Hit Chance</dt><dd>{target.directHitChancePercent}%</dd></div> : null}
          <div><dt>Target HP</dt><dd>{target.currentHp} / {target.maxHp}</dd></div>
          <PreviewConsequenceRows consequences={target.consequences} omitSecondaryHealing={skillId === "skill.priest.binding_heal"} skillId={skillId} recipientNameFor={recipientNameFor} />
          <PreviewConsequenceRows consequences={targetSideBuffs} skillId={skillId} />
        </dl>}
  </section>;
  return anchorRef
    ? <ViewportBoundOverlay anchorRef={anchorRef} id={id} role="status" className="target-preview-overlay">{card}</ViewportBoundOverlay>
    : card;
}

function SelfPreviewCard({ id, phase, recipientName, skillName, skillId, preview }: {
  id: string;
  phase: TargetPreviewPhase;
  recipientName: string;
  skillName: string;
  skillId?: string | null;
  preview: BattlePreviewSelf | null;
}) {
  return <aside className={`self-preview-card ${phase}`} id={id} role="status" aria-live="polite">
    <header><small>{skillName}</small><strong>SELF <span aria-hidden="true">→</span> {recipientName}</strong></header>
    {phase === "loading" ? <p>Checking outcome…</p>
      : phase === "unavailable" || !preview ? <p>Preview unavailable</p>
        : <dl>
          {preview.primary ? <div><dt>Healing</dt><dd>{preview.primary.amountRange.min}–{preview.primary.amountRange.max}</dd></div> : null}
          <div><dt>Current HP</dt><dd>{preview.currentHp} / {preview.maxHp}</dd></div>
          <PreviewConsequenceRows consequences={preview.consequences} skillId={skillId} />
        </dl>}
  </aside>;
}

function previewTargetsForAnchor(legal: LegalAction | undefined, selected: readonly string[], anchorId: string | null): string[] {
  if (!legal || !anchorId) return [];
  if (legal.maximumTargets === 1) return [anchorId];
  if (selected.length >= legal.maximumTargets) {
    return selected.includes(anchorId) ? [...selected] : [anchorId];
  }
  return selected.includes(anchorId) ? [...selected] : [...selected, anchorId];
}

function BattlefieldFigure({ hero, active, event, hpEvent, healingCasterEvent, eventSourceSide, eventSourceIsPriest, eventSourceIsPaladin, selectable, targetSelectionPending, targetCursorIntent, selected, onSelect, onTargetHover, onTargetFocus, formationScale, previewPhase, previewTarget, previewDescriptionId, skillId, selfPreview, previewRecipientNameFor }: {
  hero: CombatantState; active: boolean; event: BattleEvent | null; eventSourceSide: SideId | null;
  hpEvent: BattleEvent | null;
  healingCasterEvent: BattleEvent | null; eventSourceIsPriest: boolean; eventSourceIsPaladin: boolean;
  selectable: boolean; targetSelectionPending: boolean; targetCursorIntent: TargetCursorIntent; selected: boolean; onSelect: () => void; onTargetHover: (combatantId: string | null) => void; onTargetFocus: (combatantId: string | null, fromKeyboard?: boolean) => void; formationScale: number;
  previewPhase: TargetPreviewPhase; previewTarget: BattlePreviewTarget | null; previewDescriptionId?: string; skillId?: string | null; selfPreview?: BattlePreviewSelf | null; previewRecipientNameFor?: (recipientId: string) => string;
}) {
  const [figureFrameHeight, setFigureFrameHeight] = useState(FALLBACK_FIGURE_FRAME_HEIGHT);
  const targetControlRef = useRef<HTMLButtonElement>(null);
  const eventTarget = event?.targetId === hero.id;
  const moved = event?.type === "characterMoved" && event.sourceId === hero.id;
  const effect = eventTarget || moved ? event?.type ?? null : null;
  const targetEffect = targetEffectFor(event, hero.id, eventSourceIsPriest, eventSourceIsPaladin);
  const isPriestHealingCaster = healingCasterEvent?.type === "healingApplied"
    && healingCasterEvent.sourceId === hero.id && hero.faculty === "Priest";
  const movementClass = moved && event?.movement === "lunge"
    ? `movement-lunge lunge-${hero.sideId}`
    : moved && event?.movement ? `movement-${event.movement}` : "";
  const evadeClass = event?.type === "attackEvaded" && eventTarget && eventSourceSide
    ? `evade-${eventSourceSide}` : "";
  const assetKey = hero.definitionId;
  const figureScale = formationScale * heroFigureScaleFor(hero.definitionId);
  const hasShadowEvasion = hero.alive
    && hero.definitionId === "hero.rogue.comprehensiveness"
    && hero.statuses.some((status) => status.id === "status.shadow_evasion");
  return (
    <div
      className={`battle-figure slot-${hero.slot} ${hero.sideId} ${active ? "acting" : ""} ${effect ? `fx-${effect}` : ""} ${targetEffect === "priest-healing" ? "priest-healing-target" : ""} ${targetEffect === "paladin-healing" ? "paladin-healing-target" : ""} ${movementClass} ${evadeClass} ${selectable ? "selectable" : ""} ${selected ? "targeted" : ""} ${hasShadowEvasion ? "shadow-evasion-active" : ""}`}
      data-combatant-id={hero.id}
      data-figure-footprint="shared"
      data-shadow-evasion={hasShadowEvasion ? "active" : undefined}
      style={{ "--figure-frame-width": `${FIGURE_FRAME_WIDTH}px`, "--figure-frame-height": `${figureFrameHeight}px`, "--figure-scale": figureScale } as CSSProperties}
    >
      {hpEvent?.targetId === hero.id && <div className="overhead event-hud" data-battle-layer="world-ui" role="status" aria-live="polite">
        <div className="overhead-health">
          <span className="overhead-name">{hero.displayName}</span>
          <Meter value={hero.hp.current} maximum={hero.hp.maximum} kind="hp" label={`${hero.displayName} health`} />
        </div>
      </div>}
      <button ref={targetControlRef} className={`battle-target-control target-cursor-${targetCursorIntent} ${targetSelectionPending ? "target-selection-pending" : ""}`} data-battle-layer="world-ui" data-audio-feedback="interactive" type="button" disabled={!selectable} onClick={onSelect}
        onMouseEnter={() => { if (selectable) onTargetHover(hero.id); }}
        onMouseLeave={() => onTargetHover(null)}
        onFocus={(event) => { if (selectable) onTargetFocus(hero.id, event.currentTarget.matches(":focus-visible")); }}
        onBlur={() => onTargetFocus(null)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            // Keep the target's established keydown activation while routing
            // the resulting click through the shared Battle Screen feedback.
            event.currentTarget.click();
          }
        }}
        aria-label={`${hero.displayName}${selectable ? ", selectable target" : ""}`}
        aria-pressed={selectable ? selected : undefined}
        aria-describedby={previewDescriptionId}>
        <span className="figure-footprint">
          <span className="figure-aura" />
          <AssetImage request={{ kind: "figure", key: assetKey, name: hero.displayName, className: hero.faculty }} className="figure-art"
            onImageDimensions={(dimensions) => setFigureFrameHeight(dimensions ? frameHeightFor(dimensions) ?? FALLBACK_FIGURE_FRAME_HEIGHT : FALLBACK_FIGURE_FRAME_HEIGHT)} />
          {isPriestHealingCaster && <span className="priest-healing-caster" data-healing-caster={hero.id} aria-hidden="true"><i className="priest-rune priest-rune-crown" /><i className="priest-rune priest-rune-foot" /></span>}
          {targetEffect && <span className={`target-effect effect-${targetEffect} ${targetEffect === "debuff" ? "red" : targetEffect === "buff" ? "blue" : targetEffect === "healing" ? "green" : "gold"}`} data-effect-target={hero.id} aria-hidden="true" />}
        </span>
        {effect === "damageApplied" && eventTarget && event?.amount !== undefined && <span className="combat-text damage">−{event.amount}</span>}
        {event?.type === "damagePrevented" && eventTarget && <span className="combat-text prevented" role="status" aria-label="0 damage">{event.amount}</span>}
        {effect === "healingApplied" && eventTarget && event?.amount !== undefined && <span className="combat-text heal">+{event.amount}</span>}
        {effect === "attackEvaded" && <span className="combat-text evade">EVADE</span>}
      </button>
      {previewPhase !== "idle" && previewDescriptionId
        ? <TargetPreviewCard id={previewDescriptionId} phase={previewPhase} targetName={hero.displayName} target={previewTarget} skillId={skillId} selfPreview={selfPreview} recipientNameFor={previewRecipientNameFor} anchorRef={targetControlRef} />
        : null}
    </div>
  );
}

interface BattleScreenProps {
  provider: BattleProvider;
  mockDemos?: ReadonlyArray<{ id: string; label: string; run: () => Promise<PresentationScript> }>;
  mode?: "live" | "mock";
  backgroundImage?: string;
  entryCountdownStepMs?: number;
  onBattleComplete?: (outcome: BattleOutcome) => void | Promise<void>;
  completionActionLabel?: (outcome: BattleOutcome) => string;
  onReturnToBuilder?: () => void;
  onResign?: () => void | Promise<void>;
  showEngineeringReadout?: boolean;
  enableDebugAutoBattle?: boolean;
}

type EntryCountdown = 3 | 2 | 1 | "start" | null;

export function BattleScreen({ provider, mockDemos, mode = "mock", backgroundImage, entryCountdownStepMs, onBattleComplete, completionActionLabel, onReturnToBuilder, onResign, showEngineeringReadout = false, enableDebugAutoBattle = false }: BattleScreenProps) {
  const temporaryProgressFullGameUrl = useTemporaryProgressFullGameUrl();
  const mountedBackground = backgroundImage ?? BATTLE_BACKGROUND;
  const presentationConfig = useBattlePresentationConfig();
  const battlefieldRef = useRef<HTMLElement>(null);
  const [sceneRate, setSceneRate] = useState<number>(BATTLE_SCENE_REFERENCE.heroRate);
  const [customBackgroundDimensions, setCustomBackgroundDimensions] = useState<{
    path: string; dimensions: SceneDimensions;
  } | null>(null);
  const backgroundDimensions = BATTLE_BACKGROUND_DIMENSIONS[mountedBackground]
    ?? (customBackgroundDimensions?.path === mountedBackground ? customBackgroundDimensions.dimensions : null);
  const battleAudio = useBattleAudio();
  const { snapshot, revision, activeEvent, activeHpEvent, activeHealingCasterEvent, log, setLog, speed, setSpeed, isPlaying, isOpening, hasPendingOpening, canSkip, error, errorKind, present, playOpening, skip, retry, retryPendingCommand } = usePresentationQueue(provider, { onActiveEvent: battleAudio.onActiveEvent });
  const [entryCountdown, setEntryCountdown] = useState<EntryCountdown>(entryCountdownStepMs === undefined ? null : 3);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [selectedTargets, setSelectedTargets] = useState<string[]>([]);
  const [hoveredTargetId, setHoveredTargetId] = useState<string | null>(null);
  const [focusedTargetId, setFocusedTargetId] = useState<string | null>(null);
  const [targetInputMode, setTargetInputMode] = useState<"pointer" | "keyboard" | null>(null);
  const [autoBattle, setAutoBattle] = useState(false);
  const [fullscreenError, setFullscreenError] = useState<string | null>(null);
  const [completionPending, setCompletionPending] = useState(false);
  const [completionError, setCompletionError] = useState<string | null>(null);
  const [resignConfirmationOpen, setResignConfirmationOpen] = useState(false);
  const [resignPending, setResignPending] = useState(false);
  const [resignError, setResignError] = useState<string | null>(null);
  const [manualOpen, setManualOpen] = useState(false);
  const [statsCombatantId, setStatsCombatantId] = useState<string | null>(null);
  const statsTriggerRef = useRef<HTMLButtonElement | null>(null);
  const logListRef = useRef<HTMLOListElement>(null);
  const completionButtonRef = useRef<HTMLButtonElement>(null);
  const completionFullGameLinkRef = useRef<HTMLAnchorElement>(null);
  const manualTriggerRef = useRef<HTMLButtonElement>(null);
  const autoRequestRevisionRef = useRef<number | null>(null);
  const autoRequestInFlightRef = useRef(false);
  const inactivityWarning = useBattleInactivityWarning(provider);

  useEffect(() => {
    if (BATTLE_BACKGROUND_DIMENSIONS[mountedBackground]) return;
    // Custom battle art is measured before using it; BG03's pixel dimensions
    // would give a misleading scene scale for another image's cover crop.
    const image = new Image();
    image.onload = () => setCustomBackgroundDimensions({
      path: mountedBackground,
      dimensions: { width: image.naturalWidth, height: image.naturalHeight },
    });
    image.src = mountedBackground;
    return () => { image.onload = null; };
  }, [mountedBackground]);

  const hasSnapshot = snapshot !== null;
  useLayoutEffect(() => {
    const field = battlefieldRef.current;
    if (!field || !backgroundDimensions) return;
    const measure = () => {
      const bounds = field.getBoundingClientRect();
      if (bounds.width > 0 && bounds.height > 0) {
        const next = battleSceneRate({ width: bounds.width, height: bounds.height }, backgroundDimensions);
        setSceneRate((previous) => Math.abs(previous - next) < 0.00001 ? previous : next);
      }
    };
    measure();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(field);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [hasSnapshot, backgroundDimensions, presentationConfig.mode]);

  useEffect(() => {
    if (!snapshot || entryCountdown === null || entryCountdownStepMs === undefined) return;
    const next: EntryCountdown = entryCountdown === 3 ? 2 : entryCountdown === 2 ? 1 : entryCountdown === 1 ? "start" : null;
    const timer = window.setTimeout(() => setEntryCountdown(next), entryCountdownStepMs);
    return () => window.clearTimeout(timer);
  }, [entryCountdown, entryCountdownStepMs, snapshot]);

  useEffect(() => {
    if (snapshot && entryCountdown === null && hasPendingOpening) void playOpening();
  }, [entryCountdown, hasPendingOpening, playOpening, snapshot]);

  useEffect(() => {
    const list = logListRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [log.length]);

  useEffect(() => {
    if (snapshot?.phase === "ended" && entryCountdown === null && !isOpening) completionButtonRef.current?.focus();
  }, [entryCountdown, isOpening, snapshot?.phase]);

  const combatants = snapshot?.combatants ?? {};
  const inspectedHero = statsCombatantId ? combatants[statsCombatantId] ?? null : null;
  const active = snapshot?.activeCombatantId ? combatants[snapshot.activeCombatantId] : null;
  const entryLocked = entryCountdown !== null || isOpening;
  const acceptsCommands = Boolean(
    snapshot
    && !entryLocked
    && !isPlaying
    && snapshot.turnControl.disposition === "playerCommand"
    && snapshot.turnControl.acceptsCommands
    && snapshot.turnControl.actorCombatantId === snapshot.activeCombatantId,
  );

  useEffect(() => {
    if (!enableDebugAutoBattle || !autoBattle || !acceptsCommands || !provider.submitAutoAction || error) return;
    if (autoRequestInFlightRef.current || autoRequestRevisionRef.current === revision) return;
    autoRequestRevisionRef.current = revision;
    autoRequestInFlightRef.current = true;
    void present(async () => {
      try {
        const script = await provider.submitAutoAction!(revision);
        if (script.snapshot.phase === "ended") setAutoBattle(false);
        return script;
      } catch (reason) {
        setAutoBattle(false);
        throw reason;
      } finally {
        autoRequestInFlightRef.current = false;
      }
    });
  }, [acceptsCommands, autoBattle, enableDebugAutoBattle, error, present, provider, revision]);
  const legal = acceptsCommands
    ? snapshot?.legalActions.find((action) => action.skillId === selectedSkill)
    : undefined;
  const selectedSkillState = active?.skills.find((skill) => skill.id === selectedSkill);
  const targetCursorIntentFor = (hero: CombatantState): TargetCursorIntent => {
    if (selectedSkillState?.targetMode === "flexible") {
      return hero.sideId === active?.sideId ? "healing" : "damage";
    }
    return selectedSkillState?.targetMode === "singleAlly" || selectedSkillState?.targetMode === "multipleAllies"
      ? "healing"
      : "damage";
  };
  const targetSelectionPending = Boolean(legal && selectedTargets.length < legal.maximumTargets);
  const orderedActiveSkills = active
    ? active.skills.filter((skill) => !skill.isPassive)
    : [];
  const passiveSkills = active?.skills.filter((skill) => skill.isPassive) ?? [];
  const presentationOnlyPassiveId: PresentationOnlyPassiveSkillId | null = active?.definitionId === "hero.paladin.retribution"
    ? "skill.paladin.wrath_of_crusader"
    : active?.definitionId === "hero.priest.discipline"
      ? "skill.priest.holy_concentration"
      : null;
  const showPresentationOnlyPassive = presentationOnlyPassiveId !== null
    && !active?.skills.some((skill) => skill.id === presentationOnlyPassiveId);
  // Placeholders carry no fabricated ID or action state. Keep real passive
  // skills at the far right, as requested, while future real skills remain
  // visible even if the total exceeds the four-column baseline.
  const placeholderCount = Math.max(0, 4 - orderedActiveSkills.length - passiveSkills.length - Number(showPresentationOnlyPassive));
  // Mouse departure intentionally clears the panel, even if clicking left the
  // button focused. Keyboard focus remains an accessible non-pointer fallback.
  const previewAnchorId = hoveredTargetId ?? (targetInputMode === "keyboard" ? focusedTargetId : null);
  const previewTargetIds = previewTargetsForAnchor(legal, selectedTargets, previewAnchorId);
  const suppressTargetedSelfPreview = selectedSkill === "skill.warrior.shield_bash"
    || selectedSkill === "skill.warrior.thunder_pot"
    || selectedSkill === "skill.paladin.heroric_charge"
    || selectedSkill === "skill.paladin.shield_of_righteous";
  const previewRequest = acceptsCommands
    && !autoBattle
    && snapshot?.activeCombatantId
    && selectedSkill
    && isAuditedPreviewSkill(selectedSkill)
    && previewTargetIds.length > 0
    ? {
        expectedRevision: revision,
        actorId: snapshot.activeCombatantId,
        skillId: selectedSkill,
        targetIds: previewTargetIds,
      }
    : null;
  const { phase: previewPhase, preview } = useBattlePreview(provider, previewRequest);
  const selfPreviewPhase: TargetPreviewPhase = !suppressTargetedSelfPreview
    && previewPhase === "ready"
    && preview?.selfPreview
    ? "ready"
    : "idle";
  const selfPreviewDescriptionId = selfPreviewPhase === "idle" ? undefined : "battle-self-preview";
  const compactPreview = presentationConfig.mode === "pad"
    || presentationConfig.mode === "pad-mini"
    || presentationConfig.mode === "phone";
  const highlightedTargetIds = [...new Set([
    ...selectedTargets,
    ...(legal && hoveredTargetId ? [hoveredTargetId] : []),
    ...(legal && focusedTargetId ? [focusedTargetId] : []),
  ])];
  const sideHeroes = (side: "friendly" | "enemy") => {
    const definition = snapshot?.sides.find((item) => item.id === side);
    const items = definition?.combatantIds.map((id) => combatants[id]) ?? [];
    return [...items, ...Array(Math.max(0, (definition?.maxSlots ?? 3) - items.length)).fill(null)] as Array<CombatantState | null>;
  };
  const battlefieldIds = [...new Set(snapshot?.sides.flatMap((side) => side.combatantIds) ?? [])];
  const battlefield = battlefieldIds
    .map((id) => combatants[id])
    .filter((hero): hero is CombatantState => Boolean(hero?.alive));
  const eventSourceSide = activeEvent?.sourceId ? combatants[activeEvent.sourceId]?.sideId ?? null : null;
  const eventSourceIsPriest = activeEvent?.type === "healingApplied"
    && activeEvent.sourceId !== undefined
    && combatants[activeEvent.sourceId]?.faculty === "Priest";
  const eventSourceIsPaladin = activeEvent?.type === "healingApplied"
    && activeEvent.sourceId !== undefined
    && combatants[activeEvent.sourceId]?.faculty === "Paladin";

  const openHeroStats = (hero: CombatantState, trigger: HTMLButtonElement) => {
    statsTriggerRef.current = trigger;
    setStatsCombatantId(hero.id);
  };
  const closeHeroStats = () => {
    setStatsCombatantId(null);
    window.requestAnimationFrame(() => {
      if (statsTriggerRef.current?.isConnected) statsTriggerRef.current.focus();
      statsTriggerRef.current = null;
    });
  };

  if (!snapshot) return <main className="loading-screen" aria-live="polite">
    {error ? <section className={`connection-state ${errorKind ?? "adapter"}`} role="alert"><strong>{errorKind === "disconnected" ? "BATTLE SERVICE OFFLINE" : "BATTLE COULD NOT OPEN"}</strong><p>{error}</p><button onClick={retry}>Retry connection</button></section> : <><span className="loading-rune">◇</span>Opening the battlefield…</>}
  </main>;

  const outcomeLabel = snapshot.outcome?.kind === "victory"
    ? `${snapshot.outcome.winningSideId === "friendly" ? "YOUR TEAM" : "ENEMY TEAM"} VICTORIOUS`
    : snapshot.outcome?.kind === "roundLimit" ? "BATTLE ENDED AT ROUND LIMIT"
      : "BATTLE ENDED IN A DRAW";
  const completionLabel = snapshot.outcome && completionActionLabel
    ? completionActionLabel(snapshot.outcome)
    : "RETURN TO TEAM BUILDER";
  const targetSelectionInstruction = acceptsCommands
    && selectedSkill
    && legal
    && legal.minimumTargets > 0
    ? `SELECT ${legal.minimumTargets} ${legal.minimumTargets === 1 ? "TARGET" : "TARGETS"} · ${selectedTargets.length} SELECTED`
    : null;

  const completeBattle = async () => {
    if (snapshot.outcome && onBattleComplete) {
      setCompletionPending(true);
      setCompletionError(null);
      try {
        await onBattleComplete(snapshot.outcome);
      } catch (reason: unknown) {
        setCompletionError(
          reason instanceof Error ? reason.message : "Unable to save training progress.",
        );
        setCompletionPending(false);
      }
      return;
    }
    onReturnToBuilder?.();
  };

  const confirmResign = async () => {
    if (!onResign || resignPending) return;
    setResignPending(true);
    setResignError(null);
    try {
      await onResign();
    } catch (reason: unknown) {
      setResignError(reason instanceof Error ? reason.message : "The server could not confirm Resign. Retry safely.");
      setResignPending(false);
    }
  };

  const triggerSkill = () => {
    if (!acceptsCommands || !selectedSkill || !legal || !snapshot.activeCombatantId) return;
    void present(() => provider.submitCommand({
      type: "useSkill",
      commandId: createCommandId(),
      expectedRevision: revision,
      actorId: snapshot.activeCombatantId!,
      skillId: selectedSkill,
      targetIds: selectedTargets,
    }));
    setSelectedSkill(null); setSelectedTargets([]); setHoveredTargetId(null); setFocusedTargetId(null); setTargetInputMode(null);
  };

  const toggleTarget = (heroId: string) => {
    if (!legal) return;
    setSelectedTargets((current) => {
      if (current.includes(heroId)) return current.filter((id) => id !== heroId);
      if (legal.maximumTargets <= 1) return [heroId];
      if (current.length >= legal.maximumTargets) return current;
      return [...current, heroId];
    });
  };

  const toggleFullscreen = async () => {
    setFullscreenError(null);
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setFullscreenError("Fullscreen is unavailable in this browser.");
    }
  };

  return (
    <main
      className={`battle-shell format-${getBattleFormat(snapshot)}`}
      data-format={getBattleFormat(snapshot)}
      data-presentation-mode={presentationConfig.mode}
      data-orientation={presentationConfig.orientation}
      style={{ "--battle-scene-rate": sceneRate } as CSSProperties}
    >
      <header className="battle-header">
        <div className="header-tools" aria-hidden="true" />
        <div className="side-banner friendly"><span className="crest">L</span><strong>YOUR TEAM</strong><i>READY</i></div>
        <div className="round"><strong>ROUND {snapshot.round}</strong><span>TURN {snapshot.turn.index} / {snapshot.turn.total}</span></div>
        <div className="side-banner enemy"><strong>ENEMY TEAM</strong><i>HOSTILE</i><span className="crest">☠</span></div>
        <div className="header-tools right"><button ref={manualTriggerRef} data-audio-feedback="interactive" aria-label="Open Game Manual" onClick={() => setManualOpen(true)}>⚙</button><button data-audio-feedback="interactive" aria-label="Toggle fullscreen" onClick={() => void toggleFullscreen()}>⛶</button></div>
        <nav className="turn-order" aria-label="Turn order">
          {snapshot.turnOrder.map((turn, index) => {
            const hero = combatants[turn.combatantId];
            return <TurnOrderCard key={turn.combatantId} hero={hero} order={index + 1} isCurrent={turn.isCurrent} hasActed={turn.hasActed} />;
          })}
        </nav>
      </header>

      <section className="battle-layout">
        <TeamPanel side="friendly" heroes={sideHeroes("friendly")} activeId={snapshot.activeCombatantId} highlightedTargetIds={highlightedTargetIds} onViewStats={openHeroStats} />
        <section
          ref={battlefieldRef}
          className={`battlefield ${activeEvent ? "event-active" : ""}`}
          aria-label="Battlefield"
          data-battle-layer-context="world"
          data-background={mountedBackground}
          style={{ "--battle-background-image": `url("${mountedBackground}")` } as CSSProperties}
        >
          {showEngineeringReadout ? (
            <aside className="battle-viewport-readout" aria-label="Battle viewport configuration">
              <small>VIEWPORT</small>
              <strong>{presentationConfig.viewport.width} × {presentationConfig.viewport.height}</strong>
              <span>{presentationConfig.mode.replaceAll("-", " ").toUpperCase()}</span>
            </aside>
          ) : null}
          {(activeEvent?.effectHint === "magic" || activeEvent?.effectHint === "summon")
            && <div className={`effect-layer ${activeEvent.effectHint}`} data-battle-layer="combat-vfx" aria-hidden="true"><span /></div>}
          {battlefield.map((hero) => {
            const position = formationFor(snapshot, hero.sideId, hero.slot, hero.position);
            const targetPreview = hero.id === previewAnchorId
              ? preview?.targets.find((target) => target.targetId === hero.id) ?? null
              : null;
            const figurePreviewPhase: TargetPreviewPhase = targetPreview && previewPhase === "ready"
              ? "ready"
              : hero.id === previewAnchorId && (previewPhase === "loading" || previewPhase === "unavailable")
                ? previewPhase
                : "idle";
            const hasCompactDescription = compactPreview && (targetPreview !== null || figurePreviewPhase !== "idle");
            const previewDescriptionId = hasCompactDescription
              ? "battle-target-preview-dock"
              : !compactPreview && figurePreviewPhase !== "idle"
                ? `target-preview-${hero.id.replaceAll(".", "-")}`
                : undefined;
            return <div className="formation-slot" key={hero.id} data-battle-layer="combat-actor" data-slot={position.slot} data-position={hero.position} style={{ left: `${position.x}%`, top: `${position.y}%`, zIndex: position.depth, "--figure-scale": position.scale } as CSSProperties}>
            <BattlefieldFigure hero={hero} active={hero.id === snapshot.activeCombatantId}
              event={activeEvent} hpEvent={activeHpEvent} healingCasterEvent={activeHealingCasterEvent}
              eventSourceSide={eventSourceSide} eventSourceIsPriest={eventSourceIsPriest} eventSourceIsPaladin={eventSourceIsPaladin}
              selectable={acceptsCommands && Boolean(legal?.validTargetIds.includes(hero.id)) && !isPlaying}
              targetSelectionPending={acceptsCommands && Boolean(legal?.validTargetIds.includes(hero.id)) && !isPlaying && targetSelectionPending}
              targetCursorIntent={targetCursorIntentFor(hero)}
              selected={selectedTargets.includes(hero.id)}
              formationScale={position.scale}
              previewPhase={compactPreview ? "idle" : figurePreviewPhase}
              previewTarget={targetPreview}
              previewDescriptionId={previewDescriptionId}
              skillId={selectedSkill}
              selfPreview={preview?.selfPreview}
              previewRecipientNameFor={(recipientId) => combatants[recipientId]?.displayName ?? "Linked ally"}
              onSelect={() => toggleTarget(hero.id)}
              onTargetHover={(targetId) => { setTargetInputMode("pointer"); setHoveredTargetId(targetId); }}
              onTargetFocus={(targetId, fromKeyboard) => { setTargetInputMode(fromKeyboard || !hoveredTargetId ? "keyboard" : "pointer"); setFocusedTargetId(targetId); }} />
            </div>;
          })}
          {compactPreview && previewPhase !== "idle" && previewAnchorId ? <aside className="target-preview-dock" id="battle-target-preview-dock">
            {previewPhase === "ready" && preview
              ? (() => {
                  const target = preview.targets.find((item) => item.targetId === previewAnchorId) ?? null;
                  const hero = combatants[previewAnchorId];
                  return <TargetPreviewCard id={`target-preview-dock-${previewAnchorId.replaceAll(".", "-")}`} phase={target ? "ready" : "unavailable"} targetName={hero?.displayName ?? "Target"} target={target} skillId={selectedSkill} selfPreview={preview.selfPreview} recipientNameFor={(recipientId) => combatants[recipientId]?.displayName ?? "Linked ally"} />;
                })()
              : <TargetPreviewCard id="target-preview-dock-status" phase={previewPhase} targetName={combatants[previewAnchorId]?.displayName ?? "Target"} target={null} skillId={selectedSkill} />}
          </aside> : null}
          <div className="battlefield-caption"><span>THE FALLEN CITADEL</span><small>{getBattleFormat(snapshot).toUpperCase()} FORMATION</small></div>
        </section>
        <TeamPanel side="enemy" heroes={sideHeroes("enemy")} activeId={snapshot.activeCombatantId} highlightedTargetIds={highlightedTargetIds} onViewStats={openHeroStats} />
      </section>

      {presentationConfig.orientation === "portrait" ? <aside className="battle-orientation-guard" role="alert">
        <strong>ROTATE DEVICE</strong><span>Battle is currently supported in landscape orientation.</span>
      </aside> : null}

      <section className="command-deck">
        {active
          ? <div className={`acting-card ${selfPreviewPhase !== "idle" ? "showing-self-preview" : ""}`}><AssetImage request={{ kind: "figure", key: active.definitionId, name: active.displayName, className: active.faculty }} className="portrait" /><div><small>ACTING HERO</small><h2>{active.displayName}</h2><span className="turn-intent">{
            snapshot.turnControl.disposition === "skip"
              ? "ACTION RESTRICTED · TURN SKIPPED"
              : isPlaying && activeEvent
                ? "RESOLVING AUTHORITATIVE ACTION"
                : acceptsCommands
                ? targetSelectionInstruction ?? (selectedSkill
                  ? `READYING ${active.skills.find((skill) => skill.id === selectedSkill)?.displayName}`
                  : "CHOOSE AN AUTHORIZED SKILL")
                : snapshot.turnControl.disposition === "automaticAction"
                    ? "ACTION RESOLVING AUTOMATICALLY"
                    : "PLAYER COMMANDS UNAVAILABLE"
          }</span></div>{selfPreviewDescriptionId ? <SelfPreviewCard
            id={selfPreviewDescriptionId}
            phase={selfPreviewPhase}
            recipientName={preview?.selfPreview ? combatants[preview.selfPreview.recipientId]?.displayName ?? active.displayName : active.displayName}
            skillName={selectedSkillState?.displayName ?? "Selected skill"}
            skillId={selectedSkill}
            preview={preview?.selfPreview ?? null}
          /> : null}</div>
          : <div className="acting-card battle-ended" role="status"><div className="ended-crest">◇</div><div><small>BATTLE COMPLETE</small><h2>{outcomeLabel}</h2><p>The final board reflects the authoritative Python result.</p><span className="turn-intent">NO FURTHER COMMANDS ARE LEGAL</span></div></div>}
        <div className="skills" aria-label="Skills">
          {orderedActiveSkills.map((item) => (
            <SkillCard key={item.id} skill={item} selected={selectedSkill === item.id}
              legal={acceptsCommands && snapshot.legalActions.some((action) => action.skillId === item.id)}
              disabled={isPlaying || !acceptsCommands} onSelect={() => { setSelectedSkill(item.id); setSelectedTargets([]); setHoveredTargetId(null); setFocusedTargetId(null); setTargetInputMode(null); }} />
          ))}
          {Array.from({ length: placeholderCount }, (_, index) => <NoFourthSkillCard key={`no-fourth-skill-${index}`} />)}
          {passiveSkills.map((item) => (
            <SkillCard key={item.id} skill={item} selected={false} legal={false} disabled onSelect={() => undefined} />
          ))}
          {showPresentationOnlyPassive && presentationOnlyPassiveId && <PresentationOnlyPassiveCard skillId={presentationOnlyPassiveId} />}
        </div>
        <div className="battle-log">
          <header><strong>BATTLE LOG</strong><button data-audio-feedback="interactive" disabled={entryLocked} onClick={() => setLog([])}>Clear</button></header>
          <ol ref={logListRef} aria-live="polite" aria-label="Battle events">
            {log.map((item, index) => <li className={item.type} key={`${item.id}.${index}`}><span>{logGlyph[item.type]}</span>{item.message}</li>)}
          </ol>
        </div>
      </section>

      <footer className="battle-controls">
        <div className="speed"><span>SPEED</span>{[1, 1.5, 2].map((value) => <button data-audio-feedback="interactive" className={speed === value ? "selected" : ""} disabled={entryLocked} key={value} onClick={() => setSpeed(value)}>×{value}</button>)}</div>
        {mockDemos && <div className="demo-controls" aria-label="Mock presentation demos">
          <span>MOCK EVENT DEMOS</span>{mockDemos.map((demo) => <button data-audio-feedback="interactive" key={demo.id} disabled={isPlaying || entryLocked} onClick={() => void present(demo.run)}>{demo.label}</button>)}
        </div>}
        {enableDebugAutoBattle ? <label className="toggle" data-audio-feedback="interactive" aria-disabled={entryLocked}>AUTO BATTLE <input type="checkbox" checked={autoBattle} disabled={entryLocked} onChange={(event) => { if (event.target.checked && !autoRequestInFlightRef.current && !isPlaying) autoRequestRevisionRef.current = null; setAutoBattle(event.target.checked); setSelectedSkill(null); setSelectedTargets([]); setHoveredTargetId(null); setFocusedTargetId(null); setTargetInputMode(null); }} /><span /></label> : null}
        {!active ? <button className="end-turn" disabled>BATTLE ENDED</button> : isPlaying ? <button data-audio-feedback="interactive" className="end-turn" onClick={skip} disabled={!canSkip || isOpening}>{isOpening ? "OPENING BATTLE…" : canSkip ? "SKIP EFFECT" : "RESOLVING…"}</button> : !acceptsCommands ? <button className="end-turn" disabled>{entryLocked ? "BATTLE OPENING" : "AUTOMATIC TURN"}</button> : <button data-audio-feedback="interactive" className="end-turn" aria-describedby={selfPreviewDescriptionId} onClick={triggerSkill} disabled={!selectedSkill || !legal || selectedTargets.length < legal.minimumTargets || selectedTargets.length > legal.maximumTargets}>{selectedSkill ? "CAST SKILL" : "SELECT SKILL"}</button>}
        {onResign ? <button data-audio-feedback="interactive" type="button" className="resign-battle" onClick={() => setResignConfirmationOpen(true)}>RESIGN</button> : null}
      </footer>
      {manualOpen ? <ManualDialog open onClose={() => setManualOpen(false)} triggerRef={manualTriggerRef} navigationMode="embedded" /> : null}
      {(error || fullscreenError) && <div className={`ui-error ${errorKind ?? ""}`} role="alert"><strong>{errorKind === "stale" ? "STATE RECONCILED" : errorKind === "rejected" ? "COMMAND REJECTED" : "BATTLE NOTICE"}</strong><span>{error ?? fullscreenError}</span>{errorKind === "disconnected" && provider.retryPendingCommand ? <button type="button" onClick={() => void retryPendingCommand()}>RETRY SAME COMMAND</button> : null}</div>}
      {entryCountdown !== null && (
        <div className="battle-entry-countdown" data-countdown-step={entryCountdown}>
          <section
            key={entryCountdown}
            className={`entry-countdown-value ${entryCountdown === "start" ? "start" : "numeric"}`}
            role="status"
            aria-live="assertive"
            aria-atomic="true"
            aria-label={entryCountdown === "start" ? "Battle start" : `Battle begins in ${entryCountdown}`}
          >
            {entryCountdown === "start" ? "START" : entryCountdown}
          </section>
        </div>
      )}
      {snapshot.phase === "ended" && !entryLocked && (onBattleComplete || onReturnToBuilder) && (
        <div className="completion-backdrop">
          <section className="completion-dialog" role="dialog" aria-modal="true" aria-labelledby="battle-result-title"
            onKeyDown={(event) => {
              if (event.key === "Tab") {
                event.preventDefault();
                if (!completionFullGameLinkRef.current) {
                  completionButtonRef.current?.focus();
                } else if (document.activeElement === completionButtonRef.current) {
                  completionFullGameLinkRef.current.focus();
                } else {
                  completionButtonRef.current?.focus();
                }
              }
            }}>
            <span className="completion-crest" aria-hidden="true">★</span>
            <small>BATTLE COMPLETE</small>
            <h2 id="battle-result-title">{outcomeLabel}</h2>
            <p>The Python battle engine has declared the final result.</p>
            {completionError ? <p className="completion-error" role="alert">{completionError}</p> : null}
            <button data-audio-feedback="interactive" ref={completionButtonRef} type="button" onClick={() => void completeBattle()} disabled={completionPending}>
              {completionPending
                ? temporaryProgressFullGameUrl ? "UPDATING SESSION…" : "SAVING PROGRESS…"
                : completionError ? temporaryProgressFullGameUrl ? "RETRY UPDATE" : "RETRY SAVE" : completionLabel}
            </button>
            {temporaryProgressFullGameUrl ? <a
              ref={completionFullGameLinkRef}
              className="completion-full-game-link"
              href={temporaryProgressFullGameUrl}
              target="_top"
              rel="noopener noreferrer"
            >PLAY FULL GAME</a> : null}
          </section>
        </div>
      )}
      {resignConfirmationOpen && onResign ? (
        <div className="battle-resign-backdrop" role="presentation">
          <section className="battle-resign-dialog" role="dialog" aria-modal="true" aria-labelledby="battle-resign-heading">
            <small>RESIGN BATTLE</small>
            <h2 id="battle-resign-heading">Give up this battle?</h2>
            <p>The server must confirm Resign before you leave this battle.</p>
            {resignError ? <p className="completion-error" role="alert">{resignError}</p> : null}
            <div>
              <button data-audio-feedback="interactive" type="button" disabled={resignPending} onClick={() => void confirmResign()}>{resignPending ? "WAITING…" : resignError ? "RETRY" : "YES"}</button>
              <button data-audio-feedback="interactive" type="button" disabled={resignPending} onClick={() => { setResignConfirmationOpen(false); setResignError(null); }}>NO</button>
            </div>
          </section>
        </div>
      ) : null}
      {inactivityWarning ? <aside className="battle-inactivity-warning" role="status">{inactivityWarning}</aside> : null}
      {inspectedHero ? <HeroStatsDialog hero={inspectedHero} updating={isPlaying} onClose={closeHeroStats} /> : null}
      {mode === "mock" && <p className="fixture-note">FIXTURE PREVIEW · Outcomes are scripted; Python remains gameplay authority.</p>}
    </main>
  );
}
