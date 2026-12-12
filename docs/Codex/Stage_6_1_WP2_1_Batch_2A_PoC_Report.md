# WP2.1 Batch 2A — Demo Edition Technical PoC

**Status: Local technical PoC complete; Owner acceptance pending (8 December 2026 AEDT).** The Owner approved only Gate A static packaging and Gate B isolated anonymous Stage 1 battle feasibility. No Production operation, itch.io upload, formal release, telemetry activation, commit or push was performed.

## Pre-code gate — 7 December 2026 AEDT

This is a bounded cross-system PoC with high security risk at anonymous session ownership and moderate frontend packaging risk. Core owns integration, browser evidence, documentation and stop-gate decisions. Selected and dispatched `ui-developer` (`/root/demo_static`) for Gate A, limited to `web-ui/` static packaging and focused frontend tests; selected and dispatched `game-engine-developer` (`/root/demo_api`) for Gate B, limited to isolated new `battle_api/demo_*` modules and focused backend tests. `test-automator` is selected for a later integrated test wave after stable interfaces exist. `reviewer` is selected for a later independent security and compatibility review. A separate `project-manager` is omitted because the Owner's two gates and Core's sequencing define the short workstreams.

Sequence: inspect existing boundaries → attempt Gate A without broad UI rewrite and Gate B without Public auth/database changes → focused tests → local browser/real-battle checks if gates are viable → independent review → report PASS/FAIL/BLOCKED and Batch 2B recommendation. Stop Gate A if true static hosting needs substantial architectural restructuring. Stop Gate B if isolated tokens, ownership or transient progression cannot be implemented safely without altering Public security. Preserve unrelated dirty files.

## Gate results

| Gate | Result | Locally demonstrated | Not demonstrated |
| --- | --- | --- | --- |
| A — static packaging | **PASS for the bounded packaging proof** | Vite built a ZIP with root `index.html`, relative asset paths and no Vinext/Next SSR process. A local Chrome iframe loaded the shared battle presentation and a representative two-hero asset route; battlefield background returned HTTP 200, 17 battle `<img>` resources and four catalogue assets loaded, and the document fonts reported loaded. | This is explicitly fixture-only `MockBattleScreen`, not a playable Demo client. The two asset-registry entries are not the live backend-authored Hero Gallery/Manual catalogue. Real audio playback, complete route matrix, Firefox/Safari/Edge/mobile and actual itch.io hosting were not verified. |
| B — isolated Demo API | **PASS for the bounded Stage 1 proof** | A separate ASGI app issued independent opaque tokens, used process-local state and the existing engine for a real Warrior's Barrack Battle 1 2v2, authorized legal commands, settled a friendly win and advanced only temporary stage progress. Separate visitors could not read or command one another's battles; expiry removed owned battles. Exact Origin, bearer token, session/battle limits, rate limits and idempotent settlement were exercised. | It is not wired to the static frontend. Only Battle 1 is exposed. Full Demo curricula, rewards, Arena, all heroes/modes and deployment load behavior remain Batch 2B work. |

The two gates are **independent local proofs**, not an integrated playable Demo. The eventual Demo still must retain all currently available content and the Owner-approved fresh-session-on-reload rule; Stage 1-only support is a PoC boundary, not a product decision.

## Implementation and local reproduction

Gate A adds `web-ui/demo-poc/` (thin static entry, route and Next compatibility shims), `web-ui/vite.demo-poc.config.ts`, `web-ui/scripts/build-demo-poc.mjs`, a `build:demo-poc` package script and `web-ui/tests/demo-poc-packaging.test.tsx`. It reuses existing battle components, CSS, asset registry, audio provider and runtime art. The packager copies runtime assets without changing originals, rejects root-relative game-asset references and checks itch.io's documented ZIP thresholds. The generated iframe harness is for local validation, not part of the ZIP. The CSS background needed a Demo-only URL normalizer because a relative URL in an inline custom property resolves relative to the emitted CSS asset; the normalizer also observes late-mounted battlefield nodes.

Gate B adds `battle_api/demo_app.py`, `battle_api/demo_models.py`, `battle_api/demo_service.py`, `tests/test_demo_api_poc.py` and `tests/test_demo_poc_security.py`. The separate `battle_api.demo_app:app` does not import the Public app or open its player/progression SQLite database. It reuses `BattleRegistry`, the starter-roster/stage definitions and authoritative settlement. Tokens are generated with `secrets`, stored by SHA-256 digest, and sent as bearer headers rather than cookies. Process-local sessions expire after inactivity or maximum lifetime; cleanup removes their battles. The session and active-battle ceilings are bounded, including an atomic pending-battle reservation. No player identity, Recovery Code, save slot, permanent reward or Public telemetry is created. The Demo state and battles disappear on restart/expiry; the future client must intentionally discard the token on reload.

To reproduce locally, from the repository root in separate terminals:

```sh
DEMO_API_ALLOWED_ORIGIN=http://127.0.0.1:4173 .venv/bin/uvicorn battle_api.demo_app:app --host 127.0.0.1 --port 8002 --workers 1
(cd web-ui && npm run build:demo-poc)
python3 -m http.server 4173 --bind 127.0.0.1 --directory web-ui/outputs/demo-poc
```

Run the static server command from the repository root (not from `web-ui`). Open `http://127.0.0.1:4173/iframe-harness.html` for the fixture battle and change the inner hash to `#catalogue` for the representative assets. `GET http://127.0.0.1:8002/api/demo/v1/health` checks the API. `POST /api/demo/v1/sessions` with `Origin: http://127.0.0.1:4173` issues a disposable token; subsequent Demo routes require that exact Origin and `Authorization: Bearer <token>`. The tests show the complete Stage 1 command/settlement flow. The static page does not call the Demo API; do not present it as a working end-to-end game.

Final local ZIP: `web-ui/outputs/demo-poc/loct-demo-packaging-poc.zip` (ignored/generated, not committed), **102 files; 91,267,212 extracted bytes; 90,188,857 compressed bytes; largest file 3,206,955 bytes; longest path 105 characters**. `unzip -tq` found no errors. These are below itch.io's published HTML5 limits; an actual upload remains untested.

## Validation and review

- Backend: `LOCT_RELEASE_MODE=development .venv/bin/pytest -q tests/test_demo_api_poc.py tests/test_demo_poc_security.py` — **18 passed**, one existing Starlette/httpx deprecation warning. Includes real friendly victory/progression, enemy victory/no progression, cross-session denial, expiry, rate/capacity/idempotency checks and overlapping-visitor capacity regression. Python `py_compile` and `git diff --check` passed.
- Frontend: `npm test -- --run tests/demo-poc-packaging.test.tsx` — **4 passed**; `npm run typecheck` and focused ESLint passed. `npm run build:demo-poc` and ZIP integrity passed.
- Real browser: local Chrome/ego-lite loaded the iframe at port 4173. After correcting the CSS variable name and late-mount observer, the computed battlefield background resolved under `/site/game-images/` with HTTP 200; 17 visible battle images loaded without broken images. The representative asset route rendered two hero entries and all four figure/portrait images loaded. No actual itch.io sandbox, cross-browser matrix, gameplay/API integration or audible sound verification is claimed.
- Independent reviewer `/root/demo_review` reproduced a battle-cap race (capacity 1 admitted two concurrent creations) before sign-off. Core added atomic pending-battle reservation and tests for concurrent creation and failed-creation release; reviewer re-reviewed and reported **no remaining P0/P1 finding**. Low-priority note: keep the fixed stage lookup inside reservation cleanup if that configuration becomes dynamic.

## Batch 2B recommendation and remaining gates

Proceed only after Owner review. Estimated **8–14 engineering days plus deployment/browser validation**, contingent on reusing the existing UI and engine without broad restructuring. Build one actual static Demo route/state/transport boundary that connects the Demo API to Start Screen, Team Builder, battle, Stage Map, Gallery and Manual; then extend the isolated server state to all existing stages, unlocks, reward rules, Learner/Tactics and Arena, with transient per-session configurations and fresh reload semantics. Add the Owner-approved temporary-progress warning and voluntary Full Version link with `?source=itch.io`; do not transfer Demo state to Public. Keep Public Edition authentication, database and release gates untouched.

Before any hosted trial: verify actual itch.io iframe origin/sandbox, allowed HTTPS CORS/preflight and browser storage behavior; desktop Chrome/Edge/Firefox/Safari and basic mobile; audio/focus/fullscreen; representative 1v1/2v2/3v3 and progression/reload cases; configured reverse-proxy client-IP/rate limiting; one-process in-memory capacity and Full Version priority under bounded load. The present client-IP limiter uses `request.client.host`, so proxy behavior must be configured and tested rather than assumed. No Production capacity, actual itch.io eligibility or public security readiness is inferred from this local PoC.
