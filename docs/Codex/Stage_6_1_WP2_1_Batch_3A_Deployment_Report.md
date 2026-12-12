# WP2.1 Batch 3A — Demo Release Preparation and Deployment

**Status: deployed and smoke-validated, 11 December 2026 AEDT; Owner acceptance pending.** The Owner accepted Batch 2B and authorized this separate Production Demo API deployment. This is not an itch.io upload or Public Alpha publication. The Full Version remains `RELEASE-005-b06a2df2`; no Git commit, push or tag was made.

## Release and deployment

`RELEASE-006-demo-01fdfedf` is the SHA-identified Demo artifact identity, not a Git release tag. Its local artifact directory is `web-ui/outputs/demo-release/` (ignored/generated):

| Artifact | SHA256 | Purpose |
| --- | --- | --- |
| `RELEASE-006-demo-01fdfedf-api.tar.gz` | `2394f4039fcb7e5717a9101d5859c464d9c107ab1e9c5e6231470f088df25bfe` | Three isolated `battle_api/demo_*` modules. |
| `RELEASE-006-demo-01fdfedf-itchio.zip` | `5712c0052832a7c173e190ba6da21cc03bacf0abbfa5bb371552b751ffa09368` | Final static frontend, 103 files and 91,337,229 extracted bytes, built with `NEXT_PUBLIC_DEMO_API_URL=https://loc-tactics.duckdns.org`. |

`manifest.json`, `SHA256SUMS.txt` and `RELEASE_NOTES.md` accompany the artifacts. Both checksums and ZIP/tar integrity passed. The frontend bundle contains the approved HTTPS base URL and no local API URL; browser telemetry is compiled off. No itch.io upload occurred.

The VM preflight found `loct-api`, `loct-web` and Nginx active, the Full release pointer unchanged, approximately 428 MiB available RAM and 2.4 GiB free disk; `nginx -t` passed. The installed RELEASE-005 engine/backend files match the local Demo's core baseline. The new Demo runtime is `/opt/loct/demo/releases/RELEASE-006-demo-01fdfedf`, with independent pointer `/opt/loct/demo/current`. It hard-links only the version-compatible installed Python runtime and engine/data directories, then adds the three new Demo modules; neither the Full release tree nor `/opt/loct/current` was edited. On-server hashes of all three Demo modules match the local source. This is a disk-efficient deployment; a later Full release cleanup must preserve the Demo's hard links until it is separately replaced.

`loct-demo-api.service` runs one loopback Uvicorn worker on port 8002 with a 256 MiB cgroup memory limit and a separate `/etc/loct/demo.env`. Initial limits are 20 sessions, 10 battles, 120 requests/minute per session, 300 requests/minute globally and 6 session issues/minute/IP. The Nginx HTTPS server has a dedicated `/api/demo/v1/` route and 3 requests/second/IP Demo zone with burst 10. It overwrites client-provided `X-Forwarded-For` with `$remote_addr`; only loopback forwarding headers are trusted by Uvicorn. The existing Full `/api/` route, sensitive-account limit, Full services and Public configuration remain unchanged. The Demo's exact, provisional CORS origin is `https://html-classic.itch.zone`, based on itch.io's documented default HTML CDN; no wildcard CORS or authentication relaxation was introduced. The actual uploaded iframe origin must be checked in Batch 3B before publication.

## Focused validation

- Local focused Demo API suite: **27 passed**, one pre-existing Starlette/httpx deprecation warning. Reused accepted Batch 2B frontend/browser evidence; no broad rerun or extra capacity study.
- HTTPS Demo and Full health: both HTTP 200. Browser read-only check rendered the Full Version Start Game screen and Demo health JSON. `nginx -t` and all four services passed after route activation.
- Allowed-origin preflight: HTTP 200 with exact `Access-Control-Allow-Origin: https://html-classic.itch.zone`; wrong-origin session request: HTTP 403. A separate Demo session's battle read: HTTP 404.
- One bounded real 2v2 Warrior Stage 1 Learner battle over HTTPS resolved after six accepted actions to a friendly victory; completion returned HTTP 200 and updated only disposable Demo progression. No Public player or save operation was made.
- Post-smoke Demo memory was approximately 105 MiB of its 256 MiB ceiling; VM available RAM approximately 357 MiB and root disk still about 2.4 GiB free (73% used). Full homepage/API remained HTTP 200 and its release pointer still resolved to RELEASE-005.

## Batch 3B gate and limitations

The itch.io ZIP has **not** been uploaded or run in its actual sandbox. Origin is provisional: if itch.io serves the game from another origin (or an opaque origin), the Demo API will reject it until a separately reviewed exact-origin configuration is applied. This is intentional fail-closed behavior, not a reason to add wildcard CORS. The browser smoke check did not play the static ZIP through itch.io; the real battle was an HTTPS API smoke. Batch 3B should verify actual iframe Origin and preflight, desktop/mobile browser behavior, fullscreen/audio/focus, the top-level Full Game link, fresh-session reload, and representative 1v1/2v2/3v3, Tactics, Arena, defeat/retry/expiry paths under the approved limited load. Confirm the 256 MiB ceiling and Full Version priority under realistic use before broad exposure. No separate capacity study or telemetry activation was performed in 3A.

The Demo has no durable player state by design; service restart or expiry discards active Demo sessions. Its source is not yet in an immutable Git tag because this task explicitly forbids commit/tag/push. Preserve the local artifact directory and checksum record for Owner handoff. The Demo deployment and independent rollback commands are in [the Public Deployment Runbook](../Technical/Public_Deployment_Runbook.md).
