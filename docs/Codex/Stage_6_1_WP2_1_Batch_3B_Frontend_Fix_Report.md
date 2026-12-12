# Stage 6.1 WP2.1 — Batch 3B Demo Frontend Fixes

## Start Screen asset-loading correction — 2026-12-12 AEDT

The Owner's itch.io Draft test found the restored Start Game background and logo broken while gameplay worked. Both exact-case PNGs were present in the ZIP. The shared splash added an explicit `.` prefix to `/game-images/...`, while the existing packaging pass also rewrote that root path to `./game-images/...`, producing `../game-images/...` at runtime. On a nested itch.io CDN path that escaped the Demo folder. The Demo now lets the existing packaging pass perform the single rewrite; Full Version source paths stay unchanged.

Focused `demo-poc-packaging.test.tsx` (7/7) and typecheck passed. The Production-URL ZIP was extracted under a nested local URL, `/_nested-qa/demo/`: background and logo returned HTTP 200, had natural dimensions 1672 × 941 and 1536 × 1024, and rendered at 1280 × 720 and 300 × 200 respectively. START GAME → Demo Edition Notice → Stage Map passed with only the isolated local Demo API used for session creation; no Production API request occurred. Archive integrity and checksum passed. The new manual-upload ZIP is `web-ui/outputs/demo-release/RELEASE-006-demo-01fdfedf-itchio-b3b-assets-43b6d53b.zip` (SHA256 `43b6d53b5a5ec1ebe51ada91b9399bb8ada85c43312f7e65f63fe5d66fc36541`). The previous two ZIPs remain intact. No itch.io upload, Production change or Git operation was performed.

**Status:** Implemented locally; Owner itch.io Draft upload and visual acceptance pending. No Production, Demo API, Full Version deployment, telemetry, Git commit, push or tag operation was performed.

## Changes and cause

- The Demo now starts on the Full Version's shared visual Start Game screen, then opens the existing Demo Edition notice, then starts a temporary Demo session only when **ENTER THE DEMO** is selected. Public identity and save-slot flows remain absent. The original startup background, logo and START GAME button are reused through `StartupSplash`.
- The static Demo did not supply the `--font-geist-mono` CSS variable installed by the Full Version layout. This invalidated the shared preview-value `font` shorthand and let numbers inherit a much larger default. The Demo supplies the missing font variables at its root; the shared preview CSS and sizes are unchanged.
- The three Demo notice statements are paragraphs in one aligned grid; their wording and the existing buttons are unchanged.
- The current Full Version contains no background-music playback or bundled background-music asset to reuse. Its existing effect sounds are still present. Adding music would require a separately supplied/approved asset and is not claimed as completed here.

## Focused validation

- `npm test -- --run tests/demo-poc-packaging.test.tsx tests/demo-session.test.ts tests/ui-011-startup-routes.test.tsx`: 15/15 passed.
- `npm run typecheck`: passed. `npm run lint -- --quiet`: passed.
- Local browser, 1280 × 720 same-origin iframe: startup artwork and logo loaded; START GAME reached notice with zero session requests; three notice statements shared the same left edge; PLAY FULL GAME retained the external URL and top-level navigation target; ENTER THE DEMO created a temporary session and reached Stage Map; a legal 2v2 Warrior Stage 1 battle started; actual Fireball hover preview values for Damage, Hit Chance and Target HP computed at 9px; iframe reload returned to START GAME without a retained session.
- Production-URL static build completed; ZIP has 103 files, 91,338,568 extracted bytes and 90,216,697 archive bytes. ZIP integrity passed. Built JavaScript contains `https://loc-tactics.duckdns.org`, not the local API URL. The temporary browser QA harness is absent from the ZIP.

## Owner upload artifact

- ZIP: `web-ui/outputs/demo-release/RELEASE-006-demo-01fdfedf-itchio-b3b-1bc9000b.zip`
- SHA256: `1bc9000b7090b5a1ce992152088da054ab196ae2f8795e6b19e4e8f0879cb976`
- Manifest and checksums: `web-ui/outputs/demo-release/manifest-b3b-1bc9000b.json`, `SHA256SUMS-b3b-1bc9000b.txt`.
- Previous Batch 3A ZIP remains unchanged for rollback. Owner must upload/test the new ZIP in itch.io Draft; no upload/publication was performed by Core.
