# WP5.2 — Interlocking Battle States / Thunder Pot (final selection)

**Status, 2026-12-07 AEDT:** The Owner approved `loct-interlocking-battle-states-thunder-pot-1920x1080.png` as the final Interlocking Battle States inline image and inserted it into the itch.io Draft page in place of the original Skill & Status Interaction screenshot. The rendered desktop page passed Owner visual acceptance. This is an **illustrative marketing infographic, not a game screenshot**. The original screenshot and preview/comparison assets remain preserved. No further image refinement is requested. Local documentation synchronization was accepted and WP5.2 is **closed** in the authoritative v1.2 Marketing records; WP5 remains open.

## Mechanic audit

- **Identity and setup:** The approved roster names are Warrior Defence (`hero.warrior.defence`), Mage Comprehensiveness, Rogue Comprehensiveness, and Priest Discipline (`docs/GDD/Hero_System.md`). Both teams use the approved **2v2 Side by Side** formation, placing both members in front (`game/formation_rules.py`, `docs/GDD/Combat_System.md`). This makes Rogue Comprehensiveness's **Sharp Blade** melee attack legally able to target the Mage before the control effect. The red arrow is a possible legal attack, not a guaranteed AI choice.
- **Thunder Pot:** `heroes/warrior.py:229,301-379` registers Warrior Defence's ranged-projectile, multi-target, two-target damage skill. It affects both enemy heroes in this 2v2 illustration. A landed hit against a non-control-immune target sets `status['scoff']`, attaches a one-round `Scoff` debuff sourced to Warrior Defence, and also grants the Warrior's Shield Defence resistance buff. Evasion and immunity are resolved before on-hit effects (`skills/skill.py`, `docs/GDD/Combat_System.md`). The infographic depicts the **successful, unblocked hit** branch, with both enemies marked Scoffed.
- **Forced action:** `heroes/hero.py:1301-1337,1461-1488` gives a Scoffed actor an engine-selected damaging action against the living Scoff source; `battle_api/adapter.py:3250-3348` executes that forced action without ordinary player choice and reconciles legal targets. Rogue's available single-target Sharp Blade or Poisoned Dagger can legally target the front-row Warrior. Scoff is consumed by that forced turn; the source dying, incapacitation, missing attacks, and multi-target actions have their own branches. Therefore **“Threat Redirected” applies to the illustrated Rogue's next forced attack while Scoff is active**, not every enemy attack or universal immunity for the Mage. The second enemy can still be a separate threat.
- **Name and icon:** The engine and UI call this taunt-type control **Scoff**, not “Taunt”. The UI registry `web-ui/lib/battle/assets.ts` supplies `status.scoff` with the `!` glyph and no image asset. The infographic uses that same `!` marker and labels the effect “Scoff (Taunt-type control)”; it does not invent a status-art file.
- **Focused existing regression evidence:** `.venv/bin/python -m pytest -q tests/test_action_restrictions_integration.py tests/test_evasion_effect_boundaries.py -k 'scoff or thunder_pot'` → **8 passed, 16 deselected** (2026-12-07). No gameplay changes were made.

## Art and construction

The deterministic `build-thunder-pot-showcase.mjs` script uses the existing `sharp` dependency to crop and composite **existing**, unchanged PNG artwork into an SVG-drawn dark tactical layout. Source art resides under `web-ui/public/game-images/heroes/`:

| Source | Existing asset |
| --- | --- |
| Warrior Defence portrait | `Warrior-Defence/portraits/Avatar_Warrior_Defence.png` |
| Mage Comprehensiveness portrait | `Mage-Comprehensiveness/portraits/Avatar_Mage_Comprehensiveness.png` |
| Rogue Comprehensiveness portrait | `Rogue-Comprehensiveness/portraits/Avatar_Rogue_Comprehensiveness.png` |
| Priest Discipline portrait | `Priest-Discipline/portraits/Avatar_Priest_Discipline.png` |
| Thunder Pot skill artwork | `Warrior-Defence/skills/Warrior_Defence_Thunder_Pot_128x128.png` |
| Series visual reference | `../WP5_2_Formation_Tactics_Review/loct-formation-showcase-c1-tactical-1920x1080.png` |

No new hero art, skill art, fabricated screenshot, or gameplay data was generated. The SVG supplies only layout, arrows, typography, borders, the illustrative green protection marker, and the same `!` status glyph used by the current UI. Original artwork and the approved Formation Matters C1 file remain untouched.

## Review files and assessment

| File | Dimensions | Size | Purpose |
| --- | --- | ---: | --- |
| `loct-interlocking-battle-states-thunder-pot-1920x1080.png` | 1920 × 1080 | 807,279 bytes | Full marketing image. |
| `loct-interlocking-battle-states-thunder-pot-preview-920.png` | 920 × 518 | 347,625 bytes | Expected itch.io display-width check. |
| `loct-interlocking-battle-states-thunder-pot-preview-460.png` | 460 × 259 | 143,844 bytes | Half-width readability check. |
| `loct-interlocking-vs-formation-comparison-1840x570.png` | 1840 × 570 | 766,728 bytes | Series consistency comparison with Formation Matters C1. |

At 920 px, the heading, role portraits, before/after attack arrows, Thunder Pot icon and Scoff markers remain clear; the fine-print qualification is more comfortable at full size. At 460 px, the tactical sequence and bottom statement remain legible, but hero detail and qualification text are intentionally small. The side-by-side 2v2 formation was chosen for a legally reachable pre-Scoff melee threat. Priest Discipline is a visually distinct second enemy and receives Scoff from the same two-target skill; the infographic focuses on Rogue's redirected attack, not the Priest's future action. The colour/arrow/icons carry redundant meaning so the message does not depend on colour alone.

**Review history and remaining gate:** The mechanic audit and focused test evidence above supported the original Owner review request. The Owner subsequently accepted the appearance and inserted the image into the Draft page on 2026-12-07; this does not change the recorded mechanic qualifications or claim that Marketing independently reran the tests. The local image-preparation work did not change gameplay/UI source or Production. WP5.2 is closed; mobile layout and release-specific disclosure/rights checks remain open under WP5 and the later readiness gates.
