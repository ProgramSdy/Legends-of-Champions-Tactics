# WP4.1 — Marketing Image Pack (Owner visually accepted)

Prepared 2026-12-04 for the *Legends of Champions Tactics* itch.io page by Transfinity Studio. The Owner visually accepted the pack and selected `loct-cover-alt-no-tagline-1260x1000.png`; it is **not publication- or rights-approved**. The source application and Production were not changed for capture.

## WP5.2 final inline selection — Owner approved, 2026-12-07 AEDT

The Owner accepted the rendered **desktop itch.io Draft** page with these five inline images, in this order. This supersedes the original WP4.1 five-screenshot selection for the Draft page; it does not alter the original files or their capture/provenance record.

| Order | Page label | Selected file | Type |
| --- | --- | --- | --- |
| 1 | Battle Arena | `loct-battle-3v3-1920x1080.png` | Original approved gameplay screenshot |
| 2 | Team Builder | `loct-team-builder-1920x1080.png` | Original approved UI screenshot |
| 3 | Formation Matters | `WP5_2_Formation_Tactics_Review/loct-formation-showcase-c1-tactical-1920x1080.png` | Illustrative tactical diagram; replaces Tactical Decision Making |
| 4 | Interlocking Battle States | `WP5_2_Interlocking_Battle_States_Review/loct-interlocking-battle-states-thunder-pot-1920x1080.png` | Illustrative Thunder Pot showcase; replaces Skill & Status Interaction |
| 5 | Hero Gallery | `loct-hero-gallery-1920x1080.png` | Original approved UI screenshot |

The Owner inserted both replacement images into the Draft page and accepted the desktop layout. The original `loct-tactical-decision-1920x1080.png` and `loct-skill-status-1920x1080.png`, Formation Candidate C2 and earlier candidates remain available as alternatives. See the two WP5.2 review READMEs for mechanic verification, source-art provenance and readability evidence. No further marketing image creation or refinement is requested.

**Current status (2026-12-07 AEDT):** WP5.2 is **closed** after Owner desktop Draft acceptance and local synchronization of the v1.1 Marketing documents; the authoritative v1.2 Marketing documents record this closure. The no-tagline Cover Image upload, retention of the five original separate Screenshots and existing AI disclosure were subsequently Owner-confirmed. The separate Screenshots are not the same as the final inline image sequence above. WP5 overall remains open: WP2.1 game integration, HTML embed configuration, PLAY NOW destination, functional entry/CTA checks, Follow Development destination and mobile layout remain unresolved. The feedback form/final URL remains a Stage 6.2 dependency; final release-specific rights/audio provenance checks remain. The Draft is not published.

## Pack manifest

All paths below are relative to this directory. File sizes are decimal MB, rounded. The five screenshot exports have a 1920×1080 PNG canvas. They preserve a live 1613×838 browser capture at its original aspect ratio with narrow dark letterboxing; they are **not native 1920×1080 renders**.

| Priority | Asset | File | Dimensions / format | Size | Source and method | Status |
| --- | --- | --- | --- | ---: | --- | --- |
| P0 | Game logo | `loct-game-logo-2400x1200.png` | 2400×1200 PNG, true alpha | 4.18 MB | `web-ui/public/game-images/Game_Logo/Game_Logo_01.png`; AI-assisted grey-background extraction, then proportional resize | Prepared; Owner/rights review |
| P0 | Cover | `loct-cover-1260x1000.png` | 1260×1000 PNG | 2.34 MB | `Game_Startup/Game_Startup_01.png` + prepared game logo + approved tagline; deterministic crop/composite | Prepared; Owner/rights review |
| Review | Cover alternative, tagline | `loct-cover-alt-tagline-1260x1000.png` | 1260×1000 PNG | 2.64 MB | Same source art and logo; logo 700 px wide (55.6% of canvas), raised to top edge; artwork modestly brightened | Prepared; Owner visual choice |
| Review | Cover alternative, no tagline | `loct-cover-alt-no-tagline-1260x1000.png` | 1260×1000 PNG | 2.64 MB | Same alternative composition without tagline | Prepared; Owner visual choice |
| P0 | Page banner | `loct-page-banner-1920x600.png` | 1920×600 PNG | 2.46 MB | `Stage_Map/valley_of_champions.png` + prepared game logo + approved tagline; deterministic crop/composite | Prepared; Owner/rights review |
| P0 | 3v3 battle | `loct-battle-3v3-1920x1080.png` | 1920×1080 PNG | 2.26 MB | Live local Development/debug battle; three real combatants per side, sampled during an actual computer/player turn | Prepared; Owner review |
| P0 | Team builder | `loct-team-builder-1920x1080.png` | 1920×1080 PNG | 1.39 MB | Live local debug Team Builder with three selected owned-available heroes and real formation UI | Prepared; Owner review |
| P0 | Hero Gallery | `loct-hero-gallery-1920x1080.png` | 1920×1080 PNG | 1.19 MB | Live local `/manual/heroes` page showing Priest Comprehensiveness | Prepared; Owner review |
| P0 | Skill & status interaction | `loct-skill-status-1920x1080.png` | 1920×1080 PNG | 2.21 MB | Same live 3v3 battle after authoritative Frost Bolt/Armor Crush/Purify Healing status events | Prepared; Owner review |
| P0 | Tactical decision | `loct-tactical-decision-1920x1080.png` | 1920×1080 PNG | 2.27 MB | Same live 3v3 battle: selected Armor Crush, legal target, backend-authored damage/hit/HP/debuff preview | Prepared; Owner review |
| P1 | Page background | `loct-page-background-1920x1080.jpg` | 1920×1080 JPEG | 0.18 MB | Existing Stage Map art, darkened/softened for unobtrusive page use | Prepared; optional Owner review |
| Review | Contact sheet | `contact-sheet.png` | 1160×1420 PNG | 1.6 MB | Thumbnails of the eight P0 files; local assembly | Prepared |
| Review | Cover comparison | `cover-comparison.png` | 945×286 PNG | 0.37 MB | Three 315×250 previews with labels; original vs both alternatives | Prepared |

The exact 315×250 previews are `loct-cover-1260x1000-thumbnail-315x250.png`, `loct-cover-alt-tagline-1260x1000-thumbnail-315x250.png`, and `loct-cover-alt-no-tagline-1260x1000-thumbnail-315x250.png`. The original full-size cover remains unchanged.

Full source paths are under `web-ui/public/game-images/` unless noted. Promotional exports live here under `docs/Marketing/`, separate from runtime assets; no duplicate runtime files were added.

## Capture integrity and disclosure

- Gameplay screenshots were captured from the running local application using browser UI controls. The 3v3 encounter was launched through the existing debug builder, which does not affect player saves, progression, or Production. Heroes, health, statuses, battle log, target legality, and preview values were rendered by the implemented game; no outcome was invented.
- The development-only viewport diagnostics badge was removed from the **three battle screenshots only**. An AI image-editing pass supplied a small dark arena-background patch; only a feathered 129×62 source-pixel patch was placed into each otherwise unchanged browser capture. This is a cosmetic removal of engineering data, not an alteration to gameplay state or combat claims. The whole-frame AI output was **not** used because it changed unrelated UI details.
- The transparent logo was extracted with image generation from the existing game wordmark. The Owner visually accepted it; rights and final disclosure remain separate. The cover/banner reuse this derived logo. The Owner subsequently confirmed that all underlying game images were created with ChatGPT; see the separate WP4.2 audit for the rights qualification.
- The five screenshot exports are upscaled from 1613×838 to a 1920×1080 canvas to meet the requested delivery format. Native high-resolution retakes are recommended if text sharpness is insufficient on the itch.io page.
- All files were inspected visually and checked for expected dimensions. No Recovery Codes, credentials, personal information, or debugging badge are present in the final exports.

## Existing-asset inventory and rights status

Reusable in-game sources inspected: three 1536×1024 game wordmark variants (`Game_Logo/`), 1672×941 startup battle artwork (`Game_Startup/`), 1672×941 Valley stage map (`Stage_Map/`), three battlefield backgrounds (`battle-scenes/backgrounds/`), and existing hero figures/portraits/skill/status art (`heroes/`). The latter are represented authentically by the live UI captures. Older mock and review screenshots were **not** used, because they may be outdated or annotated.

The Owner confirmed on 2026-12-04 that all game images were created with ChatGPT. No per-asset generation/input-rights record was found in the inspected folders. **WP4.2 audits the commercial-rights and AI-disclosure questions; WP4.3 is final Owner/Marketing asset review.** No rights conclusion is inferred from repository presence or visual approval.

## Deferred / Owner decisions

1. Owner visual approval of the logo extraction, selected cover, banner, five screenshots, and optional background is complete; publication/rights approval is not.
2. WP4.2 commercial rights and AI-disclosure audit, then WP4.3 final Owner/Marketing asset review.
3. P1 Combat GIF and Hero Synergy GIF: deferred. Authentic 6–12 second motion capture would need a separate controlled recording/selection pass; still images are not passed off as animation.
4. P1 Studio Logo: deferred. No approved Transfinity Studio mark was identified; inventing one is a distinct brand-design decision.
5. P2 Social Media Image: deferred; not needed for the essential store page.
6. If the Owner requires **native** 1920×1080 browser screenshots rather than the target-size exports, a wide-display capture session is needed. The current local browser surface rendered at 1613×838.

The gameplay trailer remains outside this pack under WP4.2. Nothing here authorizes publishing the itch.io page or recruiting players.
