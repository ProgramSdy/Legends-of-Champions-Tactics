# Web UI Architecture

The web client is a Next.js presentation client under `web-ui/` connected to
the thin Python adapter. Python remains the sole gameplay authority.

## Boundaries

- `lib/battle/types.ts` mirrors the v1 serializable battle contract and the
  additive UI-002 creation configuration.
- `lib/battle/liveProvider.ts` is the only HTTP-aware frontend module. It owns
  save-slot, progression, roster, and envelope validation, configurable session
  creation, command transport, and normalized rejection/network errors.
- `lib/battle/fixture.ts` owns stateful scripted fixtures; they are presentation
  outcomes, not TypeScript battle rules.
- `lib/battle/formations.ts` is the single duel/duo/trio coordinate registry.
  Format is derived from authoritative team size. The owner-approved 2v2
  presentation uses `1.04` for both Front and Rear figures and `0.94` for the
  upper/far plus `1.04` for the lower/near Side by Side figure on each side.
  These are presentation-only formation multipliers applied in addition to the
  per-definition hero figure scale. 3v3 selects a size-specific coordinate set
  from each side's snapshot `formations` value. Both use the supplied ordered
  combatant `slot` and `position`; the registry never assigns or infers a
  gameplay position. It may also provide visual-only depth and scale values.
  Each transient HP HUD stays in the same figure layer as its effects and target
  control, centred directly above the measured and scaled hero artwork; the
  formation registry does not offset panels into separate horizontal lanes.
- `lib/battle/usePresentationQueue.ts` orders semantic events, applies supplied
  post-event values (including additive status stack counts), and reconciles to
  the final snapshot. Typed semantic
  events always drive playback and state; additive `battleLog` events carry
  Python-authored display prose. A generation token makes skip/replay
  race-safe.
- `lib/audio/soundDefinitions.ts` owns stable sound IDs, categories,
  per-ID cooldowns, volume, and replaceable procedural/file/layer provider
  definitions. `lib/audio/AudioManager.ts` is the sole browser playback
  boundary: it loads `jsfxr` lazily after trusted interaction, caches generated
  sounds, deduplicates semantic occurrences, and absorbs unsupported-audio or
  autoplay failures. Components never import `jsfxr`.
- `components/audio/UiAudioBoundary.tsx` wraps the App Router children once and
  delegates ordinary interaction feedback through `lib/audio/uiAudio.ts`.
  Enabled native buttons, links, form controls and their labels are eligible by
  semantic convention; an accessible custom control opts in with
  `data-audio-feedback="interactive"`. Disabled, `aria-disabled`, hidden,
  inert, decorative and noninteractive elements remain silent. Pointer entry
  and keyboard focus use `ui.hover`; one native activation uses `ui.click`.
  The boundary unlocks the singleton from pointer, touch or keyboard action and
  never listens to typing, value changes, scrolling, or document-global events.
- `lib/audio/battleAudio.ts` maps the ordered active `BattleEvent` to a stable
  sound ID; it does not own ordinary control feedback. Its event callback is
  invoked only at `usePresentationQueue`'s ordered active-event step—not from
  snapshots, raw provider responses, or the battle log—so initial state,
  reconciliation, rerenders, and skipped pending events cannot replay sound.
- `lib/battle/assets.ts` owns definition/status presentation and fallback
  metadata. Battle skill cards use its optional skill-art path inside the
  existing square icon; missing or failed artwork falls back to the registered
  glyph without changing the skill button or combat state.
  Treat a newly supplied skill image as one presentation integration: map its
  stable skill ID once, render it in the battle skill card and the Hero Gallery
  Skill Introduction summary, then map every applicable engine-authored status
  ID from that skill to approved status art for Team Information and Hero Stats.
  A skill with no persistent buff/debuff has no status-icon step. Status art may
  reuse the skill image when legible at status size; otherwise use a simplified
  approved derivative. The shared status renderer owns image/glyph fallback;
  it must not change status identity, stacks, duration, tooltip, or combat
  authority. New icon integration is incomplete until all applicable surfaces
  have been checked together, including a missing-image fallback.
- `lib/battle/battleBackgrounds.ts` owns the fixed BG03 battle-scene background
  constant used by presentation only.
- `components/startup/StartupScreen.tsx` owns the cinematic title presentation
  and accessible save-slot dialogs at `/`. START fetches five summaries; New,
  Load, and confirmed Overwrite call only `liveProvider` slot actions and route
  after success. React never authors starter progression or active identity.
- `components/stages/stage-config.ts` owns presentation-only stage IDs, display
  names, enabled state, map-percentage hotspot geometry, and separately tuned
  Team Builder preview-focus metadata. Inactive stage definitions omit these
  values so they cannot render as controls before approval.
- `components/stages/structured-stage-config.ts` mirrors the two approved
  nine-battle curricula for typed rendering and drift detection. The adapter's
  stage response remains authoritative for access, completion, and rewards.
- `components/stages/StageSelectionScreen.tsx` owns the map-bound Arena,
  Warrior's Barrack, and Paladin's Altar interactions at `/stages`, plus the
  title and Development-only Engineering Test & Debugging route control. Hotspots, labels,
  glows, and optional debug outlines share one intrinsic `1672 / 941`
  positioning parent without route controls changing hotspot geometry.
- `components/battle/DebugBattleExperience.tsx` owns `/debug`: it fetches only
  the static roster and creates sessions through the dedicated debug route.
  Its Auto Battle control is exclusive to this Development Engineering flow:
  the shared Battle Screen asks the Debug provider for one revision-bound
  Python specialization-AI action at a time and stops requesting further
  actions when turned off, unmounted, rejected, or completed. Ordinary
  Development Stage/Arena and Public Battle screens do not expose this control.
  Explicit Development mode retains this page and the `/assets` diagnostics
  page. Public `npm run build` uses a disposable source copy without either
  filesystem route before vinext route discovery; the original source and
  shared gameplay/asset modules remain intact. `LOCT_RELEASE_MODE` accepts
  exact `development` or `public`, with missing/invalid values public-safe.
  Server-rendered mode props hide the Stage Engineering link, hotspot overlay,
  and Battle viewport readout publicly without client-side inference.
  `components/battle/ArenaRunExperience.tsx` owns active-slot Arena Run state,
  squad/node UI, and the dedicated launch/completion routes; it never authors
  enemy configuration, node progress, or run randomness locally. It presents a
  just-completed run once with an **OK** route to Stage Map; a later Arena visit
  renders the intentional replacement six-hero squad builder. Its hub and
  squad-builder region retain a bounded right-side vertical scrollbar when
  content exceeds viewport height.
- `components/battle/BattleExperience.tsx` owns the Team Builder/battle
  lifecycle. It loads static roster and authoritative progression/stage data,
  creates Arena or stage-scoped providers, commits friendly victories, and
  refetches authority before continuation. The active profile ID keys the local
  Team Builder subtree so a slot change cannot retain another slot's selection
  state or provider lifecycle.
- `components/battle/TeamBuilder.tsx` owns local pre-battle selection and
  validation only. Arena mode retains editable Battle Rules. Arena and
  structured player matrices use backend-returned unlocked IDs; fixed stage
  enemies use the full static roster. Structured mode renders fixed
  format/enemy data without editable counterpart controls. It contains no hero
  construction, random composition, combat, AI, or targeting rules. Its
  matrix assignment advances within the active side only when the selected
  slot was empty: it searches forward for another enabled empty slot, wraps
  once, and otherwise retains the just-filled slot. Replacements and completed
  teams keep the current slot, while focus remains on the activated Matrix card.
  The separate six-hero Arena Squad Builder remains an ordered toggle flow.
  Team Builder's scrollable grid uses content-sized implicit rows so its team
  panels, Matrix, and launch footer remain in normal vertical document flow
  when viewport height is constrained.
- `components/battle/BattleScreen.tsx` and its child components are generic.
  They contain no API, hero-name, damage, healing, legality, cooldown, status
  duration, turn, summon, or victory rules.
- `lib/battle/presentationConfig.ts` is the sole viewport-mode classifier for
  the live Battle Scene. It classifies Monitor, Laptop Large, Laptop Medium,
  Pad, Pad Mini, landscape Phone, and a contained portrait rotate-device state.
  It selects HUD layout only; hero artwork instead follows measured battlefield
  background scale. No component derives a display mode from its own viewport
  check. For engineering verification, the
  battlefield's top-right non-interactive readout displays the current viewport
  dimensions and the resulting active configuration.

## Battle Presentation Projection

The Battle Scene remains a non-scrolling screen HUD. It has five conceptual
responsibilities, sharing only the battlefield projection where appropriate:

1. **Arena / World Background** — battlefield artwork and crop.
2. **Combat Actors** — formation-slot figures and future temporary actors.
3. **Combat VFX** — projectiles, spells, hits, and ground effects.
4. **World-Anchored UI** — target controls, figure aura, transient HP HUD,
   floating values, and casting indicators.
5. **Screen UI / HUD** — header, team panels, command deck, controls, and
   dialogs.

The first four use the positioned Battlefield context; Screen UI is not scaled
as a 1920×1080 canvas. `formations.ts` retains the reference percentage anchors
and presentation depth. Its values map directly into the current battlefield;
responsive presentation never multiplies those coordinates or recreates target
legality.

Final actor presentation is
`heroFigureScaleRate × formationScaleRate × battleSceneRate`. Hero rates remain
in `assets.ts`; formation rates/depth/coordinates remain in `formations.ts`.
`sceneScale.ts` measures the CSS `background-size: cover` scale from the actual
Battlefield dimensions and the selected background's source dimensions. The
rate is `0.7 × currentCoverScale / referenceCoverScale`, calibrated to the
Owner's 1897×868 Laptop Large window (1351×560 battlefield, BG03 1536×1024).
`BattleScreen` observes the Battlefield itself with `ResizeObserver`; viewport
mode changes retain their HUD ownership. Artwork, bounded target control,
HP clearance and target-preview anchor consume one scene rate, while formation
X/Y coordinates, depth, combat legality and screen-HUD geometry remain as before.
Available backgrounds have explicit dimensions; a custom image is measured on
load rather than assuming BG03's pixel size. Per-background landmark/camera
calibration has not been owner-approved. Existing mode-specific HUD dimensions
still produce battlefield-size discontinuities at some breakpoints; Pad Mini
and Phone can have very small 3v3 targets without a coordinated scene zoom.

BUG-005 keeps 1v1 X and scale unchanged but binds both duel *foot* Y anchors
to `duoFormationRegistry["front-rear"]` at 68% rather than the former 80%.
The formation slot carries figure art, bounded hit control, ground indicator,
overhead HP, target indicators, effects and preview anchors together; no
separate HUD offset or combat position change is needed. The command deck is
screen HUD, not scene-scaled: Monitor/Laptop Large Acting Hero widths and skill
track fractions are calibrated against the available three-column grid, with
four equal skill cards and approximately stable log width. Long names wrap in
a min-width-zero content track. At narrow widths, icon-above-title cards and
mode-specific skill/log fractions preserve readable controls without altering
the battlefield projection or the BUG-004 scene-scale formula.

## Authority and Reconciliation

Team Builder sends battle size, ordered teams, enemy composition mode, enemy
control mode, and optional seed. Both 2v2 and 3v3 requests additionally send a
size-specific `playerFormation`; they send the matching `enemyFormation` only
for a player-controlled enemy. For a computer-controlled enemy the field is
omitted and the adapter uses the seeded session random source. The adapter
validates the request, assigns each engine hero's `front`/`rear` position, and
constructs the session. Random enemy selection and all computer turns happen
in Python.

Commands carry the expected revision, actor, skill, and selected target IDs.
The explicit provider `turnControl` boundary must accept commands before the UI
enables interaction; `legalActions` then enables exact skills and targets.
React never interprets Stun, Scoff, or another status to decide command
ownership. Local selection is allowed; HP, statuses, cooldowns, turns, defeat,
and outcomes are never optimistic.

The battlefield consumes each snapshot combatant's `position` and `slot` for
ordered placement. A 3v3 side's presentation coordinates and visual depth are
keyed by its adapter-authored snapshot formation ID, side, and ordered slot;
they are not derived solely from combat `front`/`rear`. The frontend registry
controls only visual scale/stacking and keeps attached UI in the same layer.
Target controls continue to use only the adapter's `legalActions.validTargetIds`;
React does not recreate melee front/rear legality or position-based damage
rules. Each figure's large visual wrapper is deliberately non-interactive;
only its bounded target button receives pointer and keyboard input. This keeps
the approved 3v3 visual-depth stack from blocking a valid far figure through a
near figure's transparent layout box. Where two actual target-button rectangles
overlap, the established higher visual-depth figure receives the pointer.

During playback, explicit turn events identify the transient acting hero,
restriction reason, status application/removal, and supplied post-values while
all command controls remain disabled. The supplied final snapshot then replaces
visible state. Rejected and stale commands reconcile an authoritative snapshot
and show distinct feedback. Loading, disconnected, and adapter-error states
expose retry boundaries.

The presentation queue processes every typed semantic event even when
`visibleInLog` is false. That flag suppresses only the event's generic log copy
when an ordered, sanitized `battleLog` line from Python already describes it.
The client displays `battleLog` prose but never parses it for state, legality,
identity, or animation decisions.

UI-033 Hero Stats inspection is a read-only projection of the queue's
`visibleSnapshot`, keyed by runtime combatant ID rather than by hero definition
or a stored object reference. Occupied cards on either side expose the same
button, including defeated heroes and summons; empty slots do not. A native
modal dialog keeps battle controls behind its top-layer input boundary while
presentation continues. Current HP follows ordered `hpAfter` values. Because
events lack authoritative intermediate stat values, all attributes/deltas show
`Updating…` while a script is playing; effect identities follow visible status
events, but stack/duration details likewise show `Updating…` until the final
snapshot replaces the visible one. No provider call, command, selection reset,
or client-side status/stat formula is involved in opening the dialog.

The pre-alpha audio projection follows the same ordered event boundary.
`battleStarted`, a lunge `characterMoved`, `damageApplied`, `attackEvaded`, and
`characterDefeated` map respectively to `battle.event`, `battle.skill`,
`battle.damage`, `battle.evade`, and `battle.defeated`. `statusApplied` maps to
`battle.buff` or `battle.debuff` only when its authoritative
`statusPresentation` says so; neutral/unknown status presentation is silent.
Each battle-event occurrence has a Battle Screen instance plus event
sequence/ID dedupe key, while battle-event cooldowns remain zero so distinct
adjacent damage or status events are never collapsed. Loading an existing
snapshot/log is silent, and opening events sound only if the queue deliberately
presents them after browser audio has been unlocked by user interaction.
When supported, the Battle Screen accepts the browser's sticky
`navigator.userActivation.hasBeenActive` signal from the preceding Team Builder
launch as that interaction; browsers without this API stay silent until the
first eligible application-root pointer, touch, or keyboard activation. The
shared application boundary supplies only `ui.click` and `ui.hover` across
Startup, Stage Map, Team Builder, Arena Run, Battle, Debug, and Asset Registry;
it cannot emit or infer a semantic battle sound.

## Session Lifecycle

The application first opens the cinematic title scene at `/`. Activating its
keyboard-accessible `START GAME` button opens the five-slot dialog. Only a
successful create, load, or confirmed overwrite opens `/stages`; enabled map
controls navigate to `/game?stage=<stageId>`. `GamePage` resolves the enabled stage and
passes its ID to `BattleExperience`; direct or invalid `/game` visits fall back
safely to Arena. This does not alter `BattleCreateConfiguration` or any battle
request. `/assets` remains a development route and returns directly to `/game`,
never through the title screen.

Arena `BattleCreateConfiguration` contains `battleSize`, `playerTeam`,
`enemyCompositionMode`, optional `enemyTeam`, `enemyControlMode`, and optional
`seed`. Its discriminated 2v2 and 3v3 branches require a size-specific
`playerFormation` and additionally require a same-size `enemyFormation` when
enemy control is `player`; the 1v1 branch prohibits both formation fields. The
roster is loaded from `GET /api/v1/heroes`; the client rejects wrong-version or
malformed roster responses.

The Game Manual consumes the same catalogue through the stricter
`fetchHeroGalleryRoster` boundary. It requires the additive configured ranges,
stable skill inventory, typed skill `reference` facts, and unlock-source fields
before rendering the Gallery; an incomplete response becomes a recoverable
Gallery error rather than client-derived data. Human-authored introductions,
battle-style copy, skill descriptions, and optional tips are edited only in
strict per-hero YAML under `web-ui/content/hero-gallery/`. The Node content
builder validates the fixed hero/skill ID coverage and emits the typed generated
registry consumed by the browser; the browser neither fetches YAML nor derives
mechanical values from it. Gallery ownership is independently fetched from
`GET /api/v1/progression`. The Manual dialog owns its focus trap, Escape and
return-focus behavior. Stage Map-origin options continue to use the read-only
`/manual/heroes` and `/manual/battle-instruction` routes. Battle-origin options
reuse those content components as embedded Manual views without changing route
or unmounting `BattleScreen`/its live provider; Back returns to the Manual menu
and Escape returns to the same battle. The embedded views have no ×; the menu
retains its ×. `SoundPreferenceProvider` restores its
browser-local setting only after mount, gates the central `AudioManager`, and
never replays events or changes battle-event ordering.

`BattleInstructionExperience` presents six internal chapters from the
schema-validated, owner-editable `web-ui/content/battle-instruction/manual.yaml`.
The content builder emits a typed module at build time; browser code does not
fetch YAML or calculate combat rules. Chapter 03 keeps its static 1v1 Duel
reference, while its five selectable 2v2/3v3 diagrams fetch the exhaustive
read-only `GET /api/v1/manual/formation-demonstration` catalogue once. A strict
typed boundary rejects missing or malformed rule scenarios and shows an
unavailable/retry state rather than inventing target eligibility or percentages.
React stores only the selected formation/attacker/attack type/front-defeated
scenario and renders the matching Python-authored target results and
explanation. `web-ui/lib/battle/formations.ts` supplies presentation
coordinates only; no live session, progression, or RNG state is involved.
Round caps and the timeout example remain read-only facts verified against
Python, not a second rules engine. Desktop vertical tabs,
the compact chapter select, Previous/Next controls, and numbered markers on a
current no-save battle screenshot change only the Instruction's internal view.
The screenshot has a labelled schematic fallback. None of these controls
change the surrounding Manual route, mounted battle, or Back/close behavior.

`fetchHeroGalleryRoster` additionally compares every catalogue definition ID
and its exact skill-ID set with that generated editorial registry. A phased or
malformed API/content mismatch is rejected as recoverable Gallery data before
rendering, instead of allowing a missing local-copy lookup to produce a blank
panel or an exception.

`SkillReferenceCard` remains generic for audited numeric-reference states: an
unavailable value with the adapter-owned `Target-dependent` label and
calculation metadata renders the existing yellow calculation trigger and its
accessible dialog. The dialog displays backend-authored copy verbatim; it does
not implement a per-hero formula. Weapon Master Fatal Strike and Armor Crush,
Warrior Defence's three damage skills, and Berserker's Moon Slash and Strike
of Meteorite therefore reuse the established Shadow Word Pain/Rogue path.
Paladin Retribution's Hammer of Anger and Protection's Hammer of Revenge and
Heroic Charge use that same component and backend-authored popup; fixed
Paladin/Priest Discipline direct-power ranges use the existing numeric row.
Mage Comprehensiveness's Fireball, Arcane Missiles, and Frost Bolt also use
this adapter-authored Target-dependent path; Arcane's formula is explicitly
per target, not a client-derived pair total. Their popup copy contains only
the audited direct-damage equation; React still renders backend-authored text
verbatim.
The Defence/Berserker entries have no explanatory card note; the strict
client decoder accepts their required empty string while still requiring the
reason, label, and calculation fields. Antivenom Potion's available
self-healing range uses the ordinary facts-grid row. Protection's Heroic Charge
and passive Holy Aura also use the existing Base Healing row. The generic row
order places it after Base Damage when present and before Target Type; the
Gallery-corrected Heroic Charge name does not alter its historical skill ID.

The typed skill reference also requires a `continuousDamage` numeric reference.
Most skills supply `notApplicable`; when the adapter supplies an audited value,
the generic row builder renders **Continuous Damage** immediately after
**Base Damage**. Holy Word Punishment's box shows only the engine-authored
9–16 range, with no note or branch rows now that new and recycled debuffs share
the same rounding rule. This catalogue value is per activation before target
receipt, not guaranteed total damage or actual HP loss; React does not
reconstruct the formula.

The Gallery facts grid also renders the adapter's nullable `cooldownRounds`
as a **Cool Down** box with `N Rounds` only when a positive counter is present.
It never derives a cooldown from active battle snapshots, effect duration,
skill text, or a browser-side timer; skills without an engine-assigned
cooldown have no box. **Cool Down is the last applicable row** after the
damage/healing, target, skill and damage-classification facts. The grid flows
without placeholder cells and collapses to a single column at narrow widths.

New hero/skill work must audit live mechanics and update the stable skill IDs,
typed Python reference, and matching per-hero YAML/validated registry together.
Keep a target-dependent damage formula in backend-authored popup text, not in
React; publish an audited baseline range only when its bounds are proven.
Descriptions can contain reviewed numeric prose, but YAML is not the authority
for structured combat facts and its schema check cannot prove prose accuracy.
The checklist in `GDD/Skill_System.md` is the stable integration gate.

The existing Active Skills/Passive tabs also place Warrior Berserker's
engine-triggered Blood Frenzy marker under Passive. Its editorial explanation
comes from the Berserker YAML, while the typed adapter reference supplies
only self/effect and inapplicable numeric states. No Gallery formula or
activation probability is calculated in React.
Priest Discipline likewise shows Holy Concentration under Passive from the
read-only catalogue and its editorial YAML. That catalogue-only reference describes
the existing low-HP Holy Word Redemption extra-recipient behavior; it does not
add a selectable battle action or a frontend activation calculation. The
Battle skill deck also renders the approved Holy Concentration artwork as a
presentation-only passive card after the three active skills, using the same
non-interactive card boundary as Wrath of Crusader. It does not create a
`SkillState`, legal action, target, status icon, or additional Redemption rule.
Paladin Retribution likewise shows Wrath of Crusader in the Passive tab from
the read-only catalogue and editorial YAML. Its buff and Hammer/Flash bonuses
remain in the existing Python skills; the Gallery does not add an action or
calculate those bonuses in React.

UI-020 additionally loads `GET /api/v1/progression` for selectable definition
IDs and `GET /api/v1/stages` for the two curricula, step access, and
campaign-specific Learner/Tactics availability and completion. The structured
experience owns mode state by active profile and campaign so battle-button
remounts do not reset it. A new profile/campaign entry defaults to Learner.
The footer selector consumes server availability and cannot locally unlock
Tactics; the backend revalidates at launch. Structured launch posts the player
team, selected mode, a size-valid player-selected formation for 2v2/3v3, and
a per-launch opaque `attemptId` to the one-based stage battle
route. Normal player launch omits seed; deliberate developer/API seed support
remains. Python supplies
the fixed enemies, computer control, and fixed enemy formation.
Structured Team Builder presents that pre-battle-known enemy formation as a
read-only selected card among the size-valid enemy cards. Arena Run shows
read-only enemy cards without a selected value even when its node data carries
a formation; this is a presentation choice and does not change the stored
node or battle authority. Free-form computer battles also show no selection
because Python chooses the formation at battle creation; the browser does not
infer one from local radio defaults. Player-controlled enemy formation remains
an editable radio choice. No separate “PREDEFINED · NOT EDITABLE” pseudo-label
appears below fixed enemy formation cards.

Returning from an ended battle discards the provider and keyed battle
component. This clears the battle ID, cached snapshot/revision, presentation
generation, timers, log, selections, and modal state. Arena then returns to
its local builder. In a structured stage, `BattleScreen` forwards the actual
typed `BattleOutcome`. Non-victories return to the same preparation state.
`LiveBattleProvider` reuses one secure attempt ID for creation retries within
one player-facing Arena/structured launch; a subsequent deliberate Enter
Battle creates a new provider and ID. The ID is not a combat seed. Generic
free-form and debug battle payloads remain unchanged. A reload does not
restore the old process-local battle session or automatically create a
replacement. A same-ID replay can return the original session after another
tab changes Arena progress, but that obsolete session cannot commit progress.
Friendly victory calls the stage session completion endpoint; React advances
only after the atomic commit and fresh progression/stage fetch succeed.
Learner retains sequential continuation and backend-authored reward
notifications. Unlocked Tactics offers any configured battle, records its own
completion, and has no reward notification. Replay never reopens a reward
when `newlyGrantedRewards` is empty. Arena and Debug remain separate and do
not receive a mode selector or changed computer policy.

After the Team Builder enters a battle, the live `BattleScreen` mounts and
creates the session while a centered `3 → 2 → 1 → START` overlay keeps the
fully composed battlefield non-interactive. The background, figures, team
panels, turn chrome, and command deck remain visible. Numeric steps use one
stable metric box; `START` has a deliberately separate label treatment. When
an opening script is present, the UI waits for the overlay to finish, presents
the script from its authoritative pre-resolution snapshot, and only then
allows commands. The queue cancels stale timers and scripts on retry, unmount,
or a new provider.

## Assets and Accessibility

Approved heroes use stable definition-ID keyed placeholder-ready portrait,
figure, thumbnail, class, active, and defeated metadata. Missing assets use
class, generic, then initials fallbacks. `/assets` exposes asset diagnostics.

Final battlefield figures are registered by stable hero definition ID. Public
art under `/game-images/` loads from its direct static URL rather than the
framework image optimizer, while genuine load failures retain the normal
fallback chain. Requested final figure artwork keeps its source orientation on
the friendly side and is horizontally mirrored on the enemy side. Mirroring is
limited to the image pixels; formation movement, target controls, overhead HP
HUD, labels, portraits, and thumbnails are unchanged.

Current final figure registrations cover Paladin Protection, Retribution, and
Holy; Priest Comprehensiveness and Discipline; Warrior Defence, Weapon Master,
and Berserker; Mage Comprehensiveness; and Rogue Comprehensiveness. The Holy
registry uses the canonical public path
`/game-images/heroes/Paladin-Holy/figures/Paladin_Holy.png`; it is the
hash-preserving rename of the owner-supplied Holy artwork.

Battle-session display names come from the adapter and are presentation data;
stable definition and combatant IDs remain the only identity keys. Side cards
show faculty and specialization together, while summons retain their explicit
summon label.

Icon controls have accessible names, status tooltips are pointer/keyboard
reachable, and focus is visible. Team Builder uses native radio and input
controls for Battle Rules, plus native buttons for player slots, specified-enemy
slots, and Hero Selection Matrix assignment. Matrix and slot imagery use
the shared `AssetImage` requested/class/initials fallback chain in a bounded
media frame. The battle-completion dialog moves and contains focus on its
Return action. Effects honor reduced motion and never determine outcomes.
The player matrix reserves a stable profession definition ID already assigned
to another player slot, while keeping the information focusable and explaining
why it cannot be assigned. Different specializations in one faculty and the
same definition on opposing sides remain valid; the backend revalidates every
player-authored launch. No saved selection is silently changed.

`StatusIcon` is the shared status renderer for Team Information cards. It
displays a supplied valid stack count in a compact lower-right badge, retaining
the exact count in its tooltip and accessible name. The presentation queue uses an explicit event count when
provided, preserves an existing count for legacy events that omit it, and lets
the final Python snapshot win after playback.
The shared viewport-bound overlay portal places status tooltips and desktop
target previews relative to their actual trigger, preferring above, flipping
below when needed, and clamping to the visible viewport with an edge margin.
It recalculates on resize, scroll, size, and moving anchors; pointer hover and
keyboard focus use the same content and association. Compact target previews
retain their established battlefield dock, while dialogs stay viewport-sized.
Hero Stats Active Effects uses the same `StatusIcon`. Its optional status art
comes from `statusRegistry`, which reuses registered skill artwork for the
three Rogue statuses; unregistered or failed images keep the status glyph.
This presentation mapping does not classify or alter status mechanics.

Battle figures use one contained, bottom-aligned, 172px-wide footprint for
direct final artwork and the fallback renderer. A loaded final image reports
its intrinsic dimensions to the figure and establishes its own frame height;
missing or failed images retain a 202px fallback frame. The transient HP HUD
uses that frame and the formation scale to preserve a 12px visual clearance.
Each figure owns its centered aura and transient target-bound effects. Healing appears green; an additive adapter
`statusPresentation` value authoritatively selects blue buff or red debuff
rings. The client never classifies a status locally. Attack-lunge direction is
derived from the acting combatant's side while the authoritative formation and
combat positions remain unchanged.

Shadow Evasion's sustained battlefield presentation is derived only from the
current combatant snapshot: a living Rogue figure whose `statuses` includes
`status.shadow_evasion` renders its artwork at half opacity. Ordered status
events update that same visible snapshot during playback, and final snapshot
reconciliation removes the treatment without a frontend duration or timer.
The opacity is scoped to figure artwork, preserving target controls, auras,
health UI, effects, formation scale/depth, and accessibility content.

The additive typed `damagePrevented` event is rendered only at its supplied
target as a golden shield and visible zero damage. It is emitted by the adapter
only for the engine-authored Shield of Protection prevention reason; React does
not infer prevention from unchanged HP, a snapshot status, or hero identity.
Status registry expansion is likewise cross-boundary: each adapter-visible
stable status ID requires matching frontend metadata and shared-icon/effect
regression coverage before a new hero is exposed.

`lib/battle/assets.ts` owns `heroFigureScales`, a centralized, stable
definition-ID registry for battlefield-only visual tuning. Values multiply a
hero's formation scale without changing portraits, team cards, engine state, or
API payloads. The present non-neutral values are owner-approved visual tuning;
unknown IDs use the neutral `1.0` default.

The Team Builder and `/assets` registry are finite, keyboard-focusable desktop
scroll regions with a stable scrollbar gutter when their content overflows.
Their mobile layouts retain normal document scrolling.

## Battle Information Transparency

`useBattlePreview` is the revision-bound lifecycle boundary for the audited
preview allowlist. It debounces, aborts superseded requests, validates echoed
actor/skill/target identity, and clears stale responses. `LiveBattleProvider`
decodes the additive `damage`/`healing`/`prevented`/status-only primary and discriminated
material consequences; `BattleScreen` only presents that data in the anchored
card or compact dock. Healing never displays Hit Chance. Binding's secondary
recipient, Shadow Word Pain, and Paladin Wrath copy are all selected from the
server-authored consequence kind, without client formulas or state inference.

The current scope is explicitly finite: the original Mage/Rogue skills plus
Priest Comprehensiveness Holy Smite/Shadow Word Pain/Binding Heal, Paladin
Retribution Hammer of Anger/Crusader Strike/Flash of Light, Paladin Protection
Hammer of Revenge/Shield of Righteous/Heroric Charge, Paladin Holy Purify
Healing/Holy Blast/Shield of Protection, Priest Discipline Penance/Holy Word
Redemption/Holy Word Punishment, and all nine active published Warrior skills.
Holy Aura is passive-only and excluded. Moon Slash, Holy Blast, Thunder Pot,
and Holy Word Punishment use the established per-target draft/full path;
Antivenom Potion,
Warlust, and Shield of Protection remain targetless actions but do not present
an Acting Hero self-preview overlay. The typed revision-bound preview path
remains available to the provider; targetless UI state clears without leaving
a stale request or popup. Warrior material
rows preserve server-authored first/stack/refresh/extension/replacement/already
active outcomes instead of collapsing them to an "Apply" claim. Paladin
Protection/Holy status, immunity, actor-side, and Purify-candidate rows are
rendered only from typed provider facts; no Paladin formula, random status pick,
or control-state inference exists in the client. Discipline linked-recipient
healing and status-only Redemption rows are likewise server facts; the client
does not choose Penance's side branch, an extra Redemption recipient, or a
status result. For opponent Penance, the adapter additionally owns the
positive selected-target receipt gate: blocked/full-absorption states show no
linked recipient row, while an ambiguous zero-to-positive receipt range is
unavailable rather than approximated. Hover, focus,
and target-button touch activation retain the same non-blocking selection path;
the pointer-transparent presentation clears on departure, abort, stale state,
unavailable result, automatic turn, or unsupported skill.

Battle's target-count instruction is derived from the selected legal action's
required cardinality and current selected target IDs, then rendered in ACTING
HERO rather than under turn order. The Acting Hero profession line is omitted;
side-card professions remain visible with underscores replaced by spaces at
the presentation boundary. The battle header opens the same focus-contained
`ManualDialog` used by Stage Map without navigating or remounting the battle;
the right fullscreen control remains independent.
Within a battle, its Gallery/Instruction options switch to embedded views that
reuse the standalone content components. Back returns to the local Manual
menu and Escape closes to the same mounted battle/provider; Stage Map keeps
its route-mode options and back links. Targeted Heroic Charge and Shield of
Righteous retain target-bound previews but omit the separate Acting Hero
self-preview card.

## Runtime Caveat

Explicit Development mode keeps the local adapter default
`http://localhost:8001`, overridable with `NEXT_PUBLIC_BATTLE_API_URL`.
Public mode compiles to a same-origin API base, uses credentialed requests and
an in-memory CSRF token, and does not include the Development adapter URL in
the verified Public artifact. The shared `PublicSessionProvider` loads the
current backend session read-only, exposes the one-time code only during
issuance/replacement, gates protected pages until code acknowledgment, and
clears player state on authentication loss. CSRF rejection triggers read-only
revalidation, not mutation replay. Near expiry, a bounded explicit POST may
refresh the session. BroadcastChannel communicates invalidation/changes
between tabs without broadcasting secrets.

The optional, default-off `TelemetryProvider` is nested under
`PublicSessionProvider`. On a Public hard reload it waits for the read-only
session bootstrap to leave `loading` before sending its first landing/home
observation: authenticated delivery uses the restored in-memory CSRF token,
while anonymous delivery follows the no-session result. The persisted event
ID and backend deduplication prevent duplicate records across reloads. No
telemetry response gates navigation, save, battle, or reward operations.

The five Public slots and active profile are backend-owned. Public Stage/Arena
battle launch, state, preview, command, Resign, and durable receipt all use
owner-bound routes. Resign navigation waits for server confirmation; an
uncertain command keeps its original command ID. The 5/1-minute warnings use
`serverNow`/`expiresAt` and retain their display across same-deadline preview
updates. Battle sessions remain RAM-only without restart resume; durable
settlement receipts can be re-read. The API remains single-worker. Optional
Vite HTTPS certificate and API proxy settings exist only for isolated local
validation and are off by default. On 2026-11-19 the Owner first verified
external HTTPS health and start-screen rendering through GCE/Nginx, then
separately authorized the installed VM's Public Battle gate. The Owner's
public Chrome test passed player/Save Slot flow, structured-battle UI, two
complete battles and progress availability after normal exit/reload. This
does not verify all screens, browser/device combinations, session-security
attributes or final Alpha readiness. See
`docs/Codex/Public_Core_Gameplay_Acceptance_2026-11-19.md`.

## Change Log

- 2026-11-19 — Added Owner-reported public core-gameplay acceptance following
  separate battle activation; broader frontend and release checks remain open.
- 2026-11-19 — Recorded the public HTTPS start-screen milestone without
  treating it as full Public frontend acceptance.
- 2026-11-18 — Documented RELEASE-002 Batch 3 Public session, transport,
  battle and local HTTPS testing boundaries.
- 2026-11-11 — UI-065 added the approved non-interactive Holy Concentration
  Battle card from catalogue-known presentation metadata while retaining
  runtime skill and legal-action authority.
- 2026-11-10 — Documented explicit Development/Public Release mode,
  pre-discovery Engineering route exclusion, and server-provided diagnostic
  presentation gates without changing shared Battle/Team Builder behavior.
- 2026-10-27 — Added structured-only Learner/Tactics mode state, backend-owned
  availability, immutable launch identity, and mode-specific return flow.
- 2026-09-15 — Expanded Battle Information Transparency through the typed
  engine/adapter contract to the approved Priest Comprehensiveness and Paladin
  Retribution skills, including healing, Binding's separate recipient, Shadow
  Word Pain, and current Wrath facts; no generic healing/full-roster fallback
  was introduced.
- 2026-07-29 — Added UI-002 Team Builder, roster discovery, configurable live
  1v1/2v2/3v3 lifecycle, computer-turn boundary, and completion reset.
- 2026-07-30 — Added presentation-only random battle backgrounds selected once
  per newly started battle.
- 2026-08-02 — Retired BG01 and BG02 from live presentation; all battles use
  the fixed BG03 background.
- 2026-07-31 — Added explicit authoritative turn-control gating and transient
  automatic/skip presentation; React does not infer restriction rules.
- 2026-07-31 — Added UI-006 engine-authored battle-log presentation, runtime
  display names independent of stable IDs, full profession labels, and refined
  duel/duo/trio command-deck presentation.
- 2026-08-01 — Registered the Paladin Protection battlefield figure, direct
  `/game-images/` loading, and enemy-only final-figure mirroring.
- 2026-08-01 — Registered final battlefield figures for Paladin Retribution,
  Priest Comprehensiveness, Warrior Defence, and Warrior Weapon Master.
- 2026-08-01 — Normalized the Paladin Protection asset folder and registry URL.
- 2026-08-02 — Added UI-007 shared battlefield figure geometry, target-bound
  effects driven by the adapter's additive status presentation cue, side-aware
  lunges, consistent specified-enemy labels, and bounded Builder/Asset
  Registry scrolling.
- 2026-08-02 — UI-008 replaced the earlier standalone entry countdown with a
  fully composed in-scene overlay and documented the authoritative playable
  opening lifecycle (`openingSnapshot` / `playOpening`).
- 2026-08-03 — Registered supplied final battlefield figures for Mage
  Comprehensiveness and Rogue Comprehensiveness.
- 2026-08-05 — Added the cinematic startup title route at `/`, moved the
  unchanged playable entry to `/game`, and redirected the Asset Registry return
  link to `/game`.
- 2026-08-08 — Added the map-bound `/stages` selector, its single enabled Arena
  control, development-only hotspot debug affordance, and a presentation-only
  six-location configuration.
- 2026-08-09 — UI-013 added the presentation-only Arena query handoff, Current
  Stage preview, Back to Stage Map control, visual player/enemy slots, and the
  Hero Selection Matrix while preserving Battle Rules and the battle-create
  contract.
- 2026-08-09 — UI-014 expanded the live adapter roster to ten definitions and
  refined Team Builder to fixed disabled slots, profession-only identity,
  roster-derived faculty filtering, and bounded Matrix paging.
- 2026-08-10 — UI-016 added the typed engine-authored Shield of Protection
  prevention presentation and completed the adapter/frontend status boundary
  for Paladin Holy and Warrior Berserker's five player-visible statuses.
- 2026-08-10 — UI-017 activated Warrior's Barrack using reusable
  frontend-only structured-stage data, an in-memory outcome-aware three-battle
  lifecycle, and immutable predefined battle teams.
- 2026-08-14 — UI-018 added the typed 2v2 formation request handoff,
  snapshot-position-driven duo placement, player-selectable formation controls,
  computer-enemy formation explanation, and `validTargetIds`-only target
  presentation. Duel placement remains unchanged.
- 2026-08-15 — UI-019 extended the same typed request/snapshot boundary to the
  three approved 3v3 IDs, added size-specific Arena and structured Battle 3
  controls, and replaced static trio coordinates with snapshot-authored
  formation placement while preserving adapter-owned positions and targets.
- 2026-08-15 — Recorded UI-019's formation/side/slot-specific trio visual
  depth boundary: frontend scale/stacking only, never a duplicate combat rule.
- 2026-08-15 — Added registry-owned overhead-panel lanes for crowded duo/trio
  layouts. They are CSS custom properties consumed only by the figure's own
  overhead panel and have no adapter, contract, or gameplay effect.
- 2026-08-19 — UI-020 activated Paladin's Altar and two server-authoritative
  nine-battle curricula, gated matrices by persisted unlocks, and added
  stage-scoped launch/commit, locked-step UI, and reward feedback.
- 2026-08-20 — UI-021 added typed five-slot startup actions,
  active-profile-keyed Team Builder state, and stage-specific Current Stage
  preview-focus metadata.
- 2026-08-28 — Recorded the owner-approved 2v2 formation visual-scale values;
  they remain frontend-only multipliers and do not affect battle authority.
- 2026-08-29 — Removed formation-local overhead-panel offsets. Battlefield
  HP/status panels now share one measured-height, scale-aware centred anchor
  directly above their own hero in duel, duo, and trio layouts.
- 2026-08-29 — Replaced the permanent battlefield HP/status panel with a
  target-bound, event-only HP HUD. Only authoritative damage/healing event
  types trigger it; React does not infer it from status or HP deltas.
- 2026-08-30 — Confined battlefield pointer input to each bounded target
  control. Large transparent figure wrappers no longer block far 3v3 targets;
  target legality and genuine overlap depth behavior remain unchanged.
