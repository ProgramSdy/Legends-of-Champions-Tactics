# WP2.1 Batch 2B — Full Demo Implementation and Local Validation

**Status: Local implementation and proportionate validation complete; Owner acceptance pending (11 December 2026 AEDT).** No itch.io upload, telemetry activation, release, commit or push.

## Pre-code ownership and sequence — 8 December 2026 AEDT

This is a high-risk cross-system expansion of the accepted Batch 2A PoC: anonymous temporary progression must match the existing campaign/reward/Arena authority, while the static client must reuse the game UI without loosening Public authentication. Core owns integration, documentation and the final browser/stop gate. `project-manager` (`/root/demo2b_pm`) was dispatched for dependency/risk sequencing because three phases and two ownership boundaries interact. `game-engine-developer` (`/root/demo2b_engine`) was dispatched for the isolated `battle_api/demo_*` API/state and backend tests. `ui-developer` (`/root/demo2b_ui`) was dispatched for `web-ui/demo-poc/`, its static transport/routes and frontend tests. `test-automator` (`/root/demo2b_tests`) was dispatched after the PM contract checkpoint for focused integration/security coverage. `reviewer` is selected for a later independent security and correctness wave after implementation; it is not yet counted as participating. Agents work in coordinated waves because four total concurrency slots are available. Any dispatch failure will be recorded.

Sequence: map Public/Development and PoC contracts → integrate one real Stage 1 client journey → expand the Demo-only temporary state to all authoritative content and rules → exercise focused backend/frontend/integration/browser/security checks → independent review → report complete or a genuine blocker. Do not rebuild the accepted PoC pieces without cause. Preserve the existing atomic battle-cap reservation, all dirty owner files and the Public/Development release boundary.

Primary risks: a static client silently falling back to the shared Development profile; a Demo route accidentally importing Public identity/SQLite; progression/reward/Arena rules copied or inferred in React or a parallel backend; request/session races and unbounded anonymous memory; stale token handling; incomplete static catalogue/assets or browser-origin behavior. Stop and escalate an architectural deviation or data/security blocker rather than broadening the approved scope.

## Delivered local Demo

- `battle_api/demo_app.py`, `demo_models.py`, and `demo_service.py` provide a distinct `/api/demo/v1` ASGI app with process-local, expiring anonymous sessions, opaque bearer tokens, exact-Origin CORS, bounded request/session/battle resources, atomic battle-cap reservation, ownership checks, idempotent attempts/settlement, and real engine-backed command/preview envelopes. It does not import the Public API app or open the player database. One Demo API worker is required for this process-local design.
- The Demo reuses the existing authoritative nine-battle Warrior and nine-battle Paladin stage definitions, initial four-hero roster, sequential unlocks, hero rewards, Learner/Tactics gates, 12-node Arena rules, and battle adapter. No combat formulas, reward rules or progression prerequisites are copied into React.
- `web-ui/demo-poc/` is a static Vite entry using shared Stage Map, Team Builder, Arena, Battle, Gallery, Manual, artwork and audio components. Its transport shim maps the shared client contract to the isolated Demo routes. The token and selected teams live only in browser page memory; the API's progression and battle state expire in process memory. Reload starts a new Demo. The Start Screen warns before entry, and the Start/Result screens provide voluntary top-level `PLAY FULL GAME` links without state transfer. A reserved Demo badge row does not cover shared controls; a Demo-only narrow-header rule keeps the battle Manual button within a 760px landscape viewport.
- `web-ui/scripts/build-demo-poc.mjs`, `vite.demo-poc.config.ts`, and `package.json` produce a root-`index.html` static archive with relative game assets, excluding source backups/original-art folders. The lint command ignores generated `outputs/` so minified build files do not create false source warnings. Shared UI changes are confined to the Demo transport/team-memory integration in `BattleScreen.tsx`, `TeamBuilder.tsx`, `ArenaRunExperience.tsx`, `HeroGalleryExperience.tsx`, and supporting contexts/CSS; Public and Development routes retain their existing boundaries.

### Reproduce locally

From the repository root, run the isolated API in one terminal:

```sh
DEMO_API_ALLOWED_ORIGIN=http://127.0.0.1:4173 .venv/bin/uvicorn battle_api.demo_app:app --host 127.0.0.1 --port 8002 --workers 1
```

In another terminal, from `web-ui/`:

```sh
npm run build:demo-poc
python3 -m http.server 4173 --bind 127.0.0.1 --directory outputs/demo-poc/site
```

Open `http://127.0.0.1:4173/index.html`. The exact browser origin must match `DEMO_API_ALLOWED_ORIGIN`; use `127.0.0.1` for both. The archive is `web-ui/outputs/demo-poc/loct-demo-packaging-poc.zip`. A different hosted API URL must be set as `NEXT_PUBLIC_DEMO_API_URL` **when building**; the local default is not a deployment setting. No Next/Vinext server, Public identity service, SQLite store or Recovery Code is required.

### Validation evidence

| Boundary | Result |
| --- | --- |
| Demo API/security/progression | **27/27** focused Python tests passed. They cover real engine battle/settlement for 1v1 Stage 2, 2v2 Stage 1 and 3v3 Stage 3; 18 campaign definitions and normal mode/reward sequence; 12 Arena nodes; ownership, exact Origin/bearer, expiry, request/cap bounds, idempotency, and browser-compatible command/preview envelopes. The 1v1/3v3 test establishes prior progress in its isolated fixture, then uses real commands; some other later-stage and Arena victory tests substitute an ended adapter snapshot to isolate progression. None of these is a claim of browser-played 1v1/3v3. Python compile passed. |
| Public/Development isolation | Previously completed relevant backend regression **144/144** and Public-safe isolation/security **27/27** passed. The Demo app OpenAPI excludes Public player/save routes; tests assert no Public DB access. No live player records were used. |
| Static frontend | **15/15** focused Demo tests, broader relevant frontend **89/89**, TypeScript typecheck, source ESLint (zero errors, one pre-existing unused `_signal` warning), and `git diff --check` passed. Final static build and ZIP integrity passed. |
| Real local Chromium | Start warning → anonymous entry → Stage Map → Warrior Stage 1 Team Builder → real 2v2 commands and friendly victory → result/Stage 2 unlock worked. Re-entering Stage 1 retained the selected team/formation during the session; hard reload returned to a new Start Screen and fresh progression. Gallery loaded all 10 approved heroes with correct initial ownership; Battle Instruction loaded its six chapters. Stage Map and battle Manual controls were hit-tested and opened after the badge fix. A 1280×720 local iframe wrapper rendered the static Start Screen. At 760×400 landscape, the revised battle header placed Manual inside the viewport. |
| Package/resources | Final ZIP integrity passed: **103 files**, **91,337,219 extracted bytes**, **90,216,335 archive bytes**; largest file 3,206,955 bytes and longest archive path 105 characters. The local single-worker Demo API used **109,168 KiB RSS** after the exercised battle. These local measurements do not establish hosted or Production capacity. |
| Independent review | The reviewer reproduced and approved the atomic active-battle-cap fix, then approved the command/preview envelope correction and the final badge/narrow-header changes. No blocking security or correctness finding remains in the scoped local review. |

The first real-browser run exposed a command-response envelope mismatch; this was corrected and covered by a regression test before the successful battle. The first Demo badge overlaid the Stage Map Manual control. During diagnosis, one click unintentionally loaded the official Full Game homepage **read-only**; no authentication, player data change, deployment or server modification occurred. The badge is now in a reserved row, and the Manual route was reverified locally. This incident is recorded rather than claiming zero Production page contact.

### Limits and Batch 3 recommendation

The real-browser pass was Chromium-based and directly played one 2v2 Stage 1 victory; 1v1/3v3, defeat/retry, Tactics, full Arena, session expiry, audio playback, fullscreen, Safari/Firefox/Edge, and true mobile hardware were not all manually played in the browser. Relevant API progression/security and frontend component contracts have automated coverage, but these are not substitutes for the hosted browser matrix. The narrow 760×400 battlefield has little vertical space under the pre-existing battle HUD even though its Manual control is reachable. The `PLAY FULL GAME` link's `_top` behavior is asserted by tests and its URL is present in the iframe, but it was not clicked during validation because that would navigate to the official site. Actual itch.io sandbox behavior is unverified.

For Batch 3, first approve an exact HTTPS Demo API origin and build-time URL, a single-worker or equivalent shared-session deployment strategy, reverse-proxy client-IP/rate-limit behavior, and separate operational limits. Then validate the uploaded static ZIP inside the actual itch.io iframe (top-level link, fullscreen, audio, focus, mobile and major browsers), end-to-end 1v1/2v2/3v3 plus Tactics/Arena/retry/expiry, and hosted resource/error behavior. Preserve the Public/Development isolation and default-off telemetry. **No Batch 3 operation is authorized by this report.**
