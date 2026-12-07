# WP5.2 — Formation tactics image candidates and final selection

**Status, 2026-12-07 AEDT:** The Owner approved **Candidate C1** (`loct-formation-showcase-c1-tactical-1920x1080.png`) as the final Formation Matters inline image and inserted it into the itch.io Draft page in place of the original Tactical Decision Making screenshot. The rendered desktop page passed Owner visual acceptance. C1 is an illustrative marketing diagram, not a gameplay screenshot. Candidate C2, A/B and the original screenshot remain preserved as alternatives. No further image refinement is requested. Local documentation synchronization is complete; WP5.2 closure awaits Marketing Chat confirmation, and WP5 remains open.

## Capture

- **Source:** actual locally running Development game at `http://10.0.0.137:3001/manual/battle-instruction`, Battle Instruction → Formations & Attack Types, captured through ego-lite on 2026-12-06. Browser viewport and captured PNG: **1920 × 1512**, DPR 1. The unusually tall viewport naturally showed the complete interactive section inside its normal scrollable reader; no UI source, DOM layout, game rule, or Production content was changed.
- **Verified state:** 3v3 One Front, Two Rear; Melee; Friendly Front Hero 1 selected; Enemy front line defeated unchecked. The actual backend-authored demonstration showed six positions, a green check and 100% direct-damage adjustment for Enemy Front Hero 1, red crosses and “Protected by front line” for both rear enemies, and the tactical explanation below.
- **Processing:** mechanical crop, proportional scaling and dark `#05070a` padding only, using the local `sharp` image library. No generative image creation/editing, fabricated UI, browser chrome, or gameplay alteration.

| File | Dimensions | Exact treatment |
| --- | --- | --- |
| `loct-formation-tactics-source-1920x1512.png` | 1920 × 1512 | Untouched ego-lite browser-page capture, without browser chrome. |
| `loct-formation-tactics-full-native-1417x1452.png` | 1417 × 1452 | Candidate A: source crop x=244, y=30; retains Battle Instruction heading, chapter navigation, 1v1 reference and the complete interactive demonstration. |
| `loct-formation-tactics-full-1920x1080.png` | 1920 × 1080 | Candidate A native crop fitted proportionally on the requested 16:9 canvas, with dark side padding. |
| `loct-formation-tactics-focused-native-1040x903.png` | 1040 × 903 | Candidate B: source crop x=554, y=566; only the complete demonstration, without page heading, chapter navigation, scrollbars or adjacent content. |
| `loct-formation-tactics-focused-1920x1080.png` | 1920 × 1080 | Candidate B native crop fitted proportionally on the requested 16:9 canvas, with dark side padding. |
| `loct-formation-tactics-comparison-1600x480.png` | 1600 × 480 | Labeled side-by-side composition preview of the two 16:9 candidates. |

## Readability and recommendation

At an approximately **920 px-wide** itch.io display, both 16:9 canvases reduce the tall UI substantially. Candidate A communicates that the image came from the real Battle Instruction page, but its formation controls and result text become too small for reliable reading. Candidate B is immediately more focused, yet its 16:9 padded export still renders the actual content at only about 600 px wide; small labels and the explanation are difficult to read without opening the image.

**Recommend Candidate B's native-aspect-ratio file** if the store page displays it near 920 px wide or supports click-to-expand: at 920 px display width its core content stays approximately 920 px wide and the result cards/explanation remain legible. If the page requires 16:9 thumbnails, Candidate B is the stronger of the two 1920 × 1080 choices, but the limitation should be accepted knowingly. This is a crop/format limitation of the real tall tutorial panel, not a reason to alter the game UI for marketing.

At the initial candidate stage, Owner/Marketing review in the live page was still required. That review and Draft-page replacement were subsequently completed by the Owner on 2026-12-07; the capture and processing evidence above remains unchanged. The local candidate-preparation work did not change the application or Production.

## Candidate C — illustrative formation showcase (2026-12-06)

Candidate C is an **illustrative marketing composition, not a screenshot of the game UI**. Its tactical claim was checked against the actual Battle Instruction capture above and `game/formation_rules.py`: in 3v3 One Front, Two Rear, a front-row melee attacker can target the living enemy front hero at the **100% formation direct-damage modifier**; a living front hero screens both enemy rear heroes from that attack. The 100% label is **not** a promise of final damage after other combat rules. The melee/ranged controls are visual context; only Melee is selected and illustrated.

The deterministic local builder `build-candidate-c.mjs` reuses six existing game portraits under `web-ui/public/game-images/heroes/`. Friendly: Warrior Weapon Master (front attacker), Mage Comprehensiveness and Priest Comprehensiveness (rear). Enemy: Paladin Protection (front), Rogue Comprehensiveness and Priest Discipline (rear). Priest Discipline substitutes for the suggested second enemy Mage to make the six figures visually distinct. C2 additionally uses the existing `web-ui/public/game-images/battle-scenes/backgrounds/Battle_Scene_BG03.png`, softly blurred and darkened behind the diagram. All portraits are cropped proportionally; original game assets are unchanged. No generative artwork, reconstructed game UI, or invented battle outcome was used.

| File | Dimensions | Purpose |
| --- | --- | --- |
| `loct-formation-showcase-c1-tactical-1920x1080.png` | 1920 × 1080 | Clean dark tactical diagram. |
| `loct-formation-showcase-c2-cinematic-1920x1080.png` | 1920 × 1080 | Same truthful diagram over existing battlefield art. |
| `loct-formation-showcase-c1-tactical-preview-920.png` and `loct-formation-showcase-c2-cinematic-preview-920.png` | 920 × 518 each | Expected store-display-width previews. |
| `loct-formation-showcase-c1-tactical-preview-460.png` and `loct-formation-showcase-c2-cinematic-preview-460.png` | 460 × 259 each | Half-width readability checks. |
| `loct-formation-showcase-b-c1-c2-comparison-1860x600.png` | 1860 × 600 | Candidate B native screenshot against C1 and C2. |

At 920 px, C1 and C2 retain readable heading, formation, selected melee attack, target check/crosses and tactical takeaway; very small caveat text should be read in the full image. At 460 px, the main conclusion remains legible but detailed labels are small. The original assessment **recommended C1** because the uncluttered background makes the three target outcomes easiest to understand at thumbnail size; the Owner has now selected it. C2 offers stronger dark-fantasy atmosphere and remains an alternative. Candidate B remains the authentic UI reference. The desktop Draft visual check passed; mobile layout and final WP5.2 closure are separate gates.
