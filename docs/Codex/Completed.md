# Completed Codex Tasks

Completed work should be appended in reverse chronological order, with the newest entry first.

Entries record the state at their completion date. Later follow-ons may expand
the roster, change presentation wording, or audit values that an earlier task
listed as unavailable; use the current GDD and web UI contract for current
rules and inventory.

## 2026-12-11 — WP2.1 Batch 3A Demo deployment — Owner acceptance pending

Core handled the bounded Demo packaging, Production preflight/deployment, HTTPS gameplay smoke and documentation. No specialist was dispatched for this operational follow-on because the accepted Batch 2B implementation and independent review were reused; no application code change was authorized. New templates are under `deploy/demo/`; the deployment report, runbook, task record and Stage 6 plan were updated. The Demo API is an independent loopback service and Nginx route with exact provisional itch.io origin, separate limits and 256 MiB memory cap; Full Version RELEASE-005 was not upgraded. Local artifact SHA256/ZIP integrity, 27 focused API tests, Nginx syntax, both HTTPS health routes, exact CORS/wrong-origin rejection, cross-session denial and a six-action real 2v2 settlement passed. The Full homepage/API remained healthy with about 2.4 GiB disk free. The actual itch.io iframe origin and broader hosted browser/gameplay matrix remain Batch 3B; no upload, telemetry, Git commit/push/tag or Public Alpha publication occurred. Full details and rollback are in [Batch 3A](Stage_6_1_WP2_1_Batch_3A_Deployment_Report.md).

## 2026-12-07 — Planner WP2.1 Batch 1 handoff and Marketing v1.2 synchronization — prepared

Planner alone performed this Owner-assigned documentation and handoff task; no Core or specialist agent was dispatched because technical investigation has not begun. The two local Marketing Markdown snapshots were advanced from v1.1 to the authoritative native Google Docs v1.2 and checked for exact text equality. A read-only Drive inventory found same-name raw Markdown v1.1 mirrors beside the native Docs and an older v0.1 file elsewhere; the raw files were left untouched and a one-way source-of-truth procedure was recorded in `docs/Marketing/README.md`. The WP5.2 image-pack READMEs, `Current_Task.md` and the Stage 6 plan now reflect Owner-accepted WP5.2 closure, WP5 still open, and WP2.1 Batch 1 feasibility-only authorization. The [Core assignment](Stage_6_1_WP2_1_Batch_1_Technical_Feasibility.md) specifies evidence, proportional role guidance, deliverables and stop gates. Validation was source/local readback and documentation diff/whitespace checking only; no browser, API or Production test was run. No application code, player data, Drive file, itch.io page, Production system, release, telemetry gate or image was changed; no commit or push. Batches 2–3 and all Stage 6 publication gates remain unapproved.

## 2026-12-03 — Stage 6 Batch A minimal technical launch preparation — implemented; Owner review pending

Core handled this bounded local UI/documentation/operations task without subagents: UI ownership was one Start Screen link and static notice, backend mechanics were reused unchanged, and focused validation sufficed; PM, engine, test and independent review roles were not separately dispatched because no game/API/telemetry logic changed. Added `/privacy` and a discreet footer link without blocking entry; recorded actual account/cookie/browser-storage and disabled-analytics behavior, with an explicit unresolved deletion-contact gate. Read-only inspection of the private local load-test manifest found 30 ready `Test_Player_001`–`030` records with unique Player IDs; no IDs or Recovery Codes were committed or classified in Production. Prepared (but did not install) a daily bounded 90-day telemetry-prune timer/service and documented the 30-day operational-log gap, restricted weekly exports, exact-ID classification, protected backup/deletion handling and the existing conditional external-feedback link. Updated `web-ui/components/startup/StartupScreen.tsx`, `web-ui/app/privacy/page.tsx`, `web-ui/app/globals.css`, `web-ui/tests/ui-011-startup-routes.test.tsx`, `deploy/public/loct-telemetry-prune.{service,timer}.template`, `docs/Technical/Pre_Alpha_Telemetry_Architecture.md`, `docs/Technical/Public_Deployment_Runbook.md`, `docs/Codex/Stage_6_Execution_Plan.md`, `docs/Codex/Current_Task.md` and this record. Focused startup/privacy tests **5/5**, frontend typecheck, changed-file ESLint and `git diff --check` passed. No Production access, release, commit/push, telemetry activation, account deletion/classification, external feedback URL, tester invitation or launch occurred. Carry to Batch B: Owner-approved deletion channel and procedure, jurisdiction-specific privacy/consent disposition, exact Production internal IDs/other owner-test IDs, named export operators, final Google Form URL, installation and verification of 30-day log retention and telemetry cleanup, and reviewed release/Production validation.

## 2026-11-29 — Planner Stage Update Documentation — Owner Accepted / Closed

Planner alone reconciled the Owner-accepted Stage 5 closure, immutable `RELEASE-005-b06a2df2` Production baseline and `332d1649` documentation closure commit with the documentation hub, task status, roadmap, technical/deployment pointers and connected Marketing/Game Operations status notes. The Owner formally accepted the [Stage 6 execution plan](Stage_6_Execution_Plan.md) and its 6.1 itch.io preparation → 6.2 tester onboarding/feedback → 6.3 Public Alpha publication sequence. **Stage 6.1 preparation is the next authorized task**, led by Marketing and coordinated separately with Marketing Chat; Technical Development and Game Operations provide supporting input. The plan preserves separate gates for privacy/consent, final data retention, exact internal-test accounts, authorized exports, external feedback, an immutable enabled release, controlled Production activation, enabled-performance validation and post-launch evidence review. Historical Stage 5 implementation records and accepted risks were preserved. No Core or specialist agent was selected: this was an Owner-assigned Planner documentation transition with no implementation, new validation or independent review requested. Validation was document cross-check and scoped diff/whitespace inspection only. Unrelated Funding files were untouched. **Acceptance does not authorize application changes, Production work, a new release, telemetry activation, external recruitment or Public Alpha publication.**

## 2026-11-29 — Stage 5 formal Owner acceptance and documentation closure — Technically Ready / closed

The Owner formally accepted the independently reviewed [Batch D assessment](Stage_5_3_Batch_D_Final_Launch_Readiness_Report.md), closed Batch D and Stage 5.3, and archived **Stage 5 — Technical Release Readiness** in the existing documentation record without moving or altering its implementation reports, validation evidence or accepted risks. `RELEASE-005-b06a2df2` is the accepted Production technical baseline; its tag/archive remain immutable. Core alone performed this narrow documentation closure; PM/reviewer contributions and validation belong to the already completed Batch D entry below, while UI/engine/test roles were not needed for a status-only acceptance. Updated the current-task status, this completion record, roadmap, Batch D report and documentation/operations status pointers. Documentation diff checking and remote Git verification are recorded with the closure commit. The Stage 6 prerequisites in the Batch D report remain **open**; Public telemetry is off, 200-player capacity is unproven, and no Stage 6 work or Public Alpha launch is authorized. No application change, Production access, release build or new test was performed; unrelated Funding files were left untouched.

## 2026-11-29 — Stage 5.3 Batch D Final Launch Readiness Review — Owner accepted / closed

After the Owner accepted/closed C3, Core consolidated Stage 1–5 infrastructure, identity/security, data/backup/rollback, performance, Development/Public isolation, release and P0 telemetry evidence into the [Batch D report](Stage_5_3_Batch_D_Final_Launch_Readiness_Report.md). It lists all 12 locally validated KPI categories, preserves the telemetry-disabled Production boundary, gives the Stage 6 privacy/operator/retention/feedback/itch.io/onboarding/activation/performance checklist, and recommended Owner closure of Stage 5 technical readiness—not Public Alpha launch. The selected project-manager supplied a read-only cross-stage dependency assessment; the independent reviewer examined the report and record changes and **approved with no blocking finding**. UI/engine/test roles were omitted because this was documentation-only and previously accepted validation was reused. The Owner then formally accepted and closed Batch D and Stage 5.3. The Stage 6/privacy/telemetry/feedback/launch gates remain open. Historical stale headings are explicitly superseded by current top notes. The unrelated Funding files were untouched/excluded; immutable RELEASE-005 tag/archive remain unchanged.

## 2026-11-29 — Stage 5.3 Batch C3 RELEASE-005 Production execution — Owner accepted / closed

Under the Owner-approved maintenance window, Core completed protected backup and restore validation, isolated and live additive telemetry migration, streamed RELEASE-005 staging and activation, telemetry-disabled 30-player Production load validation, actual RELEASE-004 rollback, one old-code/migrated-database battle settlement, RELEASE-005 restoration and Single-Release cleanup. All canonical player/save/progression/reward/settlement table fingerprints matched across migration; SQLite integrity and foreign keys passed. The 30-player run started/settled 30/30 battles, P95 battle latency **1,263.94 ms** versus the approved **1,307.95 ms** ceiling, with zero unexpected errors/429/timeouts/unfinished battles. Rollback and restoration stop-to-confirmed-health intervals were **10.024** and **8.182** seconds. Only RELEASE-005 remains installed, Production is healthy with zero active leases, both Public telemetry gates off and **2,572,448 KiB** root free. Local release archives/tags and protected database backups remain intact. PM supplied read-only sequence/stop-gate review; test-automator supplied read-only tester/metrics preparation; independent final reviewer **approved with no blocking finding**. The Owner formally accepted/closed C3 and separately authorized Batch D review only. [Full execution record and limitations](Stage_5_3_Batch_C3_Production_Report.md). **No telemetry enablement or Public Alpha launch is authorized.**

## 2026-11-29 — Stage 5.3 Batch C2 RELEASE-005 preparation — executed; Owner acceptance pending

The Owner accepted/closed C1 and authorized local C2 release preparation. The selected project-manager mapped C3 backup/migration/disk/rollback gates; the test-automator passed focused frontend telemetry **9/9**, backend telemetry **29/29**, typecheck, lint (zero errors/one pre-existing warning) and diff check; Core passed clean-tag default-off Public content/build/artifact checks. The independent reviewer approved the C1 fix and, after finding tracked development artifacts in the old broad-archive pattern, approved the corrected strict runtime allowlist and final package audit with no blocking release finding. The Owner explicitly excluded two unrelated Funding files from the Git commit/archive; they remain untouched locally.

Commit `b06a2df253e157b52f2b348b2948432429508b31` and annotated `RELEASE-005-b06a2df2` tag were pushed and independently verified on GitHub. The 354,106,038-byte local archive and adjacent SHA256/manifest/notes passed checksum, gzip, forbidden-entry and fresh-extraction Public artifact verification. SHA256: `17aa277abc34f4de27b3514e9cb5c8638753d3c45efe34e63267a91d11dba7e1`. Public telemetry and optional Feedback URL are compiled off; the backend runtime telemetry gate remains default-off. A later approved browser-collection activation needs one reviewed frontend rebuild under the current architecture. The [C2 report](Stage_5_3_Batch_C2_Release_Preparation_Report.md) records C3 backup-first offline migration, RELEASE-004 old-code compatibility, streamed deployment, disk reserve, smoke/rollback and comparable 30-player performance gates. **C2 Owner acceptance is pending.** No Production access, migration, deployment, telemetry enablement or C3 load test occurred; Stage 6 launch is not authorized.

## 2026-11-29 — Stage 5.3 Batch C1 — Owner Accepted / Closed

The Owner formally accepted the isolated Public browser journey, the corrected authenticated hard-reload telemetry capture, the 9/9 focused frontend and 29/29 focused backend validations, and the independent no-blocker review. The original 403 finding is retained as historical evidence in the [C1 report](Stage_5_3_Batch_C1_Validation_Report.md); the retest recorded authenticated session recovery before one telemetry POST without a follow-up interaction, anonymous capture, repeat-reload deduplication and default-off silence. This closure authorizes only the separately specified Batch C2 RELEASE-005 preparation; it does not authorize C3 Production work or Public telemetry collection.

## 2026-11-29 — Stage 5.3 Batch C1 hard-reload telemetry finding — correction/review complete; Owner acceptance pending

The Owner accepted the original C1 evidence but required the P0 authenticated hard-reload 403 gap to be resolved before formal closure. This focused security-sensitive frontend change selected `ui-developer` (one-component readiness correction), `test-automator` (deterministic Public phase-transition and failure-isolation tests), and independent `reviewer` (CSRF/session/contract/regression review); Core owned browser/API integration and documentation. The first UI/test dispatch wave hit a usage limit and was resumed after reset. `project-manager` was omitted because there was one short dependency chain; `game-engine-developer` was omitted because the backend contract and CSRF rule did not change. `TelemetryProvider` now waits for the existing Public session check to leave `loading` before initial delivery. Files changed: `web-ui/components/telemetry/TelemetryProvider.tsx`, `web-ui/tests/stage53-telemetry-ui.test.tsx`, the [C1 report](Stage_5_3_Batch_C1_Validation_Report.md), `Current_Task.md`, [roadmap](Stage_5_and_6_Roadmap.md), [Technical telemetry architecture](../Technical/Pre_Alpha_Telemetry_Architecture.md), and [web UI architecture](../web-ui/WEB_UI_ARCHITECTURE.md). Focused tests **9/9**, typecheck, lint (zero errors/one existing warning), diff check and isolated real Public browser authenticated/anonymous/default-off retests passed; the independent reviewer approved with no blocking finding. No extra gameplay regression suite or Production test was repeated. Process-local drop-counter visibility and launch privacy gates remain C2/launch decisions. **Formal C1 Owner acceptance is pending; C2, RELEASE-005, commit/push, Public enablement and Production work are not authorized by this result.**

## 2026-11-28 — Stage 5.3 Batch C1 local telemetry validation executed; Owner acceptance pending

An isolated Public HTTPS browser session with both local telemetry gates enabled completed first visit/source, player and save creation, a settled Stage 1 2v2 victory, a settled Stage 2 1v1 defeat with a different team, same-encounter retry start, explicit disposable retry Resign, and a controlled 31-minute analytics-session rollover. Optional Feedback opened in a new tab; the unconfigured/default-off frontend had no link or telemetry requests. Restricted mode-0600 CSV/SQL exports produced three battle rows and 12 KPI rows; short-window rates remained N/A, while 29/29 controlled focused tests verified the exact definitions and safety boundaries. Unmodified RELEASE-004 code completed a real Stage 1 battle on a migrated database copy; a separate controlled Stage 3 fixture verified reward settlement and persistent progression. One P0 finding remains: an authenticated hard reload can emit the analytics landing event before CSRF rehydration (403), missing a passive return visit until interaction. Details, limitations and the unapproved C2/C3 plan are in the [C1 report](Stage_5_3_Batch_C1_Validation_Report.md). **Stop for Owner acceptance and finding disposition; no Public enablement, Production access, application change, release, commit or push occurred.**

## 2026-11-28 — Stage 5.3 Batch B P0 telemetry — Owner Accepted / Closed

The Owner accepted and formally closed the local Batch B implementation and independent review recorded in the [Batch B report](Stage_5_3_Batch_B_Implementation_Report.md) and [Technical boundary](../Technical/Pre_Alpha_Telemetry_Architecture.md). It adds an offline-migrated, additive schema-v1 telemetry sidecar, default-off Public/HTML gates, bounded first-party visitor/session/error capture, post-activation Stage/Arena battle facts without duplicating outcomes, separate service/battle/client reliability metrics, exact 12-KPI UTC reporting, restricted offline CSV/SQL exports and 90-day provisional telemetry-only pruning, exact-ID internal-account classification, and an optional external Feedback & Bug Report link in the shared Game Manual menu. No in-game feedback form/API/table or dashboard was added. PM sequenced risks; engine, UI and test specialists owned separate files; Core integrated KPI/export/docs; independent reviewer approved after shutdown-flush, schema-gate and classifier findings were addressed. Final backend **773/773**, frontend **568/568**, typecheck, lint (zero errors/one existing warning), Public build, Python compilation, diff check, disposable migration, and initial unmodified RELEASE-004 old-code compatibility on a migrated disposable database passed. The first mode-omitted backend run selected fail-closed Public and failed Development-route tests; the explicit Development rerun passed. No Production access, live migration, release or deployment was performed. **Batch B acceptance authorizes only C1 validation, not Public collection or C2/C3 release work.** Public capture remains off pending privacy/retention, exact Production internal IDs, external destination, operator and performance gates.

## 2026-11-28 — Stage 5.3 Batch A Owner review and telemetry scope refinement — planning complete

The Owner accepted the main [telemetry gap findings](Analysis/2026-11-28_Stage_5_3_Pre_Alpha_Telemetry_Gap_Analysis.md) and refined Batch B to exact Marketing KPI windows, minimal additive/Public-default-off capture, separate API/battle/client error rates, restricted exports and external-only feedback. Core alone prepared the [revised implementation plan](Stage_5_3_Batch_B_Telemetry_Implementation_Plan.md), [Technical proposal](../Technical/Pre_Alpha_Telemetry_Architecture.md), roadmap/current-task updates, and Marketing Google Doc updates. No subagent was selected or dispatched for this documentation-only planning refinement; UI/engine/test/review ownership will be assigned if Batch B is approved. Validation was scoped to source/requirement readback and documentation diff/whitespace checks, not application tests. No application code, Production system, database, release, commit or push was changed by this work. The external feedback URL, privacy/retention/access decisions, exact internal-test IDs and performance stop thresholds remain Owner gates. **Batch B implementation is not approved; stop here.**

## 2026-11-28 — Stage 5.2 Rollback Validation — Owner Accepted / Closed

The Owner accepted the actual RELEASE-004 → RELEASE-003 rollback and RELEASE-004 redeployment evidence, then authorized Single-Release cleanup. The verified inactive `/opt/loct/releases/RELEASE-003-db7f3395` directory (1,472,604 KiB) was removed only after confirming RELEASE-004 was healthy and neither running service nor checked deployment configuration referenced it, zero active leases, and the local RELEASE-003 archive/SHA256 matched. Immediate root free space rose from 840,128 to 2,312,732 KiB (91% to 75% used); follow-up was 2,312,728 KiB free. RELEASE-004 and API/Web/Nginx remained healthy without cleanup restarts. Live Public data remained integrity `ok`, 32 players, 32 profiles, 160 save slots, zero leases and 329 settlements; the protected backup, local archives, release tags and Production configuration were preserved. The rollback's exact HTTP downtime was bounded at <23 seconds (API startup near 10 seconds); redeployment measured API 8.199 seconds and Web 5.544 seconds. [Stage 5.2 report](Stage_5_2_Implementation_Report.md) records full evidence and remaining same-VM backup/disaster-recovery risks. Restoring Single-Release Strategy means a future rollback needs reinstallation from the local archive, not an instant symlink switch. Stage 5.3 is next but has not commenced; Stage 6 is not approved by this closure.

## 2026-11-28 — Stage 5.2 rollback/redeployment execution complete; Owner acceptance pending

The Owner-authorized maintenance exercise completed an actual RELEASE-004 → RELEASE-003 rollback and RELEASE-004 redeployment using only the installed releases. A verified protected pre-operation backup was retained; the live Public database was never restored or overwritten. Both releases passed focused Public health, route isolation, database and protected-configuration checks. Fourteen logical player/save/progression/arena/reward/settlement table fingerprints matched the backup after redeployment. RELEASE-004 is again active, with both releases installed and 840,172 KiB free (91% used). The first switch's HTTP downtime is bounded at <23 seconds because the monitor expired before recovery; the second measured API 8.199 seconds and Web 5.544 seconds. Details and the Single-Release cleanup recommendation are in the [Stage 5.2 report](Stage_5_2_Implementation_Report.md). This records completed *execution*, not Owner acceptance of Stage 5.2, permission to delete RELEASE-003, Stage 5.3 approval or Public Alpha launch.

## 2026-11-28 — Stage 5.1 Bug Fix Release — Owner Accepted / Closed

The Owner formally accepted the RELEASE-004 Production deployment and validation and closed Stage 5.1. `RELEASE-004-fe332708` is active; the observed API interruption was approximately 11 seconds. Public API/Web health, player entry/manual smoke, Engineering-route isolation, one successfully settled existing-test-account 2v2 battle, database integrity/foreign keys and preservation of 32 players, 32 profiles and 160 save-slot records passed. The bounded smoke settlement raised the settlement count from 325 to 326; no active leases remained. The 2026-11-28 AEDT read-only stability follow-up confirmed active services and 828,252 KiB free (91% used). Limited disk headroom and same-VM backup exposure remain residual operational risks. Both installed releases, annotated release tags and local archives are preserved. Full evidence and accepted validation limits are in the [Stage 5.1 implementation report](Stage_5_1_Implementation_Report.md) and [roadmap](Stage_5_and_6_Roadmap.md). This documentation-only closure did not rerun regressions, rebuild a release, change the application or Production, or execute Stage 5.2 rollback. Stage 5.2 actual rollback/redeployment awaits separate Owner authorization; Stage 5.3 and Stage 6 remain open.

## 2026-11-27 — Stage 5–6 roadmap restructuring and RELEASE-004 deployment preparation

The Owner accepted RELEASE-004 candidate preparation and the initial read-only Production preflight, then separated Stage 5 into 5.1 deployment/verification, 5.2 actual rollback/redeployment, and 5.3 final launch-readiness review. Stage 6 now contains itch.io store-page preparation, tester onboarding/feedback, and Public Alpha publication. The new [roadmap](Stage_5_and_6_Roadmap.md) controls current gates; historical Stage 5.1 combined-scope records and BUG-001–005 Owner acceptances remain preserved. Stage 5.1, Stage 5 and launch are **not** completed by this planning work.

Read-only sizing found 2,542,268 KiB free with RELEASE-003 installed; streaming the already approved RELEASE-004 package and independently copying unchanged runtimes projects ~852 MiB remaining after a release backup and isolated restore copy. Retaining the compressed archive on the VM would leave ~387 MiB, so the documented approach avoids that. The installed daily backup script was inspected but not run; the distinct release-backup/compatibility procedure is documented. Local checksum files for both RELEASE-003 and RELEASE-004 archives passed verification. No application source/package rebuild, regression rerun, Production write, backup, deployment, restart, rollback, commit or push was performed. The next decision is separate Stage 5.1 Production Deployment authorization.

## 2026-11-23 — Stage 4 Performance & Load Testing formally closed

The Owner **accepted and closed Stage 4** for Public Alpha. Recorded bounded
production tests covered 10, 20 and 30 dedicated players at about 3 global
RPS. The final Stage C run achieved 30/30 player participation and battle
settlement, with 30 simultaneous active leases independently observed on the
server. Its 291 battle-phase requests over 97.83 seconds achieved 2.97 RPS,
925.91 ms average and 1,089.96 ms P95 battle API latency, with zero unexpected
HTTP 429, API/tool errors, timeouts or unfinished battles. A prior 30-selected
attempt had only 20 participants and remains recorded as an unsuccessful
attempt. Stage A/B results remain in the [implementation report](Stage_4_2_1_Implementation_Report.md).

The Owner separately authorized a production environment-only battle-capacity
change from 20 to 200; `loct-api` recovered after restart and the final
health/service checks passed. All 30 dedicated accounts were ready/eligible
after the run, and zero active battle leases remained. **200 is a configured
ceiling, not demonstrated sustainable capacity:** only 30 simultaneous leases
were observed. The final battle phase lasted less than the 300-second window;
continuous CPU/RAM/SQLite/I/O endurance testing was not performed, 50/100-player
figures are estimates only, and the e2-micro remains resource-constrained.
These are accepted Stage 4 limits, not new automatic launch blockers. No
further Stage 4 production testing is authorized by this closure.

Planner Codex alone reconciled the status, readiness checklist, report and
deployment/architecture notes at the Owner's request; Core and specialist
agents were not dispatched for this documentation-only archive. Validation:
focused documentation consistency and diff checks against the existing report
and Owner closure brief. No application code, production data/configuration,
live server or load test was changed or run during this archive. **Next gate:**
Final Public Alpha Launch Readiness Review and explicit Owner go/no-go; neither
that review nor the launch is approved or completed here.

## 2026-11-20 — Stage 3 Security & Release Management (Public Alpha acceptance)

The Owner accepted Stage 3 for Public Alpha: Nginx hardening completed; rate
limiting completed and tested; HTTPS/TLS completed with a passed Certbot
renewal dry-run; SSH/firewall exposure reviewed; existing deployment procedure
reviewed and a **Single-Release Strategy** selected; basic rollback-readiness
checks completed; security acceptance granted for this stage. These are
Owner-reported results, not live-server checks rerun by this documentation
task. No exact Nginx directives, rate thresholds or test transcript were
provided in the handover, so none are claimed here. An actual certificate
renewal/reload and actual rollback were **not** reported as performed.

The Owner explicitly accepted three residual Public Alpha risks: public SSH
TCP 22 remains accessible with key authentication; only one deployed release
is retained and the first rollback test is deferred to a later release; and
SQLite has local daily backups with seven retained copies but no off-server
backup. Stage 3 acceptance does not declare final Alpha launch readiness.
Next is Stage 4 performance/load testing at planned 2, 5, 10 and 20
concurrent players, observing CPU/RAM, API latency, battle execution, SQLite
concurrency/integrity and e2-micro stability. No Stage 4 load test was run.

Planner Codex alone updated the canonical runbook, deployment-template caveat,
readiness checklist and current status at the Owner's request. Core and
specialists were not dispatched for this documentation-only task. Validation
was a focused documentation consistency/diff check; no application code,
deployment configuration or live server was changed.

## 2026-11-20 — Stage 2 Operational Stability (defined Alpha checks)

The Owner reported completion of Stage 2 VM checks for
`RELEASE-003-db7f3395`: 953 MiB RAM, no OOM found in the inspected 48-hour
journal, and root disk reduced from 84% (~1.5 GB free) to 69% (~2.8 GB free)
through removal of single-link Snap-cache files only. API/Web/Nginx/HTTPS
remained operational. Enabled API/Web systemd services (`Restart=on-failure`,
`RestartSec=5`) each recovered after a controlled SIGKILL; browser refresh
restored normal access without restarting Nginx. Persistent journald limits
were installed and verified, reducing journal usage from ~295.9 MB to 74.7 MB
without manual vacuum while preserving access to service logs.

Vinext's 05:49 UTC `server reference not found 'x'` correlated with an external
`POST /` HTTP 500; root cause is unproven. Its 07:19 UTC static-file
`Premature close` errors correlated with requests from a client identifying as
`ClaudeBot`; actual identity and cause are unverified. Nginx upstream errors
at ~08:10 and ~08:14 UTC matched the deliberate termination tests. Among
2,859 logged requests, two IPs contributed ~92%; common sensitive-path probes
strongly suggest generic scanning. Five direct sensitive-file requests
returned 404, but this is not a full security audit; no IP blocking or rate
limiting was added.

Stage 2 is complete **only for its defined operational checks**. The first
unattended backup, Stage 3 Nginx security/rate limits, certificate renewal,
rollback, sustained concurrency, VM reboot, in-progress battle recovery,
automatic browser reconnection and final Alpha approval remain open. Planner
Codex alone updated the runbook, readiness checklist and current status at
the Owner's request; Core and specialists were not dispatched for this
documentation-only archival task. Verification was a focused documentation
diff check against the Owner's handover; no live VM test or configuration
change was performed by this task.

## 2026-11-20 — Stage 1 Database Protection (Alpha Scope)

The Owner reported completion of local database-protection work on the GCE VM.
`/var/lib/loct/public/player.sqlite3` was `loct:loct`, mode `0600`, SQLite
`delete` journal mode, and returned `ok` on integrity check. The installed
`loct-db-backup.service` ran successfully through systemd, using SQLite
`.backup` and candidate integrity checking. Four mode-`0600` snapshots were
observed; an isolated copy of the latest returned integrity `ok` and two
player records. The temporary restore copy was removed without overwriting
production data. The enabled timer targets daily 03:00 UTC with persistent
catch-up; actual unattended execution and seven-file pruning were not yet
observed. VM Deletion Protection and Keep disk were enabled/confirmed.

**Decision:** The Owner accepts local seven-backup retention for Pre-Alpha/
Public Alpha and defers GCS to limit cost. The database and backups remain on
one VM/system disk and could be lost together. Database-level restore is not
full application disaster recovery. Stage 1 is complete **within this Alpha
scope**; Stage 2 is Operational Stability, with monitoring, restart recovery,
capacity, security and release procedures still open.

Planner Codex alone synchronized the canonical deployment runbook, template
drift notes, readiness checklist and current status at the Owner's request.
Core and specialist agents were not dispatched because this was documentation
and planning only. Verification was a focused documentation/diff check against
the Owner's handover and repository templates; no live VM test was performed
by this task. No application code, database, scripts, units or infrastructure
were changed.

## 2026-11-19 — First Successful Public End-to-End Gameplay Test

**Public Deployment Core Gameplay Acceptance: PASSED** on the Owner's manual
Chrome test against `https://loc-tactics.duckdns.org/` (`RELEASE-003-db7f3395`).
After the Owner separately authorized Public Battle activation, the VM's
`/etc/loct/public.env` was set to `BATTLE_API_ENABLE_PUBLIC_BATTLES=1`, backed
up to `/etc/loct/public.env.pre-battle.bak`, and the API restarted. The
initial structured Stage launch 404 was the expected fail-closed route gate;
enabled battle routes then appeared in live OpenAPI. No application-code fix
was needed.

The Owner reports successful player creation, Recovery Code handling, Save
Slot creation/reload, World Map navigation, structured formation and battle
loading, skill/status displays, two complete battles, and progress available
after normal exit/reload. The tested journey looked consistent with the Mac
mini Development version. These are Owner-reported observations, not an
independent browser or server test by this documentation task. They do not
prove persistence after restart/restore, multi-player concurrency, host
capacity, backup, rollback, security acceptance, or final Alpha readiness.

This documentation-only task created
`docs/Codex/Public_Core_Gameplay_Acceptance_2026-11-19.md` and synchronized
the runbook, launch checklist and current project status. Planner Codex alone
handled this low-risk archival update at the Owner's request; Core and the
implementation/test/review agents were not dispatched because no application
or infrastructure change was authorized. Validation was a focused repository
route-gate inspection and documentation diff check; no live services were
contacted or changed. Outstanding operational and release gates remain in the
readiness checklist.

## 2026-11-19 — First Public HTTPS Deployment milestone and documentation synchronization

The owner reported that `RELEASE-003-db7f3395` (commit `db7f3395`) was
deployed to a Google Compute Engine e2-micro VM and became reachable at
<https://loc-tactics.duckdns.org/>. Reported checks: API and Web systemd
services plus Nginx active; Duck DNS, Let's Encrypt TLS and TCP 80/443 ingress
configured; `/api/v1/health` returned HTTP 200 internally and from an external
Mac mini; Chrome on that Mac mini rendered the game start screen. These are
owner-handover results, not a live-server inspection by this documentation
task. At this earlier infrastructure-only stage, Public Battle remained
intentionally disabled; the later, separately authorized activation and
core-gameplay test are recorded in the entry above. This milestone does not
certify player onboarding, persistence, battle, backup/restore, rollback,
certificate renewal or Public Alpha acceptance.

Documentation-only synchronization created the canonical
`docs/Technical/Public_Deployment_Runbook.md` and updated deployment-template
notes, architecture/networking/UI summaries, the current project status and
the Public launch checklist. Repository-managed templates differ from the
reported installed Web CLI and split Nginx configuration; this drift is
recorded, not fixed here. No application code, deployment script, runtime
configuration, live service, cloud resource or save data was changed. The next
proposed milestone is Public Alpha Functional and Operational Acceptance.

## 2026-11-18 — RELEASE-002 Batch 3: Public Frontend Integration and Local Deployment Readiness

Completed the owner-authorized local Phase 8–9 implementation only. Public
Startup now creates and recovers server-owned players, displays a one-time
Recovery Code with explicit backend acknowledgment, supports authenticated
code replacement/logout, and enters the same five-slot flow under the Public
session. A centralized same-origin credentialed transport and in-memory CSRF
boundary gate protected Stage/Game routes, preserve Development anonymous
behavior, and consume owner-bound Public Stage/Arena battle, preview, command,
Resign, inactivity timing and durable receipt APIs. Uncertain command retries
retain the original command ID; Resign navigation waits for server authority.
No combat mechanics, schema-v1 battle contracts or Public seed policy changed.

Backend/operations additions provide fail-closed Public configuration and
independent rate-key enforcement, SQLite online backup with integrity/schema
checks, seven-daily and release retention, isolated no-overwrite restore,
and a narrowly guarded backup-first offline modeled-Batch-1 upgrade.
`deploy/public/` supplies uninstalled GCE/Nginx/systemd/GCS templates and a
runbook. Public battle routes remain default-off. The directly affected
Technical, UI architecture, style, screen-flow and API/contract documents were
updated; the GDD needed no change because gameplay rules were not revised.
Full file inventory and evidence are in
`docs/Codex/Task_B_Batch_3_Implementation_Report.md`; launch blockers are in
`docs/Codex/RELEASE_002_Public_Launch_Readiness_Checklist.md`.

**Roles and review:** PM `/root/batch3_pm` mapped A→B→C dependencies/stop
gates; UI `/root/batch3_ui` owned Phase 8 client integration; engine
`/root/batch3_engine` owned fail-closed config/offline ops/templates; test
automator `/root/batch3_tests` owned independent operations/load/frontend
coverage and test-only stale-harness repair; Core integrated, documented and
ran isolated browser/final checks. Reviewer `/root/batch3_reviewer` found
and confirmed fixes for the independent rate-key, Manual localhost transport,
same-deadline warning persistence and missing concurrent SQLite reservation
coverage, then **approved local Batch 3 closeout only**, with no remaining
P0/P1 code or documentation-claim issue. All five required roles were
actually dispatched; no role is credited for work it did not perform.

**Validation:** Focused Public/RELEASE-001 backend suites passed **96/96**;
separate explicit-Development backend regression passed **572/572**; focused
frontend groups passed **103/103**; the full frontend suite passed **58 files,
553/553 tests**. One intervening full run had a single intermittent UI-033
timing failure; its isolated 6/6 and the next full 553/553 run passed, so the
harness observation remains disclosed. Frontend typecheck, lint (zero errors,
one existing `_signal` warning), Public and Development builds, Public artifact
verification, Python compilation and diff check passed. Disposable local load
created 20 real 3v3 sessions/leases, rejected the 21st, executed commands,
released leases, and completed 20 concurrent SQLite reservations without
observed busy failures; these local values are not e2-micro proof. A
self-signed local HTTPS browser check covered player creation, code
acknowledgment/replacement/recovery, five slots, protected reload/logout,
Secure-cookie attributes, Public 2v2 preview/command, and server-acknowledged
Resign. At 390px, DOM widths fit, but screenshot capture timed out twice, so
pixel-level narrow visual approval is not claimed. The disposable browser,
servers, database and certificate were closed/removed.

**Stop boundary:** Real GCE/Nginx/TLS/systemd/GCS capacity, backup/restore,
proxy, rollback and secret-recovery checks remain Public-launch blockers.
Any real legacy Public DB upgrade needs an authorized disposable schema/backup
rehearsal; no real DB was migrated. The owner has not authorized deployment,
Public battle enablement, launch, commit, push or release. Batch 3 completion
does not imply RELEASE-002 is publicly launched.

## 2026-11-17 — RELEASE-002 Batch 2: Public Battle Security, Lifecycle, Settlement and RNG

Completed only approved Phases 4–7, checkpoints A–D, of `Task_B_Implementation_Plan.md`. Default-off Public Stage/Arena battles now have immutable authenticated Player/session/profile/launch binding, SQLite provisional/active leases (one per player, initial global cap 20), explicit expiry/Resign/cleanup, server-owned 30-minute inactivity, and short fault-safe construction. The final allowed accepted command resolves before deadline refresh; GET, preview, duplicate/rejected commands and automatic processing do not refresh it. Authoritative terminal Stage/Arena outcomes and their original receipts/rewards settle atomically before a confirmed response. A fault leaves a persisted terminal-pending outcome retryable by the current authenticated owner, including after session recovery; old-session authority remains revoked. Public combat uses a recorded secure 256-bit server seed; supplied seeds are rejected and generic/Debug battle routes remain absent in Public. Development mode and combat rules remain unchanged. The Public route gate is off by default and was enabled only in disposable test processes.

**Files and authority:** `battle_api/{app,adapter,attempts,models,progression}.py` implement the backend boundary; `tests/test_release002_batch2.py` supplies isolated concurrency, fault, ownership, timing, route and seed regressions. `docs/Technical/{Architecture,Networking,Player_Data_and_Save_System}.md` and `docs/web-ui/{BATTLE_DATA_CONTRACT_V1,PYTHON_ADAPTER_API}.md` document implemented authority/contract. `docs/Codex/Task_B_Batch_2_Implementation_Report.md` contains the full file inventory, A–D evidence, review resolution and remaining release gates. Screen Flow, Style Guide and GDD needed no Batch 2 change because no new player-facing UI, visual rule or combat formula was introduced. Existing unrelated dirty and owner files were preserved; `UI_Review_Human.md` was untouched.

**Roles/review:** The project manager mapped checkpoint dependencies and risks; game-engine developer owned backend lifecycle/settlement/RNG; test automator owned disposable Public concurrency/fault/HTTP recovery tests; UI developer supplied read-only Batch 3 contract compatibility findings without implementing UI; Core integrated, corrected the recovery test, documented and ran final validation. The independent reviewer found lifecycle/terminal-pending gaps, verified their fixes, reproduced the 78-test Public result and approved the final code and documentation with no remaining blocker.

**Validation:** `pytest -q tests/test_release002_batch2.py tests/test_release002_batch1_security.py tests/test_release001_isolation.py` passed **78/78** (Batch 2 alone **53/53**); broader explicit-Development backend suite passed **572/572**. Targeted frontend release-artifact tests passed **7/7**; frontend typecheck, lint, Development and Public builds, changed Python module compilation, and `git diff --check` passed. Lint had zero errors and one existing `_signal` warning; Python emitted one existing Starlette/httpx deprecation warning. Public build verification excluded `/debug` and `/assets`. All Public databases in tests were disposable; no real save was modified or migrated. No browser HTTPS/proxy or e2-micro load/deployment test was claimed. A process crash before durable terminal confirmation remains unconfirmed and cannot replay combat without a journal; older Batch 1-shaped Public v5 databases fail closed pending owner-approved offline migration. Batch 3 onboarding/Resign UI, backup/deployment and Public player launch remain gated. No commit or push was performed for Batch 2.

## 2026-11-16 — RELEASE-002 Batch 1: Public Identity, Authentication, and Save Isolation

Completed only approved Phases 1–3 of `Task_B_Implementation_Plan.md`. A clean, explicitly initialized Public schema-v5 database now holds server-owned Player IDs, case-preserving non-unique Player Names, keyed Recovery Code verifiers, one active revocable session, recovery-abuse limits, and five independently owned save slots per player. Public save, progression, Stage listing, and Arena state/run operations require a confirmed authenticated session and recheck ownership inside SQLite transactions. Read-only GET does not extend sessions; protected refresh/unsafe activity does. Public battle routes—including generic, Stage/Arena launch, state, command, preview, and completion—are absent from routing/OpenAPI pending later lifecycle and settlement work. The existing anonymous Development schema-v4 saves and battle workflow remain separate and compatible. No Batch 2/3, deploy, commit, push, or real-save migration was performed.

**Files and evidence:** Backend changes are in `battle_api/{app,models,progression,public_identity,init_public_db}.py`; tests are `tests/test_release002_batch1_security.py` and adjusted `tests/test_release001_isolation.py`. Directly affected Architecture, Networking, Player Data/Save System, Python Adapter API, and Battle Data Contract documents were updated. The complete implementation/validation report is `docs/Codex/Task_B_Batch_1_Implementation_Report.md`.

**Roles/review:** Project manager sequenced A→B→C gates; game-engine developer implemented backend schema/auth/store/routes; test automator added disposable database/security/race coverage; UI developer performed a read-only frontend compatibility audit; independent reviewer found and confirmed fixes for GET session mutation and incomplete Public-v5 schema validation, then approved with no remaining Batch 1 blocker. Core coordinated integration, documentation, and final checks.

**Validation:** Public/RELEASE-001 isolated suite 25/25; broad explicit-Development backend suite 572/572 (including the focused 44/44 progression/Arena/mode/attempt regressions); targeted RELEASE-001 frontend tests 7/7; frontend typecheck and Development build passed; lint passed with zero errors and one pre-existing `_signal` warning; changed Python modules compiled; `git diff --check` passed. Backend tests emitted one pre-existing Starlette/httpx deprecation warning. Public HTTPS/proxy/secrets/backup/load operations and Public client onboarding remain unverified and deferred. Batch 1 completion is **not** RELEASE-002 completion or Public deployment approval.

## 2026-11-11 — RELEASE-002-PLAN / Task B implementation planning

Core completed the source-verified, planning-only report at `docs/Codex/Task_B_Implementation_Plan.md`. The project manager mapped nine phases and coupled security gates; the game-engine developer covered schema, ownership, battle lifecycle, settlement, and seeds; the UI developer covered onboarding, same-origin transport, Resign, and warning contracts; and an independent reviewer approved the corrected security/race design without a remaining blocker. Test automation was omitted because no tests or implementation were authorized. The A–K structure and documentation diff/whitespace were checked. No application code, tests, configuration, database, save, deployment, commit, or push changed for the planning task. The owner's subsequent Batch 1 authorization covers Phases 1–3 only; this entry does not mark RELEASE-002 implemented or Public-ready.

---

## 2026-11-11 — RELEASE-002-FDV / Task B: Final Dependency Verification

Core completed the read-only report at `docs/Codex/Task_B_Final_Dependency_Verification.md`. The UI developer traced Public/Debug launch call chains and Resign/navigation behavior; the game-engine developer traced route registration, registries, expiry/capacity gaps, and reward settlement. Core checked and consolidated the evidence. PM, test automator, and separate reviewer were omitted for this focused audit. The normal Public Stage and Arena paths do not need generic `POST /api/v1/battles`, although it remains registered today; Resign currently closes only the frontend. The report identifies missing battle limits/expiry and the future ownership/settlement changes. Its four required sections and diff check passed. No app/test/config/database change, runtime test, commit, push, or deployment was made. The audit is complete; RELEASE-002 implementation is not authorized by this entry.

---

## 2026-11-11 — RELEASE-002 / Task B: Public identity, save isolation, and seed audit

Core completed the source-verified, read-only report at
`docs/Codex/Public_Player_Identity_Save_Isolation_Audit.md`. The backend and UI
specialists traced their respective ownership/session/RNG and client/release
paths; an independent reviewer checked the evidence and security severity
without a blocking finding. A separate PM was omitted because Core coordinated
the bounded audit; test automation was omitted because implementation and new
test coverage were not authorized.

The report finds the normal Public API still has no player authentication,
uses globally shared save slots and one active slot, stores process-local
battles, and accepts caller-supplied seeds on some routes. Current SQLite
schema version is 4. It proposes phased implementation and lists owner
decisions; it does not claim Public multi-player readiness. All 15 requested
sections and a documentation/diff check were completed. No tests, live API or
database operations, application/config changes, commit, push, or deployment
were performed. A focused final dependency verification is a subsequent task.

---

## 2026-11-11 — UI-065 / Holy Concentration Battle passive and stale-test corrections

Priest Discipline now shows a fourth Holy Concentration card after its three
active Battle skills using the existing presentation-only passive pattern. The
card uses the registered art, is an `<article>` rather than a button, and
replaces the misleading fourth-slot placeholder. It never enters runtime
`hero.skills`, selectable `SkillState`, `legalActions`, targeting, audio, or
turn-command flow. Holy Word Redemption's threshold, extra-recipient behavior,
randomness, and status/events remain unchanged; Wrath of Crusader and existing
runtime passive cards retain their prior behavior.

Core dispatched `ui-developer` (`/root/ui065_ui`) for the bounded Battle card
and three stale frontend tests, and `test-automator` (`/root/ui065_tests`) for
the two backend catalogue/runtime inventory assertion corrections and focused
integrated validation. A separate PM, engine developer, and reviewer were
omitted because no engine/API/contract behavior changed and Core performed the
targeted source review. The initial integrated frontend run exposed three
test-fixture/assertion gaps; the UI owner corrected them and the focused suites
were rerun successfully.

Changed implementation/tests:
`web-ui/components/battle/{BattleScreen,SkillCard}.tsx`,
`web-ui/tests/{battle-screen,ui-017-stage-and-structured-config,ui-021-save-slots-and-previews,ui-028-hero-gallery-presentation}.test.tsx`, and
`tests/test_ui027_gallery_metadata.py`. Updated current truth in
`docs/GDD/Skill_System.md`,
`docs/web-ui/{WEB_UI_ARCHITECTURE,BATTLE_DATA_CONTRACT_V1}.md`, and appended a
dated resolution note to
`docs/Codex/Engineering_Test_Production_Isolation_Implementation.md` while
preserving RELEASE-001's original test numbers.

Validation: `LOCT_RELEASE_MODE=public .venv/bin/pytest -q
tests/test_ui027_gallery_metadata.py` **7/7 passed** (one pre-existing
Starlette/httpx warning). Focused frontend Stage/Gallery/presentation suites
**59/59 passed**; the UI owner's four-file Battle/Stage/Gallery suite **72/72
passed**, including the non-interactive card and no-placeholder regression.
Frontend typecheck, targeted ESLint, and `git diff --check` passed. All five
previous RELEASE-001-era assertions are cleared. Paladin Altar hotspot values
were checked against current `stage-config.ts` source (`74.5, 11.5, 15, 18`),
not manually verified in a browser; no production geometry or CSS was changed.
No owner-controlled review file, unrelated dirty work, commit, push, or
deployment was changed. No separate UI-065 unresolved issue was found.

---

## 2026-11-10 — RELEASE-001 / Task A: Engineering Test Production Isolation

Implemented explicit `LOCT_RELEASE_MODE=development|public` with public-safe
missing/invalid defaults. Public frontend build now copies source into an
ignored disposable staging tree without `/debug` and `/assets` before vinext
route discovery, verifies no excluded route/page-specific client bundle, and
marks the artifact. Public `npm start` rechecks the artifact and rejects a
Development or unsafe build. Development retains both pages, Stage Engineering
link/hotspots, and Battle viewport readout; Public hides the diagnostics.
FastAPI conditionally registers the debug creation router only in Development,
leaving ordinary gameplay/engine/progression routes unchanged.

Core selected and dispatched `ui-developer` (`/root/release001_ui`) for frontend
mode/build/presentation and live browser checks, `game-engine-developer`
(`/root/release001_engine`) for backend mode/router/Makefile/startup docs,
`test-automator` (`/root/release001_tests`) for two-mode and artifact regression
tests plus isolated-data gameplay checks, and `reviewer`
(`/root/release001_review`) for an independent release-boundary review. This
Medium-risk cross-boundary task required all four distinct owners. A separate
PM was omitted because Core coordinated the bounded sequence. Initial agent
turns hit a usage limit; the same roles resumed after reset and completed.

Changed implementation: `battle_api/{app,debug_routes,release_mode}.py`,
`Makefile`, `web-ui/{package.json,.gitignore,vite.config.ts,README.md}`,
`web-ui/lib/releaseMode.ts`, the five `web-ui/scripts/*release*.mjs`/
development-artifact helpers, `web-ui/app/{stages,game,debug}/page.tsx`,
`web-ui/components/stages/StageSelectionScreen.tsx`, and the shared Battle,
Arena, and Debug presentation components. Focused tests changed/added:
`tests/{test_release001_isolation,test_ui023_arena}.py` and the frontend
release-mode, artifact, readout, and UI-023 suites. Documentation updated:
`docs/Technical/{Architecture,Networking}.md`,
`docs/web-ui/{WEB_UI_ARCHITECTURE,BATTLE_DATA_CONTRACT_V1,PYTHON_ADAPTER_API,Screen_Flow,Style_Guide}.md`,
`docs/Codex/Current_Task.md`, and the detailed
`docs/Codex/Engineering_Test_Production_Isolation_Implementation.md`.
The completed audit was preserved unchanged; no owner-controlled
`UI_Review_Human.md`, real save, combat rule, seed policy, commit, or push was
changed.

Validation: focused backend isolation **4/4**, explicit Development Arena/debug
**12/12**, focused frontend mode/readout/debug **33/33**, artifact-policy
**7/7**, frontend typecheck and Public build passed; lint had zero errors and
one existing warning. Public artifact marker/scanner confirmed no Engineering
routes or `DebugBattleExperience` chunk. Live Public HTTP returned 200 for
normal pages and 404 for `/debug` and `/assets`; the hotspot query exposed no
Engineering state. Ego-browser at 1613×838 confirmed no Stage link/hotspots or
hydration warning, working client navigation, direct Not Found pages, and an
isolated Public-backend 2v2 Warrior battle with no viewport readout. Development
HTTP retained both pages/link/hotspots. Python compilation and `git diff
--check` passed. The independent reviewer approved with no Task A blocker.

Broader representative suites were not fully green: backend **256 passed, 2
pre-existing Priest Holy Concentration Gallery-inventory failures**; frontend
had three unrelated stale test expectations (a `useSearchParams` mock,
Paladin Altar geometry, and responsive CSS regex). Manual browser validation
was desktop-only and did not play every 1v1/3v3/Arena path; those paths were
covered by existing automated suites. GCE/deployed-host behavior was not
tested. Separate public-release blockers remain: identity/save ownership,
ingress/TLS, abuse controls, and prohibition of public player-selected seeds.
See the implementation report for exact commands, evidence, and limitations.

---

## 2026-10-19 — Hero Gallery skill-reference documentation standard

Consulted Core Project Team for a read-only handoff and consolidated the
owner-approved Gallery conventions into the GDD, technical architecture, web
UI architecture/style and data contract, and Gallery editorial README. The
standard now covers audited Base Damage/Healing, Target-dependent formula
popups, truthful unavailable states, active/passive inventory, the last-position
Cool Down box, editable multiline prose, and the checklist for new skills. It
also distinguishes descriptive numeric prose from authoritative structured
mechanics and marks the UI-028 pilot analysis as historical.

This was a direct documentation-only task: no implementation agent was
dispatched and no game code, mechanics, API, owner-controlled YAML, commit, or
push was changed. Validation: `npm run content:check`, the focused Gallery
presentation suite (11 tests), and `git diff --check` passed. The new standard
documents the current working tree; it does not claim all existing catalogue
values have been audited or all working-tree changes committed.

---

## 2026-10-19 — Hero Gallery Cool Down facts for approved heroes

Audited cooldown assignments in all ten approved hero definitions, the shared
`Skill.execute` miss/control paths, independent effects, and the round-start
cooldown tick. Added a nullable, positive `cooldownRounds` fact to the
read-only Hero Gallery catalogue. The existing facts grid now shows a **Cool
Down** box only for Shadow Evasion (`2 Rounds`) and Shield Bash, Thunder Pot,
Antivenom Potion, Warlust, Heroric Charge, and Shield of Protection (`3
Rounds` each). All other 25 published skills, including passives, omit the
box. These values are engine-assigned initial counters, not live remaining
cooldowns or promises of an exact future turn; no gameplay logic changed.

Validation: 143 focused backend tests passed, including real skill-execution
checks for each of the seven counters; 23 Gallery frontend tests passed,
including conditional rendering and malformed-value rejection. Python
compilation, frontend typecheck, production build, and `git diff --check`
passed. ESLint had 0 errors and 3 pre-existing warnings. Browser QA checked
all ten heroes and all seven boxes; Shadow Evasion at 600px showed `2 Rounds`
without horizontal overflow. This direct task did not request subagents.

## 2026-10-19 — Paladin and Priest Discipline Gallery Base Damage audit

Audited the live direct-power calculations for all damage skills of Paladin
Retribution, Protection, Holy, and Priest Discipline. Hammer of Anger, Hammer
of Revenge, and Heroric Charge now show **Target-dependent** with the existing
yellow calculation popup and adapter-authored formulas; the first two include
their exact Wrath/self-debuff bonus bands. Crusader Strike and Shield of
Righteous show 18–22; Holy Blast shows 20–25 for the first target and 14–17
for the second; Penance shows enemy damage 17–21 and ally healing 21–25; Holy
Word Punishment shows immediate damage 7–11. Non-damaging skills remain
inapplicable to Base Damage. No explanatory note was added below these Base
Damage values, and no combat formula or mechanic changed.

Validation: 174 focused backend tests and 21 Gallery frontend tests passed;
Python compilation, frontend typecheck, production build, and `git diff
--check` passed. ESLint had 0 errors and 3 existing warnings. Local browser
inspection covered the four heroes, all three Paladin formula popups, and
the long popup at 600px width with no horizontal overflow. The existing
typed catalogue and shared Gallery component required no schema, React, or
Style Guide change. This direct follow-on did not request subagents.

## 2026-10-19 — Warrior Berserker Blood Frenzy Gallery passive

Audited `Warrior_Berserker.trigger_blood_frenzy`, its damage-intake call site,
round-expiry handling, and Moon Slash/Strike of Meteorite healing. Registered a
non-actionable Blood Frenzy passive marker so the static Gallery catalogue can
show it under Passive (1), with owner-facing text for the exact post-damage HP
activation bands, two-round Agility/Defence tradeoff, and 30% calculated-direct-
damage healing. The runtime trigger and combat formulas remain unchanged. The
AI and adapter exclude the marker from selectable actions; the battle skill
presentation has a deliberate passive glyph and status description.

Validation: 147 focused backend tests, 74 focused frontend tests, Python
compilation, frontend typecheck, production build, and `git diff --check` all
passed. Lint had 0 errors and 3 existing warnings. In the local browser at
`/manual/heroes`, Warrior Berserker showed Active Skills (3) and Passive (1);
the expanded Blood Frenzy entry showed the audited text, Self/Effect facts,
and no page-level horizontal overflow. This was a direct follow-on task; no
subagents were requested or dispatched.

## 2026-10-19 — Hero Gallery skill-introduction line breaks

Preserved the owner's authored line breaks and indentation in the Armor Crush
skill introduction by applying `white-space: pre-wrap` to Gallery skill
introduction paragraphs. The YAML and generated content already contained all
four lines; normal paragraph rendering had collapsed them visually. The
change applies consistently to multiline skill introductions without altering
their text, mechanics, facts grid, or editor-owned YAML. Added a focused
frontend regression test and documented the editorial presentation rule.

Validation: the targeted Gallery frontend suites passed (21 tests), typecheck
and production build passed, and lint finished with 0 errors and 3 existing
warnings. Local browser inspection at 1597px and 600px widths confirmed four
rendered lines, preserved indentation, and no page-level horizontal overflow.
The normal content builder also synchronized the already-edited Berserker YAML
with its generated output; the owner YAML was not changed. This was a narrow
styling follow-on completed directly; no subagents were dispatched.

## 2026-10-16 — Warrior Defence/Berserker Hero Gallery Base Damage references

Audited the live direct-damage calculations for Warrior Defence's Devastate,
Shield Bash, and Thunder Pot, and Warrior Berserker's Moon Slash and Strike of
Meteorite. Their static Hero Gallery Base Damage references now use the
existing **Target-dependent** label and yellow calculation popup with
adapter-authored formulas. All five intentionally have no explanatory note
beneath the value. Warlust remains a non-damaging buff. No combat callback,
damage formula, session state, RNG, or YAML mechanics changed.

This narrow follow-on was implemented and validated directly; no subagents
or independent reviewer were dispatched. The API and strict client decoder
now permit a required empty note only for a formula-backed Target-dependent
unavailable reference; missing notes and empty un-audited notes remain invalid.
The existing Gallery UI component and styling were reused unchanged. The
pre-existing owner YAML edit was preserved, and the derived Gallery content
file was refreshed through the normal content builder.

Validation: 96 targeted backend tests passed (one existing Starlette/httpx
deprecation warning); 20 targeted frontend tests passed; Python compile,
frontend typecheck, lint (0 errors, 3 unrelated warnings), production build,
and `git diff --check` passed. Browser inspection of `/manual/heroes` confirmed
all five card labels, absent notes, yellow triggers, and formula dialogs.
GDD, API, data contract, UI architecture, and style documentation now reflect
the expanded audited set. No route or navigation changed, so Screen Flow
documentation was not updated. No deferred implementation remains.

## 2026-10-16 — UI-030: Hero Gallery Target-Dependent Damage References for Warrior Weapon Master

**Summary:**

Expanded only the static, frozen-v1 Hero Gallery catalogue for Warrior Weapon
Master. Fatal Strike and Armor Crush now use the established
**Target-dependent** Base Damage presentation, the existing yellow `?`, and the
existing backend-authored accessible calculation dialog. Fatal Strike publishes
`max(Caster Damage + Skill Variation − Target Defence, 1)` as direct
pre-receipt power. Armor Crush publishes its `ceil`/minimum-floor formula with
the audited Armor Breaker 55% (absent/zero), 65% (one), and 75% (two-or-more)
bands. Neither implies final received damage or guarantees a status result.
Antivenom Potion now publishes Base Healing **18–20** as self-healing power
before healing modifiers and the HP cap; it remains a non-damaging buff with
damage fields not applicable.

No live skill callback, combat rule, status, RNG call, session, API schema,
frontend formula, popup component, or YAML mechanics changed. The audit keeps
the Target-dependent inventory limited to Shadow Word Pain, Sharp Blade,
Poisoned Dagger, Fatal Strike, and Armor Crush; un-audited entries remain
unavailable.

**Roles and independent review:**

- **project-manager — `/root/ui030_pm`:** assessed the moderate cross-boundary
  risk, defined formula-authority gates, ownership, documentation scope, and
  completion evidence.
- **game-engine-developer — `/root/ui030_engine`:** audited live source and
  implemented the literal static adapter metadata without hero construction,
  skill execution, sessions, mutation, or RNG.
- **ui-developer — `/root/ui030_ui`:** verified the generic typed Gallery path
  reuses the established yellow trigger and accessible dialog with no React/CSS
  change or client combat calculation.
- **test-automator — `/root/ui030_test`:** added targeted metadata, inventory,
  and Gallery dialog/card regression coverage.
- **reviewer — `/root/ui030_review`:** independently audited formulas and the
  final diff, caught and verified correction of adapter/test wording drift, and
  approved the integrated result with no blocker.

**Files and documentation changed:**

- `battle_api/adapter.py` — static audited reference metadata only.
- `tests/test_ui028_skill_reference_metadata.py` and
  `web-ui/tests/ui-028-hero-gallery-presentation.test.tsx` — contract,
  no-RNG/static-inventory, and UI dialog/card coverage.
- `docs/GDD/Skill_System.md`, `docs/web-ui/PYTHON_ADAPTER_API.md`,
  `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`,
  `docs/web-ui/WEB_UI_ARCHITECTURE.md`, and `docs/web-ui/Style_Guide.md` —
  authority, payload, UI reuse, and presentation rules.
- `docs/Codex/Current_Task.md` and this completion record — required gate and
  evidence.
- `web-ui/lib/manual/heroGalleryContent.generated.ts` — normal generated output
  from the pre-existing owner YAML update; the YAML itself was preserved.

**Validation:**

- `./.venv/bin/python -m pytest -q tests/test_ui028_skill_reference_metadata.py tests/test_battle_api.py tests/test_battle_adapter.py tests/test_warrior_weapon_master_strategy.py` — **111 passed**; one existing Starlette/httpx deprecation warning.
- `./.venv/bin/python -m py_compile battle_api/adapter.py battle_api/models.py heroes/warrior.py` — passed.
- `cd web-ui && npm run content:check` — passed.
- `cd web-ui && npm test -- --run tests/ui-028-hero-gallery-presentation.test.tsx` — **9 passed**.
- `cd web-ui && npm run typecheck`, `npm run lint -- --quiet`, and `npm run build` — passed. Build retained Vinext's existing dynamic-route classification informational notice.
- `git diff --check` — passed.
- Manual browser: local `/manual/heroes` at **1597×822** verified the Weapon
  Master cards, Fatal Strike and Armor Crush formula dialogs, their close
  behavior, and Antivenom self-healing facts. At **768×1024** and **600×900**,
  the Armor Crush 440px dialog fit within the viewport and the Gallery had no
  horizontal overflow.

**Documentation scope and residual risk:**

The GDD/API/contract/UI architecture/style documents now record the new static
facts and reuse boundary. `Technical/Architecture.md` needs no update because
the architecture and authority boundary did not change; `Screen_Flow.md` needs
no update because routes and navigation did not change. The existing dialog's
Escape/focus-return behavior was preserved rather than redesigned; this task
validated its existing close control and did not add a new modal pattern.

**Follow-up Gallery load fix:** Removing Antivenom's explanatory line left its
available `note` as an empty string, which the client decoder initially
rejected and surfaced as “Hero Gallery data is unavailable.” The decoder now
accepts an empty available note while still requiring the field to be a
string. The Gallery route loaded in the browser and showed Antivenom's
`18–20` Base Healing without that sentence. Focused Gallery tests passed
**19/19**, TypeScript typecheck passed, and `git diff --check` passed.

---

## 2026-10-15 — UI-029: Shadow Evasion Battlefield Transparency Effect

**Summary:**

Rogue Comprehensiveness's battlefield artwork now renders at 50% opacity for
the authoritative lifetime of `status.shadow_evasion`. `BattlefieldFigure`
derives the state from the current combatant snapshot only when the combatant
is living and has the Rogue Comprehensiveness definition. It adds a named
class/data attribute and scopes the transition to `.figure-art`; controls,
selection glow, aura, HP UI, effects, scale, mirroring, formation depth,
sidebar portraits, cards, assets, and combat mechanics remain unchanged. No
timer, log matching, local duration, or adapter/API contract was introduced.

**Roles and independent review:**

- **project-manager — `/root/ui029_pm`:** completed the moderate-risk
  lifecycle/dependency map, all-five-role pre-code gate, scope controls, and
  documentation decision.
- **game-engine-developer — `/root/ui029_engine`:** verified the existing
  engine flag → adapter stable status → snapshot lifecycle. A seeded probe
  confirmed active `status.shadow_evasion` with one round remaining, then
  authoritative removal and evasion reset; no backend change was warranted.
- **ui-developer — `/root/ui029_ui`:** implemented the status-derived,
  figure-art-only presentation and the applicable UI architecture/style docs.
- **test-automator — `/root/ui027_test`:** added deterministic lifecycle and
  renderer coverage for apply/expiry, removal, friendly/enemy figures,
  non-Rogue/dead guards, interaction, status icon preservation, 2v2, and all
  approved 3v3 formations.
- **reviewer — `/root/ui028_final_reviewer`:** found and resolved a test-only
  attempt to read a non-contract snapshot field, then approved the final
  authority, stale-state, layering, interaction, documentation, and dirty
  owner-file boundaries.

**Files changed:**

- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/app/globals.css`
- `web-ui/tests/ui-029-shadow-evasion.test.tsx`
- `tests/test_ui029_shadow_evasion_lifecycle.py`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Current_Task.md` and this completion record.

**Validation:**

- `./.venv/bin/python -m pytest -q tests/test_ui029_shadow_evasion_lifecycle.py tests/test_battle_api.py tests/test_battle_adapter.py` — **91 passed**; one existing Starlette/httpx deprecation warning.
- Focused UI-029/Battle Screen/status/formation Vitest suite — **77 passed**.
- Python compilation, Gallery content check, TypeScript typecheck, quiet lint,
  production build, and `git diff --check` — passed. The build retained only
  Vinext's existing dynamic-route-classification informational notice.
- Manual browser: live Debug 1v1 at **1597×822** showed a friendly Rogue at
  computed artwork opacity `0.5` after casting Shadow Evasion, and opacity `1`
  after the authoritative Round 2 expiry. At **600×900**, the restored target
  control remained present with no horizontal overflow.

**Manual limitation:**

The Debug flow was not manually repeated with an enemy Rogue or live 2v2/3v3
cast during this session. Those cases are deterministically covered in the
new frontend regression suite; no unsupported manual visual result is claimed.
`BATTLE_DATA_CONTRACT_V1.md`, `PYTHON_ADAPTER_API.md`,
`Technical/Architecture.md`, `GDD/Combat_System.md`, and `Screen_Flow.md` are
unchanged because the status contract, combat rule, and route flow did not
change.

---

## 2026-10-10 — UI-028: Hero Gallery Skill Reference Metadata and Editable Expanded Cards

**Summary:**

Completed the existing Hero Gallery’s scoped skill-reference expansion without
changing combat rules, Gallery navigation/accordion behavior, or frontend
authority. `GET /api/v1/heroes` now supplies every approved skill with a typed,
deterministic, read-only `reference` record. It conveys adapter-audited target
semantics, skill/classification facts, and Base Damage/Base Healing as audited
baseline bounds, explicit unavailable facts, or Not applicable. The catalogue
does not construct heroes, execute skills, mutate data, create sessions, or
consume RNG.

The first audited pilot is Priest Comprehensiveness (Holy Smite 16–22; Binding
Heal selected-target healing 22–28 plus a separately labelled 17–23 caster
condition; Shadow Word Pain unavailable because the immediate formula embeds
target resistance) and Paladin Protection's Hammer of Revenge (51–64 baseline,
with three separately disclosed self-debuff bonus bands). The remaining
approved skills are fully represented but use truthful unavailable/not-
applicable states until a dedicated formula audit proves a numeric range.

**Rogue Comprehensiveness follow-up:** Sharp Blade and Poisoned Dagger now
also use the typed **Target-dependent** Base Damage presentation. Their existing
gold calculation dialog renders adapter-authored formula text: Sharp Blade's
target-Defence direct formula plus conditional per-activation Bleeding band,
and Poisoned Dagger's target-Defence direct formula plus its target-Poison-
Resistance per-activation formula. Neither card claims a target-independent
baseline, aggregate periodic total, or stack count; React still renders the
authoritative static metadata verbatim.

Hero/skill introductions and optional tips now live in strict, per-hero YAML
under `web-ui/content/hero-gallery/`. A deterministic Node build/check script
rejects malformed, duplicate, unknown, stale, missing, or mechanically
authoritative editorial content and emits the typed browser registry. The
Gallery’s stricter fetch boundary also requires the exact unique ten-hero and
per-hero skill-ID coverage of that local registry, returning recoverable data
failure before an API/content rollout mismatch can produce a blank panel or
render error.

**Role contributions and review:**

- **project-manager:** `/root/ui028_pm` established the audit → pilot →
  rollout gate, scope/data-gap decisions, and completion evidence plan.
- **game-engine-developer:** `/root/btt005_engine` implemented the static
  metadata models/catalogue, adapter-owned target semantics, pilot proof, and
  deterministic engine/API coverage without runtime construction or RNG.
- **ui-developer:** `/root/ui028_ui` implemented the YAML compiler/README,
  generated registry, typed client decoder, editable fact-card presentation,
  responsive grid, and frontend validation.
- **test-automator:** `/root/ui027_test` added the acceptance coverage for
  exact roster/skill coverage, YAML drift/schema conditions, strict client
  decoding, and two-to-one responsive grid behavior.
- **reviewer:** initial `/root/ui027_review` dispatch could not complete due
  a usage-limit error. Independent final reviewer `/root/ui028_final_reviewer`
  found and verified fixes for API/editorial hero/skill drift and exact unique
  hero coverage, then approved the result with no remaining blocker.

**Files / boundaries changed:**

- `battle_api/models.py`, `battle_api/adapter.py`, and metadata contract tests.
- `web-ui/content/hero-gallery/`, generated Gallery content types/registry,
  strict content build script, Gallery presentation, strict live-provider
  decoder, responsive CSS, and Gallery tests.
- Hero/Skill GDD, Technical Architecture, API/contract, Web UI Architecture,
  Style Guide, dated audit, Current Task, and this completion record.

**Validation:**

- `./.venv/bin/python -m pytest -q` across the focused UI-027/UI-028,
  battle API/adapter, and BATTLE-TRANSPARENCY suites — **252 passed**; one
  existing Starlette/httpx deprecation warning.
- `./.venv/bin/python -m py_compile battle_api/adapter.py battle_api/models.py
  tests/test_ui028_skill_reference_metadata.py` — passed.
- `cd web-ui && npm run content:check` — passed.
- Focused Gallery Vitest suites — **17 passed**.
- `npm run typecheck`, `npm run lint -- --quiet`, and `npm run build` — passed.
- `git diff --check` — passed.
- Full frontend suite — **415 passed, 15 failed** in UI-006/UI-008/UI-017/
  UI-021, battle-background, and Paladin-figure legacy suites; none exercise
  UI-028/Gallery behavior. The failures remain outside this task’s touched
  behavior and are recorded rather than hidden.
- Manual browser: local Hero Gallery at desktop 1597×822, tablet 768×1024,
  and narrow 600×900; verified pilot values/conditions, long unavailable copy,
  accordion/tabs, two-column then one-column grid, and no horizontal overflow.

**Documentation scope:**

`Screen_Flow.md` is unchanged because neither routes nor transitions changed.
`Combat_System.md` is unchanged because UI-028 only exposes static catalogue
facts and does not alter a combat rule, formula, or event.

---

## 2026-10-08 — BATTLE-TRANSPARENCY-005: Priest Discipline

**Summary:**

Completed the finite, server-owned transparency scope for Priest Discipline's
Penance, Holy Word Redemption, and Holy Word Punishment, which completes
pre-confirmation coverage for all ten approved web specializations. Penance is
side-aware only in the adapter: an ally receives Healing without Hit Chance,
while an opponent receives Damage/Hit Chance plus named same-caster Redemption
recipient rows only when immediate facts are provable. Redemption is a
status-only primary, never a fake zero-value damage/healing fact. Punishment
retains its published lawful draft/full cardinality, per-target direct facts,
and finite apply/already-active status state—without aggregate or future DoT
claims.

The owner-approved Penance mechanics correction is included: after a
non-evaded opponent Penance, linked Redemption healing occurs only if the
selected target actually loses HP through the authoritative damage receipt.
Shield of Protection and fully absorbed Holy Word Shell cause no linked
healing; partial and ordinary positive receipts preserve it. An ambiguous
receipt range that spans zero and positive loss is preview-unavailable rather
than simulated or approximated.

**Roles and independent review:**

- **project manager:** /root/btt005_pm established the source-audit, scope,
  staged role workflow, validation, and closeout plan.
- **game engine developer:** /root/btt005_engine audited live Penance,
  Redemption, Punishment, receipt, formation, and purity boundaries; the
  approved Penance-local correction was applied without a global receipt
  refactor.
- **UI developer:** /root/btt005_ui completed the finite typed client
  presentation and its existing hover/focus/draft/full integration.
- **test automator:** /root/ui027_test added deterministic Penance
  execution-parity coverage for Shield, full Shell, partial Shell, ordinary
  receipt, and no-mutation/RNG behaviour.
- **independent reviewer:** /root/ui027_review identified the original
  incorrect Shield semantics, reviewed the owner-approved correction, required
  the public-contract and no-healing-event proof, then gave final approval.

**Documentation:**

- Added the dated engine audit and owner-decision studies under
  docs/Codex/Analysis/, including the explicitly rejected adapter-only proposal
  and its approved valid-direct-damage successor.
- Updated docs/web-ui/BATTLE_DATA_CONTRACT_V1.md,
  docs/web-ui/PYTHON_ADAPTER_API.md, docs/web-ui/WEB_UI_ARCHITECTURE.md,
  docs/web-ui/Style_Guide.md, and docs/Technical/Architecture.md for the
  finite Discipline transport, status-only primary, typed consequences, and
  receipt gate.
- Updated docs/GDD/Combat_System.md because the owner-approved selected-target
  HP-loss gate changes live Penance mechanics. No other GDD change was needed.

**Validation:**

- Backend preview/adapter regression command covering BTT-001 through BTT-005,
  battle adapter, and relevant Paladin compatibility — **242 passed**, with one
  existing Starlette/httpx deprecation warning.
- Python compile of heroes/priest.py, battle_api/adapter.py,
  battle_api/models.py, and the BTT-005 tests — passed.
- Focused frontend Transparency/audio suite — **52 passed**.
- Frontend typecheck, quiet lint, and production build — passed. Build emitted
  only Vinext's existing dynamic-route-classification informational notice.
- git diff --check — passed.
- Final independent review — **approved**.

**Manual browser validation and limitation:**

Ego Debug validation at 1613×838 confirmed the live Penance hover preview and
selectable target controls in 1v1, 2v2, and 3v3. It displayed the expected
server facts (Damage 17–21, Hit Chance, and Target HP), including 2v2 and 3v3
enemy figures. The Debug builder has no deterministic status-state injector,
so it could not manually construct Shield of Protection, Holy Word Redemption,
or Shell receipt states on demand. Those exact Shield/full-Shell/partial-Shell
and event-order branches are covered by deterministic engine/adapter parity
tests above; no unsupported manual success is claimed.

---


## 2026-10-08 — UI-027: Game Manual, Hero Gallery, Battle Instruction, and Sound Preference

**Summary:**

Completed the Stage Map Game Manual with exactly Hero Gallery, Battle
Instruction, and Sound On/Off choices. The Manual has a focus trap, initial
Hero Gallery focus, Escape/backdrop/close return focus, and an explicit
`/stages?manual=open` return protocol. The Gallery renders all ten
backend-owned definitions with faculty filters, asset fallbacks, ownership from
the active save slot, configured Base Ranges, stable active/passive skill
inventory, genuine unlock routes (including Priest Discipline's current null
route), accessible tab/panel behavior, and a recoverable retry error state.
The guide is a read-only player-facing route. `SoundPreferenceProvider` starts
SSR-safe, restores browser-local storage after mount, and gates only the
existing central AudioManager; it does not replay history or change combat
events.

**Roles and review:**

- **project coordination:** root preserved the task boundary, staged the
  closure gates, and recorded scope/validation/documentation evidence.
- **UI implementation:** Manual, Gallery, Instruction, responsive visual
  composition, focus behavior, and central sound preference were implemented
  against the read-only catalogue contract.
- **engine/data:** the additive deterministic hero catalogue supplies ranges,
  stable skill inventory, and unlock sources without hero construction, RNG,
  or progression mutation.
- **test automation:** `/root/ui027_test` repaired affected Stage Map mocks and
  added focused Manual/Gallery/sound coverage.
- **independent reviewer:** `/root/ui027_review` found the initial focus,
  focus-return, hydration, tab semantics, retry, documentation, and coverage
  gaps; after correction, it approved the implementation.

**Documentation:**

Updated `docs/web-ui/PYTHON_ADAPTER_API.md`,
`docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`,
`docs/web-ui/WEB_UI_ARCHITECTURE.md`, `docs/web-ui/Screen_Flow.md`, and
`docs/web-ui/Style_Guide.md`. No GDD mechanic document changed: UI-027 adds
read-only presentation and preference behavior, not skills, values, target
rules, progression rewards, or combat formulas.

**Validation:**

- `cd web-ui && npm test -- --run tests/ui-027-manual-gallery.test.tsx tests/ui-012-stage-selection.test.tsx tests/ui-023-arena-debug.test.tsx tests/ui-audio-boundary.test.tsx tests/audio-manager.test.ts tests/battle-audio.test.ts tests/presentation-audio-boundary.test.tsx` — **53 passed**. JSDOM reports its expected non-navigation warnings for route-link interactions.
- `cd web-ui && npm run typecheck && npm run lint -- --quiet && npm run build` — passed.
- `./.venv/bin/python -m pytest -q tests/test_ui027_gallery_metadata.py` — **7 passed**, with one existing Starlette/httpx deprecation warning; `python3 -m compileall -q battle_api` and `git diff --check` — passed.
- Manual Ego browser validation covered Stage Map Manual ordering/focus return,
  desktop Gallery (ten definitions, filters, configured ranges, skill panels,
  vertical-only card scrolling), Battle Instruction, and a 390px narrow view
  with no page/card horizontal overflow. Audible procedural playback was not
  manually judged; injected AudioManager and presentation-queue tests cover
  mute/re-enable and ordered non-replay behavior.

## 2026-09-20 — BATTLE-TRANSPARENCY-004: Paladin Holy and Protection

**Summary:**

Completed the finite, authoritative pre-confirmation transparency scope for
Paladin Protection (Hammer of Revenge, Shield of Righteous, Heroric Charge)
and Paladin Holy (Purify Healing, Holy Blast, Shield of Protection). Holy Aura
remains a passive and intentionally has no preview. The adapter evaluates only
audited read-only facts under the active session/revision lock; it does not
execute skills, mutate the battle, advance turns/events, or consume RNG.

Protection exposes the live Revenge debuff bonus, Righteous on-hit reduction
and actor defence state, and Charge control-immunity state. Holy exposes Purify
healing/application plus non-specific eligible-removal information, per-target
Holy Blast draft/full facts, and the targetless Shield of Protection immunity
and cooldown facts. Unsafe/unprovable Purify states and contradictory Charge
Warlust/immunity state return `Preview unavailable` rather than false
precision. React renders the typed data only—no formula, random dispel choice,
or control-state inference was introduced.

**Roles and review:**

- **project manager:** `/root/btt004_pm` supplied sequencing and scope/risk
  guardrails before implementation.
- **game engine:** `/root/btt004_engine` audited live code paths, added the
  pure adapter facts, and corrected the two-direction Charge state mismatch.
- **UI:** `/root/btt004_ui` extended typed provider/presentation handling while
  preserving draft/full selection, stale-abort, input, and audio behaviour.
- **test automation:** `/root/btt004_test` added deterministic Paladin
  range/legality/state/RNG/command-equivalence coverage and focused UI cases.
- **independent reviewer:** `/root/btt004_reviewer` found the Charge mismatch
  and coverage gaps, verified the follow-up tests, then approved the work for
  implementation/test readiness.

**Documentation:**

- Updated `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`,
  `docs/web-ui/PYTHON_ADAPTER_API.md`,
  `docs/web-ui/WEB_UI_ARCHITECTURE.md`, `docs/web-ui/Style_Guide.md`, and
  `docs/Technical/Architecture.md` for the finite Paladin contract,
  targetless/draft rules, and typed uncertainty.
- The dated audit is
  `docs/Codex/Analysis/2026-09-18_BATTLE-TRANSPARENCY-004_Paladin_Engine_Audit.md`.
- `docs/GDD/Hero_System.md` and `docs/GDD/Combat_System.md` intentionally need
  no change: this task exposes existing state but changes no mechanic, value,
  formula, lifecycle, or target rule.

**Validation:**

- `./.venv/bin/python -m pytest -q tests/test_battle_transparency_preview.py tests/test_battle_transparency_002_preview.py tests/test_battle_transparency_003_preview.py tests/test_battle_transparency_004_preview.py tests/test_battle_adapter.py tests/test_paladin_strategy.py tests/test_paladin_priest_attack_type_propagation.py tests/test_paladin_protection_holy_aura.py` — **228 passed**, with one existing Starlette/httpx deprecation warning.
- `cd web-ui && npm test -- --run tests/battle-transparency-preview.test.tsx tests/battle-transparency-002.test.tsx tests/battle-transparency-003.test.tsx tests/battle-transparency-004-presentation.test.tsx` — **37 passed**.
- `npm run typecheck`, `npm run lint -- --quiet`, `npm run build`, Python
  compilation for `battle_api/adapter.py`, `battle_api/models.py`, and
  `heroes/paladin.py`, and `git diff --check` — passed.
- Manual local Ego `/debug` validation at 1597×766: 1v1 Hammer of Revenge
  target hover displayed Damage/Hit Chance/HP/Debuff Bonus; Shield of Righteous
  displayed its actor-side defence card; and targetless Shield of Protection
  displayed immunity/cooldown. 2v2 displayed lawful selected target controls;
  3v3 rendered the Paladin team/formation without an alert. The Debug UI cannot
  deterministically build every Purify candidate/no-op/unsafe state or the
  contradictory Charge control-immunity state, so those manual cases are
  deliberately limited to deterministic backend/API coverage.

**Deferred scope:**

- BATTLE-TRANSPARENCY-005 and all non-Paladin/future transparency work remain
  unstarted.

## 2026-09-18 — BATTLE-TRANSPARENCY-003: Complete Published Warrior Roster

**Summary:**

Completed the finite, authoritative pre-confirmation transparency scope for all
nine active skills of published Warrior Defence, Weapon Master, and Berserker.
The engine/adapter evaluates only audited read-only facts under the current
session lock and never calls mutable skill callbacks, advances a battle, or
consumes RNG. The typed frontend shows target facts, lawful multi-target
draft/full facts, targetless Antivenom Potion and Warlust `selfPreview`, and
Thunder Pot's material actor-side Shield Defence/resistance `selfPreview`.

Warrior status rows now preserve the server-authored result—apply, stack,
refresh, extend, replace, or already active—instead of falsely presenting every
material condition as a new application. Armor Crush retains its Armor Breaker
result together with independently material Wound/Bleeding information. No
formula, future DoT total, aggregate multi-target damage, arbitrary roster
fallback, or fabricated target was introduced.

**Final reviewer gate and contributions:**

- **project coordination / closure:** root sequenced the evidence gate,
  documentation, scope guard, and final validation.
- **frontend closure:** root restored Warlust's targetless self-preview and
  made displayed Warrior consequence wording reflect the typed live outcome.
- **test/validation closure:** root ran the focused preview/presentation and
  broader backend compatibility suites, plus build and static checks.
- **independent reviewer:** `/root/btt003_review` was dispatched. Its first
  review found the suppressed Warlust preview, misleading generic status copy,
  and stale contract documentation. After the focused fixes, the reviewer found
  and verified two contract-schema corrections for the full consequence union
  and targeted Thunder Pot `selfPreview`; final result: **approved**.

**Documentation:**

- Updated `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`,
  `docs/web-ui/PYTHON_ADAPTER_API.md`,
  `docs/web-ui/WEB_UI_ARCHITECTURE.md`, `docs/web-ui/Style_Guide.md`, and
  `docs/Technical/Architecture.md` for the finite Warrior allowlist,
  `selfPreview` shapes, draft/full rules, and typed outcome semantics.
- The dated engine audit remains
  `docs/Codex/Analysis/2026-09-16_BATTLE-TRANSPARENCY-003_Warrior_Engine_Audit.md`.
- `docs/GDD/Hero_System.md` and `docs/GDD/Combat_System.md` intentionally need
  no change: BTT-003 does not alter a skill, hero value, status lifecycle,
  target rule, or combat formula; it only exposes existing authoritative facts.

**Validation:**

- `./.venv/bin/python -m pytest -q tests/test_battle_transparency_preview.py tests/test_battle_transparency_002_preview.py tests/test_battle_transparency_003_preview.py tests/test_dynamic_turn_order.py tests/test_mage_attack_type_propagation.py tests/test_evasion_effect_boundaries.py tests/test_action_restrictions_integration.py tests/test_battle_adapter.py tests/test_warrior_weapon_master_strategy.py tests/test_warrior_defence_berserker_strategy.py tests/test_ui018_formations.py tests/test_ui019_formations.py` — **262 passed** (one upstream `starlette.testclient` deprecation warning).
- `cd web-ui && npm test -- --run tests/battle-transparency-003.test.tsx tests/battle-transparency-preview.test.tsx tests/battle-transparency-002.test.tsx tests/presentation-audio-boundary.test.tsx` — **31 passed**.
- `npm run typecheck`, `npm run build`, Python `py_compile` for the relevant
  battle/Warrior modules, and `git diff --check` — passed.
- `npm run lint` — **0 errors**, with one pre-existing unused `_signal` warning
  in `web-ui/tests/battle-transparency-preview.test.tsx`.
- Manual Ego browser checks in `/debug` at 1613×838: 1v1 Fatal Strike target
  preview and Antivenom self-preview; 2v2 Moon Slash one-target draft then
  two-target command enablement, Warlust self-preview, and front/rear Fatal
  Strike screening (front enemy selectable, living rear enemy not selectable);
  3v3 Moon Slash draft/per-target preview and exact distinct two-target command
  enablement. The Debug UI has no deterministic control for each pre-existing
  status boundary or a rejected control-immunity scenario, so those two manual
  cases are explicitly limited to deterministic engine/adapter coverage.

**Deferred scope:**

- BATTLE-TRANSPARENCY-004 (Paladin Holy/Protection) was not started. Its
  owner-owned brief remains untouched.

## 2026-09-10 — Paladin Aura Tuning and Computer Strategies

**Summary:**

Protection Paladin Holy Aura now rolls an independent 6–8 healing amount for
each living recipient at round start. Added specialization-owned, ordered
computer strategies for Paladin Retribution, Protection, and Holy. Strategy
target selection follows the adapter's formation rules: melee never selects a
screened rear combatant, while the approved ranged Paladin skills may do so.

**Validation:**

- `pytest -q tests/test_paladin_strategy.py tests/test_paladin_protection_holy_aura.py tests/test_battle_adapter.py` — 82 passed.
- Python compilation and `git diff --check` — passed.

## 2026-09-09 — UI-026 Paladin Healing Target Animation

**Summary:**

Replaced the Paladin-only hard, clipped healing beam with a target-bound
white-gold/sun-gold blessing: a soft radial glow descends from above the healed
figure and settles into a restrained lower ground glow. The presentation is
constructed only from radial gradients, opacity, blur, and rounded layers; it
does not use a rectangular column, polygon clipping, projectile, or screen-wide
flash. Priest rune/target feedback and generic green healing remain separate.

**Files Changed:**

- `web-ui/app/globals.css`
- `web-ui/tests/ui-007-regressions.test.tsx`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused frontend suites (`ui-007-regressions`, `quick-hp-hud`, and
  `battle-screen`) — 66 passed.
- `npm run typecheck` and `git diff --check` — passed.
- Ego local Debug Battle: 1v1 loaded without runtime alert; 2v2 rendered four
  figures and 3v3 rendered six at 1920×1080. At 1366×768, the 3v3 layout had
  no horizontal overflow or runtime alert. CSS regression coverage verifies
  target anchoring, the soft radial/rounded implementation, removal of the
  obsolete beam/flare keyframes, and reduced-motion static fallback.

**Unresolved Issues:**

- None within UI-026 scope.

## 2026-09-11 — BATTLE-TRANSPARENCY-001: Mage/Rogue Damage Preview MVP

**Follow-up — Arcane Missiles incremental preview:**

Arcane preview now accepts the published one-target draft subset as well as a
complete pair. This fixes 1v1 and lets 2v2/3v3 show the currently anchored
target's individual panel while choosing the next target, instead of first
displaying two panels together. Real `useSkill` command cardinality is
unchanged. Focused backend coverage passed 19 tests and frontend preview
coverage passed 13 tests; the adapter/UI continue to preserve state and RNG.

**Summary:**

The Battle Scene can now show an authoritative, compact preview for selected
Mage Fireball, Arcane Missiles, Frost Bolt and Rogue Sharp Blade/Poisoned
Dagger targets before command confirmation. The server supplies only immediate
direct-damage facts: current target HP, an audited target-specific range,
evasion-only direct Hit Chance, deterministic prevented `Damage 0`, and
separate meaningful Bleed/Poison/Cold consequences. Arcane returns per-target
facts for its exact selected pair without an aggregate total.

Preview is engine/adapter-owned, revision-bound, and non-mutating. It does not
execute skill callbacks, consume RNG, enqueue events, alter command/turn state,
or recreate combat formulas in React. Other heroes, healing, Shadow Evasion,
DoT totals, chains, spreads, and generic fallback remain intentionally deferred.

**Required role dispatch and contributions:**

- **project-manager:** sequenced engine-contract/UI/test/review gates and
  maintained the strict five-skill scope.
- **game-engine-developer:** implemented audited pure evaluation primitives,
  additive typed API models/route, revision/legality validation, and no-RNG
  adapter behavior. A transient usage-limit interruption occurred after the
  contract checkpoint; the role resumed after reset and completed its slice.
- **ui-developer:** implemented typed provider lifecycle, abort/stale matching,
  hover/focus/pinned compact presentation, accessibility, and Arcane
  focus-first/hover-second correction without client combat calculations.
- **test-automator:** added backend/API purity and legality coverage plus
  frontend interaction coverage, including an exact 80% direct-Hit-Chance
  regression. The role also resumed after the same transient usage interruption.
- **reviewer:** identified the hover/focus precedence and documentation
  blockers, then verified their resolution and final boundary compliance.

**Validation:**

- `.venv/bin/pytest -q tests/test_battle_transparency_preview.py` — passed: 15 tests (one existing FastAPI/httpx deprecation warning).
- Backend selected regression suite — passed: 73 tests across preview, AI-001,
  Mage attack-type propagation, and Battle API coverage.
- Frontend preview and BattleScreen suites — passed: 37 tests across 3 suites.
- `cd web-ui && npm run typecheck` — passed.
- `cd web-ui && npm run lint -- --quiet` — passed.
- Python compilation and `git diff --check` — passed.

**Deferred scope:**

- Healing, Shadow Evasion, all non-Mage/Rogue skills, future DoT totals,
  chains/spreads/summons, and a generic roster preview are not represented.

## 2026-09-09 — Restart Consecutive Status-Damage Presentation

**Summary:**

The status-event stream was already correct: a hero with Shadow Word Pain and
Poisoned Dagger received two sequenced `damageApplied` events. The browser
presentation queue, however, replaced one active `damageApplied` with the next
without removing the identical class from the target figure. CSS therefore
treated both events as one animation. The queue now clears the active semantic
event and yields one rendered frame between every presented event. Consecutive
same-target damage events now remount their floating number and restart their
side-aware shake independently.

**Files Changed:**

- `web-ui/lib/battle/usePresentationQueue.ts`
- `web-ui/tests/quick-hp-hud.test.tsx`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused frontend presentation tests — 59 passed across the quick HP HUD,
  target-bound effect, and Battle presentation configuration suites.
- TypeScript typecheck and `git diff --check` — passed.
- Browser/Ego local Debug Battle loaded at 1920×1080 with the updated client;
  no runtime or rendering error occurred. The deterministic UI regression
  specifically proves the first `−7` damage node is removed during the idle
  frame and a newly mounted second `−5` node restarts the target's
  `fx-damageApplied` feedback.

**Unresolved Issues:**

- None for consecutive damage presentation.

## 2026-09-09 — Ordered Round-Status HP Presentation

**Summary:**

Holy Aura now resolves at the top of each living hero's
`StatusEffectManager.check_heroes_status_effects` pass. The engine journals
every subsequent status-phase heal or damage activation in the precise order it
executes, including full-HP healing and zero-damage hits. The adapter serializes
those journal records as distinct events with intermediate HP, status IDs, and
known sources rather than one net HP delta per combatant. The existing UI
presentation queue already plays supplied events sequentially, so every event
now receives its own healing or damage feedback. Void Connection shared damage
is also journaled separately for its linked recipient and primary target.

**Files Changed:**

- `game/game.py`
- `game/status_effect_manager.py`
- `heroes/hero.py`
- `battle_api/adapter.py`
- `tests/test_paladin_protection_holy_aura.py`
- `tests/test_battle_adapter.py`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/web-ui/Style_Guide.md`
- `docs/Technical/Architecture.md`
- `docs/Codex/Completed.md`

**Validation:**

- `pytest -q tests/test_paladin_protection_holy_aura.py tests/test_battle_adapter.py` — 76 passed.
- `cd web-ui && npm test -- --run tests/quick-hp-hud.test.tsx tests/ui-007-regressions.test.tsx` — 41 passed.
- `cd web-ui && npm run typecheck` — passed.
- Full Python suite — 254 passed; 7 pre-existing Warrior Defence/Shield Lash
  failures remain outside this status-phase change.
- `git diff --check` — passed.

**Unresolved Issues:**

- The unrelated Warrior Defence/Shield Lash full-suite failures predate this
  work and were not changed by the status-event implementation.

## 2026-09-05 — UI-024 Battle Scene responsive presentation foundation

**Summary:**

Completed the required pre-code boundary report before implementation. The live
Battle Scene now has one central width/height/orientation configuration boundary
with Monitor, Laptop Large, Laptop Medium, Pad, Pad Mini, landscape Phone, and
a contained portrait rotate-device state. It introduces the single browser-owned
actor factor: `heroFigureScaleRate × formationScaleRate × browserSizeRate`.

The Battle viewport's conceptual responsibilities are documented and marked at
their existing ownership boundaries: arena background, combat actors, combat
VFX, world-anchored UI, and separate screen HUD. The scene remains
non-scrolling. Existing compact layout rules are expressed through shared HUD
size variables, rather than a broad battle-canvas minimum width.

**Explicitly Unchanged:**

- Python/API authority, game data, legal targeting, target hit-area semantics,
  combat positions, damage, events, and outcomes.
- Owner-owned hero figure registry values, formation coordinate percentages,
  formation scales, ordered slots, depth, enemy mirroring, and battle assets.
- Non-battle routes and the owner-controlled UI review document.
- At reference 1920×1080: browser size rate is exactly `1`, grid geometry,
  actor scales, and formation anchors retain the recorded baseline result.

**Files Changed:**

- `web-ui/lib/battle/presentationConfig.ts`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/app/globals.css`
- focused battle presentation/scale/regression tests
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`, `docs/web-ui/Style_Guide.md`, and
  `docs/Technical/Architecture.md`

**Validation:**

- Mandatory pre-code report recorded the file boundary, current scale and
  position paths, breakpoints, risks, and 1920×1080 plan before code edits.
- Focused battle suites — 95 passed; TypeScript typecheck, ESLint, production
  build, and `git diff --check` passed.
- Manual Ego Lite reference check at 1920×1080 recorded identical shell
  1920×1080, battle-layout 1918×721, and battlefield 1238×717 geometry before
  and after. The deterministic 3v3 post-check reported Monitor / rate `1`, six
  figures, and the existing anchor/scaling values.
- Full frontend run reported 290/306 passing. Sixteen failures were inherited
  stale expectations or timing/asset-suite issues outside UI-024, including
  owner-adjusted Stage Map geometry and prior Team Builder/healing behavior.

**Known Limitation / Deferred Scope:**

- The six named display modes establish configuration and controlled density
  variables only; final per-mode HUD redesign is intentionally deferred.
- Ego Lite screenshot capture timed out twice despite successful viewport and
  DOM geometry capture. The deterministic reference geometry is retained in
  automated assertions and manual measurements.

---

## 2026-08-31 — UI-023 Arena Run, Debug Mode, and Stage Map Navigation

**Summary:**

Added upper-corner Stage Map routes for Game Start and Engineering Test &
Debugging. `/debug` provides the retained free-form full-roster battle builder
through a dedicated no-save-data API boundary. Player Arena is now a
profile-owned persistent twelve-node run: eligible players lock an ordered
six-hero owned squad, see backend-authored upcoming node/enemy data, launch
only the current node, and advance exactly once on authoritative friendly
victory.

SQLite schema v3 stores the per-profile run, immutable squad, server-seeded
shuffled 2/6/4 battle-size pool (two 1v1, six 2v2, four 3v3), enemy
configuration, and completion receipts. Normal Arena and
training ownership checks remain intact; debug does not read or write player
data. All Arena enemy seeds/progress/enemy teams stay server-owned.

**Files Changed:**

- `battle_api/adapter.py`, `battle_api/app.py`, `battle_api/models.py`, and
  `battle_api/progression.py`
- `tests/test_ui023_arena.py` and `tests/test_ui021_save_slots.py`
- `web-ui/app/debug/page.tsx`, `web-ui/components/battle/ArenaRunExperience.tsx`,
  `web-ui/components/battle/DebugBattleExperience.tsx`, and affected routes,
  providers, types, Team Builder, Stage Map, styles, and frontend tests
- GDD, technical, UI-contract, flow, architecture, Style Guide, and completion
  documentation

**Validation:**

- Focused backend Arena/save-slot tests — 22 passed locally; the complete
  backend UI-023 focus reported 51 passed. Python compilation passed.
- Focused frontend Arena/debug/Stage Map tests — 15 passed locally; typecheck
  passed. UI worker additionally reported lint and production build passed.
- Browser smoke test confirmed `/debug` presents Engineering Test & Debugging
  with Battle Rules and `/stages` exposes both Game Start and Engineering Test
  & Debugging controls.
- Reviewer approved the persistence, authority, debug-isolation, migration,
  and completed-run (`currentNodeIndex: null`) boundaries with no blocker.
- Full backend suite reported 230 passed with 7 inherited unrelated engine
  failures; full frontend suite reported 263/280 passed with 17 inherited
  stale owner-decision/timing expectations. No UI-023 focused failure occurred.

**Known Limitation / Deferred Scope:**

- A concurrent save-slot switch after an Arena battle launches safely rejects
  completion as stale; active battle recovery remains intentionally absent.
- Rewards, relics, healing/injury, shops, branches, elites/bosses, difficulty,
  accounts/cloud, and active-battle persistence remain out of scope.

---

## 2026-08-30 — Battlefield Target Hit-Area Routing Fix

**Summary:**

Corrected 3v3 target picking when a near and far figure share the same visual
cluster. The full `250 × 416px` transparent figure wrapper had continued to
receive pointer input, so a higher-depth near figure could block a legally
selectable far figure even outside the actual target-control rectangle. The
wrapper is now pointer-transparent; only the bounded hero target button accepts
pointer input. Crosshair and gold selection glow use that same button boundary.

The approved formation depth stack is unchanged. Where two real target-control
rectangles overlap, the higher-depth/near figure continues to receive the
pointer. Python remains authoritative for `validTargetIds`, combat positions,
and all targeting legality.

**Files Changed:**

- `web-ui/app/globals.css`
- `web-ui/components/battle/BattleScreen.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Completed.md`

**Validation:**

- Owner manually confirmed that far 3v3 targets are selectable after the
  change.
- Focused `web-ui/tests/ui-019-formations.test.tsx` — 28 passed.
- The temporary visible hit-area diagnostic was removed before completion; the
  control is transparent in normal play.

**Unresolved Issues / Deliberate Boundary:**

- True overlap between two bounded target controls still resolves to the
  higher visual-depth figure, by owner-approved decision. This task does not
  alter formation coordinates, scale, depth, engine rules, or target legality.

---

## 2026-08-20 — UI-021 Five-Slot Save Selection and Stage Preview Focus

**Summary:**

Replaced direct startup entry with an accessible New Game / Load Game workflow
for exactly five backend-owned local save slots. New slots receive the exact
four-hero starter roster; the selected slot authoritatively owns progression,
training access, rewards, and friendly roster availability. Existing UI-020
default progression migrates atomically and idempotently into Slot 1. The
Barrack and Altar Team Builder previews now use their own map-focus metadata
instead of a shared generic crop.

**Agent Selection and Contributions:**

- `project-manager` — coordinated migration/entry-flow gates and preserved
  owner-owned review input.
- `game-engine-developer` — implemented the five-slot SQLite schema,
  migration, active-slot APIs, isolation, and launch-bound completion guard.
- `ui-developer` — implemented the accessible startup slot dialogs, active
  slot refresh/remount behavior, responsive preview crops, and UI docs.
- `test-automator` — added save-slot, migration, startup accessibility, and
  preview regression coverage.
- `reviewer` — independently approved active-slot authority, the newer
  player-selected structured friendly formations, documentation, and owner-file
  preservation.

**Validation:**

- Backend slot/progression/API suites — 40 passed, with one existing Starlette
  deprecation warning.
- Focused frontend UI-021/UI-020/UI-018/UI-019 suites — 64 passed.
- TypeScript typecheck, ESLint, production build, Python compilation, and
  task-scoped whitespace checks — passed.
- Browser checks confirmed START GAME opens the save-slot dialog without a
  direct Stage Map link, and Barrack/Altar use distinct desktop and narrow
  preview focus positions.

**Unresolved Issues / Deferred Scope:**

- Priest Discipline deliberately remains locked in fresh slots. Her unlock is
  deferred until an owner-designed Priest-stage reward exists; no reward was
  invented for this task.
- Active battle sessions remain process-local and are not recoverable after a
  restart. Accounts, profile names, deletion, cloud sync, and battle recovery
  remain out of scope.

---

## 2026-08-19 — UI-020 Persistent Nine-Battle Training Progression

**Summary:**

Activated Paladin's Altar and replaced the temporary Warrior's Barrack flow
with the approved backend-authoritative nine-battle curricula. A minimal
SQLite-backed default profile persists stage access, the five specified hero
unlocks, and the one generic item-card reward. Structured launch and victory
completion are additive API routes; fixed enemy teams and formations remain
server-owned, and reward grants are atomic and idempotent. Arena creation now
uses the same authoritative ownership gate without changing its request shape.

**Agent Selection and Contributions:**

- `project-manager` — established the persistence, scope, dirty-worktree, and
  compatibility gates.
- `game-engine-developer` — implemented curricula, SQLite progression, typed
  routes, atomic completion, server-fixed launches, and backend regressions.
- `ui-developer` — activated the Altar map hotspot; implemented authoritative
  progression/stage fetches, roster gating, structured stage controls, reward
  feedback, and frontend documentation.
- `test-automator` — added progression, access, fixed-formation, reward, and
  retry coverage and validated the integration suites.
- `reviewer` — independently audited authority, persistence, documentation,
  and owner-file preservation; final disposition approved.

**Files Changed:**

- `battle_api/progression.py`, `battle_api/models.py`, `battle_api/app.py`,
  `battle_api/adapter.py`
- `tests/test_ui020_progression.py` and affected backend request fixtures
- `web-ui/components/battle/BattleExperience.tsx`,
  `web-ui/components/battle/TeamBuilder.tsx`, stage/progression client and
  configuration modules, scoped styles, and
  `web-ui/tests/ui-020-progression.test.tsx`
- UI, API, GDD, technical, save-system, and completion documentation listed in
  this task's scoped diff.

**Validation:**

- Backend progression/API focused suites — 99 passed, with one existing
  Starlette deprecation warning; the dedicated progression suite passed 9/9.
- Frontend UI-020 progression suite — 6/6 passed; affected frontend suites —
  66/66 passed.
- TypeScript typecheck, ESLint, Python compileall, production build, and
  task-scoped whitespace checks — passed.
- Browser smoke checks at desktop and narrow widths confirmed exactly Arena,
  Warrior's Barrack, and Paladin's Altar as active map locations; each
  structured Battle 1 presented fixed enemies, locked later steps, and the
  five-hero initial owned roster without page overflow.

**Unresolved Issues / Recommended Follow-up:**

- Full backend regression retained seven pre-existing Warrior Defence
  Shield-Lash/Shield-Bash expectation failures; full frontend retained fourteen
  inherited empty-slot, scale, placement, and duplicate-query test failures.
  None are introduced by UI-020.
- The default local profile is intentionally unauthenticated and shared on a
  local deployment; battle sessions remain process-local. Profiles,
  authentication, cloud synchronization, and battle resumption remain deferred.

---

## 2026-08-18 — Paladin and Priest Attack-Type Activation

**Summary:**

Activated the owner-supplied attack types for the live Paladin Retribution,
Protection, and Holy; Priest Comprehensiveness; and Priest Discipline roster
definitions. The ten supplied classifications now pass through the compatible
`Skill` dispatcher into the authoritative `Hero.take_damage` formation path,
with the initiating hero preserved. Paladin Protection's unsupported
`independent_hammer_of_revenge` callback was removed after explicit owner
approval; Hammer of Revenge remains `ranged_instant`.

Penance preserves its ally/healing branch while applying `ranged_instant` only
to its opponent/direct-damage branch. Shadow Word Pain and Holy Word Punishment
periodic ticks remain status-owned and unclassified. The confirmed projectile
position multipliers are 100% front-to-front, 80% across front/rear, and 60%
rear-to-rear.

**Agent Selection and Contributions:**

- `project-manager` — audited the supplied scope, identified the missing
  Paladin callback and hybrid Penance boundary, and coordinated owner decisions.
- `game-engine-developer` — propagated the exact supplied values through the
  callbacks and compatible dispatcher without changing damage formulas.
- `test-automator` — added exact-scope, target-legality, propagation, modifier,
  legacy-dispatch, and periodic-tick regressions.
- `ui-developer` — confirmed that the frontend continues to consume only
  authoritative `legalActions` and damage events; no client rule/schema change
  was required.
- `reviewer` — independently verified the engine boundary, Penance/tick
  behavior, stable documentation, and final test disposition.

**Files Changed:**

- `heroes/paladin.py`
- `heroes/priest.py`
- `skills/skill.py`
- `tests/test_paladin_priest_attack_types.py`
- `tests/test_paladin_priest_attack_type_propagation.py`
- `docs/GDD/Combat_System.md`
- `docs/GDD/Skill_System.md`
- `docs/GDD/Game_Design_Document.md`
- `docs/Technical/Architecture.md`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/Codex/Completed.md`

**Validation:**

- `.venv/bin/python -m pytest -q tests/test_paladin_priest_attack_types.py tests/test_paladin_priest_attack_type_propagation.py tests/test_mage_attack_type_propagation.py` — 28 passed.
- Frontend authoritative-boundary suites — 71 passed; TypeScript typecheck passed.
- `.venv/bin/python -m compileall -q heroes skills battle_api game` — passed.
- Task-scoped whitespace check — passed.
- Independent reviewer disposition — approved.

**Unresolved Issues / Recommended Follow-up:**

- An unrelated legacy test expects Warrior Defence's removed Shield Lash skill;
  the current definition exposes Thunder Pot. Repair that stale regression in a
  separate task.
- Projectile-specific battle animation remains a separate presentation feature;
  no client attack-type inference was introduced here.

---

## 2026-08-15 — Mage Comprehensiveness Ranged-Projectile Activation

**Summary:**

Activated the owner-approved `ranged_projectile` classification for Mage
Comprehensiveness Fireball, Arcane Missiles, and Frost Bolt. Each callback now
receives the `Skill.attack_type` supplied by the compatible dispatcher and
passes it, with the Mage attacker, through the authoritative damage path.
Damage formulas, target quantities, Frost Bolt's existing status behavior, API
schema, and frontend target calculations were not changed.

**Files Changed:**

- `heroes/mage.py`
- `tests/test_ui018_formations.py`
- `tests/test_mage_attack_type_propagation.py`
- `docs/GDD/Combat_System.md`
- `docs/GDD/Skill_System.md`
- `docs/GDD/Game_Design_Document.md`
- `docs/Technical/Architecture.md`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/Codex/Completed.md`

**Validation:**

- `.venv/bin/python -m pytest -q tests/test_ui018_formations.py tests/test_mage_attack_type_propagation.py` — 33 passed.
- `.venv/bin/python -m compileall -q heroes skills battle_api game` — passed.
- Task-scoped whitespace check — passed.

**Unresolved Issues / Recommended Follow-up:**

- Projectile animation remains a separate presentation concern: the adapter
  does not currently emit a projectile-specific event for Mage skills.
- The change applies only to Mage Comprehensiveness; same-named skills in
  legacy Mage specializations were intentionally not classified.

---

## 2026-08-15 — UI-019 Follow-up: Crowded Formation Panel Readability

**Summary:**

Added formation-local HP/status-panel lanes for 2v2 Side by Side and all
approved 3v3 layouts. The panels remain attached to their own figure layer,
including status icons, effects, and target controls, while avoiding adjacent
hero art in the crowded vertical/clustered arrangements. No engine positions,
combat rules, formation IDs, side cards, or 1v1 behavior changed.

**Files Changed:**

- `web-ui/lib/battle/formations.ts`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/app/globals.css`
- `web-ui/tests/ui-019-formations.test.tsx`
- `docs/web-ui/Style_Guide.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Completed.md`

**Validation:**

- `web-ui/tests/ui-019-formations.test.tsx` — 27 passed.
- TypeScript typecheck, lint, and task-scoped whitespace check passed.
- Live local 2v2 Side by Side verification with mixed placeholder/final
  artwork confirmed the lower friendly/enemy panels use their outward lanes
  (`-105px` / `105px`) with no browser alert.

**Unresolved Issues / Recommended Follow-up:**

- At very narrow battlefield widths, the fixed outward lanes are bounded by
  the existing battlefield clipping; no separate mobile-only layout was added.
  Verify future artwork with unusually wide silhouettes at the target device
  widths before changing these presentation-only offsets.

---

## 2026-08-15 — UI-019 Follow-up: 3v3 Visual Depth Correction

**Summary:**

Corrected the 3v3 battlefield presentation so visual depth is explicitly
formation-, side-, and ordered-slot-specific. The nearest hero now renders
larger and above the middle and furthest heroes in all six approved
formation/side mappings. This is visual-only: 1v1, 2v2, combat positions,
target legality, and damage rules are unchanged.

**Files Changed:**

- `web-ui/lib/battle/formations.ts`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/tests/ui-019-formations.test.tsx`
- `docs/Codex/Completed.md`

**Validation:**

- `web-ui/tests/ui-019-formations.test.tsx` — 20 passed.
- TypeScript typecheck, lint, and task-scoped whitespace check passed.
- Live local 3v3 One Front, Two Rear inspection confirmed friendly slot 2 and
  enemy slot 3 have the highest layer (`z-index: 5`) and largest scale (1.04);
  their HP/status panels remain within the same figure slot. The corresponding
  middle/furthest slots used 4/3 depth and 0.94/0.80 scale.

**Unresolved Issues / Recommended Follow-up:**

- None for this focused visual correction. Keep future depth adjustments in
  the trio presentation registry rather than deriving them from combat
  `front`/`rear` position.

---

## 2026-08-15 — UI-019 Authoritative 3v3 Formations

**Summary:**

Extended the authoritative formation system to 3v3. Team Builder now presents
the three approved choices—`one-front-two-rear`, `two-front-one-rear`, and
`all-front`—with size-specific request validation. The Python adapter owns
computer formation selection, formation-to-position mapping, snapshots, and
existing Warrior legality/AI behavior. The battle scene consumes the returned
formation and positions for responsive trio placement; it does not infer game
rules locally.

**Agent Selection and Contributions:**

- `project-manager` — classified the cross-boundary task as high risk, locked
  the size-specific contract, protected the owner baseline, and coordinated
  evidence and handoff.
- `game-engine-developer` — implemented the 3v3 Pydantic/adapter contract,
  deterministic computer selection, authoritative snapshot positions, backend
  tests, and engine/API/GDD documentation.
- `ui-developer` — added discriminated frontend configuration, Team Builder
  controls, structured Barrack Battle 3 compatibility, snapshot-driven trio
  layouts, responsive styling, UI documentation, and frontend tests.
- `test-automator` — executed dedicated and regression validation, updated the
  obsolete Matrix-assignment regression expectation, and separated inherited
  failures from UI-019 results.
- `reviewer` — independently audited the authority boundaries, mappings,
  Warrior legality/AI reuse, UI-017 path, documentation, tests, and protected
  owner assets; final disposition: approved.

**Files Changed:**

- `battle_api/models.py`, `battle_api/adapter.py`
- `tests/test_ui019_formations.py`, `tests/test_battle_adapter.py`,
  `tests/test_battle_api.py`, `tests/test_ui006_identity_and_logs.py`,
  `tests/test_ui014_roster.py`
- `web-ui/components/battle/TeamBuilder.tsx`, `web-ui/lib/battle/types.ts`,
  `web-ui/lib/battle/fixture.ts`, `web-ui/lib/battle/formations.ts`,
  `web-ui/app/globals.css`, `web-ui/tests/ui-019-formations.test.tsx`, and
  affected Team Builder regression tests
- `docs/GDD/Combat_System.md`, `docs/GDD/Hero_System.md`,
  `docs/web-ui/PYTHON_ADAPTER_API.md`,
  `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`,
  `docs/web-ui/WEB_UI_ARCHITECTURE.md`, `docs/web-ui/Screen_Flow.md`,
  `docs/web-ui/Style_Guide.md`, `docs/Codex/Current_Task.md`, and this record

**Validation:**

- `.venv/bin/pytest -q` — 173 passed; one existing Starlette TestClient
  deprecation warning.
- Dedicated UI-018/UI-019 backend formations suites — 44 passed.
- Focused Team Builder and UI-017/UI-018/UI-019 frontend coverage — 51 passed.
- TypeScript typecheck, lint, production build, Python compilation, and
  task-scoped whitespace checks passed.
- Live local browser: a specified 3v3 request submitted `all-front` and
  `two-front-one-rear` and rendered their returned positions. A computer 3v3
  request submitted only `playerFormation`; the adapter selected an approved
  formation and the snapshot drove the enemy placement. No browser alerts
  occurred during either flow.
- Full frontend Vitest result — 214/228 passed. The 14 remaining failures are
  inherited: old empty-slot setup assumptions, an owner-scale expectation, a
  historical UI-006 Y-coordinate expectation, an older Ragnar fallback
  assertion, and duplicate-query figure tests. None exercise a UI-019 failure.

**Unresolved Issues / Recommended Follow-up:**

- Keep the owner-controlled review document and the three annotated reference
  images read-only and excluded from delivery.
- The process-local adapter registry remains unsuitable for multi-worker
  deployment without shared persistence; this is outside UI-019.
- Resolve the inherited frontend test assumptions in separately scoped work.

---

## 2026-08-14 — UI-018 Authoritative 2v2 Formations and Warrior Attack Positions

**Summary:**

Added the approved `front-rear` and `side-by-side` 2v2 formation contract from
Team Builder through the FastAPI adapter and Python engine to the live scene.
Each combatant now has an engine-owned `front`/`rear` position. Warrior Weapon
Master, Defence, and Berserker attack types now use the approved authoritative
melee legality and one-time position damage adjustments; 1v1, 3v3, and
non-Warrior/missing attack types retain their compatible behaviour.

**Agent Selection and Contributions:**

- `project-manager` — classified the work as high-risk, protected the dirty
  owner baseline and UI-017 boundary, locked the transport contract, and
  coordinated completion evidence.
- `game-engine-developer` — implemented request validation, seeded computer
  formation selection, constructor-safe positions, snapshots, legal-target/AI
  filtering, the inspected attack-type dispatcher, Warrior propagation, and
  engine/API documentation.
- `ui-developer` — implemented typed 2v2 controls, computer explanation,
  structured Barrack Battle 1 compatibility, snapshot-driven placement,
  responsive styling, frontend docs, and the typed snapshot formation field.
- `test-automator` — validated dedicated formation suites, cross-boundary
  payload/snapshot/target/damage coverage, and recorded baseline failures.
- `reviewer` — independently audited engine authority, UI-017 preservation,
  documentation, and the corrected typed snapshot contract; final disposition:
  approved.

**Files Changed:**

- `battle_api/adapter.py`, `battle_api/app.py`, `battle_api/models.py`
- `heroes/hero.py`, `heroes/mage.py`, `heroes/paladin.py`, `heroes/priest.py`,
  `heroes/rogue.py`, `heroes/warrior.py`, `skills/skill.py`
- `tests/test_ui018_formations.py`, `tests/test_battle_adapter.py`,
  `tests/test_battle_api.py`, `tests/test_ui014_roster.py`
- `web-ui/components/battle/TeamBuilder.tsx`,
  `web-ui/components/battle/BattleScreen.tsx`, `web-ui/lib/battle/types.ts`,
  `web-ui/lib/battle/fixture.ts`, `web-ui/lib/battle/formations.ts`,
  `web-ui/app/globals.css`, `web-ui/tests/ui-018-formations.test.tsx`, and
  affected Team Builder regression tests
- `docs/GDD/Combat_System.md`, `docs/GDD/Hero_System.md`,
  `docs/web-ui/PYTHON_ADAPTER_API.md`,
  `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`,
  `docs/web-ui/WEB_UI_ARCHITECTURE.md`, `docs/web-ui/Screen_Flow.md`,
  `docs/web-ui/Style_Guide.md`, `docs/Codex/Current_Task.md`, and this record

**Validation:**

- `.venv/bin/python -m pytest -q tests` — 156 passed; one existing
  Starlette/httpx deprecation warning.
- Dedicated backend formation suite — 16 passed; combined UI-018 backend
  coverage — 27 passed.
- UI-018 frontend suite — 10 passed; combined UI-002/UI-013/UI-017/UI-018
  regression run — 43 passed.
- Python compilation, TypeScript typecheck, lint, production build, and
  task-scoped whitespace checks passed.
- Live local browser: a specified player-controlled 2v2 submitted both
  formation fields and rendered authoritative front/rear positions. A random
  computer 2v2 submitted only `playerFormation`; the returned snapshot rendered
  the engine-selected side-by-side positions. At 720px width the 2v2 Team
  Builder controls had no horizontal overflow.
- Full frontend Vitest result — 199/214 passed. The 15 failures exactly match
  the pre-UI-018 baseline: stale Team Builder assumptions after prior Matrix
  work, historic formation/scale expectations, and duplicate image-query
  isolation assertions. They are not attributed to UI-018.

**Unresolved Issues / Recommended Follow-up:**

- 3v3 formation positioning and non-Warrior attack-type classification remain
  intentionally out of scope.
- UI-017's temporary structured sequence remains intact; its 2v2 Battle 1
  uses the same friendly formation handoff with an immutable computer enemy.
- Preserve the owner-controlled review file and its pre-existing whitespace;
  do not include it in a task-scoped delivery.

---

## 2026-08-10 — UI-016 Complete New-Hero Status Presentation and Shield-of-Protection Feedback

**Summary:**

Completed the status path for Paladin Holy's Purify Healing and Shield of
Protection plus Warrior Berserker's Warlust, Moon Slash bleeding, and Blood
Frenzy. The adapter now serializes the five stable status IDs with authoritative
state, while the shared frontend registry renders their icon/tooltip treatment
in battlefield and Team Information consumers. Shield prevention now has an
additive engine-authored `damagePrevented` event, rendered at the supplied
target as a golden shield and visible `0`.

**Agent Selection and Contributions:**

- `project-manager` — assessed the high-risk cross-boundary status/event work,
  coordinated all five roles, set the authority gates, and added the permanent
  new-hero/status integration rule.
- `game-engine-developer` — repaired the Blood Frenzy and Moon Slash lifecycle
  seams, added authoritative sources/mappings for the five statuses, and
  produced the exact-once Shield prevention event with false-positive guards.
- `ui-developer` — added the typed event union, five shared status metadata
  entries, target-bound golden shield/zero presentation, accessibility hooks,
  reduced-motion styling, and frontend regression tests without React-side rule
  inference.
- `test-automator` — executed the lifecycle, serialization, prevention matrix,
  and affected frontend suites; reported the only unrelated full-suite
  failures separately.
- `reviewer` — verified engine authority, event false-positive exclusions,
  frontend typed consumption, and documentation requirements; approved after
  the required stable documentation updates.

**Files Changed:**

- `battle_api/adapter.py`
- `skills/skill.py`
- `heroes/hero.py`
- `heroes/warrior.py`
- `game/status_effect_manager.py`
- `game/status_dispell.py`
- `tests/test_battle_adapter.py`
- `tests/test_battle_api.py`
- `tests/test_evasion_effect_boundaries.py`
- `web-ui/lib/battle/types.ts`
- `web-ui/lib/battle/fixture.ts`
- `web-ui/lib/battle/assets.ts`
- `web-ui/components/battle/StatusIcon.tsx`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/app/globals.css`
- `web-ui/tests/ui-016-status-prevention.test.tsx`
- `docs/Codex/Project_Rules.md`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Completed.md`
- `docs/Codex/Current_Task.md`

**Validation:**

- Full backend pytest suite — 129 passed with one existing Starlette/httpx
  deprecation warning; Python compilation and task-scoped diff check passed.
- Relevant adapter/API/evasion suite — 105 passed.
- Focused frontend UI-016/shared suites — 78 passed; typecheck, lint, and
  production build passed.
- Full frontend suite — 186/188 passed. The two unrelated existing failures
  remain the owner-configured Warrior Defence scale (`1.15` versus an old `1.2`
  test expectation) and the UI-006 formation expectation (`55` versus
  historical `>59`).
- Live local browser: a Paladin Holy versus Warrior Berserker battle showed
  Warlust and Shield icons/tooltips in both shared consumers with blue buff
  application treatment. A real Berserker Hammer of Meteorite attack against
  Shield of Protection preserved HP and produced the engine-authored prevention
  log/event path. Deterministic frontend coverage verifies the target-bound
  golden shield/`0`, event ordering, reduced motion, and false-positive cases.
- Final reviewer disposition — approved after the integration gate and stable
  contract/presentation documentation were added.

**Lessons Learned / Follow-up:**

- UI-014 roster expansion exposed heroes before every player-visible status had
  synchronized engine, adapter, frontend, and test coverage. The new mandatory
  integration gate prevents that omission for future live-roster additions.
- No UI-016-specific blocker remains. Do not modify the owner-controlled UI
  review document or unrelated baseline failures in this task.

---

## 2026-08-09 — UI-015 Prevent Team Builder Overlap at Reduced Viewport Heights

**Summary:**

Fixed the Team Builder's reduced-height overlap. The scrollable Team Builder
grid now uses content-sized implicit rows, so its team panels reserve their
full content height and the Hero Selection Matrix/launch footer stay below
them in normal document flow.

**Agent Selection and Contributions:**

- `project-manager` — assessed this as a medium-risk frontend layout defect,
  selected the UI, test, and review roles, and excluded the engine role because
  no API, Python, contract, or gameplay boundary is affected.
- `ui-developer` — diagnosed compressed implicit grid rows and added the
  focused `grid-auto-rows: max-content` layout correction.
- `test-automator` — added a regression suite covering the single scroll area,
  content-sized grid rows, normal DOM order, retained card sizes, and 1v1–3v3
  footer reachability.
- `reviewer` — identified and then approved the explicit regression assertion
  for the corrective grid rule; confirmed no Battle Rules or API scope creep.
- `game-engine-developer` — not selected; the confirmed cause and remedy are
  isolated to frontend layout sizing.

**Files Changed:**

- `web-ui/app/globals.css`
- `web-ui/tests/ui-015-team-builder-layout.test.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Screen_Flow.md`
- `docs/Codex/Backlog.md`
- `docs/Codex/Completed.md`
- `docs/Codex/Current_Task.md`

**Validation:**

- Focused UI-013/UI-014/UI-015 Team Builder suites — 26 passed.
- UI-015 regression suite — 5 passed after the reviewer-required assertion
  that the content-sized implicit grid rule is present.
- `npm run typecheck`, lint, production build, and task-scoped
  `git diff --check` — passed.
- Local Chromium verification at 1440 px wide and 900 px, 700 px, 550 px, and
  450 px heights showed all 1v1, 2v2, and 3v3 team panels ending 18 px before
  the Matrix; vertical scrolling reached the footer, there was no horizontal
  overflow, and keyboard focus scrolled Enter Battle into view. A 700 px wide
  responsive check also retained normal stacked flow without horizontal
  overflow.
- Final reviewer disposition — approved.

**Unresolved Issues / Recommended Follow-up:**

- No UI-015-specific issue remains. The existing owner-controlled review file
  and unrelated legacy test expectations remain outside this task.

---

## 2026-08-09 — UI-014 Refine Team Builder Slots, Faculty Navigation, and the Live Hero Roster

**Summary:**

Refined the Team Builder with three fixed visual Hero slots for both teams,
profession-only identity, roster-derived faculty filters, five-card matrix
paging, accessible navigation, and compact Python-random enemy presentation.
The live v1 roster now contains ten definitions: the existing eight plus
Paladin Holy and Warrior Berserker. Both IDs are selectable in the web client,
accepted by the typed Python adapter, and participate in live battle creation.

The roster-loader boundary was updated from the previous eight-definition
assumption to the authoritative ten-definition roster, fixing the Team Builder
"Hero Roster Unavailable" state after the adapter expansion. The Paladin Holy
figure is a Git-recognised exact rename of the owner-supplied image:
`Paladin_Protection.png` to `Paladin_Holy.png`, retaining SHA-256
`1256c8c54b53cf1d069ec8f3583135c4b8210d8ff328f01dcefedcd7ff7cd25d`
and its 1024 × 1536 RGBA dimensions. No transformed art is part of the
delivery.

**Agent Selection and Contributions:**

- `project-manager` — assessed this as high-risk cross-boundary work,
  coordinated all five roles, protected the Battle Rules/payload boundary,
  resolved the final asset-provenance and roster-fixture gates, and prepared
  the follow-up viewport-height task.
- `ui-developer` — implemented fixed team slots, profession-only Team Builder
  identity, faculty filtering, matrix paging, fallback-safe asset registry,
  responsive styling, and the Paladin Holy canonical figure path.
- `game-engine-developer` — exposed the two existing hero classes through the
  adapter roster and Pydantic transport literals, preserving live creation,
  action serialization, random selection, and seeded determinism without
  changing combat rules.
- `test-automator` — added adapter/API and Team Builder coverage for the
  ten-definition roster, fixed slots on both teams, paging/filtering, payloads,
  image fallback, and the live-roster contract; updated old eight-definition
  fixture data.
- `reviewer` — independently approved the protected Battle Rules and payload
  boundary, documentation alignment, exact art rename, frontend fixture repair,
  and enemy fixed-slot coverage.

**Files Changed:**

- `battle_api/adapter.py`
- `battle_api/models.py`
- `tests/test_battle_adapter.py`
- `tests/test_battle_api.py`
- `tests/test_ui014_roster.py`
- `web-ui/components/battle/TeamBuilder.tsx`
- `web-ui/components/battle/BattleExperience.tsx`
- `web-ui/lib/battle/assets.ts`
- `web-ui/lib/battle/liveProvider.ts`
- `web-ui/app/globals.css`
- `web-ui/public/game-images/heroes/Paladin-Holy/figures/Paladin_Holy.png`
- `web-ui/tests/battle-backgrounds.test.tsx`
- `web-ui/tests/ui-002-team-builder.test.tsx`
- `web-ui/tests/ui-013-team-builder.test.tsx`
- `web-ui/tests/ui-014-team-builder-refinements.test.tsx`
- `docs/GDD/Game_Design_Document.md`
- `docs/GDD/Hero_System.md`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/web-ui/Screen_Flow.md`
- `docs/web-ui/Style_Guide.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Backlog.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- `./.venv/bin/python -m pytest -q` — 116 passed; one pre-existing
  Starlette/TestClient deprecation warning.
- Targeted adapter/API/UI-014 Python suite — 86 passed.
- Focused Team Builder suites, including fixed enemy-slot coverage and the
  corrected ten-definition fixture — 35 passed; the fixture/slot-focused run
  was 12 passed.
- `npm test` — 172/174 passed. The two failures are pre-existing and outside
  UI-014: an owner-configured Warrior Defence scale (`1.15` compared with an
  old `1.2` test expectation), and a UI-006 formation expectation (`55` versus
  historical `>59`).
- `npm run typecheck`, `npm run lint -- --quiet`, `npm run build`, Python
  compilation, and task-scoped `git diff --check` — passed.
- Local browser verification confirmed direct `/game?stage=arena` loaded the
  Team Builder without a roster error; 1v1, 2v2, and 3v3 correctly enabled
  one, two, and three slots per side; profession-only visible/accessibility
  labels, faculty filtering, paging, specified enemies, and both new heroes
  worked. A configured 3v3 with Paladin Holy and Warrior Berserker on both
  player and specified enemy teams enabled Enter Battle and mounted the live
  battle screen without a UI notice.
- Final reviewer disposition — approved.

**Unresolved Issues / Recommended Follow-up:**

- The owner-reported Team Builder overlap at reduced **viewport height** is
  intentionally prepared as UI-015 in `docs/Codex/Backlog.md`; it is a focused
  normal-document-flow/scrolling follow-up, not a gameplay or roster defect.
- Do not alter the owner-controlled
  `docs/web-ui/screenshots_debug/UI_Review_Human.md`. Its pre-existing trailing
  whitespace remains excluded from repository-wide `git diff --check`.
- Resolve the two unrelated legacy frontend expectations in their separately
  authorised formation/owner-scale work.

---

## 2026-08-09 — UI-013 Rework Team Builder Around Hero Slots and the Current Stage Preview

**Summary:**

Reworked the `/game` Team Builder around a presentation-only Current Stage
preview, visual player/enemy slots, and a keyboard-operable Hero Selection
Matrix. The Stage Map now enters `/game?stage=arena`; `GamePage` resolves that
against the canonical enabled-stage configuration, while direct or invalid
`/game` visits safely use Arena. The stage value is passed only as presentation
context and never enters `BattleCreateConfiguration` or a battle API request.

The protected Battle Rules bar retains its existing controls, labels, native
radio/input semantics, validation, DOM structure, styling selectors, and launch
payload. Random enemy selection remains Python-owned with no `enemyTeam` in
the payload; specified enemy slots keep explicit accessible selects.

**Agent Selection and Contributions:**

- `project-manager` — assessed UI-013 as medium-high frontend integration,
  coordinated implementation/testing/review gates, enforced the protected
  Battle Rules and payload boundaries, and excluded the engine role.
- `ui-developer` — implemented canonical stage resolution and handoff, Current
  Stage crop, Back to Stage Map navigation, player/enemy slots, Hero Selection
  Matrix, responsive/accessibility styling, and shared `AssetImage` fallback
  use.
- `test-automator` — added/updated slot, matrix, resize, duplicate, payload,
  stage-handoff, fallback, and route regression coverage.
- `reviewer` — approved the final implementation after verifying Battle Rules
  preservation, query-only stage context, payload compatibility, accessibility,
  responsive scoping, and owner-asset exclusion.
- `game-engine-developer` — not selected because UI-013 explicitly forbade API,
  Python, gameplay, and persistence changes; no contract issue was found.

**Files Changed:**

- `web-ui/app/game/page.tsx`
- `web-ui/app/globals.css`
- `web-ui/components/battle/BattleExperience.tsx`
- `web-ui/components/battle/TeamBuilder.tsx`
- `web-ui/components/stages/StageSelectionScreen.tsx`
- `web-ui/components/stages/stage-config.ts`
- `web-ui/tests/ui-002-team-builder.test.tsx`
- `web-ui/tests/ui-006-refinements.test.tsx`
- `web-ui/tests/ui-007-regressions.test.tsx`
- `web-ui/tests/ui-011-startup-routes.test.tsx`
- `web-ui/tests/ui-012-stage-selection.test.tsx`
- `web-ui/tests/ui-013-team-builder.test.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Screen_Flow.md`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- `npm test -- --run tests/ui-013-team-builder.test.tsx tests/ui-012-stage-selection.test.tsx`
  — 16 passed.
- UI-013/UI-011 focused route regression suite — 14 passed after the explicit
  `GamePage` selected-stage handoff test.
- Affected UI-002/UI-006/UI-007/UI-011/UI-012/UI-013 suites — 56 passed with
  one unrelated existing UI-006 formation-coordinate assertion failure
  (`55` versus its historical `>59` expectation).
- `npm run typecheck`, `npm run lint`, `npm run build`, and task-scoped
  `git diff --check` — passed.
- Full frontend suite — 162/164 passed. The two pre-existing failures are the
  UI-006 formation expectation and the owner-configured Warrior Defence scale
  (`1.15` versus an older test expectation of `1.2`); neither file was changed.
- Local browser validation at narrow 921×639 and desktop 1440×900 confirmed
  `/stages` → `/game?stage=arena`, the canonical 1672×941 map source, Arena
  fallback context, 1v1/2v2/3v3 slots, matrix assignment, random/specified
  enemies, both enemy-control choices, seed input, fallback rendering, and no
  horizontal overflow. A default live 1v1 launch sent one request to
  `http://localhost:8001/api/v1/battles` and mounted the battle screen without
  a UI notice. The canonical map copy was never requested.

**Unresolved Issues / Recommended Follow-up:**

- The pre-existing owner-owned untracked
  `web-ui/public/game-images/Stage_Map/valley_of_champions copy.png` is
  intentionally untouched, unreferenced, and excluded from this task; it must
  not be staged as a UI-013 artifact.
- Resolve the two unrelated owner-baseline frontend test expectations in their
  own authorised formation and visual-scale tasks.
- Revisit stage preview crop geometry only when additional enabled stages are
  approved; retain `stage-config.ts` as the single source of IDs/names/geometry.

---

## 2026-08-08 — UI-012 Implement the First Valley of Champions Stage-Selection Flow

**Summary:**

Inserted the presentation-only Stage Selection route between the cinematic
startup scene and the existing Team Builder:

`/` → `/stages` → Arena → `/game`

The owner-supplied Valley of Champions map remains the sole map visual. A
single percentage-based Arena hotspot shares its intrinsic `1672 / 941` map
container with the image, hover/focus glow, label, and optional debug outline.
The stage configuration records all six named locations, but only Arena is
enabled. The other five locations render no controls or UI state treatment.

**Agent Selection and Contributions:**

- `project-manager` — confirmed the frontend-only scope, selected the four
  relevant roles, protected the map-coordinate and route-preservation gates,
  and excluded the engine role because no API, gameplay, or persistence change
  was authorized.
- `ui-developer` — implemented the `/stages` route, stage configuration,
  accessible Arena control, scoped crossed-swords cursor, hover/focus effects,
  development-only debug mode, startup routing, and responsive styles.
- `test-automator` — added deterministic route, map, geometry, inactive-stage,
  hover/focus, click/keyboard, debug, and production-gate regression coverage.
- `reviewer` — approved the final work after confirming that the two extra
  untracked Stage_Map variants predated UI-012, were untouched/unreferenced,
  and are excluded from delivery.
- `game-engine-developer` — not selected; engine, adapter, contracts,
  progression, and battle lifecycle were explicitly out of scope.

**Files Changed:**

- `web-ui/components/startup/StartupScreen.tsx`
- `web-ui/app/stages/page.tsx`
- `web-ui/components/stages/StageSelectionScreen.tsx`
- `web-ui/components/stages/stage-config.ts`
- `web-ui/app/globals.css`
- `web-ui/tests/ui-011-startup-routes.test.tsx`
- `web-ui/tests/ui-012-stage-selection.test.tsx`
- `docs/web-ui/Screen_Flow.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Style_Guide.md`
- `docs/web-ui/screenshots/UI-012-stage-1280x720.png`
- `docs/web-ui/screenshots/UI-012-stage-1440x900.png`
- `docs/web-ui/screenshots/UI-012-stage-1920x1080.png`
- `docs/web-ui/screenshots/UI-012-stage-2560x1440.png`
- `docs/web-ui/screenshots/UI-012-stage-hover-debug-1440x900.png`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused UI-011/UI-012 frontend suite — 11 passed.
- Full frontend suite — 151 passed; two unrelated pre-existing failures remain:
  Warrior Defence owner-scale expectation (`1.2` versus current `1.15`) and a
  UI-006 formation-y expectation (`55` versus `>59`).
- TypeScript typecheck, ESLint, production build, and task-scoped
  `git diff --check` — passed. Production build includes `/stages`.
- The supplied map SHA-256 before and after implementation:
  `0f995cfebc75d47dfd5a6c0ba54f7dd9474bb101a722817deb3400ae6294df82`.
- Local browser evidence at 2560×1440, 1920×1080, 1440×900, and 1280×720
  confirms one undistorted map, one Arena button, zero inactive controls, no
  document overflow, and map aspect ratio approximately `1.77685` at every
  viewport. Durable screenshots are listed above.
- Browser hover/focus evidence confirmed the warm Arena label/glow, scoped
  crossed-swords cursor, debug outline, click navigation to `/game`, and
  focused Enter navigation. The deterministic test covers explicit Space
  activation. Browser automation quota prevented a second live Space-key
  verification after its control helper did not send Space.
- `make dev` found an already-running service on port 8001; the frontend
  launched on fallback port 3002 for route validation and was stopped after
  testing. No existing process was terminated.

**Unresolved Issues / Recommended Follow-up:**

- Arena geometry (`39.3%, 43.2%, 23.6%, 16.5%`) is presentation tuning data;
  adjust it only through the development debug mode after owner visual review.
- The untracked `_02` and `_03` map variants remain owner-owned files outside
  this task and are deliberately not referenced or staged.
- Resolve the two unrelated pre-existing frontend test failures in their
  respective owner-scale and UI-006 formation tasks.

---

## 2026-08-06 — Restore Full-HP Healing Presentation

**Summary:**

Fixed the missing green healing effect when a pure healing skill targets a
combatant already at maximum HP. The Python adapter now emits one typed
`healingApplied` presentation event with `amount: 0` and unchanged
authoritative HP for each selected, full-HP healing target. The web UI plays
the green target effect from that event while suppressing a misleading `+0`
floating number.

**Agent Selection and Contributions:**

- Direct owner request, not an official `Current_Task.md` assignment. The
  project manager assessed this as a medium-risk adapter/contract/UI boundary
  fix and selected all five roles.
- `project-manager` — established the event-semantics boundary and coordinated
  the cross-system validation.
- `game-engine-developer` — implemented the adapter event and backend
  regression coverage without changing authoritative HP or the HTTP schema.
- `ui-developer` — retained target-bound healing playback and prevented zero
  healing from rendering as `+0`.
- `test-automator` — independently validated normal, full-HP, multi-target,
  and non-healing cases.
- `reviewer` — performed an independent contract/reconciliation review.

**Files Changed:**

- `battle_api/adapter.py`
- `tests/test_battle_adapter.py`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/tests/ui-007-regressions.test.tsx`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/Codex/Completed.md`

**Validation:**

- Backend adapter suite — 58 passed.
- Backend API suite — 18 passed; one existing Starlette `TestClient`
  deprecation warning.
- Focused UI-007 and battle-screen suites — 44 passed.
- Full frontend suite — 143 passed; two unrelated pre-existing failures remain
  in Warrior Defence scale and UI-006 formation expectations.
- TypeScript type checking and `git diff --check` — passed.

**Unresolved Issues / Recommended Follow-up:**

- The event is intentionally limited to explicitly selected pure healing
  targets. Broader healing side effects retain their existing state-delta-only
  event behavior until separately specified.

---

## 2026-08-06 — Rebuild the Core Game-Design Documentation

**Summary:**

Replaced the four GDD placeholders with professional, code-grounded baseline
documentation for the game, combat, heroes, and skills. The documents separate
implemented fact from unapproved design, distinguish the eight-hero web roster
from legacy engine coverage, and record open decisions rather than inventing
progression, economy, role taxonomy, or balance intent.

**Agent Selection and Contributions:**

- `project-manager` — assessed the documentation risk, set the authority model,
  scope, outlines, and validation gates.
- `game-engine-developer` — performed a read-only engine/API audit and supplied
  the battle lifecycle, roster, hero, skill, status, summon, and contract facts.
- `reviewer` — independently found and resolved a web-versus-legacy initiative
  ordering claim, and improved duplicate-selection and immunity wording.
- `ui-developer` and `test-automator` — not selected: no frontend or test-code
  change was required for this documentation-only task.

**Files Changed:**

- `docs/GDD/Game_Design_Document.md`
- `docs/GDD/Combat_System.md`
- `docs/GDD/Hero_System.md`
- `docs/GDD/Skill_System.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused Python behavior evidence — 94 passed across adapter, API, action
  restriction, and evasion-effect boundary tests; one existing Starlette
  `TestClient` deprecation warning.
- Placeholder search for `docs/GDD` — no remaining scaffold placeholders.
- `git diff --check` — passed.

**Open Design Decisions / Follow-up:**

- Confirm canonical round-cap/tiebreak semantics, initiative ties, canonical
  roster/expansion scope, role taxonomy, progression/economy, and balance-data
  governance.
- Status duration/classification and summon same-round activation remain
  implementation areas requiring focused design and regression work.

---

## 2026-08-05 — UI-011 Create the Cinematic Startup Title Scene and Route into the Existing Game

**Summary:**

Created a cinematic, accessible title scene at `/` with the owner-supplied
startup background and logo served directly from public asset paths. Its
semantic `START GAME` link enters the unchanged Team Builder/battle experience
at `/game`. The Asset Registry now returns directly to `/game`.

The title presentation is scoped to `.startup-*` styles: a crop-safe background,
upper-centred logo, restrained vignette, forged-metal/gunmetal start control,
hover/pressed/focus states, and reduced-motion-safe transitions. No engine,
adapter, API, game-state, or supplied-asset content changed.

**Agent Selection and Contributions:**

- Complexity/risk assessment — medium frontend route and visual-entry change.
  `project-manager`, `ui-developer`, `test-automator`, and `reviewer`
  participated. `game-engine-developer` was intentionally excluded because
  the approved scope changes no authoritative backend or game boundary.
- `project-manager` — defined the route migration critical path, scope controls,
  risk gates, and documentation requirements.
- `ui-developer` — implemented the startup scene, `/game` route migration,
  scoped CSS, metadata, and Asset Registry return link.
- `test-automator` — added focused root/game/assets route regressions and ran
  focused/full frontend validation.
- `reviewer` — independently confirmed route integrity, direct asset handling,
  accessibility/reduced-motion behavior, and scope control; no blockers found.

**Files Changed:**

- `web-ui/app/page.tsx`
- `web-ui/app/game/page.tsx`
- `web-ui/app/assets/page.tsx`
- `web-ui/components/startup/StartupScreen.tsx`
- `web-ui/app/globals.css`
- `web-ui/tests/ui-011-startup-routes.test.tsx`
- `web-ui/README.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Style_Guide.md`
- `docs/web-ui/Screen_Flow.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused startup route suite — passed: 3 tests.
- TypeScript typecheck, ESLint, production build, and `git diff --check` — passed.
- Full frontend suite — 142 of 144 tests passed. Two failures are existing
  dirty-worktree expectations outside UI-011: a UI-006 formation y-coordinate
  assertion and Warrior Defence owner-tuned scale assertion.
- Browser validation at 2560×1440, 1920×1080, 1440×900, and 1280×720 found
  no viewport overflow; logo and control remained inside the viewport. Exact
  public URLs loaded, click and keyboard route activation reached `/game`,
  focus was visible, reduced motion disabled practical animation duration, and
  `/assets` returned to `/game`.

**Unresolved Issues or Follow-up:**

- Automated screenshot capture timed out, so durable screenshot evidence was
  not produced. The measured browser layout and independent review found no
  blocker; the owner should perform final aesthetic review on the supplied art.
- A viewport shorter than 480px can clip title content because the title scene
  intentionally has a 480px minimum height with hidden overflow. This is
  outside the required desktop/tablet targets and should be addressed only if
  mobile-landscape support becomes a requirement.

---

## 2026-08-05 — UI-010 Display Authoritative Buff and Debuff Stack Counts on Battle Status Icons

**Summary:**

Added an authoritative stack-count badge to the shared `StatusIcon`, so the
same count appears in both battlefield overhead HP/status panels and Team
Information cards. Valid positive integer counts, including `1`, render in an
yellow numeral inside the icon's lower-right corner, without a badge fill or
border; counts over 99 render as `99+` while the exact value remains in the
tooltip and accessible name. Zero, absent, and invalid counts remain badge-free.
The numeral retains the established readable size and expands only when a
larger compact count requires it.

The Python adapter now carries an additive `stacks` field on relevant
`statusApplied` events. The presentation queue applies an explicit event count,
preserves an existing count for a legacy event that omits it, and reconciles to
the final authoritative snapshot. The change does not alter status rules,
stack calculations, duration processing, targeting, event ordering, or battle
results.

**Agent Selection and Contributions:**

- Complexity/risk assessment — medium cross-boundary presentation work; all
  five configured roles participated as required by the active task.
- `project-manager` — scoped the authoritative adapter-to-presentation path,
  sequenced the work, and identified documentation/completion evidence.
- `ui-developer` — implemented the shared accessible badge, CSS treatment,
  event type, and queue reconciliation behaviour.
- `game-engine-developer` — added the minimal additive adapter event field and
  retained silent duration-only countdown ticks.
- `test-automator` — added deterministic badge, accessibility, lifecycle, and
  final-snapshot reconciliation coverage.
- `reviewer` — independently reviewed the final diff; found no blocking defect.
  It confirmed the zero/invalid suppression is consistent with the acceptance
  criteria and recorded a recommendation for future real API integration
  coverage.

**Files Changed:**

- `battle_api/adapter.py`
- `tests/test_battle_adapter.py`
- `web-ui/components/battle/StatusIcon.tsx`
- `web-ui/lib/battle/types.ts`
- `web-ui/lib/battle/usePresentationQueue.ts`
- `web-ui/app/globals.css`
- `web-ui/tests/components.test.tsx`
- `web-ui/tests/battle-screen.test.tsx`
- `web-ui/tests/hero-figure-scales.test.tsx`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Completed.md`

**Validation:**

- `.venv/bin/python -m pytest -q` — passed: 103 tests. One existing Starlette
  `TestClient` deprecation warning was reported.
- Focused frontend status/component/battle/figure regression suites — passed:
  95 tests across five files.
- `cd web-ui && npm run typecheck` — passed.
- `cd web-ui && npm run lint` — passed.
- `cd web-ui && npm run build` — passed. Vinext reported its existing static
  route-classification caveat only.
- `git diff --check` — passed.
- Live adapter validation used a seeded local 1v1 Rogue-versus-Paladin battle.
  `Poisoned Dagger` returned an authoritative `statusApplied` event with
  `stacks: 1` and the final snapshot carried that same count. The local health
  endpoint and roster endpoint each returned HTTP 200.
- Browser validation reached the live Team Builder and a live 1v1 battle on
  `http://127.0.0.1:3001` without a battle notice or runtime error. The
  deterministic integration tests provide the durable proof for queued badge
  application, refresh/increase, reduction, removal, and final reconciliation
  in both UI locations.

**Unresolved Issues or Follow-up:**

- The owner confirmed the non-neutral `heroFigureScales` values (`1.2`, `1.1`,
  and `0.9`) are intentional visual tuning, not a product issue. Their
  regression expectations now match the configured values.
- A future API integration test can assert the optional `stacks` field on a
  full HTTP command response in addition to the current adapter contract test.

---

## 2026-08-04 — Add Per-Hero Battlefield Figure-Scale Parameters

**Summary:**

Added one centralized, per-definition `heroFigureScales` registry. Every
supported hero currently uses the neutral `1.0` ratio. Future visual tuning can
change one value—for example, Warrior Defence to `1.2` or Mage
Comprehensiveness to `0.9`—without modifying formation data or image files.
The value combines with the existing formation scale and preserves grounded
feet, target coverage, aura/effect alignment, dynamic HP-panel positioning,
and the fixed 12px panel clearance.

**Agent Selection and Contributions:**

- Complexity/risk assessment — focused frontend configuration and geometry
  integration. `project-manager`, `ui-developer`, and `test-automator`
  participated. `game-engine-developer` was omitted because no authoritative
  rules, adapter, or API behavior changes. `reviewer` was not selected because
  the narrowly covered registry/configuration task did not justify further
  work in the already-constrained agent pool.
- `project-manager` — selected definition-ID ownership and required the
  effective scale to remain distinct from formation configuration.
- `ui-developer` — implemented the all-`1.0` registry, safe unknown fallback,
  and effective battlefield scale.
- `test-automator` — covered defaults, invalid/unknown fallback, representative
  `1.2`/`0.9` overrides, formation multiplication, and preserved image
  dimensions/side behavior.

**Files Changed:**

- `web-ui/lib/battle/assets.ts`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/tests/hero-figure-scales.test.tsx`
- `docs/web-ui/Style_Guide.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Completed.md`

**Validation:**

- `cd web-ui && npm exec vitest run tests/hero-figure-scales.test.tsx` — passed; 11 tests.
- `cd web-ui && npm run typecheck` — passed.
- `cd web-ui && npm run lint` — passed.
- `git diff --check` — passed.

**Unresolved Issues or Follow-up:**

- Ratios substantially outside the representative `0.9`–`1.2` range should be
  inspected in live 2v2 and 3v3 before being retained as visual tuning.

---

## 2026-08-04 — Increase Dynamic HP/Status Panel Clearance to 12px

**Summary:**

Increased only the terminal clearance in the dynamic HP/status panel formula
from 8px to 12px. Intrinsic figure sizing, formation scale, foot baseline,
target controls, aura placement, and image mirroring remain unchanged.

**Agent Selection and Contributions:**

- Complexity/risk assessment — low, surgical frontend geometry adjustment.
  The `project-manager` and `ui-developer` participated. `test-automator`,
  `reviewer`, and `game-engine-developer` were not selected because this is one
  well-covered CSS constant change with no engine or contract impact.
- `project-manager` — restricted the work to the final clearance term and its
  current tests/documentation.
- `ui-developer` — updated the CSS formula, regression assertions, and
  normative UI documentation.

**Files Changed:**

- `web-ui/app/globals.css`
- `web-ui/tests/ui-007-regressions.test.tsx`
- `docs/web-ui/Style_Guide.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Completed.md`

**Validation:**

- `cd web-ui && npm exec vitest run tests/ui-007-regressions.test.tsx` — passed; 23 tests.
- `cd web-ui && npm run typecheck` — passed.
- `cd web-ui && npm run lint` — passed.
- `git diff --check` — passed.
- Live browser measurements — 1v1 returned `[12, 12]`, 2v2 returned four
  12px gaps, and 3v3 returned six 12px gaps.

**Unresolved Issues or Follow-up:**

- None for this clearance-only adjustment.

---

## 2026-08-04 — Dynamically Align Figure Frames and HP Panels to Hero Art

**Summary:**

Replaced the fixed-height battlefield figure frame with a 172px-wide frame
whose height is derived from each loaded final image’s intrinsic aspect ratio.
Missing or failed images retain a 202px fallback frame. The target control
grows with the frame, feet remain grounded, and the HP/status panel is now
positioned exactly 8px above the resulting scaled frame in every formation.

**Agent Selection and Contributions:**

- Complexity/risk assessment — medium shared frontend geometry change across
  direct art, fallbacks, 1v1/2v2/3v3 layouts, and hit targets.
  `project-manager`, `ui-developer`, `test-automator`, and `reviewer`
  participated. `game-engine-developer` was not selected because no combat
  rules, adapter/API contract, or authoritative state changed.
- `project-manager` — selected the intrinsic-size design and kept formation
  coordinates, authority boundaries, and the dirty worktree out of scope.
- `ui-developer` — added intrinsic dimension reporting, dynamic frame metrics,
  frame-aware target height, and the 8px HP-panel calculation.
- `test-automator` — replaced obsolete fixed-frame assertions and added image
  load/error, frame, clearance, hitbox, and mirror regressions.
- `reviewer` — found no blockers; confirmed frame footing, fallback/error,
  side mirroring, accessibility structure, and worktree scope.

**Files Changed:**

- `web-ui/components/battle/AssetImage.tsx`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/app/globals.css`
- `web-ui/tests/ui-007-regressions.test.tsx`
- `docs/web-ui/Style_Guide.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Completed.md`

**Validation:**

- `cd web-ui && npm exec vitest run tests/ui-007-regressions.test.tsx tests/battle-screen.test.tsx tests/paladin-protection-figure.test.tsx --reporter=dot` — passed; 57 tests. npm emitted a non-failing warning that its `--reporter` config forwarding will change in a future major version.
- `cd web-ui && npm run typecheck` — passed.
- `cd web-ui && npm run lint` — passed.
- `git diff --check` — passed.
- Live browser measurements — every rendered figure in 1v1, 2v2, and 3v3
  reported an exact 8px gap from its dynamic frame top to its HP-panel bottom;
  Warrior Weapon Master used a 201.91px unscaled frame, supplied 2:3 art used
  258px, and missing Mage art retained the 202px fallback frame.

**Unresolved Issues or Follow-up:**

- Very tall future art is intentionally allowed to create a tall frame. Review
  such supplied assets in the live formations to ensure they do not crowd the
  header or neighbouring heroes before release.

---

## 2026-08-04 — Align Fallback Figure Proportions with Hero Artwork

**Summary:**

Changed the battlefield’s missing-image silhouette so it keeps the shared
bottom baseline but occupies 71.2% of the shared figure footprint. This aligns
its visual height with the contained Warrior Weapon Master reference instead
of allowing the fallback shape to fill the entire tall frame.

**Agent Selection and Contributions:**

- Complexity/risk assessment — low frontend-only visual maintenance. The
  `project-manager`, `ui-developer`, and `test-automator` participated.
  `game-engine-developer` was not needed because no authoritative state,
  adapter, API, or contract changes were involved. `reviewer` was omitted as
  an independent review was disproportionate for one isolated CSS rule; a
  focused regression and live comparison covered the risk.
- `project-manager` — limited scope to the shared fallback selector and
  protected the existing dirty worktree.
- `ui-developer` — bottom-aligned the fallback at its adjusted visual height.
- `test-automator` — added the selector/proportion regression assertion and
  ran the focused suite.

**Files Changed:**

- `web-ui/app/globals.css`
- `web-ui/tests/ui-007-regressions.test.tsx`
- `docs/web-ui/Style_Guide.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Completed.md`

**Validation:**

- `cd web-ui && npm exec vitest run tests/ui-007-regressions.test.tsx` — passed; 20 tests.
- `cd web-ui && npm run typecheck` — passed.
- `cd web-ui && npm run lint` — passed.
- Live 1v1 final-art versus deliberate missing-image comparison — both stayed
  foot-aligned; the fallback rendered at 303px high at duel scale, matching
  the Warrior reference’s contained visual height. The HP panels and target
  control geometry did not move.
- `git diff --check` — passed.

**Unresolved Issues or Follow-up:**

- Hero source aspect ratios vary. The generic 71.2% fallback is intentionally
  tuned to the current Warrior reference, so it is generally similar rather
  than pixel-identical to every supplied asset.

---

## Completion Entry Template

### TASK-0000 — Task title

**Completed:** YYYY-MM-DD

**Summary:**

Brief description of the completed result.

**Files Changed:**

- `path/to/file`

**Validation:**

- Command or check — Result

**Unresolved Issues or Follow-up:**

- None, or list remaining items.

---

## 2026-08-03 — UI Geometry: HP Clearance, Formation Layers, Auras, and Names

**Summary:**

Reduced the scale-aware health-panel clearance from 8px to 4px. In duo and
trio formations, rear/centre/front slots now have deterministic depth layers
so the nearer front figure and its HP panel render above farther slots. Hero
names now appear inside the HP panel above the HP meter. Auras are permanently
blue for friendly heroes and red for enemies; active heroes retain that side
color while using the existing pulse animation.

**Agent Selection and Contributions:**

- Complexity/risk assessment — medium frontend geometry work across all battle
  formats. `project-manager`, `ui-developer`, `test-automator`, and `reviewer`
  participated. `game-engine-developer` was not selected because formation,
  health-panel, and aura presentation do not change engine state or contracts.
- `ui-developer` — implemented the CSS/component geometry changes.
- `test-automator` — added deterministic coverage for clearance, stack order,
  aura ownership, and name relocation.
- `reviewer` — approved the final implementation with no blockers.

**Files Changed:**

- `web-ui/app/globals.css`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/tests/ui-007-regressions.test.tsx`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Completed.md`

**Validation:**

- `cd web-ui && npm run typecheck && npm run lint && npx vitest run tests/ui-007-regressions.test.tsx tests/battle-screen.test.tsx tests/paladin-protection-figure.test.tsx --reporter=dot` — passed; 53 tests.
- `git diff --check` — passed.
- Independent review — approved, no blockers.

**Unresolved Issues or Follow-up:**

- None for the requested battlefield geometry changes.

---

## 2026-08-03 — Register Mage and Rogue Comprehensiveness Figures

**Summary:**

Registered the owner-supplied Mage Comprehensiveness and Rogue
Comprehensiveness battlefield figures using their stable hero definition IDs.
Both use their direct public paths, retain the standard fallback chain, and
mirror only as enemy artwork.

**Agent Selection and Contributions:**

- This was a narrow frontend asset-registry update. The `project-manager`,
  `ui-developer`, and `test-automator` participated; engine and reviewer roles
  were not needed because no game/API behaviour changed.
- `ui-developer` — registered both final figure URLs without modifying assets.
- `test-automator` — extended direct-path and both-side orientation coverage.

**Files Changed:**

- `web-ui/lib/battle/assets.ts`
- `web-ui/tests/paladin-protection-figure.test.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Completed.md`

**Validation:**

- `cd web-ui && npm run typecheck && npm run lint && npx vitest run tests/paladin-protection-figure.test.tsx --reporter=dot` — passed; 16 tests.
- `git diff --check` — passed.

**Unresolved Issues or Follow-up:**

- None for these two figure registrations.

---

## 2026-08-03 — BUG-UUID-001: Support Browsers Without `crypto.randomUUID`

**Summary:**

Repaired browser command submission on clients that do not implement
`crypto.randomUUID()`. Skill commands now preserve the required `cmd.<UUID>`
shape by using `randomUUID` when available, Web Crypto random bytes otherwise,
and a timestamp-mixed random fallback only when Web Crypto itself is absent.
The command payload, target IDs, API contract, and battle rules are unchanged.

**Agent Selection and Contributions:**

- Complexity/risk assessment — low, frontend compatibility bug. The
  `project-manager`, `ui-developer`, and `test-automator` participated.
  `game-engine-developer` and `reviewer` were not selected because the API
  contract and engine behaviour are untouched and a deterministic client
  regression test covers the narrow compatibility seam.
- `ui-developer` — added the compatible command-ID generator at the actual
  `BattleScreen` submission boundary.
- `test-automator` — added a regression that removes `randomUUID`/Web Crypto,
  selects a target, and verifies one correctly shaped command is submitted.

**Files Changed:**

- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/tests/battle-screen.test.tsx`
- `docs/Codex/Completed.md`

**Validation:**

- `cd web-ui && npm run typecheck && npm run lint && npx vitest run tests/battle-screen.test.tsx --reporter=dot` — passed; 18 tests.

**Unresolved Issues or Follow-up:**

- Reload the game page on the other PC after the development server receives
  this source update. No battle/API follow-up is required.

---

## 2026-08-03 — NET-001: Add Opt-In Same-Wi-Fi Development Access

**Summary:**

Added `make lan` as an opt-in trusted-network launcher. It binds the frontend
and FastAPI adapter only to the selected LAN address, injects that address into
the browser API URL, and permits only that exact frontend origin in adapter
CORS (in addition to the existing local origins). Default `make dev` remains
loopback-only.

**Agent Selection and Contributions:**

- Complexity/risk assessment — medium cross-boundary development-networking
  change with unauthenticated API exposure risk; all five roles participated in
  coordinated review/implementation/validation work.
- `project-manager` — constrained the work to opt-in local development,
  selected explicit-interface binding, and consolidated validation/docs.
- `ui-developer` — verified Vinext's LAN host option and the required public
  API URL injection boundary.
- `game-engine-developer` — its FastAPI bind/CORS responsibility was completed
  by the project manager in a coordinated capacity wave; the explicit-origin,
  no-wildcard policy was retained.
- `test-automator` — added CORS origin parsing coverage.
- `reviewer` — identified loopback binding, client-local API URL, and wildcard
  CORS as blockers; those findings were addressed before completion.

**Files Changed:**

- `Makefile`
- `tests/test_battle_api.py`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/Codex/Completed.md`

**Validation:**

- `make -n lan LAN_HOST=192.168.1.42` — confirmed the generated commands bind
  both services to the explicit address, configure exact CORS, and inject the
  correct API URL.
- `.venv/bin/python -m pytest -q tests/test_battle_api.py` — 18 passed; one
  non-failing Starlette/TestClient deprecation warning.
- `git diff --check` — passed.

**Unresolved Issues or Follow-up:**

- This environment had no active `en0` Wi-Fi address, so cross-device access
  could not be exercised here. On the host Mac, run `make lan` (or provide
  `LAN_HOST=<your-LAN-IP>`), approve macOS Firewall prompts, then open the
  printed game address from the other device.
- The LAN launcher is unauthenticated development tooling. Do not expose it to
  untrusted networks or forward ports 3001/8001 through a router.

---

## 2026-08-02 — UI-009: Remove the Redundant Selected-Target Rectangle and Text

**Summary:**

Removed only the `.battle-figure.targeted::after` pseudo-element that drew the
redundant selected-target border and `TARGET` label. The retained
`.battle-figure.targeted` gold drop-shadow continues to distinguish selected
targets; legal target IDs, pointer and keyboard selection, crosshair feedback,
and command payloads are unchanged.

**Agent Selection and Contributions:**

- Complexity/risk assessment — low, isolated frontend CSS cleanup. The
  `project-manager`, `ui-developer`, and `test-automator` participated as
  assigned. `game-engine-developer` was not selected because no authoritative
  state, adapter, API, or game rule could change. `reviewer` was not selected
  because the deterministic focused regression and live checks cover the
  narrow selector removal.
- `project-manager` — constrained the scope, ran the integration/toolchain
  checks, completed browser evidence, and maintained the task workflow.
- `ui-developer` — removed only the legacy pseudo-element declaration while
  retaining the selected-target glow and interaction implementation.
- `test-automator` — added a regression that verifies selected state persists
  while the legacy CSS pseudo-label rule and text are absent; it also retained
  multi-target selection coverage.

**Files Changed:**

- `web-ui/app/globals.css`
- `web-ui/tests/battle-screen.test.tsx`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- `cd web-ui && npx vitest run tests/battle-screen.test.tsx tests/stage-two-automation.test.tsx --reporter=dot` — 31 passed.
- `cd web-ui && npm run typecheck && npm run lint && npm run build` — passed;
  vinext emitted its existing informational route-classification note.
- Live browser validation at `http://localhost:3001/` with the API on 8001:
  in 1v1, selecting a legal target showed the retained `targeted` class and
  crosshair beforehand, no visible `TARGET` text, `::after` content `none`,
  and a successful Sharp Blade cast. In 3v3, Priest Discipline's multi-target
  skill selected two enemy figures, retained both targeted highlights without
  label text, and proceeded to the authoritative cast.
- `git diff --check` for UI-009 files — passed.
- Full frontend suite — 103 passed, 2 failed in existing UI-006/UI-007
  formation-history assertions (`trio` former-y comparison and stale duel
  scale expectation). Neither test or implementation area is changed by
  UI-009.

**Unresolved Issues or Follow-up:**

- Repair the two stale UI-006/UI-007 formation-history assertions in a
  separately authorised formation/test-maintenance task.

---

## 2026-08-02 — UI-008: Apply Priest Discipline Figure and Make Battle Entry Countdown and Opening Turns Playable

**Summary:**

Registered the supplied Priest Discipline battlefield figure and replaced the
standalone entry screen with a `3 → 2 → 1 → START` overlay on the fully
composed live battlefield. The adapter now additively returns an authoritative
pre-automatic-opening `openingSnapshot` and `playOpening` flag when an
automatic actor opens the battle. React starts from that snapshot, presents
the returned stable-ID events once in order, and reconciles to the final
authoritative snapshot/revision before enabling commands. Python continues to
select and resolve every engine action; the client does not simulate AI or
combat outcomes.

**Agent Selection and Contributions:**

- Complexity/risk assessment — high, cross-boundary lifecycle work. All five
  configured roles participated. The project manager completed the
  game-engine coordination wave directly because the active-agent capacity was
  occupied by the selected frontend, test, and review work.
- `project-manager` — sequenced ownership boundaries, implemented and verified
  the adapter lifecycle, integrated documentation and browser evidence, and
  protected owner-controlled review inputs and supplied artwork.
- `ui-developer` — registered the final figure, implemented the composed
  countdown, presentation-queue reconciliation/cancellation/input gating, and
  frontend opening tests.
- `game-engine-developer` — through the coordinated adapter wave, added the
  minimal compatible opening snapshot/script fields without changing seeded
  game choices, events, or final session state.
- `test-automator` — added deterministic adapter/API and Priest-orientation
  coverage; the project manager ran its Python suite in the project virtual
  environment.
- `reviewer` — independently re-reviewed contract authority, async queue
  cancellation/retry/deduplication, documentation, and tests; approved with no
  blocking findings.

**Files Changed:**

- `battle_api/adapter.py`
- `tests/test_battle_adapter.py`
- `tests/test_battle_api.py`
- `web-ui/lib/battle/assets.ts`
- `web-ui/lib/battle/types.ts`
- `web-ui/lib/battle/liveProvider.ts`
- `web-ui/lib/battle/usePresentationQueue.ts`
- `web-ui/components/battle/BattleExperience.tsx`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/app/globals.css`
- `web-ui/tests/ui-008-opening.test.tsx`
- `web-ui/tests/stage-two-automation.test.tsx`
- `web-ui/tests/battle-backgrounds.test.tsx`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- `.venv/bin/python -m pytest -q tests/test_battle_adapter.py tests/test_battle_api.py` — 72 passed; one non-failing Starlette/TestClient deprecation warning.
- `cd web-ui && npm run typecheck && npm run lint` — passed.
- Focused frontend suites (`ui-008-opening`, opening automation, battle
  backgrounds, BattleScreen, and Team Builder) — 42 passed.
- `stage-two-ui` plus `ui-008-opening` after compatibility reconciliation —
  14 passed.
- Live local validation on `http://localhost:3001/` with the API at port 8001:
  Priest Discipline loaded from the exact direct URL on both sides; friendly
  transform was `none` and enemy transform was the expected horizontal matrix.
  At the enemy-first seed-1 1v1 opening, the `3` overlay showed full HP, an
  empty log, and disabled skills; afterwards the Python-authored Venombane
  opening action played once and commands enabled at Lioren's player boundary.
- Independent reviewer disposition — approved, no blocking findings.

**Unresolved Issues or Follow-up:**

- The full frontend suite has three pre-existing formation-history assertions
  that conflict with later owner-authorised formation/scale values; the
  UI-008-specific and provider compatibility suites pass. The unrelated
  owner-controlled `docs/web-ui/screenshots_debug/UI_Review_Human.md` has an
  existing trailing-whitespace finding, so it was not modified and is excluded
  from task-scoped whitespace checking.
- A future presentation test may add a fixture opening containing healing and
  buff/debuff effects; current opening tests cover movement, damage, ordering,
  cancellation, retry, and deduplication, while backend coverage verifies
  status metadata.

---

## 2026-08-02 — UI-Entry-001: Add Pre-Battle Countdown

**Summary:**

Added a centered `3 → 2 → 1 → START` countdown when the Team Builder enters a
battle. The live battle screen is deliberately not mounted until the countdown
finishes, so the initial Python-backed session creation request and all battle
interaction begin after `START`. The countdown uses the fixed BG03 backdrop
and does not change engine authority, battle rules, or the API contract.

**Agent Selection and Contributions:**

- This was a focused frontend lifecycle and presentation change. `project-manager`
  and `ui-developer` participated. `game-engine-developer` was not selected
  because the delayed mount prevents a session request without altering Python
  behavior. `test-automator` and `reviewer` were not selected because durable
  lifecycle coverage and live browser validation directly cover the isolated
  client behavior.
- `project-manager` — selected a delayed mount rather than a cosmetic overlay,
  preserving the requirement that the battle session has not started yet.
- `ui-developer` — implemented the countdown state machine, centered visual,
  delayed mount boundary, and regression coverage.

**Files Changed:**

- `web-ui/components/battle/BattleExperience.tsx`
- `web-ui/app/globals.css`
- `web-ui/tests/battle-backgrounds.test.tsx`
- `web-ui/tests/ui-002-team-builder.test.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Completed.md`

**Validation:**

- Countdown/background and Team Builder suites — 8 passed across 2 files.
- Frontend TypeScript typecheck — passed.
- Regression coverage confirms the battle creation request is absent during
  countdown and occurs after `START`.
- Live 1440×720 browser check — centered `3` measured at x 651.6–788.4 within
  the 1440px viewport; after the sequence, the countdown was removed and the
  live battlefield mounted.

**Unresolved Issues and Follow-up:**

- None for the requested countdown behavior.

---

## 2026-08-02 — UI-Target-001: Show Crosshair During Hero Target Selection

**Summary:**

Added explicit crosshair feedback to valid battlefield hero targets while a
selected skill still needs targets. It works for friendly and enemy targets.
For a single-target skill, the cursor returns to normal after the one target is
selected. For a multi-target skill, it stays crosshair until the required
maximum target count is selected, then returns to normal. Invalid/disabled
heroes keep the normal cursor throughout.

**Agent Selection and Contributions:**

- This was a focused frontend interaction-state correction. `project-manager`
  and `ui-developer` participated. `game-engine-developer` was not selected
  because Python continues to author legal target IDs and target counts.
  `test-automator` and `reviewer` were not selected because the targeted
  interaction regression and live browser verification directly cover this
  isolated UI-state behavior.
- `project-manager` — verified the authoritative legal-action boundary was
  preserved and constrained the change to presentation state.
- `ui-developer` — applied the cursor to the actual target button, tied it to
  remaining target count, and excluded invalid targets.

**Files Changed:**

- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/app/globals.css`
- `web-ui/tests/battle-screen.test.tsx`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused battle-screen suite — 16 passed, including friendly/enemy and
  multi-target cursor-state coverage.
- Frontend TypeScript typecheck — passed.
- Live 1v1 browser verification — the valid target control computed to
  `crosshair` after skill selection and to `default` after selecting its target.

**Unresolved Issues and Follow-up:**

- None for target-selection cursor feedback.

---

## 2026-08-02 — UI-007 Follow-up: Set 1v1 Hero Scale to 1.1

**Summary:**

Set the friendly and enemy 1v1 formation scale to 1.1 as requested. The
existing duel y-position remains 80% and the two sides remain symmetric. This
does not affect 2v2, 3v3, the 1.5× duel HP/status panel treatment, formation
coordinates for multi-hero formats, or any battle rules.

**Agent Selection and Contributions:**

- This was a low-risk formation-constant adjustment. `project-manager` and
  `ui-developer` participated. `game-engine-developer`, `test-automator`, and
  `reviewer` were not selected because the scope has no engine/API boundary and
  focused regression coverage directly validates the changed constants.
- `project-manager` — identified the current live value discrepancy and kept
  the requested change to the duel scale only.
- `ui-developer` — applied the symmetric 1.1 scale and added regression
  assertions for both duel sides.

**Files Changed:**

- `web-ui/lib/battle/formations.ts`
- `web-ui/tests/ui-007-regressions.test.tsx`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused UI-007 regression suite — 17 passed.
- Frontend TypeScript typecheck — passed.

**Unresolved Issues and Follow-up:**

- None for the requested 1v1 scale adjustment.

---

## 2026-08-02 — UI-HP-001: Enlarge 1v1 Health and Status Panel

**Summary:**

Enlarged the complete 1v1 battlefield overhead health/status box by 1.5×. The
duel-only scale is bottom-anchored, preserving the calculated clearance above
the hero. Shared 2v2 and 3v3 health/status boxes, hero artwork, formations,
and battle behavior are unchanged.

**Agent Selection and Contributions:**

- This was an isolated CSS presentation correction. `project-manager` and
  `ui-developer` participated. `game-engine-developer`, `test-automator`, and
  `reviewer` were not selected because no game/API behavior changed and the
  existing focused UI regression suite plus live layout measurement directly
  validates the small scoped change.
- `project-manager` — confirmed the requested scope and retained cross-format
  separation.
- `ui-developer` — added the duel-only, bottom-anchored scale rule and updated
  the durable geometry and style-guide documentation.

**Files Changed:**

- `web-ui/app/globals.css`
- `web-ui/tests/ui-007-regressions.test.tsx`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused UI-007 regression suite — 17 passed.
- Frontend TypeScript typecheck — passed.
- Live 1440×720 1v1 browser measurement — both health/status panels measured
  198px wide (1.5 × the shared 132px width), with 8px clearance above the
  hero figure.

**Unresolved Issues and Follow-up:**

- None for the requested 1v1 panel enlargement.

---

## 2026-08-02 — UI-BG-001: Use Only Battle Scene Background 03

**Summary:**

Retired BG01 and BG02 from live battle presentation. Every newly started
battle now uses the single fixed
`/game-images/battle-scenes/backgrounds/Battle_Scene_BG03.png` background;
no random selection is performed. The background remains cosmetic only and is
not connected to Python battle authority, the battle seed, or the API contract.

**Agent Selection and Contributions:**

- This was a low-risk frontend presentation-constant change. `project-manager`
  and `ui-developer` participated. `game-engine-developer` was not selected
  because no authoritative behavior or contract changed. `test-automator` and
  `reviewer` were not selected because the updated focused regression test and
  typecheck directly cover the isolated behavior.
- `project-manager` — scoped the retired assets, confirmed the absence of
  engine/API impact, and recorded validation evidence.
- `ui-developer` — replaced the random registry with the fixed BG03 constant,
  updated the battle consumers and regression test, and aligned the web UI
  architecture documentation.

**Files Changed:**

- `web-ui/lib/battle/battleBackgrounds.ts`
- `web-ui/components/battle/BattleExperience.tsx`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/tests/battle-backgrounds.test.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- `npx vitest run tests/battle-backgrounds.test.tsx --reporter=dot` — 1 test
  passed.
- `npm run typecheck` — passed.
- Application-source search for `Battle_Scene_BG01`, `Battle_Scene_BG02`,
  `pickRandomBattleBackground`, `BATTLE_BACKGROUNDS`, and `Math.random` — no
  remaining matches.

**Unresolved Issues and Follow-up:**

- BG01 and BG02 asset files remain preserved in the repository; they are no
  longer referenced by the live application.

---

## 2026-08-02 — UI-007 Follow-up: Correct Formation Depth Scale Ordering

**Summary:**

Corrected the duo and trio formation scale ordering after their ground anchors
were moved for the enlarged figure treatment. In each team, the lower,
visually nearer position now renders larger than the farther position. The
change is symmetric for friendly and enemy teams; it does not alter 1v1,
shared hero-art geometry, HP/status positioning, assets, or battle rules.

**Agent Selection and Contributions:**

- This was a narrow presentation-registry correction. `project-manager` and
  `ui-developer` participated. `game-engine-developer`, `test-automator`, and
  `reviewer` were not selected because the change only exchanges established
  scale constants, has no engine/API contract effect, and is covered by the
  existing focused regression suite plus direct live geometry validation.
- `project-manager` — identified the mismatch between vertical depth and the
  retained scale order, kept the scope to the formation registry, and recorded
  validation evidence.
- `ui-developer` — reversed the duo/trio scale values symmetrically while
  preserving all coordinates and shared layout geometry.

**Files Changed:**

- `web-ui/lib/battle/formations.ts`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused UI-007 regression tests — 17 passed.
- Frontend TypeScript typecheck — passed.
- Live browser validation at 1440×720 against the running client:
  - In 2v2, the farther 82% row measured 161.68×266.96px and the nearer 100%
    row measured 175.44×289.68px on both sides.
  - In 3v3, the 75%, 88%, and 100% rows measured 137.6×227.2px,
    147.92×244.24px, and 154.8×255.6px respectively on both sides.
  - Every overhead HP/status panel retained approximately 8px of clearance
    above its figure.

**Unresolved Issues and Follow-up:**

- None for this correction. Future formation changes must preserve the rule
  that a nearer, lower slot uses a larger scale.

---

## 2026-08-02 — UI-007 Follow-up: Double Battlefield Hero Image Size

**Summary:**

Doubled the shared battlefield hero-art footprint from 86×142px to 172×284px.
The enlarged footprint applies identically to final direct artwork and fallback
figures in 1v1, 2v2, and 3v3. The figure control/anchor expands with the art,
while overhead HP/status panels remain independently positioned above it.
Original formation scales are preserved, so the rendered artwork is a true
100% increase in every format rather than a smaller visual increase caused by
scale reduction.

**Agent Selection and Contributions:**

- This was a direct, narrow presentation-only follow-up. `project-manager`,
  `ui-developer`, and `test-automator` participated. `game-engine-developer`
  and `reviewer` were not selected because no engine rules, adapter/API
  contract, assets, or cross-boundary behavior changed.
- `project-manager` — confirmed the literal rendered-size requirement,
  prevented formation-scale reduction from weakening it, and recorded the
  validation evidence.
- `ui-developer` — enlarged and re-anchored the artwork/control geometry,
  kept overhead UI unscaled, retained aura centering and direct-art-only enemy
  mirroring, and repositioned formation anchors for the enlarged art.
- `test-automator` — added and updated the 172×284 footprint and overhead
  clearance regression contract.

**Files Changed:**

- `web-ui/app/globals.css`
- `web-ui/lib/battle/formations.ts`
- `web-ui/tests/ui-007-regressions.test.tsx`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused UI-007 geometry tests — 17 passed.
- Full frontend Vitest suite — 103 passed across 10 files.
- TypeScript typecheck, ESLint, production build, and task-scoped
  `git diff --check` — passed. The existing Vinext route-classification warning
  remains non-failing.
- Live browser validation at 1440×720 against the running Python-backed client:
  - 1v1 artwork increased from 110.08×181.76px to 220.16×363.52px; opposing
    feet share the 483.24px baseline.
  - 2v2 artwork increased from 87.72×144.84px / 80.84×133.48px to
    175.44×289.68px / 161.68×266.96px.
  - 3v3 artwork increased from 77.4×127.8px / 73.96×122.12px /
    68.8×113.6px to 154.8×255.6px / 147.92×244.24px /
    137.6×227.2px.
  - Every aura had 0px horizontal center drift. Overhead HP/status panels
    remained visible with a 6.99–7px gap above the artwork; no overlap or
    clipping was observed.

**Unresolved Issues and Follow-up:**

- None for the requested size and layout correction. Future owner art review
  may refine aesthetic spacing, but the requested doubling and layout safety
  are verified.

---

## 2026-08-02 — UI-007: Correct Battlefield Figure Geometry, Target-Bound Effects, Builder Identity, and Page Scrolling

**Summary:**

Corrected cross-format battlefield presentation without changing combat rules.
Direct final artwork and fallbacks now share one bottom-aligned figure
footprint, with centered auras and 1v1 opposing feet on a common baseline.
Healing, buffs, and debuffs now render on the authoritative event target.
The adapter additively emits `statusPresentation` on `statusApplied` events so
React renders blue buffs, red debuffs, and neutral compatibility without
recreating game-status classification. Friendly and enemy lunges now move in
opposite, correct directions. Specified enemy selections use the same
`Faculty - Major` labels as player selections, and the Team Builder and Asset
Registry gained finite keyboard-scrollable desktop regions.

**Agent Selection and Contributions:**

- Complexity/risk assessment — high, medium-high cross-boundary user-visible
  bug-fix. All five configured roles participated because it spans frontend
  geometry, adapter event metadata, regression coverage, browser validation,
  and independent review.
- `project-manager` — sequenced the frontend and adapter streams, preserved
  Python authority and owner-controlled review inputs, consolidated validation,
  resolved reviewer follow-up tests, and updated completion documentation.
- `ui-developer` — implemented shared figure/aura geometry, target-bound
  effects, side-aware movement, Builder labels, and accessible scroll regions.
- `game-engine-developer` — added backwards-compatible authoritative
  `statusPresentation: "buff" | "debuff" | "neutral"` metadata to
  `statusApplied`, with contract tests and documentation; battle mutation,
  targeting, duration, ordering, and outcomes remain unchanged.
- `test-automator` — added deterministic UI-007 regressions across duel, duo,
  and trio; both target sides; typed buff/debuff effects; and actual friendly/
  enemy lunge events. It completed focused, full-suite, and toolchain checks.
- `reviewer` — independently verified target/source correctness, adapter
  compatibility, mirror/transform boundaries, scrolling accessibility, and
  documentation scope. Its initial closeout findings (browser evidence,
  broader side/format tests, and completion evidence) were addressed before
  this record.

**Files Changed:**

- `battle_api/adapter.py`
- `tests/test_battle_adapter.py`
- `tests/test_battle_api.py`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/components/battle/TeamBuilder.tsx`
- `web-ui/lib/battle/types.ts`
- `web-ui/lib/battle/fixture.ts`
- `web-ui/app/globals.css`
- `web-ui/app/assets/page.tsx`
- `web-ui/tests/ui-007-regressions.test.tsx`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- Backend adapter tests — 53 passed.
- Backend API tests — 15 passed; one existing Starlette/TestClient deprecation
  warning.
- Full Python suite — 98 passed; the same non-failing warning only.
- Focused UI-007 frontend regression suite — 16 passed.
- Full frontend Vitest suite — 102 passed across 10 files.
- TypeScript typecheck, ESLint, and production `vinext` build — passed. The
  build retains its existing route-classification warning only.
- Task-scoped `git diff --check` — passed. A full-worktree check reports only
  pre-existing trailing whitespace in the owner-controlled
  `docs/web-ui/screenshots_debug/UI_Review_Human.md`; that file was not edited
  by this task and is excluded from the UI-007 patch.
- Browser validation at 1440×720 against live `http://localhost:3001` and
  `http://localhost:8001`: 1v1 direct/fallback figures each measured
  110.08×181.76px with shared feet at 375.74px, 0px aura drift, and a 15.36px
  HP/art gap. Duo and trio retained the same per-slot direct/fallback geometry.
  Live events showed friendly-right/enemy-left lunge classes, red enemy debuff
  and green friendly-healing target effects. Blue buffs were deterministically
  exercised from the typed authoritative cue because no convenient live engine
  action emitted one during the review session.
- Team Builder (720/883px) and Asset Registry (720/2801px) each exposed
  `overflow-y: auto`, a stable scrollbar gutter, focusability, and successful
  keyboard scrolling to their overflow range. Specified enemy options rendered
  all eight labels as `Faculty - Major`.
- No browser console, runtime, API, or network failure was observed during the
  validated live flows. An initial `make dev` launch found both expected ports
  already occupied; direct health and HTTP checks confirmed the existing
  adapter/frontend processes were healthy and used for validation.

**Reviewer Disposition:**

- Approved after the requested browser evidence, cross-format/both-side tests,
  and completion record were added. No remaining code-level correctness,
  security, or API-compatibility blocker was found.

**Unresolved Issues and Follow-up:**

- Final visual-art quality and OS-specific native scrollbar appearance still
  benefit from future owner review; CSS contracts and live geometry are
  validated.
- The owner-controlled human review file and supplied screenshots remain
  intentionally untouched and must be staged separately only by owner intent.

---

### DOC-002 — Establish Mandatory Five-Agent Cooperation

**Completed:** 2026-07-28

**Summary:**

Established the project owner's golden rule that every Legends of Champions
Tactics task must activate and use all five configured Codex agents. Added a
single detailed role and workflow reference, made it mandatory startup reading,
added explicit five-agent assignments to the current-task template, and
documented proportional no-change reviews and coordinated execution waves so
mandatory participation does not expand scope.

**Agent Contributions:**

- `project-manager` — selected the authoritative document locations, resolved
  the all-tasks interpretation, defined startup order, sequencing, and
  acceptance checks.
- `ui-developer` — reviewed frontend ownership, accessibility, Next.js, and
  frontend-integration responsibility wording; no application changes were
  required.
- `game-engine-developer` — reviewed engine, adapter, API, event, and contract
  ownership wording; no application changes were required.
- `test-automator` — verified agent names and configuration files, startup
  links, contradiction removal, Markdown integrity, diff scope, and
  owner-controlled file protection.
- `reviewer` — independently reviewed the final documentation, identified the
  escaped-Markdown blocker, and approved the corrected result with no remaining
  findings.

**Files Changed:**

- `docs/README.md`
- `docs/Codex/Project_Rules.md`
- `docs/Codex/Agent_Roles.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- Confirmed all five exact `.codex/agents/*.toml` files exist and their internal
  names match the documented agent names.
- Confirmed all five roles appear in `Agent_Roles.md` and the current-task
  assignment template.
- Confirmed `README.md` and `Project_Rules.md` require reading
  `Agent_Roles.md` and all five configurations before every task.
- Searched for stale contradictory wording such as small-task or
  relevant-agents-only exceptions — no matches in the authority documents.
- Searched the four workflow authority/template documents for accidental
  escaped headings, lists, numbered markers, code spans, and underscores — no
  matches.
- Path-scoped `git diff --check` for the four workflow authority/template
  documents — passed.
- Independent reviewer re-review — approved with no blocking or non-blocking
  findings.
- Confirmed the owner-controlled
  `docs/web-ui/screenshots_debug/UI_Review_Human.md` was not edited.

**Unresolved Issues or Follow-up:**

- The configured `game-engine-developer.toml` and `ui-developer.toml`
  descriptions are narrower than their project-wide roles in
  `Agent_Roles.md`. The new document intentionally supplements them with the
  owner's project-specific responsibilities. A future owner-authorised
  configuration-alignment task may update those TOML definitions.
- Existing UI-001 application and documentation changes in the working tree
  predate DOC-002 and were preserved; they are not changes introduced by this
  documentation-rule task.

---

### UI-001 — Fix Battle Screen Log, Skill Layout, HP/Status Display, and Status Tooltips

**Completed:** 2026-07-28

**Summary:**

Implemented the five approved corrections in `UI-REVIEW-001`. The live battle
provider now preserves session-opening adapter events, and the presentation
queue renders ordered authoritative `BattleEvent.message` entries while
retaining all remaining log events when animation playback is skipped. The
bottom panel now gives the independently scrolling Battle Log more width and
keeps skill cards compact and height-independent. Battlefield figures show
current/max HP above the hero and active status icons below it. The status
presentation registry now covers every identifier emitted by the live adapter,
and battlefield tooltips are pointer- and keyboard-focus accessible.

**Files Changed:**

- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`
- `docs/web-ui/UI_Review.md`
- `web-ui/app/globals.css`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/components/battle/StatusIcon.tsx`
- `web-ui/lib/battle/assets.ts`
- `web-ui/lib/battle/liveProvider.ts`
- `web-ui/lib/battle/types.ts`
- `web-ui/lib/battle/usePresentationQueue.ts`
- `web-ui/tests/battle-screen.test.tsx`
- `web-ui/tests/components.test.tsx`
- `web-ui/tests/stage-two-automation.test.tsx`
- `web-ui/tests/stage-two-ui.test.tsx`

The owner-controlled
`docs/web-ui/screenshots_debug/UI_Review_Human.md` was read only and was not
modified.

**Validation:**

- `cd web-ui && npm test -- --run` — 42 tests passed across four files.
- `cd web-ui && npm run typecheck` — passed.
- `cd web-ui && npm run lint` — passed.
- `cd web-ui && npm run build` — passed for `/` and `/assets`.
- `.venv/bin/python -m pytest` — 29 tests passed; one non-failing Starlette
  `TestClient` deprecation warning.
- Live browser review at `http://localhost:3001/` with the adapter on port
  `8001` confirmed the initial engine events, ordered live command events, hero
  HP values, status placement, and resolved status tooltips.
- At a 1280×720 viewport, 13 live events produced a 175px scroll region inside
  the Battle Log's bounded 120px viewport; skill cards remained 94px high and
  the document remained fixed at the 720px viewport height.
- Pointer focus on the battlefield Arcane Guard icon displayed its real name,
  description, and remaining duration.
- Compared the completed screen against
  `docs/web-ui/screenshots_debug/battle_27_07_2026-01.png` and all five owner
  annotations.

**Unresolved Issues or Follow-up:**

- Status display metadata remains an explicit frontend registry and must be
  extended whenever the adapter begins emitting a new status ID. Truly
  unmapped IDs still use the intentional `Unknown status` diagnostic fallback.
- The adapter's generic status-applied event message currently exposes stable
  status and combatant IDs. This is authoritative event output, but a future
  owner-approved contract task could add display-ready status metadata without
  changing combat rules.
- Recommended next documentation task: define an approved status-definition
  metadata boundary in the web UI contract or document the registry-sync
  responsibility explicitly.

---

### DOC-001 — Repair Documentation Foundation

**Completed:** 2026-07-26

**Summary:**

Repaired escaped Markdown control syntax across the 15 newly scaffolded
documentation files without changing their intended meaning or filling
unconfirmed placeholders. Added retrospective baseline completion records for
Stage 1 and Stage 1.5/Stage 2. Updated the frozen v1 battle contract to describe
the implemented Stage 2 HTTP adapter and the current pre-submission
`legalActions` behaviour. Completed the task through the new Codex
task-management workflow.

**Files Changed:**

- `docs/README.md`
- `docs/Codex/Project_Rules.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Backlog.md`
- `docs/Codex/Completed.md`
- `docs/GDD/Game_Design_Document.md`
- `docs/GDD/Combat_System.md`
- `docs/GDD/Hero_System.md`
- `docs/GDD/Skill_System.md`
- `docs/Technical/Architecture.md`
- `docs/Technical/Networking.md`
- `docs/Technical/Player_Data_and_Save_System.md` (renamed from
  `Save_System.md` on 2026-08-10)
- `docs/web-ui/UI_Review.md`
- `docs/web-ui/Screen_Flow.md`
- `docs/web-ui/Style_Guide.md`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`

**Validation:**

- Searched all 15 scaffolded files for escaped headings, emphasis, inline-code
  markers, numbered-list punctuation, and list markers — no accidental matches.
- Inspected the documentation-only diff and reread every changed Markdown file.
- Compared the contract wording with `battle_api/adapter.py`,
  `battle_api/app.py`, `web-ui/lib/battle/liveProvider.ts`, and the current
  adapter/frontend tests.
- Confirmed DOC-001 introduced no application-code, test, configuration, or
  asset changes.

**Unresolved Issues or Follow-up:**

- The GDD, Technical, Screen Flow, Style Guide, and UI Review documents remain
  intentional placeholders pending confirmed content.
- Historical onboarding statements remain preserved as point-in-time analysis
  and should not be treated as current architecture.
- Recommended next documentation task: owner-authorized promotion of confirmed
  current architecture into `docs/Technical/Architecture.md` and
  `docs/Technical/Networking.md`, followed by documenting the implemented web
  screen flow.

---

## Retrospective baseline records

The following entries predate the Codex task-management system. They are
recorded retrospectively from Git history, repository files, existing
documentation, test evidence, and the corresponding completion reports.

### Stage 1 — Battle Web UI Vertical Slice

**Completed:** 2026-07-25 (confirmed by commit `8d8e47fd`)

**Summary:**

Added the Stage 1 presentation-only Next.js battle-screen vertical slice while
preserving Python as the gameplay authority. The work introduced a stateful
mock battle provider, versioned TypeScript battle types, semantic presentation
events, authoritative snapshot reconciliation, reusable battle components,
asset fallbacks, an asset-gallery route, desktop-responsive styling, and the
initial frozen v1 battle data contract. It also added the repository onboarding
analysis and Codex agent definitions used for later development.

**Files Changed:**

- `.codex/agents/*.toml`
- `docs/onboarding/*.md`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `web-ui/app/`
- `web-ui/components/battle/`
- `web-ui/lib/battle/`
- `web-ui/public/game-assets/classes/`
- `web-ui/tests/`

**Validation:**

- Git commit `8d8e47fd` records the completed Stage 1 implementation and its
  committed Vitest component/battle-screen suites.
- `web-ui/README.md` records the intended TypeScript, ESLint, production-build,
  and Vitest validation workflow.
- No preserved Stage 1 terminal transcript with exact pass counts was found in
  the repository, so no historical count is asserted here.

**Unresolved Issues or Follow-up:**

- Stage 1 used scripted fixture outcomes and did not yet connect the browser to
  the Python engine.
- Hero, skill, and effect artwork remained intentionally placeholder-ready.
- Live adapter integration, live error handling, and multi-team formation
  previews were deferred to Stage 1.5/Stage 2.

---

### Stage 1.5 / Stage 2 — Formations and Live Python Battle Integration

**Completed:** 2026-07-26 (confirmed by commit `d7f82487`)

**Summary:**

Extended the Next.js battle client with centralized 1v1, 2v2, and 3v3
formations and connected the live 1v1 Ragnar-versus-Nighthawk scenario to a
thin FastAPI adapter over the existing Python engine. The adapter invokes the
existing `Game` and `Skill.execute` rule path, exposes the frozen v1 contract,
returns ordered semantic events and authoritative snapshots, validates
revisioned commands, and provides idempotent command handling. Sessions retain
independent seeded or entropy-backed random state under engine/session locks.
The client gained an HTTP live provider, authoritative reconciliation,
structured loading/error/rejection states, live/mock development routes, asset
diagnostics, ended-battle rendering, and browser-reviewed presentation states.

**Files Changed:**

- `battle_api/`
- `requirements-api.txt`
- `pytest.ini`
- `tests/`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/screenshots/`
- `web-ui/components/battle/`
- `web-ui/lib/battle/`
- `web-ui/tests/`
- `web-ui/README.md`

**Validation:**

- Git commit `d7f82487` records the dedicated Stage 1.5/Stage 2 implementation
  and completion state.
- Python test suite — 29 passed; one non-failing Starlette `TestClient`
  deprecation warning.
- Frontend Vitest suite — 39 passed across four test files.
- ESLint — passed.
- TypeScript type checking — passed.
- Production frontend build — passed for `/` and `/assets`.
- Real FastAPI HTTP smoke validation covered health, battle creation, a legal
  command, ordered events, HP reconciliation, and the next-turn transition.
- Browser review covered live skill selection, target selection, resolving and
  reconciled turns; disconnected/retry handling; the asset gallery; and mock
  2v2/3v3 formations. Desktop checks from 1366×768 through 1920×1080 found no
  figure overlap or document overflow.
- Independent review concluded with no unresolved P0/P1/P2 findings and a
  ship verdict.

**Unresolved Issues or Follow-up:**

- Sessions remain process-local, single-worker, non-persistent, unauthenticated,
  and non-expiring.
- A separately hosted frontend still requires an explicit API origin and CORS
  configuration or a same-origin proxy.
- Live 2v2/3v3, durable replay, broader status/hero mappings, production art,
  and coordinated dependency upgrades remain deferred.
- Mutation-delta event inference may require richer typed engine
  instrumentation as immunity, zero-damage actions, summons, and more heroes
  enter live scope.

---

## 2026-07-28 — QA-001: Five-Agent Quality Audit of UI-001

**Summary:**

Re-audited the completed UI-001 battle-screen work through all five configured
project roles. The audit repaired Battle Log auto-follow, separated
battlefield status interaction from target controls, hardened keyboard target
selection, suppressed accepted equal-revision event replay, made adapter status
event ordering deterministic, expanded all-current-status coverage, repaired
the UI review Markdown, and corrected the retrospective Stage 1.5/Stage 2
commit record. The independent reviewer found no blocking correctness or scope
issues.

**Agent Contributions:**

- `project-manager` — reconciled UI-001 acceptance criteria, audit scope,
  historical evidence, and required browser/owner-file checks.
- `ui-developer` — audited and corrected log auto-follow, status/target
  interaction structure, keyboard targeting, and focused UI regressions.
- `game-engine-developer` — audited adapter/provider boundaries, prevented
  equal-revision replay, and stabilized status-event ordering.
- `test-automator` — added exhaustive status metadata and cross-boundary
  registry tests and ran the integrated validation suite.
- `reviewer` — independently reviewed the final integrated diff, validation
  evidence, scope, and owner-file protection; reported no blocking findings.

**Files Changed:**

- `battle_api/adapter.py`
- `tests/test_battle_adapter.py`
- `web-ui/app/globals.css`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/components/battle/StatusIcon.tsx`
- `web-ui/lib/battle/assets.ts`
- `web-ui/lib/battle/liveProvider.ts`
- `web-ui/lib/battle/types.ts`
- `web-ui/lib/battle/usePresentationQueue.ts`
- `web-ui/tests/battle-screen.test.tsx`
- `web-ui/tests/components.test.tsx`
- `web-ui/tests/stage-two-automation.test.tsx`
- `web-ui/tests/stage-two-ui.test.tsx`
- `docs/web-ui/UI_Review.md`
- `docs/Codex/Completed.md`
- `docs/Codex/Current_Task.md`

**Validation:**

- Frontend Vitest suite — 51 passed across four test files.
- TypeScript type checking — passed.
- ESLint — passed.
- Production frontend build — passed for `/` and `/assets`; vinext emitted its
  informational route-classification note.
- Python adapter/API suite — 31 passed; one non-failing Starlette `TestClient`
  deprecation warning.
- Live browser review on frontend port 3001 and adapter port 8001 verified
  authoritative event rendering, Battle Log auto-follow, stable layout,
  mapped status focus content, pointer targeting, and Enter targeting.
- At 1280×720, 13 log entries remained inside a 120-pixel-high scrolling list
  (`scrollHeight` 175, `scrollTop` 55), skill cards remained 94 pixels high,
  and document dimensions matched the viewport.
- `git diff --check` — passed.
- Owner-controlled
  `docs/web-ui/screenshots_debug/UI_Review_Human.md` retained its baseline
  SHA-256:
  `91c816cdaad251ff794a8b06f630ca270ce9f3f886342f6e2bf5f4b3c220fdd3`.

**Unresolved Issues:**

- Frontend status descriptions remain a duplicated metadata registry. The new
  guard verifies complete identifier coverage but cannot prove that prose
  remains semantically synchronized with future engine changes.
- The explicit target-button keyboard workaround activates Space on keydown
  rather than native keyup timing. It prevents duplicate default activation
  and is non-blocking, but exact invocation-count coverage is recommended.
- The existing Starlette/httpx test-client deprecation warning remains.

**Recommended Follow-up:**

- Define an owner-approved single source or generated path for status
  presentation metadata, then add exact Enter/Space invocation-count coverage
  if the explicit browser keyboard workaround remains necessary.

---

## 2026-07-29 — UI-002: Team Builder and Live 2v2/3v3 Battles

**Summary:**

Added Team Builder as the normal web entry point, exposed the eight approved
hero definitions through the Python adapter, and extended live engine-backed
battles to configurable 1v1, 2v2, and 3v3. Player teams remain
player-controlled; enemies support random or specified composition and
computer or player control. The adapter drains existing Python AI turns,
preserves ordered authoritative events and snapshots, supports repeated hero
definitions through slot-qualified instance IDs, and handles the approved
roster's skill/target/status shapes. Finished battles now provide an accessible
return action that resets the complete frontend battle lifecycle.

**Agent Contributions:**

- `project-manager` — mapped cross-boundary dependencies, froze the additive
  creation contract, selected a permissive duplicate/overlap policy where no
  design restriction was authorised, and defined acceptance gates.
- `ui-developer` — implemented roster loading, Team Builder, typed creation,
  multi-target interaction, completion dialog, return/reset, status metadata,
  and frontend tests.
- `game-engine-developer` — implemented the eight-hero factory/roster API,
  multi-team session creation, validation, seeded random enemies, computer-turn
  draining, authoritative incapacitated-turn skipping and forced Scoff
  targeting, stable IDs, legacy target-shape compatibility, statuses, and
  backend/API tests.
- `test-automator` — added all-eight-hero live-action, player-controlled enemy,
  malformed-roster, and fresh-session lifecycle coverage and ran the integrated
  validation suite.
- `reviewer` — independently reviewed authority, API/RNG/AI behavior, legality,
  accessibility, reset, tests, browser evidence, scope, and documentation. No
  blocking implementation issue remained; modal focus and roster validation
  recommendations were implemented before completion.

**Files Changed:**

- `battle_api/adapter.py`
- `battle_api/app.py`
- `battle_api/models.py`
- `tests/test_battle_adapter.py`
- `tests/test_battle_api.py`
- `web-ui/app/globals.css`
- `web-ui/app/page.tsx`
- `web-ui/components/battle/BattleExperience.tsx`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/components/battle/TeamBuilder.tsx`
- `web-ui/lib/battle/assets.ts`
- `web-ui/lib/battle/liveProvider.ts`
- `web-ui/lib/battle/types.ts`
- `web-ui/tests/stage-two-ui.test.tsx`
- `web-ui/tests/ui-002-team-builder.test.tsx`
- `docs/web-ui/UI_Review.md`
- `docs/web-ui/UI_Review_002.md`
- `docs/web-ui/Screen_Flow.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/Codex/Completed.md`
- `docs/Codex/Current_Task.md`

**Validation:**

- Frontend Vitest suite — 57 passed across five test files.
- TypeScript type checking — passed.
- ESLint — passed.
- Production frontend build — passed; vinext emitted its informational
  route-classification note.
- Python suite — 59 passed; one existing non-failing Starlette/httpx
  test-client deprecation warning.
- Seeded adapter stress covered 30 live 1v1/2v2/3v3 configurations for up to
  six human-command cycles.
- Live browser review covered specified/player-controlled 1v1,
  random/computer-controlled 2v2, and specified/computer-controlled 3v3.
- Browser review confirmed enemy-player legal action and Enter targeting,
  Python AI turn draining, all selected combatants, battle completion after
  four human actions, result dialog, return/reset, and fresh relaunch.
- At 1280×720, live 3v3 rendered six figures without document overflow; the
  Battle Log remained 120 pixels high and internally scrolled, while skill
  cards remained 94 pixels high.
- Live Poisoned Dagger status metadata displayed correctly on pointer hover and
  keyboard focus.
- The owner-controlled file retained its task-start SHA-256:
  `1d4ce91e6f2a6200bbf4bc0a434560c91ea25910e37daa5f80e6743277247230`.

**Unresolved Issues:**

- Sessions remain process-local, unauthenticated, non-expiring, and
  single-worker.
- The legacy engine uses module-global randomness and stateful specialization
  behavior; the adapter retains locks and per-session RNG state, but the
  approved roster is not an exhaustive balance/interaction proof.
- Status presentation descriptions remain duplicated frontend metadata, with
  cross-boundary identifier coverage but no generated prose source.
- One existing Starlette/httpx test-client deprecation warning remains.

**Recommended Follow-up:**

- Define an owner-approved generated source for status presentation metadata
  and separately plan durable authenticated session storage before any
  production multiplayer or multi-worker deployment.

---

## 2026-07-30 — ASSET-001: Create Empty Game Image Asset Folder Structure

**Summary:**

Created the future game-image hierarchy under the Next.js public asset root at
`web-ui/public/game-images/`. The structure contains only zero-byte tracking
markers and has no runtime wiring, image content, metadata, manifests, samples,
or application changes.

**Agent Contributions:**

- `project-manager` — confirmed `web-ui/public` as the static root, inspected
  repository conventions, defined the exact tracking-marker policy, and
  coordinated scope.
- `ui-developer` — created the required hierarchy with one zero-byte
  `.gitkeep` in each leaf directory.
- `game-engine-developer` — confirmed the presentation-only hierarchy has no
  engine, adapter, API, or contract impact.
- `test-automator` — verified exact directories, markers, emptiness, naming,
  image absence, unchanged source/config/tests, and build rationale.
- `reviewer` — independently approved the structure-only result and confirmed
  the documented naming/count resolutions.

**Final Tree:**

```text
web-ui/public/game-images/
├── battle-scenes/
│   ├── backgrounds/.gitkeep
│   ├── foregrounds/.gitkeep
│   └── overlays/.gitkeep
├── heroes/
│   ├── portraits/.gitkeep
│   ├── figures/.gitkeep
│   ├── skills/.gitkeep
│   └── status-attach/.gitkeep
├── faculty/
│   └── icons/.gitkeep
├── ui/
│   ├── frames/.gitkeep
│   ├── panels/.gitkeep
│   ├── badges/.gitkeep
│   └── placeholders/.gitkeep
├── effects/
│   ├── combat/.gitkeep
│   ├── magic/.gitkeep
│   ├── particles/.gitkeep
│   └── shared/.gitkeep
└── others/.gitkeep
```

**Files Changed:**

- `web-ui/public/game-images/**/.gitkeep` — 17 zero-byte leaf markers.
- `docs/Codex/Completed.md`
- `docs/Codex/Current_Task.md`

**Validation:**

- Correct root confirmed as `web-ui/public/game-images/`.
- 23 unique directories exist: the root, six top-level categories, and 16
  additional children. `others` is both a top-level category and a leaf.
- 17 leaf directories and exactly 17 `.gitkeep` files.
- Every `.gitkeep` is zero bytes; no other files exist under the new root.
- No image files were created or added.
- All directory components use lowercase kebab-case.
- Existing `web-ui/public/game-assets/` content remained unchanged.
- No application source, route, style, test, configuration, or build-script
  file changed.
- Scoped `git diff --check` passed.
- No build was run because unreferenced zero-byte public markers cannot affect
  compilation or runtime behavior.
- Independent reviewer reported no blocking finding.

**Deviations and Conflicts:**

- The task diagram used `status_attach`, while requirement 7 and the acceptance
  criteria require lowercase kebab-case. `status-attach` was used and the
  underscore variant was not created.
- The tree has 23 unique directories, not 24. A count of 24 double-counts
  `others`, which is both a top-level directory and a leaf. No unauthorized
  directory was invented to reach that count.

**Unresolved Issues:**

- The current UI continues using the existing `/game-assets/` namespace.
  Populating or wiring `/game-images/` requires a separately authorized task.

**Recommended Follow-up:**

- Define asset naming, dimensions, formats, and registry/wiring rules only when
  the project owner assigns the future image-production task.

---

## 2026-07-30 — ASSET-002: Organize Hero Assets by Profession

**Summary:**

Replaced the four shared hero asset leaf folders with profession-specific
folders for all eight heroes approved by the current Web UI/API roster. Each
profession contains empty `portraits/`, `figures/`, `skills/`, and
`status-attach/` leaves tracked by zero-byte `.gitkeep` files. No images,
application code, configuration, contracts, or tests were changed.

**Agent Contributions:**

- `project-manager` — defined scope, sequenced the restructure, protected
  unrelated working-tree content, and maintained workflow documentation.
- `ui-developer` — confirmed that the owner-requested faculty-specialization
  hierarchy is the appropriate frontend-facing organization and applied the
  explicit title-case folder naming.
- `game-engine-developer` — verified all eight professions against
  `battle_api.adapter.HERO_ROSTER` and confirmed no engine, adapter, API, or
  contract changes were required.
- `test-automator` — checked exact profession and leaf sets, marker count and
  emptiness, removal of shared leaves, and source/configuration scope.
- `reviewer` — independently reviewed naming authority, roster coverage,
  working-tree safety, scope, and validation evidence.

**Final Hero Tree:**

```text
web-ui/public/game-images/heroes/
├── Mage-Comprehensiveness/
├── Paladin-Protection/
├── Paladin-Retribution/
├── Priest-Comprehensiveness/
├── Priest-Discipline/
├── Rogue-Comprehensiveness/
├── Warrior-Defence/
└── Warrior-Weapon-Master/
```

Each profession directory contains:

```text
├── portraits/.gitkeep
├── figures/.gitkeep
├── skills/.gitkeep
└── status-attach/.gitkeep
```

**Files Changed:**

- `web-ui/public/game-images/heroes/**/.gitkeep` — replaced four shared markers
  with 32 profession-specific zero-byte markers.
- `docs/Codex/Completed.md`
- `docs/Codex/Current_Task.md`

**Validation:**

- Exact eight profession directories matched the approved adapter roster.
- Exactly 41 directories exist in the hero subtree: one hero root, eight
  profession directories, and 32 leaf directories.
- Each profession has exactly the four required leaves.
- Exactly 32 `.gitkeep` files exist and every marker is zero bytes.
- No non-marker files or image files exist in the hero subtree.
- The former shared `heroes/portraits`, `heroes/figures`, `heroes/skills`, and
  `heroes/status-attach` directories are absent.
- Non-hero `game-images` branches and existing `game-assets` were preserved.
- No application source, configuration, test, or build file changed.
- `git diff --check` passed.
- No build was run because unreferenced zero-byte public markers cannot affect
  compilation or runtime behavior.

**Naming Decision:**

- The owner explicitly requested title-case faculty-specialization names such
  as `Warrior-Weapon-Master`. That task-specific instruction supersedes
  ASSET-001's general lowercase convention for these profession directories.
- Leaf folders retain lowercase kebab-case, including `status-attach`.

**Unresolved Issues:**

- The UI does not yet resolve assets from the new profession folders and
  continues using `/game-assets/`; wiring remains a separate task.
- The repository contains unrelated, pre-existing local content under
  `docs/ChatGPT/` and an ignored `.DS_Store`. Neither was modified.

**Recommended Follow-up:**

- Define profession asset filenames, required dimensions and formats, and the
  definition-ID-to-directory mapping before populating or wiring these folders.

---

## 2026-07-30 — UI-003: Random Battle Background

**Summary:**

Added a presentation-only registry for the three supplied battle-scene PNGs.
Starting a live battle now selects one background at random, passes it into the
battle screen, and keeps it stable throughout that battle. Returning to Team
Builder clears the selection so the next battle performs a fresh random pick.
The selected image is centered, covers the battlefield, and retains the
existing readability vignette.

**Agent Contributions:**

- `project-manager` — defined the battle-lifecycle boundary, coordinated the
  five roles, protected unrelated working-tree content, and maintained task
  records.
- `ui-developer` — implemented the explicit registry, client-event selection,
  stable BattleScreen presentation state, CSS cover treatment, and architecture
  documentation.
- `game-engine-developer` — confirmed that background randomness is cosmetic
  frontend state and requires no engine, seed, API, or contract change.
- `test-automator` — added deterministic selector and live lifecycle coverage,
  then validated the focused and integrated frontend behavior.
- `reviewer` — reviewed hydration safety, lifecycle stability, accessibility,
  image-loading cost, foreground readability, scope, and final evidence.

**Files Changed:**

- `web-ui/lib/battle/battleBackgrounds.ts`
- `web-ui/components/battle/BattleExperience.tsx`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/app/globals.css`
- `web-ui/tests/battle-backgrounds.test.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Completed.md`
- `docs/Codex/Current_Task.md`
- `web-ui/public/game-images/battle-scenes/backgrounds/*.png` — supplied and
  named by the project owner; consumed without image-content modification.

**Validation:**

- Focused background suite — 7 passed.
- Full frontend Vitest suite — 64 passed across six files.
- TypeScript type checking — passed.
- ESLint — passed.
- Production frontend build — passed; vinext emitted its informational
  route-classification note.
- Live frontend and backend were available on ports 3001 and 8001.
- Browser review started a live battle and confirmed BG03 was selected, its
  computed background used centered `cover`, and the selection stayed unchanged
  after a presentation-speed rerender.
- Browser review confirmed all three public image URLs loaded completely with
  their expected natural dimensions.
- Visual inspection confirmed figures, health bars, target controls, battle
  log, caption, and interface panels remained readable and usable.
- `git diff --check` passed.
- No Python engine, adapter, API model, contract, or test file changed.

**Implementation Decisions:**

- Random selection occurs in the Team Builder Start Battle client event rather
  than during render, preventing server/client hydration mismatch.
- Cosmetic background randomness is deliberately independent from the
  authoritative engine seed.
- Consecutive battles may legitimately select the same image.
- Only the selected image URL is referenced; the implementation does not
  preload all backgrounds.

**Unresolved Issues:**

- The supplied PNGs are approximately 2 MB each and have differing dimensions;
  browser `cover` cropping varies by viewport. Image optimization remains a
  separate asset-production task.
- The fixed `THE FALLEN CITADEL` caption may not describe every future
  background if the scene library expands.

**Recommended Follow-up:**

- Define an optimized production background format and responsive variants
  before adding a larger scene library.

---

## 2026-07-30 — UI-004: Raise 1v1 Battlefield Health Bars

**Summary:**

Raised the battlefield health/status panels only in the 1v1 duel layout to add
clearance above the enlarged hero figures. The duel offset changed from the
shared `top: -5px` position to `top: -20px`; 2v2 and 3v3 retain the original
shared offset.

**Agent Contributions:**

- `project-manager` — constrained the change to duel presentation, coordinated
  validation and documentation, and protected the existing dirty worktree.
- `ui-developer` — implemented the single duel-only CSS override and performed
  live visual and computed-style inspection.
- `game-engine-developer` — confirmed the existing `format-duel` marker is the
  correct boundary and that no formation, engine, API, or contract change was
  required.
- `test-automator` — reviewed the format-scoped selector and regression plan,
  and verified integrated frontend validation evidence.
- `reviewer` — independently reviewed the offset, 1v1 clearance, unchanged
  duo/trio geometry, accessibility, scope, and final evidence.

**Files Changed:**

- `web-ui/app/globals.css`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Completed.md`
- `docs/Codex/Current_Task.md`

**Validation:**

- Live computed styles: both 1v1 overheads resolved to `top: -20px`.
- Live computed styles: all four 2v2 overheads and all six 3v3 overheads
  remained `top: -5px`.
- Live 1v1 screenshot inspection confirmed improved clearance on both sides,
  readable health panels, and no battlefield-edge clipping.
- Figures, formation anchors, target controls, and health/status content were
  not changed.
- Full frontend Vitest suite — 64 passed across six files.
- TypeScript type checking — passed.
- ESLint — passed.
- Production frontend build — passed; vinext emitted its informational
  route-classification note.
- `git diff --check` passed.
- No Python, adapter, API, battle-contract, formation-registry, or test file
  changed.

**Unresolved Issues:**

- The adjustment was validated at the currently supported live desktop layout;
  future changes to duel figure scale should recheck this spacing.

**Recommended Follow-up:**

- No further action is required unless owner review requests a different duel
  clearance after hero figure artwork replaces placeholders.

---

## 2026-07-31 — UI-003: Investigate Stun and Scoff Action Restrictions

**Summary:**

Completed a five-role, documentation-only investigation of the original Python
and live web-integration paths for Shield Bash Stun and Shield Lash/Heroric
Charge Scoff. Current controlled real-skill scenarios did not reproduce the
reported action-legality failures: Stun skipped the restricted turn, and Scoff
automatically attacked its initiator for both player- and computer-controlled
targets. The study records the remaining architectural risks and an
implementation-ready engine-owned turn-directive design without marking the
reported defect fixed.

**Agent Contributions:**

- `project-manager` — enforced the no-fix boundary, coordinated all five roles,
  consolidated evidence, and maintained task records.
- `ui-developer` — traced live-provider, legal-action, interaction,
  presentation-queue, and final-snapshot reconciliation behavior.
- `game-engine-developer` — traced and reproduced legacy Game, Hero, skill,
  status-duration, forced-target, and adapter behavior using actual skills.
- `test-automator` — ran controlled player/computer scenarios, assessed current
  automated coverage, and designed the proposed regression matrix.
- `reviewer` — independently reproduced the public-adapter happy path and
  reviewed root-cause claims, architecture, scope, and unresolved semantics.

**Files Changed:**

- `docs/Codex/Analysis/UI_003_Action_Restriction_Integration_Study.md`
- `docs/Codex/Completed.md`
- `docs/Codex/Current_Task.md`

**Validation:**

- Focused adapter Stun/Scoff tests — 6 passed, 39 deselected.
- Controlled engine and adapter experiments used real Shield Bash, Shield Lash,
  and Heroric Charge skills for player- and computer-controlled targets; the
  expected automatic restrictions were observed.
- Full Python suite — 59 passed with one Starlette deprecation warning.
- Relevant frontend suites — 38 passed.
- Full frontend suite — 64 passed across six files.
- TypeScript type checking, ESLint, and the production web build — passed.
- Owner-controlled review-file SHA-256 was unchanged at
  `5c93e620ae0cd28ce0f48885bede782e94686d1ec6fe20d5c4bcc121725e78d3`.
- Task-scoped Markdown whitespace validation passed. Repository-wide
  `git diff --check` reports pre-existing trailing whitespace in the
  owner-controlled review file; it was preserved rather than edited.
- No production behavior was changed by UI-003.

**Unresolved Issues:**

- The owner's symptom is not reproducible on the current happy path; a precise
  current seed/runtime scenario is needed to identify whether stale processes,
  evasion/immunity, initiative timing, or transient presentation caused the
  observation.
- The adapter duplicates engine restriction decisions and the API lacks
  explicit turn-control semantics.
- Scoff source identity is not serialized, command validation lacks an
  independent control-boundary check, and frontend automatic-turn presentation
  is incomplete.
- Duration-one Stun has timing-sensitive legacy round-boundary behavior that
  requires owner confirmation before any implementation changes it.

**Recommended Follow-up:**

- After owner decisions on Stun duration, contract versioning, automatic-turn
  presentation, and no-legal-attack Scoff behavior, authorize a separate
  implementation task for an engine-owned turn directive, explicit contract
  control state, strict adapter validation, and end-to-end regressions.

---

## 2026-07-31 — UI-005: Authoritative Action-Restriction Integration

**Summary:**

Implemented the UI-003 study recommendations as a backward-compatible v1
integration. Python now produces a shared turn directive for player commands,
automatic actions, skipped turns, and battle completion. The legacy Game and
web adapter consume this authority, the adapter strictly rejects commands at
restricted boundaries, and snapshots expose explicit `turnControl` plus status
source identity. React gates all controls on that explicit boundary and
presents automatic and skipped turns from authoritative events without
interpreting gameplay statuses.

Shield Bash Stun and Shield Lash/Heroric Charge Scoff are covered through real
skill execution for player- and computer-controlled targets. Existing Stun
duration, Scoff targeting/fallback, combined-status precedence, seeded session
behavior, and the engine spelling `Heroric Charge` were preserved.

**Agent Contributions:**

- `project-manager` — defined the backward-compatible implementation
  assumptions, coordinated the five roles, resolved scope and precedence
  findings, maintained documentation, and managed final live validation.
- `ui-developer` — added typed turn-control semantics, authoritative
  interaction gating, transient actor/status reconciliation, skip feedback,
  and mock-provider parity.
- `game-engine-developer` — implemented `TurnDirective`, refactored Game and
  adapter consumption, added source serialization and strict validation, and
  preserved legacy combined-status and forced-action behavior.
- `test-automator` — added actual-skill backend integration and frontend
  control/presentation regressions and ran the complete automated gate.
- `reviewer` — independently identified and verified fixes for precedence,
  status consumption, forced-skill compatibility, source events, skip
  presentation, canonical IDs, deterministic test assertions, and scope.

**Files Changed:**

- `heroes/hero.py`
- `game/game.py`
- `battle_api/adapter.py`
- `tests/test_battle_adapter.py`
- `tests/test_action_restrictions_integration.py`
- `web-ui/lib/battle/types.ts`
- `web-ui/lib/battle/fixture.ts`
- `web-ui/lib/battle/usePresentationQueue.ts`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/tests/action-restrictions.test.tsx`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- Python compilation — passed for engine, adapter, and changed backend tests.
- Full Python suite — 75 passed; one existing Starlette deprecation warning.
- Focused restriction/dead-source backend suite — 11 passed.
- Full frontend Vitest suite — 68 passed across seven files.
- TypeScript type checking — passed.
- ESLint — passed.
- Production frontend build — passed; vinext emitted its informational
  route-classification note.
- Task-scoped `git diff --check` and new-file whitespace checks — passed.
- Independent reviewer — approved with no remaining blocker.
- Owner-controlled review-file SHA-256 remained
  `5c93e620ae0cd28ce0f48885bede782e94686d1ec6fe20d5c4bcc121725e78d3`.
- Restarted frontend on port 3001 and backend on port 8001; roster, battle
  creation, and frontend HTTP requests returned 200.
- Live 1v1 browser validation cast Shield Bash: the log showed Stun application,
  Nighthawk's restricted turn ending without a skill, and controls returning
  to Aegis.
- Live 1v1 browser validation then cast Shield Lash: after Stun expired,
  Nighthawk automatically used Sharp Blade against Aegis, Scoff was removed,
  and no player-control prompt appeared for the forced action.

**Implementation Decisions:**

- `turnControl` is an additive v1 field; no contract version was introduced.
- Existing Stun duration and combined-status precedence were not redesigned.
- Scoff retains the legacy off-cooldown attack selection, including its
  existing availability behavior and two-target fallback.
- React uses `turnControl` and published `legalActions`; it does not inspect
  status names to determine command ownership.
- Direct private-drain test assertions accept the selected AI skill's valid
  target shape instead of depending on module-global random history.

**Unresolved Issues:**

- Frontend and backend must be deployed together because the updated frontend
  requires the additive `turnControl` field.
- The process-local adapter still has the documented single-worker and
  persistence limitations.
- The existing Starlette test-client deprecation warning remains.

**Recommended Follow-up:**

- Have the project owner verify Shield Bash, Shield Lash, and Heroric Charge in
  the restarted live UI. Any requested change to Stun duration or Scoff's
  no-attack edge remains a separate game-design decision.

---

## 2026-07-31 — BUG-001: Make Evaded Attacks Suppress Harmful Target Effects

**Summary:**

Investigated the reported Shield Bash evade-plus-Stun behavior across the
engine, adapter, and web event path. A true engine evade already excluded its
target from the skill callback, so Shield Bash and the audited harmful-effect
skills did not mutate an evading target. The reproducible defect was instead a
false adapter event: any landed damage skill that left HP unchanged was
reported as `attackEvaded`. A zero-damage Shield Bash could therefore correctly
apply Stun while the UI incorrectly said that the attack was evaded.

The engine now records an authoritative outcome for every resolved target, and
the adapter uses that outcome rather than inferring evasion from HP. This fixes
the observed contradiction systematically for current and future skills,
including independent outcomes in multi-target attacks. Target-side skill
callbacks remain hit-gated.

The former name-specific miss handling for five mixed-effect attacks was
replaced by an optional independent-benefit callback. Crusader Strike, Shield
of Righteous, Heroric Charge, Cumbrous Axe, and Shield Lash now declare their
caster benefits explicitly, so those benefits remain independent of whether
the harmful target attack lands. Existing control-immunity behavior was
preserved.

**Agent Contributions:**

- `project-manager` — established the authoritative task, coordinated the
  five-role investigation, reconciled the reported symptom with engine and
  adapter evidence, and maintained the documentation workflow.
- `ui-developer` — traced the event-to-presentation path and confirmed that the
  frontend already renders the semantic events correctly, so no React change
  was required.
- `game-engine-developer` — audited the shared resolution paths, added
  authoritative per-target outcomes and the independent-benefit seam, migrated
  all five known mixed-effect attacks, and corrected independent buff source
  serialization.
- `test-automator` — added deterministic hit, evade, zero-damage, mixed-benefit,
  and multi-target regressions; exposed and retested the Shield Lash
  serialization edge; and ran the complete automated gate.
- `reviewer` — independently confirmed the actual root cause, audited harmful
  effect gating, identified the control-immunity compatibility requirement,
  and reviewed the systematic boundary and final evidence.

**Files Changed:**

- `skills/skill.py`
- `heroes/hero.py`
- `heroes/paladin.py`
- `heroes/warrior.py`
- `heroes/death_knight.py`
- `battle_api/adapter.py`
- `tests/test_evasion_effect_boundaries.py`
- `docs/GDD/Combat_System.md`
- `docs/GDD/Skill_System.md`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/Codex/Completed.md`
- `docs/Codex/Current_Task.md`

**Validation:**

- Deterministic regression coverage confirms that a landed Shield Bash applies
  Stun, a true evade applies neither damage nor Stun, and a landed zero-damage
  Shield Bash applies Stun without producing `attackEvaded`.
- All five registered mixed-effect attacks retain their independent caster
  benefit when their target evades.
- A real multi-target execution records and gates hit and evade outcomes
  independently.
- Control-immunity regressions preserve no-Scoff behavior plus the historical
  independent benefit and cooldown for Heroric Charge, Cumbrous Axe, and
  Shield Lash, including Shield Lash's existing resistance sequence.
- Full Python suite — 87 passed; one existing Starlette deprecation warning.
- Python compilation — passed.
- Full frontend Vitest suite — 68 passed.
- TypeScript type checking, ESLint, and the production frontend build — passed.
- The frontend required no production change for BUG-001.
- Restarted the backend on port 8001; its health endpoint and the existing
  frontend on port 3001 both returned HTTP 200.
- Task-scoped whitespace checks passed. Repository-wide `git diff --check`
  reports only pre-existing trailing whitespace in the owner-controlled human
  review file, which was preserved.
- Owner-controlled review-file SHA-256 remained
  `5c93e620ae0cd28ce0f48885bede782e94686d1ec6fe20d5c4bcc121725e78d3`.

**Unresolved Issues:**

- Shield Lash retains its legacy control-immunity behavior, including its
  existing independent-effect resolution sequence. Any balance or
  normalization change to that behavior requires a separate approved task.
- The existing Starlette test-client deprecation warning remains.

**Recommended Follow-up:**

- Add an explicit typed outcome model if future consumers require more detail
  than the current internal per-target outcome categories. No additional
  evade-specific skill patch is required.

---

## 2026-07-31 — OPS-001: Restore the Local Game Website and Verify the Live Battle Flow

**Summary:**

Restored the local website and battle API by starting the two documented
development services. Both ports had immediate connection refusals before
recovery, and both applications started normally without a code or
configuration change. The confirmed root cause was therefore stopped local
development processes, not an application regression.

The frontend is running at `http://localhost:3001/` and the Python adapter is
running at `http://localhost:8001`. The frontend development server listens on
the IPv6 localhost address (`::1`), while Uvicorn listens on
`127.0.0.1`; both documented `localhost` URLs work.

**Agent Contributions:**

- `project-manager` — coordinated recovery, protected the dirty worktree and
  owner-controlled files, kept diagnosis conditional on startup failure, and
  completed the documentation workflow.
- `ui-developer` — started `npm run dev`, inspected startup output, verified
  live-provider configuration and CORS, and completed the rendered Team Builder
  through battle-action browser flow. No frontend change was required.
- `game-engine-developer` — started the documented Uvicorn reload process and
  verified health, roster, 1v1 creation, legal command handling, revision
  advancement, and clean backend logs. No backend change was required.
- `test-automator` — independently repeated HTTP, roster, CORS, battle-create,
  and command-submission checks and confirmed the localhost IPv6 binding.
- `reviewer` — independently confirmed both listeners and HTTP endpoints,
  reviewed the live-flow evidence and repository status, verified owner-file
  protection, and approved completion with no blockers.

**Files Changed:**

- `docs/Codex/Completed.md`
- `docs/Codex/Current_Task.md` (assigned task reset to the standard placeholder)

No application, test, configuration, package, or asset file changed.

**Recovery Commands:**

- Backend from the repository root:
  `.venv/bin/uvicorn battle_api.app:app --reload --port 8001`
- Frontend from `web-ui/`: `npm run dev`

**Validation:**

- Pre-recovery frontend, health, and roster probes returned HTTP `000` with
  immediate connection refusal.
- Backend startup completed under the Uvicorn reload process with no exception.
- Frontend startup reported `http://localhost:3001/` and served the root with
  HTTP `200`.
- `GET /api/v1/health` — HTTP `200`, status `ok`, contract version `1.0`.
- `GET /api/v1/heroes` — HTTP `200` with exactly the eight approved heroes.
- CORS GET and OPTIONS checks — HTTP `200`, exact allowed origin
  `http://localhost:3001`, and the documented methods/headers.
- Direct live 1v1 creation — HTTP `200`, authoritative revision `0` with
  published legal actions.
- Direct published command — HTTP `200`, accepted, revision advanced from `0`
  to `1`, and the next actor exposed legal actions.
- Isolated browser smoke — Team Builder rendered all eight heroes; a live 1v1
  battle rendered; Holy Smite and its legal enemy target were selected and
  submitted; damage and turn events played; the screen reconciled to the next
  actionable player state with enabled skills.
- Instrumented browser repeat — no console errors, uncaught errors, unhandled
  promise rejections, or alert-state failures were captured.
- Backend request log contained no exception during the verified flow.
- Independent reviewer approved with no blockers.
- Owner-controlled `UI_Review_Human.md` SHA-256 remained
  `5c93e620ae0cd28ce0f48885bede782e94686d1ec6fe20d5c4bcc121725e78d3`.

**Unresolved Issues:**

- These are development processes and must be restarted after they stop or the
  host restarts.
- The frontend currently binds to IPv6 localhost, so
  `http://127.0.0.1:3001/` is not equivalent to the documented working
  `http://localhost:3001/` address.
- The adapter registry remains process-local and limited to one worker.

**Recommended Follow-up:**

- Continue using `http://localhost:3001/` for the website and keep both
  documented development commands running during local testing. No repository
  implementation follow-up is required for OPS-001.

---

## 2026-07-31 — UI-006: Refine Battlefield Layout, Python-Authored Battle Logs, Hero Identity, and Skill Cards

**Summary:**

Implemented all seven owner-approved corrections from
`battle_31_07_2026-01`. Duel, duo, and trio formation anchors now place hero
figures lower on the arena floor. Battle Log typography is larger, and the log
now presents ordered, ANSI-sanitized lines emitted by Python through
`display_battle_info()` and `display_status_updates()` without parsing prose
for state. Typed semantic events continue to drive animation and snapshot
reconciliation; covered generic copies are hidden to prevent duplicate lines.

Battle side cards now show faculty plus specialization. Non-summoned battle
names are chosen from the authoritative `HeroGenerator` faculty pools across
both teams, remain unique until the faculty pool is exhausted, reproduce under
the session seed, and do not change stable definition or combatant IDs. Name
selection derives from and restores the seeded stream before hero construction
so existing stat and combat rolls are not shifted.

Skill cards now fill the command-deck height with square artwork and an
intentional decorative lower treatment. Player Team selectors show
`Faculty - Specialization` while preserving stable definition IDs; specified
Enemy Team selectors retain their existing catalogue-name presentation.

**Agent Contributions:**

- `project-manager` — completed the required documentation startup, protected
  the owner-controlled review inputs and existing worktree changes, coordinated
  all five roles, reconciled the faculty-pool overflow result, maintained the
  authoritative documentation, and closed the task workflow.
- `ui-developer` — implemented shared formation anchors, readable Battle Log
  styling, complete profession labels, full-height skill cards with square
  artwork, player-slot labels, typed presentation-log handling, and live
  1v1/2v2/3v3 browser validation at the annotated viewport.
- `game-engine-developer` — added ordered presentation-log capture, sanitized
  additive adapter events, duplicate-copy visibility metadata, deterministic
  faculty-pool runtime naming, stable-ID preservation, and explicit
  faculty-wide uniqueness bookkeeping.
- `test-automator` — added backend and frontend UI-006 regressions, updated
  invalidated presentation assertions, made affected control-immunity tests
  deterministic, and added the public-adapter real-round transition regression
  requested during review.
- `reviewer` — independently audited Python authority, typed state/event
  reconciliation, identity and RNG boundaries, queue/skip behavior,
  accessibility, responsive layout, tests, live evidence, and owner-file
  hashes; identified the missing integrated round-transition proof and approved
  the corrected result with no blockers.

**Files Changed:**

- `game/game.py`
- `battle_api/adapter.py`
- `web-ui/app/globals.css`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/components/battle/HeroCard.tsx`
- `web-ui/components/battle/SkillCard.tsx`
- `web-ui/components/battle/TeamBuilder.tsx`
- `web-ui/lib/battle/formations.ts`
- `web-ui/lib/battle/types.ts`
- `web-ui/lib/battle/usePresentationQueue.ts`
- `tests/test_battle_adapter.py`
- `tests/test_evasion_effect_boundaries.py`
- `tests/test_ui006_identity_and_logs.py`
- `web-ui/tests/battle-screen.test.tsx`
- `web-ui/tests/components.test.tsx`
- `web-ui/tests/stage-two-automation.test.tsx`
- `web-ui/tests/ui-006-refinements.test.tsx`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Screen_Flow.md`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Completed.md`
- `docs/Codex/Current_Task.md` (assigned task reset to the standard placeholder)

**Validation:**

- Full Python suite — 96 passed; one existing Starlette deprecation warning.
- UI-006 backend suite — 9 passed.
- The integrated public-adapter round-transition regression submitted real
  commands through Round 2 and verified sanitized ordered `statusUpdate` prose,
  unique event sequences, retained typed mutations, hidden duplicate copies,
  and no duplicate status lines.
- Full frontend Vitest suite — 74 passed.
- UI-006 frontend suite — 6 passed.
- TypeScript type checking, ESLint, and the production frontend build — passed.
- Python compilation and task-scoped whitespace checks — passed.
- Live 1v1 at 1468×799 submitted a Python-authorized Holy Smite command; the
  ordered engine prose contained no ANSI sequences or raw IDs, typed state
  reconciled, Battle Log text computed to 11px, skill cards filled the 179px
  skills region, artwork was 44×44, and no console or unhandled errors appeared.
- A second live 1v1 used Shadow Evasion and reached Round 2 with ordered
  cooldown and status-duration lines from Python and no browser errors.
- Live 2v2 confirmed faculty-wide naming: four Priests consumed all three
  unique Priest names before the fourth valid overflow repeat.
- Live 3v3 confirmed six distinct figure rectangles with no overlap, grounded
  formation anchors, 11px Battle Log text, complete profession labels, and
  full-height square-artwork skill cards.
- Independent review reran the UI-006 backend suite (9 passed), frontend suite
  (6 passed), and annotated-viewport browser inspection; verdict approved with
  no blockers.
- Repository-wide `git diff --check` reports only the pre-existing trailing
  whitespace in the owner-controlled human review file, which was not edited.
- Owner-controlled SHA-256 baselines remained unchanged:
  `UI_Review_Human.md` `49a1ba65efa2846a255cb9cd4a13fe805bf34d4e4dbef9a87edfa8e577697e20`,
  screenshot `0e180499bf950232dafaa1ea0eb91b0b2efd7c1a5cacdd874b8585c076562378`,
  and Keynote `affce7c7fd3c2eaf333c8e2d4017e38276ce456d5b28d12fcdcfccd7a86c89ee`.

**Unresolved Issues:**

- Duplicate semantic-log suppression currently applies to a fixed action-wide
  event set whenever Python emitted presentation prose, rather than correlating
  each prose line to one semantic event. The approved roster, automated tests,
  and live flows have complete prose coverage, so this is non-blocking future
  hardening rather than a UI-006 defect.
- The process-local adapter's documented single-worker and persistence limits
  remain.
- The existing Starlette test-client deprecation warning remains.

**Recommended Follow-up:**

- If future skills emit only partial presentation prose for a multi-effect
  action, add explicit prose-to-semantic-event correlation metadata before
  expanding the suppression set. No additional UI-006 implementation is
  required.

---

## 2026-07-31 — Update the Agent Cooperation Rule to Proportional Assignment

**Summary:**

Replaced the mandatory participation rule with a proportional agent-selection
workflow. The project manager now assesses every task's type, affected systems,
complexity, risk, and validation needs before assigning one or more relevant
configured agents. Agent breadth increases with task complexity.

Official tasks assigned through `docs/Codex/Current_Task.md` still normally use
all five agents, with bug fixes strongly defaulting to all five. A narrower
official assignment is permitted only when the project manager records why
each omitted role is unnecessary. Non-participating agents no longer perform
artificial no-change assessments merely to satisfy a participation count.

**Agent Selection and Contributions:**

- Complexity/risk assessment — documentation-governance change with no
  application, engine, API, frontend, or test behavior impact. Cross-document
  consistency was the primary risk.
- `project-manager` — selected the proportional team, located every active
  mandatory-five rule, updated the authoritative workflow documents and task
  template, preserved historical records, and validated the final wording.
- `reviewer` — independently checked the five scoped workflow documents,
  identified two completion clauses that still implied mandatory reviewer
  participation, and approved the corrected policy with no blockers.
- `ui-developer` — not selected because no frontend behavior or web UI
  documentation changed.
- `game-engine-developer` — not selected because no engine, adapter, API, or
  contract behavior changed.
- `test-automator` — not selected because this was a Markdown-only policy
  update with no executable behavior; targeted consistency and Markdown checks
  were proportionate validation.

**Files Changed:**

- `docs/README.md`
- `docs/Codex/Project_Rules.md`
- `docs/Codex/Agent_Roles.md`
- `docs/Codex/Document_Planner_Rules.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- Searched active workflow documents for contradictory mandatory-five,
  all-five-assignment, artificial no-change, and unconditional-reviewer rules;
  no contradiction remains.
- Task-scoped `git diff --check` — passed.
- Independent reviewer re-read all five scoped workflow documents after the
  correction and approved the result with no blockers.
- Historical completion and UI-review records were preserved rather than
  rewritten to reflect a policy that did not apply when those tasks ran.
- Owner-controlled review inputs remained unchanged at their confirmed
  SHA-256 baselines: `49a1ba65...`, `0e180499...`, and `affce7c7...`.

**Unresolved Issues:**

- None for this policy update. Future project managers must exercise judgment
  consistently when classifying task complexity and documenting narrower
  official-task assignments.

**Recommended Follow-up:**

- Apply this proportional selection step at the beginning of every new task.
  Continue to default official bug-fix tasks to all five roles unless a clearly
  documented scope and risk assessment justifies fewer.

---

## 2026-08-01 — Apply the Paladin Protection Figure in Live Battles

**Summary:**

Registered the owner-provided Paladin Protection figure against the stable
`hero.paladin.protection` definition. The real artwork now appears for Paladin
Protection combatants in live battles. Friendly-side artwork preserves its
original orientation, while enemy-side artwork is horizontally mirrored.

The mirror transform is restricted to requested battlefield image pixels. It
does not transform formation movement, overhead health/status UI, labels,
auras, target controls, side cards, portraits, or thumbnails. Final figure art
uses contained, bottom-aligned presentation without the placeholder silhouette
clip, and missing assets continue to use the established fallback behavior.

Initial live validation exposed a Vinext optimizer HTTP 400 that replaced both
figures with initials. Repository-native `/game-images/` sources now bypass the
optimizer and use their direct public URL; other image paths retain their
existing behavior, and genuine load failures still fall back safely.

**Agent Selection and Contributions:**

- Complexity/risk assessment — focused frontend asset registration and visual
  orientation behavior with a runtime loading risk; no engine or API contract
  change.
- `project-manager` — inspected the supplied asset and current registry,
  assigned frontend implementation and test ownership, coordinated resolution
  of the live optimizer failure, and updated authoritative documentation.
- `ui-developer` — registered the definition-ID asset, added final-art
  containment and enemy-only mirroring, and implemented direct static loading
  for repository-native game images.
- `test-automator` — added asset/rendering regressions, ran the full frontend
  gates, and completed live friendly-versus-enemy Paladin validation with DOM,
  computed-style, resource, and browser-error evidence.
- `game-engine-developer` — not selected because hero identity, game rules,
  adapter output, and API contracts were unchanged.
- `reviewer` — not selected because this narrow non-official frontend task had
  focused automated coverage plus successful live validation; an additional
  independent review was not proportionate to its residual risk.

**Files Changed:**

- `web-ui/lib/battle/assets.ts`
- `web-ui/components/battle/AssetImage.tsx`
- `web-ui/app/globals.css`
- `web-ui/tests/paladin-protection-figure.test.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Completed.md`

The source image at
`web-ui/public/game-images/heroes/Paladin-Protection/figures/Paladin_Protection.png`
was supplied by the project owner and already present in repository history.

**Validation:**

- Focused Paladin figure tests — 2 passed.
- Full frontend Vitest suite — 76 passed across 9 files.
- TypeScript type checking, ESLint, production build, and task-scoped
  `git diff --check` — passed.
- Live Python-backed 1v1 used Paladin Protection on both sides. Friendly Bors
  and enemy Percival both rendered decoded image elements using the direct
  `/game-images/heroes/Paladin-Protection/figures/Paladin_Protection.png` URL.
- Direct asset request — HTTP 200, `image/png`, 2,926,130 bytes; no optimizer
  route or fallback artwork was used.
- Friendly computed transform — `none`; enemy computed transform —
  `matrix(-1, 0, 0, 1, 0, 0)`.
- Overhead panels, figure labels, and target buttons remained untransformed;
  both HP panels rendered correctly.
- No console, runtime, network, API, or asset-loading errors were recorded.
- The live screenshot command timed out, but DOM, decoded-image, computed-style,
  resource-timing, direct-fetch, and semantic evidence all completed
  successfully. The isolated browser task space closed cleanly.

**Unresolved Issues:**

- None for the requested Paladin Protection figure integration.

**Recommended Follow-up:**

- Register future final battlefield figures by stable definition ID under the
  same `/game-images/` convention so they receive consistent containment,
  fallback, and enemy-orientation behavior.

---

## 2026-08-01 — Apply Five Supplied Final Hero Figures in Live Battles

**Summary:**

Extended the final battlefield-figure registry to use the owner-supplied art
for Paladin Protection, Paladin Retribution, Priest Comprehensiveness, Warrior
Defence, and Warrior Weapon Master. Each mapping uses the stable hero
definition ID, not a runtime display name. All final images use direct public
`/game-images/` URLs, original orientation on the player side, and enemy-only
horizontal mirroring limited to artwork pixels.

**Agent Selection and Contributions:**

- Complexity/risk assessment — focused frontend asset-registration expansion
  with repeated live rendering and asset-path validation; no engine, API, or
  game-rule change.
- `project-manager` — inspected all supplied image paths, identified the
  trailing-space Paladin Protection folder, preserved owner files, assigned the
  focused UI and QA work, and updated the authoritative documentation.
- `ui-developer` — registered all five stable definition IDs with their exact
  direct figure URLs, retained existing direct-static loading, and preserved
  enemy-only mirror behavior.
- `test-automator` — expanded deterministic asset/rendering regressions and
  completed five live configured 1v1 browser validations covering each player
  and enemy figure.
- `game-engine-developer` and `reviewer` — not selected because this narrow
  presentation-only asset task changed no authoritative state, contract, or
  higher-risk cross-system behavior.

**Files Changed:**

- `web-ui/lib/battle/assets.ts`
- `web-ui/tests/paladin-protection-figure.test.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused final-figure tests — 12 passed.
- Full frontend Vitest suite — 86 passed across 9 files.
- TypeScript type checking, ESLint, production build, and task-scoped
  `git diff --check` — passed.
- Five live 1v1 browser runs used each final figure as both player and specified
  enemy: Paladin Protection, Paladin Retribution, Priest Comprehensiveness,
  Warrior Defence, and Warrior Weapon Master.
- Every side rendered a complete image element from its expected direct
  `/game-images/.../figures/*.png` URL; no fallback artwork or optimizer route
  appeared.
- Friendly artwork computed to `transform: none`; enemy artwork computed to
  `matrix(-1, 0, 0, 1, 0, 0)`. Labels, overhead panels, and target controls
  remained untransformed.
- No console, runtime, log, or network errors appeared. The browser task space
  closed cleanly.

**Unresolved Issues:**

- The owner-supplied Paladin Protection directory is currently named
  `Paladin-Protection ` with a trailing space. Its working public URL encodes
  this as `Paladin-Protection%20`; the files were deliberately not renamed.

**Recommended Follow-up:**

- If the owner approves an asset-folder normalization, move Paladin Protection
  back to `Paladin-Protection/` in one dedicated asset-maintenance task and
  update the registry URL. No runtime issue exists while the encoded path is
  retained.

---

## 2026-08-01 — Normalize the Paladin Protection Asset Folder and Figure URL

**Summary:**

At the owner's request, renamed the supplied Paladin Protection asset directory
from `Paladin-Protection ` to `Paladin-Protection`, removing its trailing
space. The figure registry now uses the clean direct public URL:
`/game-images/heroes/Paladin-Protection/figures/Paladin_Protection.png`.

All source-directory contents were preserved, including the final PNG and the
existing `.gitkeep` and `.DS_Store` files. Friendly and enemy figure behavior
is unchanged: player artwork remains original and enemy artwork is mirrored.

**Agent Selection and Contributions:**

- Complexity/risk assessment — narrow owner-authorized filesystem rename plus
  frontend path remap, with asset-load regression risk but no engine or API
  impact.
- `project-manager` — confirmed the source/target paths before the rename,
  ensured the target was absent, coordinated exact-path validation, and updated
  authoritative documentation.
- `ui-developer` — performed the precise directory rename, remapped the stable
  Paladin Protection definition URL, and verified static asset loading and the
  frontend build.
- `test-automator` — updated exact-path regression coverage and confirmed the
  clean URL in focused tests and a live player-versus-enemy battle.
- `game-engine-developer` and `reviewer` — not selected because no game rule,
  adapter/API contract, or broader cross-system behavior changed.

**Files Changed:**

- `web-ui/public/game-images/heroes/Paladin-Protection/`
- `web-ui/lib/battle/assets.ts`
- `web-ui/tests/paladin-protection-figure.test.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused final-figure suite — 12 passed.
- Full frontend suite — 86 passed on isolated rerun. An earlier concurrent run
  had one unrelated Stage Two timing failure before an isolated rerun passed;
  no figure-path regression was found.
- TypeScript type checking, ESLint, production build, and task-scoped
  `git diff --check` — passed.
- Live configured 1v1 used Paladin Protection on both player and specified
  enemy sides. Both complete images used the exact clean direct URL without a
  fallback or optimizer route.
- Friendly computed transform — `none`; enemy computed transform —
  `matrix(-1, 0, 0, 1, 0, 0)`. Labels, overhead UI, and target controls were
  unchanged, and no browser console, runtime, or log errors occurred.

**Unresolved Issues:**

- None for the folder normalization or figure remap.

**Recommended Follow-up:**

- Use the normalized `Paladin-Protection/` convention for future related
  portrait, skill, and status assets.

---

## 2026-08-01 — Add Root `make dev` Local Development Launcher

**Summary:**

Added a root `Makefile` so `make dev` starts the existing Python adapter on
port 8001 and web client on port 3001 together. The recipe retains separate
`make backend` and `make frontend` targets for focused local work and traps
Ctrl-C/termination to stop the two launched child processes.

**Agent Selection and Contributions:**

- Complexity/risk assessment — small local-development tooling change with
  process-lifecycle and port-availability risk, but no game, API, or frontend
  behavior change.
- `project-manager` — confirmed the previous root launcher was absent, added
  the focused Make targets, documented the supported command, and preserved
  existing port assignments.
- `test-automator` — selected to validate the combined process launcher,
  frontend/backend reachability, and shutdown behavior.
- `ui-developer`, `game-engine-developer`, and `reviewer` — not selected
  because no UI, game/API contract, or high-risk cross-system change was made.

**Files Changed:**

- `Makefile`
- `docs/web-ui/PYTHON_ADAPTER_API.md`
- `docs/Codex/Completed.md`

**Validation:**

- `make -n dev`, `make -n backend`, and `make -n frontend` produced the
  expected adapter and frontend commands.
- With ports 3001 and 8001 free, `make dev` started the Uvicorn reloader and
  frontend development server successfully.
- `GET http://127.0.0.1:8001/api/v1/health` — HTTP 200.
- `GET http://127.0.0.1:3001/` — HTTP 200.
- One controlled Ctrl-C stopped the Makefile session with exit 130; neither
  port remained listening afterward, so no child-process or reloader listener
  leak was observed.
- Task-scoped `git diff --check` — passed.

**Unresolved Issues:**

- None known; the launcher requires the existing Python virtual environment and
  frontend dependencies to be installed.

---

## 2026-09-09 — UI-025: Fourth Skill Placeholder and Paladin Golden Healing Beam

**Summary:**

Active combatants with fewer than four real skills now receive only the needed
number of professional, muted display slots. The slot states “No Fourth Skill,”
explains that no additional skill is available, and shows `N/A`; it is an
`article`, not a `SkillState` or interactive control. Real skills remain in
their original order, previously established passive skills remain at the far
right, and future heroes with four or more real skills are not truncated.

`healingApplied` events now render a target-anchored, rich-gold descending beam
only when the authoritative source combatant has faculty `Paladin`. The
existing Priest soft-gold target treatment and caster runes, together with the
generic green healing treatment, remain separate and unchanged. The beam is
inside the shared figure footprint, so it inherits the established responsive
formation placement and scale rules. A reduced-motion static beam/flare state
is supplied.

**Files Changed:**

- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/components/battle/SkillCard.tsx`
- `web-ui/app/globals.css`
- `web-ui/tests/components.test.tsx`
- `web-ui/tests/battle-screen.test.tsx`
- `web-ui/tests/ui-007-regressions.test.tsx`
- `docs/Codex/Completed.md`

**Validation:**

- `cd web-ui && npm test -- --run tests/components.test.tsx tests/battle-screen.test.tsx tests/ui-007-regressions.test.tsx` — passed: 82 tests across 3 files.
- `cd web-ui && npm run typecheck` — passed.
- UI regression coverage verifies display-only/no-focus placeholder behavior,
  unchanged real-skill command submission, non-truncation beyond four real
  skills, authoritative Paladin source classification, Priest separation, and
  Paladin target anchoring for 1v1, 2v2, and 3v3 fixtures.
- Live Ego browser checks at 1920×1080 verified a Paladin Holy battle with its
  three real skills plus the display-only fourth slot; executing Purify Healing
  produced an `effect-paladin-healing` attached to the healed Paladin target.
- Live debug 2v2 and 3v3 runs retained the existing `duo`/`trio` formation
  layouts, rendered four skill-deck children including the placeholder, and
  showed four/six battlefield figures respectively. A 1366×768 check retained
  the four-card deck without horizontal overflow.

**Unresolved Issues:**

- None known within UI-025 scope.

---

## 2026-09-11 — AI-001: Structured Battle Strategies for Four Core Heroes

**Summary:**

Rogue Comprehensiveness, Mage Comprehensiveness, Priest Comprehensiveness, and
Priest Discipline now use the documented Part A / Part B / Part C strategy
pattern: bounded engine-authoritative snapshots, ordered explainable choices,
and the existing skill/target handoff. The work only changes computer strategy
selection; it does not alter skill formulas, statuses, target contracts,
player flow, APIs, or UI.

Mage and Discipline only select their two-target skills when an exact, distinct
living pair exists. Priest Comprehensiveness does not spend Binding Heal on a
full-health team. The adapter also no longer eagerly evaluates its random
fallback when the strategy already provided a valid action.

**Required role dispatch and contributions:**

- **project-manager:** sequenced the study-first gate, ownership, test, and
  review handoffs; assessed the work as moderate-to-high risk.
- **game-engine-developer:** studied the live hero/adapter paths and implemented
  the four structured strategies plus the minimal lazy adapter-fallback fix.
- **test-automator:** added the deterministic AI-001 suite covering direct
  decisions, seeded adapter turns, 1v1/2v2/3v3 legality, cooldown/dead-target
  guards, stacks/refresh boundaries, flexible/multi-target cardinality, and
  no-random-repair proof.
- **reviewer:** independently identified and then verified resolution of the
  multi-target, full-HP-heal, and test-harness blockers; final review approved.
- **ui-developer:** intentionally omitted because no client change was
  authorised or required.

**Files Changed:**

- `heroes/rogue.py`
- `heroes/mage.py`
- `heroes/priest.py`
- `battle_api/adapter.py`
- `tests/test_ai001_core_strategies.py`
- `docs/Codex/Analysis/2026-09-11_AI-001_Four_Core_Hero_Strategy_Study.md`
- `docs/Technical/Battle_Strategy_Template.md`
- `docs/Technical/Architecture.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- `.venv/bin/pytest -q tests/test_ai001_core_strategies.py` — passed: 35 tests.
- `.venv/bin/python -m py_compile heroes/rogue.py heroes/mage.py heroes/priest.py battle_api/adapter.py` — passed.
- `git diff --check` — passed.
- Broader selected strategy/adapter/formation regression run — 160 passed;
  one unrelated existing Warrior Defence expectation failed because it requests
  `Shield Lash`, which the current runtime hero does not expose. This was not
  modified for AI-001.

**Known Follow-up:**

- Mage tactical deprioritization of `Anti Magic Shield` follows current status
  intent but is not a mechanics change; revisit only if a future engine audit
  changes how that status is enforced.

---

## 2026-09-11 — COMBAT-008: Battle-Size Round Limits and Timeout Result Hierarchy

**Summary:**

The live adapter now gives each validated battle size an engine-owned maximum
of completed rounds: 1v1 9, 2v2 13, and 3v3 15. The last permitted round
finishes before the battle ends. Elimination remains decisive at that boundary;
otherwise the backend selects the timeout winner by living-hero count and then
by exact average living-hero HP percentage. Exact equality is a draw.

New timeout results use the existing `victory` or `draw` outcome contract;
friendly timeout victories can therefore progress stage/Arena PvE normally,
while enemy victories and draws remain retryable. The UI continues to display
the authoritative result and retains a display-only legacy `roundLimit` branch
for older serialized payloads.

**Files Changed:**

- `game/game.py`
- `battle_api/adapter.py`
- `tests/test_battle_round_limits.py`
- `tests/test_battle_adapter.py`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/lib/battle/types.ts`
- `web-ui/tests/ui-017-stage-and-structured-config.test.tsx`
- `docs/GDD/Combat_System.md`
- `docs/GDD/Game_Design_Document.md`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`
- `docs/web-ui/Screen_Flow.md`
- `docs/Technical/Player_Data_and_Save_System.md`
- `docs/Codex/Completed.md`

**Validation:**

- `.venv/bin/pytest -q tests/test_battle_round_limits.py tests/test_battle_adapter.py` — passed: 81 tests.
- `.venv/bin/pytest -q tests/test_ui020_progression.py tests/test_ui023_arena.py` — passed: 21 tests; the existing stage/Arena API gates retain friendly-victory-only progression.
- `cd web-ui && npm test -- --run tests/ui-017-stage-and-structured-config.test.tsx` — passed: 8 tests.
- `cd web-ui && npm test -- --run tests/ui-017-stage-and-structured-config.test.tsx tests/ui-020-progression.test.tsx tests/ui-023-arena-debug.test.tsx` — passed: 27 tests; completion routing preserves advance only for the authoritative friendly victory.
- `cd web-ui && npm run typecheck` — passed.
- `git diff --check` — passed.
- Local Ego inspection at 1613×838 loaded the Debug Team Builder without a
  Battle Screen layout regression. The isolated browser selection control did
  not accept the scripted hero assignment, so forced-timeout presentation was
  validated through deterministic adapter/progression/UI tests rather than a
  manually played live timeout.

**Unresolved Issues:**

- A manual live timeout walkthrough for each battle size remains desirable
  before release; no correctness failure was found in the deterministic
  engine, API, progression, or UI validation above.

---

## 2026-09-12 — AUDIO-001: Pre-Alpha Centralised Procedural Sound Effects

**Summary:**

The web client now has one typed, browser-safe audio boundary using
`jsfxr@1.4.1`. The initial catalogue is `ui.click`, `ui.hover`,
`battle.event`, `battle.skill`, `battle.damage`, `battle.evade`,
`battle.buff`, `battle.debuff`, and `battle.defeated`. Definitions own each
ID's category, volume, cooldown, and replaceable `jsfxr`, file, or layered
provider shape; Battle/UI callers use only stable sound IDs.

Battle audio enters exclusively at the ordered active-event step of
`usePresentationQueue`, never from snapshots, raw provider responses, or log
rendering. `battleStarted` maps to `battle.event`; a lunge `characterMoved`,
`damageApplied`, `attackEvaded`, and `characterDefeated` map respectively to
skill, damage, evade, and defeated cues. `statusApplied` produces buff/debuff
audio only from its authoritative `statusPresentation`; neutral and unknown
statuses remain silent. Sequence-and-event-ID occurrence keys preserve each
adjacent ordered event without replaying historical load data.

The Battle Screen limits click/hover/focus sound to explicitly marked normal
controls: skills, legal targets, speed/auto/command controls, header tools,
mock controls, completion and resign confirmation controls. Hover is
entry-based and centrally cooled down; native click is the single activation
cue for pointer and keyboard interaction. Audio unlock/load/play failures are
quiet and cannot block input or presentation.

**Role contributions:**

- **project-manager:** read all role definitions, protected the frontend-only
  scope and pre-existing dirty files, sequenced the service/queue/test/review
  gates, and consolidated completion evidence.
- **ui-developer:** implemented the `lib/audio` service/config boundary,
  Battle Screen and ordered-queue integration, scoped keyboard/pointer cues,
  and architecture/style guidance. Its final reporting turn was interrupted
  after its implementation was present; the resulting code was independently
  validated and reviewed.
- **test-automator:** added the deterministic manager, mapping, interaction,
  and queue-boundary coverage, including file-provider shape, SSR/lazy/failure
  safety, adjacent events, load silence, hover dedupe, and Enter/Space
  single-cue activation.
- **reviewer:** independently identified and verified fixes for the initial
  `battleStarted` test mismatch and potential keyboard double-click cue;
  confirmed final queue-only, SSR, scope, and direct-import boundaries.
- **game-engine-developer:** intentionally omitted because the approved work
  consumes the published frontend event stream and makes no engine, adapter,
  API, or event-contract change.

**Files Changed:**

- `web-ui/package.json`, `web-ui/package-lock.json`
- `web-ui/lib/audio/jsfxr.d.ts`
- `web-ui/lib/audio/soundDefinitions.ts`
- `web-ui/lib/audio/AudioManager.ts`
- `web-ui/lib/audio/battleAudio.ts`
- `web-ui/lib/battle/usePresentationQueue.ts`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/components/battle/SkillCard.tsx`
- `web-ui/tests/audio-manager.test.ts`
- `web-ui/tests/battle-audio.test.ts`
- `web-ui/tests/battle-audio-interactions.test.tsx`
- `web-ui/tests/presentation-audio-boundary.test.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- `cd web-ui && npm test -- --run tests/audio-manager.test.ts tests/battle-audio.test.ts tests/battle-audio-interactions.test.tsx tests/presentation-audio-boundary.test.tsx` — passed: 21 tests across 4 files.
- `cd web-ui && npm run typecheck` — passed.
- `cd web-ui && npm run lint` — passed with 0 errors and one pre-existing
  unused-parameter warning in `tests/battle-transparency-preview.test.tsx`.
- `cd web-ui && npm run build` — passed. Vinext reported its existing
  informational dynamic-route-classification notice only.
- `git diff --check` — passed.
- Installed-package runtime inspection confirmed `jsfxr@1.4.1` exposes
  `sfxr.generate` and `sfxr.play`, matching the lazy boundary.
- Ego browser at 1613x838 loaded `/debug` after the normal local dev startup
  without initial-page audio interaction or browser errors. The isolated
  browser's scripted Team Builder hero-assignment control did not persist its
  click, so a manual 1v1/2v2/3v3 audible walkthrough could not be completed
  in that environment; queue and interaction behavior is covered by the
  deterministic frontend suite instead.

**Browser limitations / follow-up:**

- Browser autoplay policy can suppress the first cue until a trusted
  interaction (or sticky `navigator.userActivation`) is available. Unsupported
  audio and provider failures intentionally remain silent.
- Real-device listening checks across 1v1, 2v2, and 3v3 are still recommended
  before replacing these restrained pre-alpha procedural placeholders with
  final assets.
- The owner-controlled `docs/web-ui/screenshots_debug/UI_Review_Human.md` was
  already modified before AUDIO-001 and was deliberately left untouched.

---

## 2026-09-14 — AUDIO-002: Shared UI Sound Feedback Across Player-Facing Scenes

**Summary:**

All player-facing routes now share one client-only application-root
`UiAudioBoundary`. It reuses the AUDIO-001 singleton `AudioManager` and its
existing `ui.hover` / `ui.click` IDs—there are no new presets, managers, or
browser-global listeners. Enabled native buttons, links, form controls, and
their associated labels are eligible by semantic convention; accessible custom
controls use `data-audio-feedback="interactive"`. Disabled, `aria-disabled`,
hidden, inert, decorative, inactive, and noninteractive content is silent.

The boundary covers the current Startup save flow; Stage Map title/debug routes
and enabled hotspots; standard, structured, and Arena Team Builder controls;
Arena hub/squad/run/confirmation/completion controls; Battle UI controls;
Debug setup; and the Asset Registry return link. Inactive Stage Map artwork,
fixed/random display cards, locked controls, static progress and registry
content remain silent. Seed field pointer/focus/click feedback is eligible;
typing and value changes produce no additional audio.

Battle Screen no longer owns a second UI capture path, so it emits one UI cue
per ordinary interaction through the shared boundary. Its `battle.event`,
`battle.skill`, `battle.damage`, `battle.evade`, `battle.buff`,
`battle.debuff`, and `battle.defeated` sounds remain solely driven by the
ordered active-event step in `usePresentationQueue`.

**Role contributions:**

- **project-manager:** inventoried the actual control surfaces, sequenced the
  shared-boundary and test/review gates, protected pre-existing dirty owner
  files, and documented the intentional engine-role omission.
- **ui-developer:** created the reusable `useUiAudioFeedback` hook and
  `UiAudioBoundary`, mounted it once in the App Router layout, separated generic
  UI feedback from queue-only battle semantics, added label/control and touch
  deduplication, and updated architecture/style guidance.
- **test-automator:** added boundary, touch, and real route-family coverage for
  Startup, Stage Map, Team Builder, Arena Run, Battle, Debug, and Asset
  Registry while preserving actions and AUDIO-001 queue regressions.
- **reviewer:** identified the missing real-component route tests and a touch
  hover-plus-click risk; both were fixed and independently re-reviewed as
  approved.
- **game-engine-developer:** intentionally omitted because the task consumes
  existing frontend UI events and makes no engine/API/contract change.

**Files Changed:**

- `web-ui/components/audio/UiAudioBoundary.tsx`
- `web-ui/lib/audio/uiAudio.ts`
- `web-ui/app/layout.tsx`
- `web-ui/lib/audio/battleAudio.ts`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/tests/ui-audio-boundary.test.tsx`
- `web-ui/tests/ui-011-startup-routes.test.tsx`
- `web-ui/tests/ui-012-stage-selection.test.tsx`
- `web-ui/tests/ui-023-arena-debug.test.tsx`
- `web-ui/tests/battle-audio-interactions.test.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- Focused shared-boundary, AUDIO-001, Battle, and Stage Map run — passed:
  37 tests across 6 files.
- Independent reviewer focused route/audio regression run — passed: 52 tests
  across 8 files, including Startup, Stage Map, Team Builder, Arena Run,
  Battle, Debug, and Asset Registry coverage.
- `cd web-ui && npm run typecheck` — passed.
- `cd web-ui && npm run lint` — 0 errors; one pre-existing unused-parameter
  warning in `tests/battle-transparency-preview.test.tsx`.
- `cd web-ui && npm run build` — passed; Vinext printed only its existing
  informational dynamic-route-classification notice.
- `git diff --check` — passed.
- Ego browser at 1613x838 confirmed one shared boundary on `/`, `/stages`,
  `/debug`, and `/assets`. A normal Startup click opened its dialog and loaded
  jsfxr lazily, without initial-page autoplay or a browser error.

**Known limitations / follow-up:**

- Automated and local-browser checks do not prove perceived loudness or each
  device's autoplay policy. A real-device listening walkthrough through all
  route families and live 1v1/2v2/3v3 battles remains advisable.
- The owner-controlled `docs/web-ui/screenshots_debug/UI_Review_Human.md` and
  unrelated owner study file were already dirty before AUDIO-002 and were
  intentionally preserved without modification.

---

## 2026-09-14 — UI-026: Automatic Hero-Slot Advance in Battle Team Selection

**Summary:**

Hero Selection Matrix assignment now advances from a formerly empty active
slot to the next enabled empty slot on the same side. It searches forward and
wraps once, retains the active slot when that side is complete or when a hero
is explicitly replaced, and leaves the active side unchanged. The rule applies
to standard player setup, standard specified-enemy setup, structured setup,
and Arena battles that use `TeamBuilder`.

Random and predefined enemies remain non-selectable, and the independent
six-hero Arena Squad Builder remains its existing ordered toggle flow. Existing
payload ordering, duplicate policies, keyboard/touch behavior, card focus, and
the delegated AUDIO-002 single cue are preserved.

**Role contributions:**

- **project-manager:** mapped the exact boundaries and all shared-TeamBuilder
  modes; recorded the active-side, replacement, completed-team, and one-wrap
  semantics.
- **ui-developer:** implemented the small side-local forward-search helper and
  assignment-state update; updated stable UI architecture/style guidance.
- **test-automator:** added focused deterministic player/enemy, mode,
  replacement/completion, pointer/keyboard/touch, focus, and audio coverage.
- **reviewer:** independently inspected the semantics and regressions; result
  approved.
- **game-engine-developer:** intentionally omitted because no engine, adapter,
  API, or contract behavior is in scope.

**Files Changed:**

- `web-ui/components/battle/TeamBuilder.tsx`
- `web-ui/tests/ui-026-auto-slot-advance.test.tsx`
- `docs/web-ui/WEB_UI_ARCHITECTURE.md`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Validation:**

- Root affected-suite run: 86 tests across 8 files passed.
- Test-automator expanded suite: 99 tests across 8 files passed.
- Independent reviewer suite: 81 tests across UI-026, Team Builder,
  formation, Arena/debug, and AUDIO boundary tests passed.
- `cd web-ui && npm run typecheck` — passed.
- `cd web-ui && npm run lint` — 0 errors; one pre-existing unused `_signal`
  warning in `tests/battle-transparency-preview.test.tsx`.
- `cd web-ui && npm run build` — passed; Vinext emitted only its existing
  informational dynamic-route-classification notice.
- `git diff --check` — passed.
- Ego browser manual check at `/debug`: selecting 2v2 then assigning the first
  player hero advanced the matrix card label/focus from `your Hero 1` to
  `your Hero 2`, without navigation or a second programmatic interaction.

**Known limitation:**

Automated coverage verifies the full scenario matrix. The local browser
walkthrough verified the shared 2v2 player flow; a real-device end-to-end
walkthrough of every structured and Arena configuration remains advisable
before a release, especially because Arena duplicate reservation can disable a
card after assignment while the task deliberately preserves that policy.

---

## 2026-09-15 — AUDIO-003: Owner-Supplied General Skill Attack Sound

**Summary:**

The owner's finished WAV is now the sole provider for the stable
`battle.skill` cue. The existing authoritative ordered-event mapping remains
`characterMoved(lunge) → battle.skill`; no new IDs, filtering, classification,
playback manager, combat behavior, API, or event-contract changes were made.
All other audio entries, including `battle.damage`, remain unchanged.

The shipped asset is an unmodified copy of
`/Users/daoyu/Downloads/skill_attack.wav` at
`web-ui/public/game-audio/skill_attack.wav`. `battle.skill` retains its
`battle` category and zero cooldown, with a restrained volume of `0.12`.

**Role contributions:**

- **project-manager:** verified source provenance/destination absence,
  established the narrow scope and validation sequence, and documented the
  proportionate role selection.
- **ui-developer:** copied the file unchanged, made the single catalogue
  provider replacement, corrected procedural-only style guidance, and ran
  focused checks.
- **reviewer:** independently verified checksum, asset format/path, stable
  mapping/manager behavior, untouched cues, and limited scope; result approved.
- **test-automator:** intentionally omitted because existing file-provider and
  queue-mapping coverage directly covers this reversible configuration swap.
- **game-engine-developer:** intentionally omitted because no engine, API, or
  battle contract is affected.

**Files Changed:**

- `web-ui/public/game-audio/skill_attack.wav`
- `web-ui/lib/audio/soundDefinitions.ts`
- `docs/web-ui/Style_Guide.md`
- `docs/Codex/Current_Task.md`
- `docs/Codex/Completed.md`

**Verification and validation:**

- Source and shipped asset SHA-256:
  `8bdbf0bf147e06ab34254215e0bfc21174552ba769a232e6f89441db544aa4a5`.
- Asset format: 15,900-byte RIFF/WAVE PCM, 16-bit mono, 44,100 Hz.
- Temporary local Vinext verification of `/game-audio/skill_attack.wav`:
  `200 OK`, `Content-Type: audio/wav`, `Content-Length: 15900`, and matching
  response checksum.
- `cd web-ui && npm test -- --run tests/audio-manager.test.ts
  tests/battle-audio.test.ts tests/battle-audio-interactions.test.tsx
  tests/presentation-audio-boundary.test.tsx` — 21 tests across 4 files passed.
- `cd web-ui && npm run typecheck` — passed.
- `git diff --check` — passed.
- Independent review: approved with no blocking findings.

**Known limitation:**

The file and serving path are verified. Actual perceived playback remains
dependent on a browser's trusted-interaction/autoplay policy and the device's
audio configuration, so no subjective listening result is claimed here.

**Follow-up timing adjustment:** The owner moved `battle.skill` from the
intent-only `skillStarted` event to an ordered `characterMoved` event whose
`movement` is `lunge`. The WAV therefore starts at the same active-presentation
boundary as the 0.5-second visible lunge, without a timer; intent-only and
return movement remain silent.

---

## 2026-09-15 — BATTLE-TRANSPARENCY-002: Priest Comprehensiveness and Paladin Retribution

**Summary:**

The read-only, revision-bound Battle Information Transparency path now covers
the existing Mage/Rogue scope plus exactly six newly audited skills: Priest
Comprehensiveness Holy Smite, Shadow Word Pain, Binding Heal and Paladin
Retribution Hammer of Anger, Crusader Strike, Flash of Light. The adapter owns
the immediate range, healing modifiers, direct-evasion chance, prevention,
status boundary, and current Wrath facts. React only validates and displays the
typed response.

The additive primary contract is now `damage`, `healing`, or `prevented`.
Healing has a null Hit Chance and is shown as `Healing`; direct damage retains
the existing evasion-only Hit Chance. Separate material rows identify a newly
applicable Shadow Word Pain, Binding Heal's independent Priest recipient,
Hammer's effective immediate Wrath contribution after live receipt, and the
current Crusader Wrath apply/increase/refresh outcome. Future DoT totals,
generic healer previews, and a full-roster fallback remain explicitly out of
scope.

**Agent contributions:**

- **project-manager:** performed the required study-before-build audit and
  maintained the finite implementation boundary.
- **game-engine-developer:** implemented pure audited helpers, typed
  adapter/model transport, no-mutation/no-RNG safeguards, and deterministic
  engine/API coverage; recorded the dated audit.
- **ui-developer:** supplied the frontend contract/presentation study; the
  agreed shared-worktree typed-client and card/dock presentation was completed
  without any browser-side combat formula.
- **test-automator:** added focused Priest/Paladin coverage and the
  deterministic integration matrix; final Shadow Word Pain, compact Wrath,
  keyboard, and touch checks were retained in the shared suite.
- **reviewer:** independently audited formula/receipt truth, compatibility,
  documentation, and final coverage; result approved.

**Files changed:**

- `heroes/priest.py`, `heroes/paladin.py`
- `battle_api/adapter.py`, `battle_api/models.py`
- `tests/test_battle_transparency_002_preview.py`
- `docs/Codex/Analysis/2026-09-15_BATTLE-TRANSPARENCY-002_Engine_Audit.md`
- `web-ui/lib/battle/types.ts`, `web-ui/lib/battle/liveProvider.ts`,
  `web-ui/lib/battle/useBattlePreview.ts`
- `web-ui/components/battle/BattleScreen.tsx`
- `web-ui/tests/battle-transparency-002.test.tsx`
- `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`,
  `docs/web-ui/PYTHON_ADAPTER_API.md`,
  `docs/web-ui/WEB_UI_ARCHITECTURE.md`, `docs/web-ui/Style_Guide.md`,
  `docs/Technical/Architecture.md`, `docs/Codex/Current_Task.md`,
  `docs/Codex/Completed.md`

**Validation:**

- Focused Python preview/API suites — 79 passed; one existing Starlette/httpx
  deprecation warning.
- Focused frontend preview suites — 18 passed.
- Typecheck and production build — passed.
- ESLint — 0 errors; one existing unused `_signal` warning in the prior
  BATTLE-TRANSPARENCY-001 test.
- Python compilation and `git diff --check` — passed.
- Isolated browser validation at `/debug` verified 1v1 Holy Smite,
  full-health Binding Heal `0–0` without Hit Chance, 2v2 Shadow Word Pain's
  separate on-hit row, and a six-combatant 3v3 load without runtime/layout
  error.

**Remaining manual limitation:**

Automated coverage includes the fixed 1v1/2v2/3v3 state matrix. The isolated
live 3v3 session opened on a Mage turn, so a release playtest should still
exercise an intentionally seeded Priest/Paladin 3v3 turn for subjective visual
polish. This is not a correctness, contract, or scope blocker.

**Owner follow-up — healing power presentation:** Full-health targets no longer
show `Healing 0–0`. The preview now displays the authoritative post-modifier
skill power, such as Binding Heal `22–28`, without reducing it to missing HP.
The battle engine remains the sole owner of the actual maximum-HP cap. Binding
Heal's separate Priest self-heal remains outside the popup, which presents only
the selected target's healing range.

---

## 2026-10-23 — RNG-001: Fresh Randomness for Each Battle Attempt

Intentional Arena and structured-stage launches now create a new opaque attempt
ID and server-owned battle seed. A transport retry with the same ID reuses the
original in-memory session; a later deliberate retry uses a new ID. Arena's
saved schedule, enemies, formations, progress, and legacy node seed remain
unchanged, while that node seed no longer dictates a new battle's combat RNG.
Explicit debug/test seeds remain reproducible. No schema migration or combat
formula change was required.

The project-manager supplied the risk/design gate; game-engine-developer
implemented the API/session boundary; ui-developer audited the launch and
retry flows; test-automator added deterministic API and UI retry tests; root
integrated and validated; independent reviewer approved the final boundary
after loss/draw evidence. Changes span `battle_api/attempts.py`, `app.py`,
`adapter.py`, `models.py`, frontend battle launch/provider modules, backend and
frontend RNG/progression tests, and the applicable GDD, technical, API/contract,
screen-flow, and UI-architecture documents. The separate startup centering and
owner Hero Gallery edits in the same worktree are not RNG-001 changes.

Validation: relevant backend suite 127 passed; focused frontend RNG/UI-020
suite 15 passed; direct TypeScript check, Python compilation, Vinext build,
and diff check passed. ESLint reported 0 errors and 3 existing warnings.
Direct full frontend tests: 437 passed, 15 failed; the same 15 failed against
a pre-RNG source archive. The npm test wrapper remains blocked by unrelated
owner-edited Hero Gallery content failing `content:check`. An isolated-database
browser walkthrough confirmed distinct Arena retry attempts/sessions and fresh
Warrior's Barrack and Paladin's Altar launches; internal seed differences are
established by automated tests, not claimed from the browser UI. Enemy-victory,
draw, and resign do not advance progression, and retry uses a new attempt ID.

Limitation: attempt/session idempotency is process-local, not cross-restart or
cross-worker exactly-once recovery; reload returns to the builder. No related
follow-up is required for RNG-001 closure. Independent reviewer: approved.

---

## 2026-10-24 — UI-031: Hero Gallery Visual Hierarchy and Copy Cleanup

Implemented the seven owner-requested Gallery changes: prominent gold profile
school with smaller light major; gold picker schools and green Owned labels;
removed the visible Properties qualifier/note, owned footer, Manual eyebrow
and intro, and left footer quote. Numeric property ranges, locked/unavailable
explanations, filtering, selection, and skill controls remain intact.

The ui-developer changed `web-ui/components/manual/HeroGalleryExperience.tsx`,
`web-ui/app/globals.css`, the focused
`web-ui/tests/ui-027-manual-gallery.test.tsx`, and
`docs/web-ui/Style_Guide.md`. Core updated the task and this completion record.
Project-manager, game-engine-developer, and test-automator were intentionally
omitted for this presentation-only task. The reviewer independently approved
the final scoped diff with no findings.

Validation: direct TypeScript typecheck and focused Gallery tests (12/12)
passed. Desktop 1440×900 and tablet 768×900 browser smoke checks verified the
computed hierarchy, colours, removed copy, property ranges, filter/selection,
Passive tab and skill expansion, and no horizontal overflow. Scoped
`git diff --check` passed. Full-worktree diff-check still flags only two
pre-existing trailing spaces in owner-controlled `UI_Review_Human.md`; that
file and unrelated owner YAML/generated content were not edited. No commit or
push was performed.

---

## 2026-10-24 — UI-032: Holy Word Punishment Continuous Damage Gallery Fact

The Hero Gallery now places an authoritative **Continuous Damage** box
immediately after Holy Word Punishment's Base Damage 7–11. It shows **8–16 per
activation** baseline power, with backend-authored conditional ranges **New
debuff 9–16** and **Recycled debuff 8–15**. A fresh object uses
`ceil(1.3 × direct roll)`; a recycled one uses Python `round(1.3 × direct
roll)`; each later tick adds `-1…+1`. The four-round duration yields three
later round-start activations while applicable. Re-casting on an already
affected target does not refresh or reattach the debuff. This is not a
guaranteed HP-loss amount or lifetime total.

The game-engine-developer changed `battle_api/models.py`, `battle_api/adapter.py`,
`tests/test_ui028_skill_reference_metadata.py`, `docs/GDD/Skill_System.md`,
`docs/web-ui/PYTHON_ADAPTER_API.md`, and
`docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`. The ui-developer changed
`web-ui/lib/battle/types.ts`, `web-ui/lib/battle/liveProvider.ts`,
`web-ui/lib/manual/heroGalleryPresentation.ts`, focused Gallery tests, and
`docs/web-ui/WEB_UI_ARCHITECTURE.md` / `Style_Guide.md`. Core updated the task
and this completion record. PM and test-automator were intentionally omitted
for this small typed-data/UI handoff. The independent reviewer approved with
no blocking findings.

Validation: focused Python catalogue tests **47 passed**; focused Gallery
Vitest tests **25 passed**; Python compilation, direct TypeScript typecheck,
and scoped diff-check passed. Browser inspection at 1440×900 and 390×844
confirmed fact order and readable responsive two-/one-column presentation
without horizontal overflow. The npm test wrapper is blocked by pre-existing
stale owner-generated Gallery content; direct focused Vitest passed. No live
combat, status, or RNG code changed. Unrelated dirty owner files were
preserved. No commit or push was performed.

**Owner follow-up — unified Punishment rounding:** The owner changed the
recycled-debuff calculation to `math.ceil`, matching new debuffs. Both paths
now produce a 9–16 per-activation baseline range. The catalogue and Gallery
box were updated accordingly; the box shows only `9–16`, without a suffix,
note, or branch rows. Focused engine and Gallery tests were updated to the
same boundary. The historical 8–16 audit above describes the earlier code,
not the current rule.

---

## 2026-10-24 — Hero Gallery: Priest Discipline Holy Concentration

Registered `skill.priest.holy_concentration` as a read-only passive Gallery
item and added the owner-provided introduction to Priest Discipline's YAML.
The generated editorial module and focused Gallery fixture were synchronized.
Its catalogue reference is a self/effect with inapplicable numerical facts;
it is not a selectable runtime skill. The existing low-HP Holy Word Redemption
extra-recipient branch in `skills/skill.py` was not changed.

Core handled this small follow-up directly; no agent roles were dispatched.
Focused backend catalogue tests passed 48/48, Gallery tests passed 13/13,
content build/check and direct TypeScript typecheck passed. The catalogue,
content-schema registry, editorial YAML, generated content, focused tests, and
GDD/API/contract/UI architecture notes changed. No commit or push was made.

---

## 2026-10-26 — UI-033: Read-Only Hero Stats Popup During Battle

Each occupied friendly/enemy side card, including a defeated combatant or
summon, now exposes a small gold bar-chart **View Hero Stats** button. The
responsive native modal shows runtime identity, current HP only, ten current
attributes/resistances with engine-authored signed net deltas against a frozen
per-instance starting-battle baseline, and active effects. Positive and
negative values use colour plus a signed delta; exact zero is neutral. Hero
Stats inspection sends no command, consumes no RNG, and does not pause or
reset battle presentation. It resolves the hero by runtime ID from the queue's
`visibleSnapshot`. During opening or ordinary event playback, attributes and
uncertain effect counters show `Updating…` until final reconciliation, while
authoritative ordered HP/status identity changes remain visible.

**Roles and ownership:** This high-risk engine/API/client/playback/accessibility
boundary justified all five roles. The project-manager mapped sequencing and
the no-future-state gate; the game-engine-developer owned the frozen baseline,
typed additive snapshot fields, and Python authority tests; the ui-developer
owned the occupied-card control, modal, typed frontend consumption, fixture,
responsive styles, and focused component tests; the test-automator owned the
cross-boundary playback, repeated-hero, summon, defeated-card, selection, and
no-command regression tests; the independent reviewer approved the integrated
result with no blocking findings. The UI agent hit a usage limit after its
implementation and initial focused tests; Core performed the final integrated
validation and documentation. The reviewer identified a non-blocking opening
test gap (identical opening/final stats); Core added distinct values and
verified future values stay hidden until reconciliation.

**Files:** `heroes/hero.py`, `battle_api/adapter.py`, `battle_api/models.py`,
`tests/test_ui033_battle_stats.py`; `web-ui/components/battle/BattleScreen.tsx`,
`HeroCard.tsx`, `HeroStatsDialog.tsx`, `StatusIcon.tsx`,
`web-ui/lib/battle/types.ts`, `fixture.ts`, `web-ui/app/globals.css`,
`web-ui/tests/ui-033-hero-stats-unit.test.tsx`, and
`ui-033-battle-stats-integration.test.tsx`. Stable documentation changed in
`docs/Technical/Architecture.md`, `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`,
`PYTHON_ADAPTER_API.md`, `WEB_UI_ARCHITECTURE.md`, and `Style_Guide.md`.
`Current_Task.md` and this completion record were reconciled. No GDD rule
changed: the new baseline is presentation-only and combat formulas remain
unchanged. Unrelated dirty work, including the owner's Gallery changes, was
preserved; owner-controlled `UI_Review_Human.md` was not edited.

**Validation:** relevant backend suite **146 passed** (one existing Starlette
deprecation warning); six focused frontend battle/status/audio/UI-033 files
**49 passed**. After strengthening the opening-boundary test, its focused
integration file passed **6/6** and TypeScript typecheck passed again.
Production Vinext build, Python compilation, and `git diff --check` passed.
ESLint reported **0 errors, 3 pre-existing warnings**. An isolated ego-browser
debug battle at **1613×838** confirmed both sides' buttons, current-HP-only
dialog, status content, Escape closure, and focus restoration; at **390×844**
the dialog stayed within the viewport and the document had no horizontal
overflow. The browser walkthrough used a live **1v1** only; repeated heroes,
summons, defeated cards, and playback boundaries were verified by automated
tests, not claimed as manual 2v2/3v3 checks. No commit or push was performed.

---

## 2026-10-28 — MODE-001: Learner and Tactics Structured Campaign Modes

Warrior's Barrack and Paladin's Altar now offer a default Learner mode and a
campaign-specific unlockable Tactics mode. Both modes use the same generated
heroes, stats, skills, formations, targeting and combat rules. Only enemy
computer decisions differ: Learner samples an authoritative legal action and
exact distinct valid targets using the battle session RNG; Tactics preserves
existing hero strategy and legality reconciliation. Forced/skipped actions,
friendly automatic actors, generic battles, Arena, and Debug keep their prior
paths. Stage create defaults an omitted mode to Learner for legacy callers,
binds the chosen mode immutably to the session and attempt fingerprint, and
rejects invalid or locked Tactics launches.

SQLite schema v4 persists per-profile/campaign/battle/mode completions. The
existing sequential stage progress and once-only hero/item rewards remain
Learner-only. A completed Learner curriculum unlocks Tactics only for that
campaign; unlocked Tactics battles can launch in any order and record their
completion idempotently without granting Learner progress or rewards. Legacy
stage completion migrates as Learner history without replaying grants. The
structured Team Builder consumes backend mode authority, keeps its choice
across battle selection within one profile/campaign, and places the accessible
Learner/Tactics selector at the footer's left. No selector appears in Arena or
Debug.

**Roles and ownership:** All five roles were required by the cross-system
AI/save/API/UI risk and actually dispatched in coordinated waves. The
project-manager defined the pre-code sequence, authority decisions, and
documentation map. The game-engine-developer owned adapter policy, stage
request/session/attempt authority, schema migration, completion, and focused
backend tests. The ui-developer owned typed client decoding, structured
selection/launch/return, accessible responsive footer, and frontend checks.
The test-automator owned cross-boundary backend/frontend regression coverage
and legacy fixture/schema expectation updates. The independent reviewer found
one blocking dynamic-curriculum decoder limit (hard-coded two stages/nine
battles); the UI developer removed it, added a two-battle decoder regression,
and the reviewer re-reviewed and approved with no remaining blocking finding.

**MODE-001 files:** `battle_api/adapter.py`, `app.py`, `models.py`,
`progression.py`; `web-ui/components/battle/BattleExperience.tsx`,
`TeamBuilder.tsx`, `web-ui/lib/battle/liveProvider.ts`, `types.ts`,
`web-ui/app/globals.css`; new `tests/test_mode001_engine.py`,
`tests/test_mode001_integration.py`, and
`web-ui/tests/mode-001-integration.test.tsx`. Existing backend
`test_ui020_progression.py`, `test_ui021_save_slots.py`, and
`test_ui023_arena.py` expectations; `web-ui/lib/battle/fixture.ts` and
`web-ui/tests/battle-backgrounds.test.tsx`, `ui-002-team-builder.test.tsx`,
`ui-018-formations.test.tsx`, `ui-019-formations.test.tsx`,
`ui-020-progression.test.tsx`, `ui-021-save-slots-and-previews.test.tsx`,
`ui-023-arena-debug.test.tsx`, and `ui-027-manual-gallery.test.tsx` were
updated for the additive typed mode fields. Core updated
`docs/GDD/Game_Design_Document.md`,
`docs/Technical/Architecture.md`, `Player_Data_and_Save_System.md`,
`docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`, `PYTHON_ADAPTER_API.md`,
`WEB_UI_ARCHITECTURE.md`, `Style_Guide.md`, `Screen_Flow.md`, this record, and
`Current_Task.md`. `docs/GDD/Hero_System.md` and `Skill_System.md` needed no
MODE-001 change because hero generation/ownership/reward definitions and skill
mechanics were not changed; unrelated pre-existing edits were preserved.

**Validation:** A final relevant backend run of MODE, progression, save-slot,
Arena, attempt, adapter, formation, and AI strategy tests passed **214/214**
(one existing Starlette/httpx deprecation warning). Six relevant frontend
files passed **69/69** tests. TypeScript typecheck, ESLint (0 errors, 3
pre-existing warnings), Vinext production build, Python compilation, Gallery
content check, and `git diff --check` passed. In an isolated temporary-save
browser walkthrough, a new Warrior campaign defaulted to Learner with Tactics
disabled; after seeding that temporary profile's Warrior Learner completions,
all nine Tactics battles became selectable, Battle 1 retained Tactics across
the builder remount and launched into a live 2v2 scene, while Paladin Tactics
remained locked. At 720×650, the footer selector and Enter Battle remained
within the viewport width with no horizontal overflow. The walkthrough did
not play nine victories manually; persistence, rewards, retry, and mode
security are covered by automated tests. An additional broader frontend probe
found two pre-existing `battle-backgrounds` tests that still click disabled
Enter Battle without assigning the now-empty player slot; these are unrelated
stale fixtures, not MODE-001 failures. The temporary servers were stopped.

**Residual boundary:** The currently registered stage IDs still require an
explicit backend/frontend registry expansion when a future campaign is added;
the MODE-001 decoder no longer assumes exactly two stages or nine battles.
No owner-controlled review file was edited. No commit or push was performed.

## 2026-10-30 — UI-034: Team Builder, Battle UI, and Hero Gallery Review

Completed all eight items from the owner review. Locked Tactics content is vertically aligned. Battle target count now uses selected legal-action cardinality in the Acting Hero instruction for single/multi-target skills; the turn-order strip and Acting Hero profession line are gone. Targetless/self action preview overlays and their requests are suppressed while targeted previews remain. Side-card specialization underscores render as spaces. The battle header now places the existing Game Manual gear at right in lieu of the asset link, removes the inactive left controls, and retains fullscreen. Paladin Holy editorial copy is generated from YAML; Holy Blast says “up to two enemies” to match 1v1 legality. Mage Fireball, Arcane Missiles, and Frost Bolt Gallery references now show backend-authored Target-dependent direct formulas; Arcane is per target with one shared variation roll. No combat or API schema change was made.

**Roles:** UI developer — battle/Team Builder/gallery presentation and editorial source; game-engine developer — audited Mage catalogue metadata and Python tests; test automator — focused regressions; reviewer — independent approved review after stale test repair; Core — integration, docs, browser and final gates. PM omitted because boundaries had separate ownership without a scheduling dependency.

**Validation:** Focused frontend tests 80/80; Gallery editorial tests 5/5; Mage/reference backend tests 54/54; `py_compile`, content check, typecheck, lint (0 errors, 3 existing warnings), production build, and non-owner `git diff --check` passed. Save-independent Debug browser verification confirmed manual open/Escape/focus restoration without battle round or Acting Hero reset, plus 1v1 Arcane count in Acting Hero without the old strip. Live Mage Gallery showed all three Target-dependent entries and the Arcane formula dialog. Full frontend suite was 460 passed / 16 failed in six older test files outside UI-034; these are recorded in Current_Task rather than represented as a passing gate. Owner-controlled `UI_Review_Human.md` was not edited by Core and still contributes trailing-whitespace diff-check warnings. The owner's separate dirty `heroes/paladin.py` change was preserved and included only under the subsequent explicit commit-all request.

## 2026-10-31 — UI-035: Manual Return, Mage Copy, and Battle Presentation

Completed all four owner review items. The battle Manual now embeds the existing Hero Gallery and Battle Instruction content rather than routing away and unmounting the active battle; Back returns to the Manual menu, and ×/Escape closes to the same session and gear focus. Stage Map-origin Manual routing is unchanged. The three Mage Gallery calculation dialogs retain their audited direct equations but omit only the owner-specified supplementary sentences. Side-card target highlights no longer reposition status content or the absolute Stats button. Heroic Charge and Shield of Righteous keep target-bound transparency without an Acting Hero self-preview.

**Ownership and files:** UI developer changed `web-ui/components/manual/{ManualDialog,HeroGalleryExperience,BattleInstructionExperience}.tsx`, `web-ui/app/manual/battle-instruction/page.tsx`, `web-ui/components/battle/BattleScreen.tsx`, and `web-ui/app/globals.css`; game-engine developer changed only `battle_api/adapter.py` and `tests/test_ui034_mage_catalogue.py` for catalogue copy; test automator updated `web-ui/tests/{battle-screen,battle-transparency-004-presentation,ui-027-manual-gallery}.test.tsx`. Core updated `docs/web-ui/{Screen_Flow,WEB_UI_ARCHITECTURE,Style_Guide,UI_Review}.md` and this task record. Reviewer independently approved after CSS stacking and focus-stability findings were fixed. PM was omitted because Core could coordinate separable UI/copy/test boundaries.

**Evidence:** Focused frontend tests 50/50, Mage/reference Python tests 54/54, Python compilation, Gallery content check, TypeScript typecheck, lint (0 errors, 2 existing warnings), Vinext production build, and non-owner diff check passed. In an isolated save-independent Debug battle, Gallery → Back → × and a second Instruction → Back → Escape preserved the exact mounted battle shell, round, selected skill, Acting Hero instruction, URL, and return focus. Stage Map → Gallery → Back retained Stage Map Manual behavior. A highlighted target kept both side-card status/Stats bounds unchanged and retained target preview without the caster overlay; Heroic Charge was checked separately. At desktop and 800×600, embedded Gallery had vertical scrolling and no horizontal overflow. Active-animation playback and multiple concurrent status icons were not manually exercised; the unchanged mounted provider/presentation subtree and focused regressions cover the changed boundary. The battle data contract did not change. `UI_Review_Human.md` remained owner-controlled and unedited. No commit or push was performed.

## 2026-10-31 — UI-036: Battle-Embedded Manual Content Frame

Removed the redundant outer Game Manual heading, header, and gold frame from the battle-embedded Hero Gallery and Battle Instruction. The initial Manual menu remains framed; each embedded content view keeps its own heading, reading surface, Back to Manual, Escape, focus containment and gear focus restoration. The owner then requested removal of the embedded × from both views; the initial menu's × remains. The live battle remains mounted. The standalone Stage Map navigation and page presentation are unchanged. Embedded Instruction also omits its redundant content-level “GAME MANUAL” eyebrow; standalone Instruction retains it.

**Roles:** UI developer owned the Manual dialog/CSS and focused interaction tests; Core owned live browser comparison, the final embedded Instruction label correction, documentation, and integration. PM, engine, test automator, and reviewer were intentionally omitted for this small frontend-only task.

**Validation:** After the embedded × follow-up, Manual and Battle focused tests passed 42/42, typecheck and diff check passed. Earlier battle-screen tests passed 27/27 and lint reported 0 errors / 2 pre-existing warnings. In isolated save-independent Debug battles, desktop Gallery and Instruction showed no outer Manual shell; the follow-up browser check verified both had no ×, Back remained, Escape returned to the mounted battle and restored focus to the gear, and the initial menu retained its ×. At 800×600, Instruction had no horizontal overflow and retained vertical scrolling. Stage Map Manual retained its original framed menu and routed to standalone Instruction. No backend/API contract or combat change; no owner-controlled review file was edited by this task. The owner explicitly requested the subsequent commit and push, but permission review blocked staging; no commit or push occurred.

## 2026-11-01 — UI-037: Enemy Formation Cards in Team Builder

Replaced the computer/fixed enemy formation note with a read-only ENEMY FORMATION row matching Your Formation's size-valid card layout, using red enemy styling. A fixed structured-stage battle highlights exactly its supplied pre-battle-known formation; Arena Run and unknown free-form computer formations highlight none. Player-controlled enemies retain editable native radios and unchanged launch configuration. 1v1 has no formation row. A compact browser check initially found the existing fixed-team pseudo-label overlapping the new row; after an interim spacing fix, the owner asked to remove that visible “PREDEFINED · NOT EDITABLE” label entirely.

**Roles and files:** UI developer owned `web-ui/components/battle/TeamBuilder.tsx`, `web-ui/app/globals.css`, and focused `web-ui/tests/{ui-018-formations,ui-019-formations,ui-023-arena-debug}.test.tsx`; Core owned browser review and `docs/web-ui/{Style_Guide,WEB_UI_ARCHITECTURE,UI_Review}.md` plus task records. PM, engine, separate test automator, and reviewer were omitted for this small frontend-only change; Core performed targeted integration review.

**Validation:** Focused formation/Arena tests **49/49** passed; frontend typecheck passed; UI-037 scoped diff check passed. An isolated browser check at desktop and 800×650 verified unknown 3v3 had three unselected read-only cards, fixed 3v3 had exactly one red selected card, fixed 2v2 had two cards with the known one selected, and no horizontal overflow. The compact screenshot exposed the pre-existing label overlap; a subsequent screenshot confirmed it no longer covered the cards. Player-control radio payload and 1v1 absence are covered by the focused tests. Global diff check reports only trailing whitespace/EOF in unrelated concurrent owner edits to `docs/ChatGPT/Image_Creation_Rule.md`, which were preserved untouched. No backend/API contract or owner-controlled `UI_Review_Human.md` change; no commit or push.

**Owner follow-up:** Arena Run cards now remain unselected even when stored node data supplies a formation, and the visible fixed-team pseudo-label is removed. The 49 focused formation/Arena tests, frontend typecheck, and scoped diff check passed after this follow-up. The change does not alter node data, launch configuration, or battle authority. No commit or push.

## 2026-11-01 — UI-038: Rogue Skill Artwork in Battle Skill Cards

Registered the owner's 128×128 Sharp Blade, Poisoned Dagger, and Shadow Evasion PNGs in `web-ui/lib/battle/assets.ts`, and rendered them within the existing square battle skill icon in `web-ui/components/battle/SkillCard.tsx` with contained styling in `web-ui/app/globals.css`. Missing art and load failures retain the registered glyph. Skill buttons, copy, states, accessibility, and gameplay contracts are unchanged. `docs/web-ui/WEB_UI_ARCHITECTURE.md` records the presentation boundary.

**Roles:** Core selected and dispatched only the UI developer for the asset/SkillCard/CSS edit. PM was unnecessary for a single UI boundary; engine was out of scope; the owner explicitly reserved testing/review, so test automator and reviewer were omitted. Core owned the pre-code gate, documentation, and final scoped inspection.

**Validation and follow-up:** The three exact paths exist and each file is a 128×128 PNG. Focused ESLint of the two changed TypeScript files and scoped `git diff --check` passed. No automated tests, browser validation, or separate review were performed per owner instruction; final artwork appearance remains for owner visual review. Existing unrelated dirty/owner files were preserved. No commit or push.

## 2026-11-01 — UI-039: Rogue Skill Icons in Hero Gallery

The three registered Rogue skill images now appear beside their names in native Gallery accordion summaries, both collapsed and expanded. `web-ui/components/manual/HeroGalleryExperience.tsx` reads the existing `skillPresentation` mapping; no asset paths or editorial YAML are duplicated. `web-ui/app/globals.css` adds a dark-fantasy 40px square icon, 34px at compact width. Skills without art stay text-only, and a failed image displays the registered glyph. `docs/web-ui/Style_Guide.md` records the rule.

**Roles:** Core selected/dispatched only the UI developer for Gallery component/CSS implementation. PM and engine had no cross-workstream or authority work; Core handled focused visual validation, so separate test automator/reviewer were omitted.

**Validation:** Focused ESLint for `HeroGalleryExperience.tsx` and scoped `git diff --check` passed. In isolated browser checks at 1597px and 600px, all three PNGs loaded at 128 natural pixels, icons measured 40px and 34px respectively, no horizontal overflow occurred, and native disclosure toggled with the introduction/facts grid below it. A deliberately broken Rogue URL fell back to `⟋`, while Priest summaries remained text-only. The same component powers the embedded Gallery, but its entry point was not separately browser-checked. No automated tests, broad suites, separate reviewer, commit, or push. Unrelated dirty/owner files were preserved.

## 2026-11-01 — UI-040: Rogue Skill Artwork for Battle Status Icons

Mapped Sharp Blade Bleeding, Poisoned Dagger, and Shadow Evasion status IDs to their existing Rogue skill-art registry entries in `web-ui/lib/battle/assets.ts`, without copied paths. The shared `web-ui/components/battle/StatusIcon.tsx` now renders optional decorative status art and falls back to its original glyph on load failure; `web-ui/app/globals.css` contains the image in the existing 18px frame while keeping the stack badge visible. The existing `HeroCard.tsx` and `HeroStatsDialog.tsx` consumers required no change. `web-ui/tests/components.test.tsx` covers all mappings, Poisoned Dagger metadata/badge, and failed-image fallback. `docs/web-ui/{WEB_UI_ARCHITECTURE,Style_Guide}.md` record the presentation rule.

**Roles:** Core selected/dispatched only UI developer for registry, shared renderer, CSS, and one focused component check. The first dispatch stopped on a usage limit; after reset the same UI role completed. PM/engine had no cross-workstream or authority work; Core handled visual validation, so separate test automator/reviewer were omitted.

**Validation:** Focused component suite 30/30 passed; focused ESLint and scoped `git diff --check` passed. In an isolated no-save Debug battle, Poisoned Dagger applied to the enemy and its 128px-source art appeared in the side card and Hero Stats Active Effects. The icon retained harmful styling, stack `1`, two rounds remaining, accessible label, and a keyboard-focus tooltip; no layout regression was visible in those two surfaces. Sharp Blade Bleeding and Shadow Evasion mappings were checked by component test but not induced separately in browser. No broad suite, independent review, commit, or push. Unrelated dirty/owner files were preserved.

## 2026-11-01 — UI-041: Priest Comprehensiveness Skill Artwork Integration

Registered the owner's exact Holy Smite, Shadow Word Pain, and Binding Heal 128px PNGs by stable skill ID in `web-ui/lib/battle/assets.ts`. Only `status.shadow_word_pain` reuses its corresponding skill-art path; Holy Smite and Binding Heal have no invented persistent status mapping. Existing battle SkillCard, standalone/embedded Gallery SkillReferenceCard, and shared StatusIcon render the art with their prior glyph fallbacks, so no consumer/CSS change was necessary. `web-ui/tests/ui-028-hero-gallery-presentation.test.tsx` adds one integrated artwork/status/fallback check. No game, API, YAML, or owner image file was edited.

**Roles:** Core selected/dispatched the UI developer for registry mapping and one focused UI check. PM, engine, separate test automator, and reviewer were omitted because this is a narrow presentation registration; Core owned live visual verification and closeout.

**Validation:** All three supplied files exist as 128×128 PNGs. The new focused integrated UI test passed; focused ESLint and scoped `git diff --check` passed. The full existing Gallery test file returned 15 passed, 1 unrelated failure in a pre-existing responsive CSS regex assertion for `.hero-profile .skill-reference-grid`; it was not changed or rerun for this task. In an isolated no-save Debug battle, all three skill cards loaded their correct 128px-source images, and Shadow Word Pain status art appeared in the enemy side card and Hero Stats with harmful border, name, and rounds preserved. Standalone and battle-embedded Galleries loaded all three icons; standalone desktop used 40px icons, 600px layout used 34px icons without horizontal overflow, and the accordion expanded. The 18px status art showed no obvious clipping but remains small by design. Existing web UI architecture/style rules already describe the whole-set/shared-status presentation, so they need no update. No broad suite, independent review, commit, or push; unrelated dirty/owner files were preserved.

## 2026-11-02 — UI-042: Mage Comprehensiveness Skill Artwork Integration

Registered the owner's exact 128×128 Fireball, Arcane Missiles, and Frost Bolt PNGs by stable skill ID in `web-ui/lib/battle/assets.ts`, retaining glyph/tone fallbacks. Only shared `status.cold` reuses Frost Bolt artwork; Fireball and Arcane Missiles have no invented persistent status mapping. Both Mage Comprehensiveness and Mage Frost apply the same Cold status, and the ice/snowflake image was judged appropriate and legible in its small shared frame. Existing battle SkillCard, Gallery SkillReferenceCard, and shared StatusIcon consumers needed no change. `web-ui/tests/ui-028-hero-gallery-presentation.test.tsx` adds one integrated battle/Gallery/status/fallback check. No mechanics, API, YAML, or owner images were edited.

**Roles:** Core dispatched only the UI developer for registry mapping and the focused integrated check; Core owned the shared-status audit, browser verification, and closeout. PM, engine, separate test automator, and reviewer were omitted for this small presentation-only registration.

**Validation:** All three image paths exist and each PNG is 128×128. The focused integrated test passed (1 passed, 16 skipped); scoped ESLint and `git diff --check` passed. In an isolated browser session, the standalone Gallery loaded all three at 128 natural pixels, displaying 38px art at 1597px viewport width and 32px at 600px with no horizontal overflow. A no-save Debug battle loaded all three skill-card images at 42px. Frost Bolt applied Cold to an enemy: the sidebar displayed the 128px-source image at 16px with its harmful status label and two rounds remaining; the small blue icon was visibly contained. The integrated test covers Hero Stats' shared StatusIcon and failed-image glyph fallback; Hero Stats was not separately confirmed in the live browser. Existing architecture/style documentation already defines whole-set skill art and shared status rendering, so no new stable rule was needed. No broad suite, separate review, commit, or push; unrelated dirty/owner files were preserved.

## 2026-11-02 — UI-043: Warrior Weapon Master Skill and Status Artwork Integration

Registered only Fatal Strike, Armor Crush, and Antivenom Potion as selectable skill art in `web-ui/lib/battle/assets.ts`; battle SkillCard and Gallery summaries consume those exact 128×128 owner PNGs with existing glyph fallback. The five status mappings are deliberately separate: Fatal Strike and Antivenom Potion reuse their skill paths, while Armor Breaker, Armor Crush Wound, and Armor Crush Bleeding use their dedicated status-only PNGs. Armor Breaker does not use Armor Crush skill art, and the three dedicated debuff images were not added as selectable skills. Existing shared StatusIcon, Team Information, and Hero Stats consumers needed no change. `web-ui/tests/ui-028-hero-gallery-presentation.test.tsx` adds one integrated mapping, semantics, stack, and fallback check. No gameplay, API, YAML, owner image, or shared CSS change.

**Roles:** Core dispatched only the UI developer for the registry and focused test; Core owned the mapping audit, live browser check, and closeout. PM, engine, separate test automator, and reviewer were omitted for this narrow presentation-only task.

**Validation:** All six supplied files exist as 128×128 PNGs. Focused integrated test passed (1 passed, 17 skipped), focused ESLint passed, and scoped `git diff --check` passed. In an isolated browser, Weapon Master Gallery art loaded from 128px source at 38px on a 1597px desktop and 32px at 600px, without horizontal overflow. A no-save Debug battle loaded all three skill-card images at 42px. Armor Crush applied Armor Breaker: the distinct Armor Break PNG appeared at 16px in Team Information and in Hero Stats Active Effects, with harmful semantics, stack 1, and remaining-round text intact. Fatal Strike, Antivenom, Wound, and Bleeding status displays were validated by the focused test but not separately induced in-browser. Existing architecture/style docs already cover this whole-set/shared-status rule, so no new stable rule was needed. No broad suite, separate review, commit, or push; unrelated dirty/owner files were preserved.

## 2026-11-02 — UI-044: Paladin Retribution Skill and Passive Artwork Integration

Registered four exact 128×128 owner PNGs by stable ID in `web-ui/lib/battle/assets.ts`: Hammer of Anger, Crusader Strike, and Flash of Light as active skill art, plus Wrath of Crusader as passive presentation art. `status.wrath_of_crusader` reuses the passive art path, not Crusader Strike art. The passive is not made selectable and no Hammer/Flash statuses were invented. Existing battle SkillCard, Gallery Active/Passive tabs, Team Information, and Hero Stats StatusIcon consumers needed no change; their glyph fallbacks remain. `web-ui/tests/ui-028-hero-gallery-presentation.test.tsx` adds one integrated active/passive/status/fallback and non-interactivity check. No mechanics, API, YAML, owner image, or CSS change.

**Roles:** Core dispatched only the UI developer for the registry and focused test; Core owned passive-versus-command audit, browser verification, and closeout. PM, engine, separate test automator, and reviewer were omitted for this narrow presentation-only task.

**Validation:** All four files are 128×128 PNGs. Focused test passed (1 passed, 18 skipped), focused ESLint passed, and scoped `git diff --check` passed. In an isolated browser, the standalone Gallery Active tab loaded all three active images at 38px from 128px sources, and the Passive tab loaded Wrath art at 38px; the passive remained separate from the three active entries. At 600px, the passive art displayed at 32px without horizontal overflow. A no-save Debug battle loaded the three active SkillCard images. Crusader Strike applied Wrath: the passive Wrath image appeared at 16px in Team Information and in Hero Stats Active Effects, with helpful semantics, stack 1, and two rounds remaining. Existing architecture/style docs already define this whole-set/shared-status image rule, so no new stable rule was needed. No broad suite, separate review, commit, or push; unrelated dirty/owner files were preserved. The localhost frontend server was left running for owner review.

## 2026-11-02 — UI-045: Paladin Protection Skill and Passive Artwork Integration

Registered four owner-supplied 128×128 PNGs in `web-ui/lib/battle/assets.ts`: Hammer of Revenge, Shield of Righteous, and Heroic Charge for active Battle/Gallery cards, and Holy Aura for the existing non-commandable passive card/Gallery tab. `status.hammer_of_revenge`, `status.shield_of_righteous`, and `status.holy_aura` reuse the matching registered art. Shared `status.scoff` deliberately retains its generic glyph because other skills also produce it. The existing `SkillCard`, `HeroGalleryExperience`, and `StatusIcon` consumers and glyph fallbacks needed no change. `web-ui/tests/ui-028-hero-gallery-presentation.test.tsx` adds focused mappings, passive/active separation, harmful/helpful metadata, and failed-art fallback coverage. No Python, API, YAML, mechanics, or owner artwork was changed.

**Roles:** Core inspected the asset/consumer boundary and owned this narrow frontend registry/test change and live verification. No sub-agent was dispatched; PM, engine, separate test automator, and reviewer had no distinct required workstream. The suggested UI ownership remained with Core. Existing dirty task/review files and untracked owner-supplied PNGs were preserved.

**Validation:** All four PNGs measured 128×128. Focused integrated UI test passed (1 passed, 19 skipped); scoped ESLint, frontend typecheck, and scoped `git diff --check` passed. In the isolated browser, Gallery loaded three active images at 38px on 1597px desktop and 32px at 600px compact width, with no horizontal overflow. Holy Aura loaded in its Passive tab at 32px on compact width. A no-save Debug 1v1 battle loaded all four Battle card images from 128px sources at 42px; the three active skills remained enabled while Holy Aura was disabled. Holy Aura's helpful status icon loaded from the same art at 16px on desktop. At 800px compact battle width, skill images measured 32px; the existing scaled status icon measured about 5.5px and is less detailed at that size. Hammer of Revenge and Shield of Righteous statuses and the Hero Stats surface were covered by the focused shared-component test but were not separately induced/opened in the live browser. Architecture/style documentation already states the whole-set/shared-status presentation rule, so no new stable rule was needed. No broad suite, separate review, commit, or push.

## 2026-11-03 — UI-046: Paladin Holy Skill and Status Artwork Integration

Registered the owner's 128×128 Purify Healing, Holy Blast, and Shield of Protection PNGs by stable skill ID in `web-ui/lib/battle/assets.ts`. Only `status.purify_healing` and `status.shield_of_protection` reuse the matching skill paths; Holy Blast has no fabricated persistent status. Existing `SkillCard`, `HeroGalleryExperience`, and shared `StatusIcon` render the art with glyph fallback, so no consumer/CSS edit was needed. `web-ui/tests/ui-028-hero-gallery-presentation.test.tsx` adds focused Battle/Gallery/status mapping, helpful metadata, no-Holy-Blast-status, and failed-image fallback coverage. No Python, API, animation, YAML, mechanics, or owner art was changed.

**Roles:** Core owned the narrow frontend registry/test change and live verification directly; no sub-agent was dispatched. PM, engine, separate test automator, and reviewer were omitted because there was no separate coordination, mechanics, contract, or independent-review workstream. Existing dirty CSS, Retribution PNG, and planner review edits were preserved.

**Validation:** All three owner PNGs measured 128×128. Focused integrated UI test passed (1 passed, 20 skipped); scoped ESLint and frontend typecheck passed. In an isolated browser, standalone Gallery loaded all three correct icons from 128px sources at 38px on 1597px desktop and 32px at 600px compact width, without horizontal overflow. A no-save Debug 1v1 battle loaded the three skill-card images at 42px while all three remained selectable. Applying Shield of Protection showed its matching helpful status icon at 16px in the team card and Hero Stats, preserving its name and two-round duration. At 800px compact battle width, the same sidebar status art measured about 5.5px, too small for detailed recognition; Hero Stats retained 16px. This pre-existing responsive status sizing was not changed in the art-only task. Purify Healing's status was covered by the focused shared-component test but not separately induced in the browser. Existing architecture/style documentation already states the whole-set/shared-status rule, so no new stable rule was needed. No broad suite, separate reviewer, commit, or push.

## 2026-11-03 — UI-047: Warrior Defence Skill and Status Artwork Integration

Registered the owner's three 128×128 Devastate, Shield Bash, and Thunder Pot images by stable skill ID in `web-ui/lib/battle/assets.ts`. Only `status.shield_defence` reuses Thunder Pot art. The existing dedicated `status.armor_breaker` image and generic shared `status.stunned`/`status.scoff` glyphs remain unchanged. The existing Battle `SkillCard`, Gallery `SkillReferenceCard`, and shared `StatusIcon` consume the registry with their previous failed-image glyph fallback, so no consumer/CSS edit was needed. `web-ui/tests/ui-028-hero-gallery-presentation.test.tsx` adds focused Battle/Gallery/status mapping, helpful metadata, separation, and failed-image fallback coverage. No Python, API, mechanics, animation, audio, YAML, or owner art was changed.

**Roles:** Core owned the narrow frontend registry/test change, shared-status audit, and live verification directly; no sub-agent was dispatched. PM, engine, separate test automator, and reviewer were omitted because there was no separate coordination, mechanics, contract, or independent-review workstream. Existing dirty UI-046, CSS, Retribution PNG, and planner review files were preserved.

**Validation:** All three supplied PNGs measured 128×128. Focused integrated UI test passed (1 passed, 21 skipped); scoped ESLint and frontend typecheck passed. In an isolated browser, the Gallery loaded the three correct 128px-source images at 38px on 1597px desktop and 32px at 600px compact width without horizontal overflow. A no-save Debug 2v2 battle loaded all three Warrior Defence skill-card icons at 42px. After a lawful two-target Thunder Pot cast, Shield Defence displayed its matching art at 16px in Team Information and Hero Stats with helpful styling, name, and one round remaining. At that size, the blue electrical silhouette remained recognizable, although fine pot details were not. The compact Gallery check passed; compact Battle card sizing follows the existing shared 32px rule but Warrior Defence was not separately acting at that exact instant. The focused test covers image-failure glyph fallback and unchanged Armor Breaker/Stunned/Scoff mapping. Existing architecture/style documents already define the whole-set/shared-status rule, so no new stable rule was needed. No broad suite, separate reviewer, commit, or push.

## 2026-11-03 — UI-048: Warrior Berserker Skill, Passive, and Status Artwork Integration

Registered the owner's four 128×128 Moon Slash, Warlust, Strike of Meteorite, and Blood Frenzy PNGs by stable skill ID in `web-ui/lib/battle/assets.ts`. The three active skill cards and the existing non-commandable Blood Frenzy passive card now use their art in Battle and Hero Gallery. `status.bleeding_moon_slash`, `status.warlust`, and `status.blood_frenzy` reuse their matching skill/passive art through the shared `StatusIcon`; `status.armor_breaker` retains its dedicated Armor Break image. Existing glyph and failed-image fallbacks remain. The focused integration check in `web-ui/tests/ui-028-hero-gallery-presentation.test.tsx` verifies the images, status semantics, passive state, Armor Breaker separation, and fallback. No engine, API, gameplay, animation, audio, YAML, CSS, or owner artwork was edited for UI-048.

**Roles:** Core owned this narrow registry/test work and live verification directly; no sub-agent was dispatched. PM, engine, separate test automator, and reviewer had no distinct required workstream. Existing dirty files and owner-supplied images were preserved.

**Validation:** Four supplied PNGs measured 128×128. The focused integrated test passed (1 passed, 22 skipped); scoped ESLint, frontend typecheck, and scoped `git diff --check` passed. In an isolated browser, Gallery loaded all three active images from 128px sources at 38px on 1597px desktop and 32px at 600px compact width, and the passive Blood Frenzy image loaded at 32px; no horizontal overflow. A no-save Debug battle loaded the three active skill images plus disabled Blood Frenzy at 42px. Casting Warlust showed its matching helpful status image at 16px in Team Information. Moon Slash Bleeding, Blood Frenzy status, Hero Stats rendering, and failed-image fallback were verified by the shared-component test, not separately induced in-browser. Existing architecture/style documentation already covers whole-set skill art and shared status rendering, so no stable rule changed. No broad suite, separate reviewer, commit, or push.

## 2026-11-03 — UI-049: Priest Discipline Skill, Passive, and Status Artwork Integration

Registered the owner's exact 128×128 Penance, Holy Word Redemption, Holy Word Punishment, and Holy Concentration PNGs by stable skill ID in `web-ui/lib/battle/assets.ts`. The three runtime active skill cards and Gallery Active Skills use their images; the Gallery-only Holy Concentration passive reference uses its image without becoming a Battle command. `status.holy_word_redemption` and `status.holy_word_punishment` reuse matching skill art in the shared StatusIcon. Neither Penance nor Holy Concentration gains a fabricated persistent status. Existing glyph/failure fallback, status semantics, and skill availability remain unchanged. `web-ui/tests/ui-028-hero-gallery-presentation.test.tsx` adds one focused integrated check. No engine, API, mechanics, animation, audio, CSS, editorial YAML, or owner PNG was changed for UI-049.

**Roles:** Core owned the narrow registry/test work and browser verification directly; no sub-agent was dispatched. PM, engine, separate test automator, and reviewer had no distinct required workstream. Existing unrelated dirty/owner files were preserved.

**Validation:** All four PNGs measured 128×128. Focused integrated UI test passed (1 passed, 23 skipped); scoped ESLint, frontend typecheck, and scoped `git diff --check` passed. In an isolated browser, standalone Gallery loaded the three active images at 38px on 1597px desktop and its Passive tab loaded Holy Concentration at 32px on a 600px compact width; no horizontal overflow. A no-save Debug 1v1 battle loaded only the three active Priest Discipline skill images at 42px (plus the existing No Fourth Skill placeholder), with no Holy Concentration command. Casting Holy Word Redemption loaded its helpful status art from a 128px source at 16px in Team Information and Hero Stats, with name and remaining-round text. Punishment status and failed-image glyph fallback were covered by the focused shared-component test but not separately induced in-browser. The 16px status icon remains compact by existing design; no clipping was observed. Existing architecture/style rules already cover whole-set skill art and shared status rendering, so no new stable rule was needed. No broad suite, separate review, commit, or push.

## 2026-11-06 — UI-050: Battle Instruction Content and Visual Manual Redesign

Replaced the short Instruction text with six single-chapter views: Quick Start; Battle Formats; Formations & Attack Types; Battle Interface; Turns, Rounds & Victory; and Effects & Tactics. Desktop uses gold-selected vertical chapters; compact layouts use a labelled select. Previous/Next, attack-type tabs, and nine numbered interface markers support keyboard interaction. The Interface chapter uses a current 1597×822 no-save 2v2 battle capture at `web-ui/public/game-images/manual/Battle_Instruction_Interface.png`, with a clearly labelled schematic if the image fails. Rule-bearing formation diagrams, position percentages, round caps, and timeout example are presented as HTML/CSS facts audited against the current Python engine, not computed combat logic. Player-facing prose lives in `web-ui/content/battle-instruction/manual.yaml`; `README.md` there explains `npm run content:build` and restarting the dev server. The strict builder/schema and generated typed module live under `web-ui/scripts/` and `web-ui/lib/manual/`.

**Changed for UI-050:** `web-ui/components/manual/BattleInstructionExperience.tsx`, Instruction-specific `web-ui/app/globals.css` rules, `web-ui/content/battle-instruction/{manual.yaml,README.md}`, `web-ui/lib/manual/battleInstructionContent{,Types,.generated}.ts` (the generated module is `battleInstructionContent.generated.ts`), `web-ui/scripts/build-battle-instruction-content.mjs`, `web-ui/public/game-images/manual/Battle_Instruction_Interface.png`, `web-ui/package.json`, `web-ui/tests/{ui-027-manual-gallery,ui-050-battle-instruction,ui-050-battle-instruction-content}.test.*`, and `docs/web-ui/{WEB_UI_ARCHITECTURE,Style_Guide,Screen_Flow}.md`. No ManualDialog, BattleScreen, Stage Map, Python/API, gameplay, contract, save, or owner-controlled review file was changed for UI-050.

**Roles and review:** Core recorded moderate UI/content and navigation risk, dispatched the UI developer for component/content/CSS/tests, the engine developer for read-only rule verification, and the reviewer for independent rules/accessibility/navigation review. PM was omitted because Core could sequence the bounded workstreams; a separate test automator was omitted because the UI owner wrote focused coverage. Reviewer found two P2 issues—attack-type tab ARIA/keyboard semantics and missing required chapter-content validation. UI developer fixed both; reviewer rechecked and approved, with 8/8 focused tests passing. No unresolved reviewer finding remains.

**Validation:** Relevant frontend tests passed 50/50 before the two review fixes; final focused UI/content tests passed 23/23. Typecheck and generated-content check passed. Full lint had 0 errors and one pre-existing unused `_signal` warning in `web-ui/tests/battle-transparency-preview.test.tsx`. Production `npm run build` passed after the review fixes; vinext emitted only its informational route-classification caveat. `git diff --check` passed. In an isolated browser, standalone Instruction at 1597×822 showed six chapters and the `/stages?manual=open` Back link with no horizontal overflow; at 800×700 its chapter select and internal vertical scroll worked without overflow. The current screenshot loaded with nine aligned markers; keyboard focus/selection and the labelled schematic fallback were checked. In a no-save Debug battle, embedded Instruction kept the `/debug` URL and two combatants mounted, showed no extra outer ×, returned via Back to the Manual menu, and Escape closed to the same battle with focus restored to the Manual gear. No non-Debug persisted battle was launched. Existing unrelated dirty and owner files were preserved. No commit or push.

## 2026-11-06 — UI-051: Portraits and Name Popups in Battle Turn Order

`web-ui/components/battle/BattleScreen.tsx` now requests the existing `sidebarPortrait` asset for each authoritative turn-order combatant. Its focusable, non-command turn card shows a popup containing only that combatant's runtime name on pointer hover or keyboard focus. The popup is portalled outside the clipped header strip, positioned beneath the inspected card, and horizontally clamped to the viewport. Turn order, one-based sequence numbers, current gold treatment, acted treatment, and card sizing remain unchanged. `web-ui/app/globals.css` adds portrait cover crop, focus indication, and the compact popup without altering the header geometry. `web-ui/tests/battle-screen.test.tsx` covers 1v1/3v3, duplicate definitions with different runtime names, portrait paths, current/acted state, hover/focus dismissal, broken-art fallback, and no command submission. `docs/web-ui/Style_Guide.md` records this stable presentation rule. No asset registry, source art, engine, API, or battle-rule changes.

**Roles:** Core recorded this as low-risk, local presentation work and directly owned the UI change, focused test, browser inspection, and closeout. No subagent was dispatched. PM, engine, separate test automator, and independent reviewer had no distinct proportionate workstream.

**Validation:** The affected BattleScreen test file passed 30/30; frontend typecheck, targeted ESLint, content check, and `git diff --check` passed. An isolated no-save Debug 3v3 battle at 1597×822 and 1000×650 showed all six registered sidebar portraits cropped within unchanged cards; the rightmost name popup appeared directly below its card, legible and unclipped. The focused test exercised 1v1 and broken-image fallback; these were not separately induced in the live browser. The browser's 1000×650 layout has pre-existing command-deck text compression outside this task's turn-order scope. Existing unrelated `docs/web-ui/UI_Review.md` edits were preserved. No commit or push.

## 2026-11-06 — UI-052: Warrior and Paladin Profession Icons in Battle Hero Cards

`web-ui/lib/battle/assets.ts` now resolves six owner-supplied profession PNGs by stable hero definition ID: Warrior Weapon Master, Defence, and Berserker; Paladin Retribution, Protection, and Holy. `web-ui/components/battle/HeroCard.tsx` requests that profession art in the existing top-right badge instead of faculty-only class art. The shared resolver falls back to a class image or initial for unprovided definitions, while failed art yields an initial. No source PNG, badge CSS, portrait, card/Stats layout, skill/status data, battle mechanic, or API contract was changed. `web-ui/tests/ui-052-profession-icons.test.tsx` checks exact paths, both sides, duplicate-definition use, unprovided specializations, failed-image fallback, and card hierarchy. `docs/web-ui/Style_Guide.md` records the stable badge rule.

**Roles:** Core directly owned this low-risk local registry/render change, focused validation, browser inspection, and closeout. No subagent was dispatched. PM, engine, separate test automator, and reviewer had no distinct proportionate workstream.

**Validation:** All six supplied PNGs measured 128×128. Focused UI/component tests passed 38/38; frontend typecheck, targeted ESLint, generated-content check, and `git diff --check` passed. In an isolated no-save Debug 3v3 battle, all six specified heroes appeared across friendly and enemy Team Information cards with the correct image URLs loaded at 26×26 CSS px. At 1597×822 and 1000×650, icons remained visible within the unchanged gold-bordered badge and did not shift the hero name, HP/status rows, highlight, or Stats button. Missing/failing art was covered by focused tests rather than separately forced in the live browser. Existing unrelated UI-051 and owner review edits were preserved. No commit or push.

## 2026-11-06 — UI-053: Complete Profession Icons in Battle and Hero Gallery Intro

Registered the owner's Mage Comprehensiveness, Rogue Comprehensiveness, Priest Comprehensiveness, and Priest Discipline icon paths in the existing definition-ID profession map in `web-ui/lib/battle/assets.ts`. `web-ui/components/battle/HeroCard.tsx` continues to use the shared resolver; its icon now keys by definition ID so a failed image cannot persist when that card changes hero. `web-ui/components/manual/HeroGalleryExperience.tsx` displays that same mapped icon beside the selected faculty/specialization heading for all ten heroes, with a specialization-specific accessible label and existing initial fallback. The scoped `web-ui/app/globals.css` rules add a restrained gold frame and place long specialization text on its own full-width line at narrow widths. `web-ui/tests/ui-052-profession-icons.test.tsx` and `web-ui/tests/ui-027-manual-gallery.test.tsx` cover the new mappings, both Battle sides, all ten standalone Gallery identities, embedded Gallery, and failed/missing-art fallback. `docs/web-ui/Style_Guide.md` records the stable identity treatment. No owner PNG, engine/API, YAML, combat, or navigation changes were made.

**Roles:** Core directly owned this low-risk shared frontend mapping, component change, focused testing, browser inspection, and closeout. No subagent was selected or dispatched. PM, engine, separate test automator, and reviewer had no distinct proportionate workstream; Core performed targeted visual inspection.

**Validation:** Focused frontend tests passed 32/32 across the two affected files; frontend typecheck, targeted ESLint, generated-content check, and `git diff --check` passed. In an isolated browser, standalone Gallery at 1597×822 loaded the Priest Comprehensiveness icon beside the heading; at 390×844 the icon and full specialization line fit without horizontal overflow. The same icon loaded in the battle-embedded Gallery. In a no-save Debug 3v3 Battle, all four newly registered icons loaded from their exact URLs across friendly/enemy side cards at the unchanged 26px size, alongside two previously registered Warrior/Paladin icons. The tests covered all ten Gallery definitions and failed/missing-image fallback; each icon was not individually inspected in the live Gallery. No independent review or broad suite was needed for this presentation-only task. No commit or push for UI-053.

## 2026-11-06 — UI-054: Vertical Profession Icon Placement in Hero Gallery Intro

`web-ui/components/manual/HeroGalleryExperience.tsx` now places the existing shared-registry profession icon first in the selected hero's profile identity, followed by full-width faculty and specialization headings, then the unchanged introduction. `web-ui/app/globals.css` replaces the Gallery-only two-column gold badge with an unframed, transparent, left-aligned icon area: 96×96px desktop, 80×80px tablet, and 72×72px narrow, with `object-fit: contain` and a 14px/12px heading gap. The focused assertion in `web-ui/tests/ui-027-manual-gallery.test.tsx` verifies icon-before-text order and intro continuity for all ten heroes while retaining failed-art fallback. `docs/web-ui/Style_Guide.md` records this stable presentation. The Battle badge, icon registry, figure, Gallery content, navigation, and mechanics are unchanged.

**Roles:** Core owned this low-risk local Gallery markup/CSS change, focused test, browser inspection, and closeout directly. No subagent was selected or dispatched. PM, engine, separate test automator, reviewer, and separate UI developer had no proportionate independent workstream.

**Validation:** Focused Gallery/Battle badge tests passed 32/32; frontend typecheck, generated-content check, scoped ESLint, and `git diff --check` passed. In an isolated browser, Paladin Holy, Warrior Weapon Master, and Mage Comprehensiveness each loaded the correct icon at 1597px desktop, 820px tablet, and 390px mobile widths. Measured areas were 96/80/72px respectively; icon-to-faculty gaps were 14/14/12px; icon, faculty, specialization, and intro had the same left edge, and the icon area had 0px border, no background or shadow. No horizontal overflow appeared. Screenshots of Holy desktop, Weapon Master tablet, and Mage mobile showed the intended hierarchy and uncropped artwork. At 320px, Comprehensiveness wraps over two lines without collision or horizontal overflow; the pre-existing roster-card labels are cramped at that extra-narrow width and were not changed. Existing embedded Gallery integration uses this same component and remained covered by the focused test; it was not separately reopened in-browser for UI-054. No independent review, broad suite, commit, or push.

## 2026-11-06 — UI-055: Compact Profession Icon and Faculty Row in Hero Gallery

`web-ui/components/manual/HeroGalleryExperience.tsx` now groups the existing profession icon and faculty heading in one compact first row; the specialization occupies its own full-width second row, and the unchanged introduction follows immediately. `web-ui/app/globals.css` sizes the transparent, unframed `object-fit: contain` icon area at 68px desktop, 64px tablet, and 56px narrow, with 14px/12px horizontal spacing and balanced narrow specialization wrapping. `web-ui/tests/ui-027-manual-gallery.test.tsx` updates the existing identity-order/fallback assertion. `docs/web-ui/Style_Guide.md` records the current stable rule. No icon mapping, Battle badge, owner artwork, Gallery selection/skills/navigation, engine, or API change was made.

**Roles:** Core selected and dispatched only `ui-developer` (`/root/ui055_ui`) for markup, CSS, and the focused test. Core handled browser verification and documentation closeout. PM and engine had no related workstream; a separate test automator and reviewer were explicitly excluded by the owner. The UI engineer reported completion with no requested code changes pending.

**Validation:** Focused Gallery/Battle badge tests passed 32/32; targeted ESLint, frontend typecheck, generated-content check, and `git diff --check` passed. In an isolated browser at 1597px and 390px, Paladin Holy, Warrior Weapon Master, Mage Comprehensiveness, and Priest Comprehensiveness all loaded their icon in a 68px or 56px area beside the faculty with measured horizontal gaps of 14px or 12px. Faculty was vertically centred; the specialization and intro began at the full information-column left edge. All four icon images used `object-fit: contain`, with 0px wrapper border, no background or shadow, and no horizontal overflow. Screenshots were visually checked for Holy, Weapon Master, Mage, and Priest across desktop/mobile; a further 320px Warrior check showed no clipping or overflow. Source-image transparent padding causes slight variation in apparent symbol weight, but no per-hero transform was added. Standalone and battle-embedded Galleries share this component; the embedded path remained covered by the focused test and was not separately reopened in-browser for UI-055. No broad suite, separate review, commit, or push.

## 2026-11-06 — UI-056: Corner-Only Frame for Battle Profession Icons

`web-ui/components/battle/HeroCard.tsx` wraps the existing profession image/fallback in a non-interactive 26×26px `.profession-icon-frame`. `web-ui/app/globals.css` removes the image's continuous gold border and draws eight 1×7px gold strokes on the wrapper, forming four short L-shaped corners with all side middles open. The pseudo-element ignores pointer input; image, dark background, `object-fit`, fallback, and card hierarchy remain unchanged. `docs/web-ui/Style_Guide.md` records the Battle badge rule. No Gallery icon, shared image mapping, owner PNG, engine/API, combat, or other Battle UI change was made.

**Roles:** Core selected and dispatched only `ui-developer` (`/root/ui056_ui`) for scoped markup/CSS and focused check. Core performed isolated browser verification and documentation closeout. PM and engine had no workstream; separate test automator and reviewer were omitted for this very low-risk visual change.

**Validation:** Focused profession-icon component tests passed 16/16; targeted HeroCard ESLint and `git diff --check` passed. In an isolated no-save Debug 1v1 battle at 1597×822 and 1000×650, both friendly and enemy icons loaded in 26×26px frames. Browser styles confirmed the full image border is 0px, the decoration has eight 7px/1px gradient strokes with open side middles, and its pointer events are disabled. Screenshots showed readable art, labels, HP, and Stats controls; no Gallery regression was observed in the focused code boundary. The 1000×650 command deck has pre-existing compressed text outside this task. Failed-image fallback was covered by the focused component test, not separately forced in the live browser. No broad suite, independent review, commit, or push.

## 2026-11-07 — UI-057: Status Tooltip Remaining-Rounds Wording

`web-ui/components/battle/StatusIcon.tsx` now renders `Remaining rounds: N.` in the shared duration string used by both the visible tooltip and accessible name. Updated affected exact-copy assertions in `web-ui/tests/components.test.tsx`, `battle-screen.test.tsx`, `ui-016-status-prevention.test.tsx`, `ui-033-hero-stats-unit.test.tsx`, `battle-transparency-003.test.tsx`, and `ui-028-hero-gallery-presentation.test.tsx`. Four-round, stacked, null-duration, and details-updating behavior is explicitly covered. Counts, lifecycle, icon art, and styles remain unchanged. Stable style/architecture docs did not define the old wording and needed no update.

**Roles:** Core selected and dispatched only `ui-developer` (`/root/ui057_ui`) for component copy, affected assertions, and focused verification; Core owned final diff review and documentation. PM, engine, separate test automator, and reviewer were omitted as directed for this low-risk copy change.

**Validation:** Core reran the focused five-file frontend suite: 83/83 passed, including the generated-content precheck. The UI engineer separately reported 9/9 focused UI-028 status/art cases and 31/31 component cases passing. A full UI-028 presentation-file run hit an unrelated pre-existing CSS regex assertion at line 831; no CSS changed in UI-057. `git diff --check` passed. No browser check was required for this text-only change. No commit or push.

## 2026-11-07 — UI-058: Battle Instruction Screenshot and Nine-Marker Realignment

Replaced `web-ui/public/game-images/manual/Battle_Instruction_Interface.png` with the exact owner-supplied 1913×954 image, verified by matching SHA-256. `web-ui/app/globals.css` displays the entire image at its natural aspect ratio instead of a 16:9 cover crop, centres all nine bubbles on image-relative anchors, adds keyboard focus styling, and keeps the bottom bubbles within bounds at narrow widths. The overlaid caption is hidden on the real screenshot so it cannot cover the speed/auto controls; the schematic fallback remains. `web-ui/content/battle-instruction/manual.yaml` and its generated `web-ui/lib/manual/battleInstructionContent.generated.ts` keep Preview & Confirmation wording truthful to the screenshot's changing bottom command button. `web-ui/tests/ui-050-battle-instruction.test.tsx` verifies all nine marker selections and failed-image fallback. Battle gameplay, other chapters, and Manual navigation are unchanged.

**Roles:** Core handled the single UI/asset workstream directly; no sub-agent was dispatched. PM, engine, separate tester, and reviewer had no distinct scoped workstream. Existing unrelated dirty and owner files were preserved.

**Validation:** The focused Battle Instruction suite passed 6/6; its generated-content precheck and `git diff --check` passed. In an isolated browser at 1597, 820, 390, and 320 CSS-pixel widths, the 1913×954 source displayed proportionally with no crop, horizontal overflow, outside marker, or pairwise marker overlap. Visual inspection confirmed the nine topics point to Team Information, Round/Turn, battlefield target, acting hero, skill cards, bottom command/preview, battle log, speed/auto, and resign respectively. All nine overlay buttons selected their matching detail when clicked at 320px. The readable marker list and detail remain usable at that width, but the fully scaled screenshot's embedded labels are necessarily too small to read; this is the narrow-layout limitation. The schematic fallback is covered by the focused test rather than a forced live network failure. No broad suite, independent review, commit, or push.

## 2026-11-08 — UI-059: Chapter 03 2v2 Formation Hero Silhouettes

`web-ui/components/manual/BattleInstructionExperience.tsx` now renders Chapter 03's two 2v2 formations with the same blue/red rounded-top hero-slot silhouettes used in Chapter 02. Slot numbers and friendly/enemy order remain correct; Front/Rear labels sit beneath each shape, `VS` remains centred, and each 2v2 board has an explicit accessible description. Scoped rules in `web-ui/app/globals.css` arrange the four silhouettes and labels without changing Chapter 02 styling or Chapter 03's three 3v3 oval diagrams. `web-ui/tests/ui-050-battle-instruction.test.tsx` covers both 2v2 arrangements, labels, numbering, colours through class assignment, accessible descriptions, and unchanged Chapter 02/3v3 structure.

**Roles:** Core handled this single UI workstream directly; no sub-agent was dispatched. PM, engine, separate tester, and reviewer had no distinct workstream. Existing owner review and planner edits were preserved.

**Validation:** Focused Battle Instruction tests passed 7/7, targeted ESLint passed, and `git diff --check` passed. Isolated browser screenshots at 1597px, 390px, and 320px showed both 2v2 diagrams with legible position labels and no clipped silhouettes, text collision, or unnecessary horizontal scrolling. Browser-computed slot style matched Chapter 02's 16px 16px 7px 7px silhouette and blue/red fills. Chapter 02's three diagrams and Chapter 03's three 3v3 diagrams were also checked and remained unchanged. No broad suite, separate review, commit, or push.

## 2026-11-08 — UI-060: Formation Diagram Placement Correction and 3v3 Hero Shapes

Corrected the UI-059 2v2 placement first: Front & Rear now places friendly Front 1 and enemy Front 1 toward the centre, with Rear 2 away; Side by Side stacks Front 1 above Front 2 on both sides. `web-ui/components/manual/BattleInstructionExperience.tsx` now drives all five Chapter 03 diagrams from `duoFormationRegistry`/`trioFormationRegistry` in `web-ui/lib/battle/formations.ts`, using each side's actual slot x/y and Front/Rear class. All three 3v3 diagrams now use Chapter 02's blue/red rounded-top silhouette and preserve their distinct side-specific slot order. The Manual-only coordinate transform, position labels, and generated accessible descriptions do not affect battle placement. Scoped CSS in `web-ui/app/globals.css` provides enough vertical/lateral space for three labelled slots and the central `VS`. `web-ui/tests/ui-050-battle-instruction.test.tsx` covers the two 2v2 corrections, all three 3v3 side/slot relationships, labels, and accessibility. Chapter 02, gameplay, attack rules, and Manual navigation are unchanged.

**Roles:** Core handled the single UI workstream directly; no sub-agent was dispatched. PM, engine, separate tester, and reviewer had no distinct scoped workstream. Existing unrelated owner review edits were preserved.

**Validation and sequence:** Before 3v3 conversion, the corrected 2v2 diagrams passed the focused suite 7/7 and matched the registry in desktop/390px/320px browser checks. The final focused suite passed 8/8; targeted ESLint, frontend typecheck with generated-content check, and `git diff --check` passed. Final isolated browser checks at 1597, 820, 390, and 320 CSS-pixel widths showed all five diagrams contained, without slot/label or `VS` collision or internal/page horizontal overflow. Screenshots confirmed all three 3v3 near/far and vertical orderings; Chapter 02's three format diagrams retained their existing shape and layout. The 320px visual check caused a Manual-only spacing adjustment. No separate live 2v2 battle was opened; registry coordinates and deterministic DOM position assertions supplied the cross-check. No broad engine/API suite, separate reviewer, commit, or push.

## 2026-11-08 — UI-061: 1v1 Duel Diagram in Battle Instruction

Chapter 03 now starts with a `1v1 · Duel` diagram in `web-ui/components/manual/BattleInstructionExperience.tsx`. It uses the existing duel visual positions and the same blue friendly/red enemy rounded-top hero-slot shape as the 2v2/3v3 diagrams, with Hero 1 on each side, `VS` in the centre, and both heroes labelled Front. The card and accessible description explicitly say there is no formation choice. Scoped note styling was added in `web-ui/app/globals.css`; `web-ui/tests/ui-050-battle-instruction.test.tsx` verifies the six-diagram order, duel labels, sides, positions, accessible wording, and absence of formation controls. Chapter 02, existing 2v2/3v3 diagrams, gameplay, attack-type content, and Manual navigation were not changed.

**Roles:** Core handled the single UI workstream directly; no sub-agent was dispatched. PM, engine, separate test automator, and reviewer had no distinct scoped workstream.

**Validation:** Focused Battle Instruction tests 9/9 passed, including generated-content check; targeted ESLint and frontend typecheck passed; `git diff --check` passed. Isolated browser checks at 1597px, 390px, and 320px found no duel-slot clipping, overlap, or page-level horizontal overflow. Desktop and 320px screenshots were visually inspected. No broad suite, separate reviewer, commit, or push for UI-061.

## 2026-11-09 — UI-062: Interactive Formation and Attack-Type Demonstration

Chapter 03 of Battle Instruction now presents one of the five approved 2v2/3v3 formations at a time with a selected friendly attacker, Melee/Ranged Projectile/Ranged Instant control, optional enemy-front-defeated scenario, and labelled per-enemy eligibility/direct-damage multiplier results. The static 1v1 Duel reference remains. The Manual renders Python-authored facts and explanation from a read-only, typed `GET /api/v1/manual/formation-demonstration` catalogue; it does not calculate combat rules, create a battle, or consume RNG. A pure `game/formation_rules.py` boundary is shared by live adapter melee screening and Hero direct-hit multiplier logic, with no intended change to combat results. The frontend validates the exhaustive catalogue and shows an unavailable/retry state rather than guessed rules when it is missing or malformed. The note about formation multipliers versus hit chance/final damage remains permanently visible.

**Files:** `game/formation_rules.py`, `battle_api/{adapter,app,models}.py`, and `heroes/hero.py` provide shared rule authority and the additive contract. `web-ui/lib/manual/formationDemonstration.ts`, `web-ui/components/manual/BattleInstructionExperience.tsx`, Chapter 03 rules in `web-ui/app/globals.css`, `web-ui/content/battle-instruction/manual.yaml`, and its generated `web-ui/lib/manual/battleInstructionContent.generated.ts` provide typed consumption and responsive UI. `tests/test_ui062_formation_demonstration.py`, `web-ui/tests/ui-062-formation-demonstration.test.tsx`, `web-ui/tests/fixtures/formationCatalogue.ts`, and the updated `web-ui/tests/ui-050-battle-instruction.test.tsx` cover parity and interactions. `docs/Technical/Architecture.md`, `docs/web-ui/BATTLE_DATA_CONTRACT_V1.md`, `docs/web-ui/WEB_UI_ARCHITECTURE.md`, and `docs/web-ui/Style_Guide.md` record the stable authority, contract, and presentation rule; this task and completion record provide the delivery evidence. The existing unrelated `docs/web-ui/UI_Review.md` changes and owner-controlled `docs/web-ui/screenshots_debug/UI_Review_Human.md` were not edited for UI-062.

**Roles and review:** PM (`/root/ui062_pm`) mapped the contract-first sequence and risks. Engine developer (`/root/ui062_engine`) owned the pure rule extraction and typed API. UI developer (`/root/ui062_ui`) owned Manual integration, content, CSS, and frontend parser. Test automator (`/root/ui062_test`) added the first Python and frontend parity/interaction suites; Core extended legacy-test migration, malformed-data and keyboard cases, completed browser checks/docs, and reran validation. Reviewer (`/root/ui062_review`) initially hit the usage limit, then completed an independent read-only review after reset and approved with no blocking findings. No role is credited for work it did not perform.

**Validation:** Final relevant backend suites (`test_ui062_formation_demonstration.py`, UI-018, UI-019) passed 53/53; focused frontend Manual suites passed 14/14. Frontend typecheck, full lint, production build, Python compile, and `git diff --check` passed. Lint had zero errors and one pre-existing unrelated `_signal` unused warning in `web-ui/tests/battle-transparency-preview.test.tsx`; Python tests emitted an existing Starlette/httpx deprecation warning. In an isolated local browser, the Manual and read-only API returned 200; desktop 1597px, tablet 820px, and narrow 320px checks showed no horizontal overflow, clear 3v3 side/slot arrangement, and a result rail below the board without badge collision. Toggling front-defeated at 320px marked both Front enemies defeated and a Rear enemy eligible without moving its slot. Native controls and a deterministic Enter-key test cover keyboard selection; the browser automation's Enter/Space simulation was inconclusive, so manual keyboard activation is not claimed. No pixel-level automated visual test exists. Deferred scope: healing/hybrid/periodic/unclassified attacks, hit probability, final damage, and a 1v1 interactive formation. No commit or push for UI-062.

## 2026-11-09 — UI-063: Battle Instruction Layout and Text Legibility

Refined the existing six-chapter Manual without changing formation rules or its interactive contract. Previous/Next buttons now fit their text; the chapter count stays centred, including in a separate visible row at narrow widths. The 1v1/2v2/3v3 Battle Formats cards now show two labelled rows below their illustrations for actual formation options and maximum completed rounds (9/13/15). Chapter 03's specified introductory paragraph was removed through a validated optional-introduction content boundary, while its chapter heading and permanent multiplier caveat remain. The demonstration now uses exactly `2v2 & 3v3 Battle Formation` without its former gold kicker. Slot/position/attacker/result text and spacing were enlarged together, keeping the dense 3v3 board and result rail readable.

**Files:** `web-ui/components/manual/BattleInstructionExperience.tsx`, Instruction rules in `web-ui/app/globals.css`, `web-ui/content/battle-instruction/manual.yaml`, `web-ui/lib/manual/{battleInstructionContentTypes,battleInstructionContent.generated}.ts`, `web-ui/scripts/build-battle-instruction-content.mjs`, `web-ui/tests/ui-050-battle-instruction.test.tsx`, `web-ui/tests/ui-050-battle-instruction-content.test.ts`, `docs/web-ui/Style_Guide.md`, and the task/completion records. Existing UI-062 changes in some of these dirty files were preserved. No Python/API, battle session, rule catalogue, or owner-controlled `UI_Review_Human.md` file changed for UI-063.

**Roles:** Core assessed this as one low-to-moderate UI/content workstream and dispatched only `ui-developer` (`/root/ui063_ui`) for implementation, focused tests, and visual checks. Core reviewed the result and closed documentation. PM, engine, separate test automator, and reviewer were omitted because no distinct cross-system or independent-risk workstream was warranted.

**Validation:** Focused Battle Instruction/content/UI-062 frontend tests passed 17/17; generated-content check, frontend typecheck, targeted ESLint, and `git diff --check` passed. In an isolated local browser at 1613px, 820px, and 320px, there was no horizontal overflow; the dense 3v3 Two Front, One Rear board had no slot collisions or outside-board elements; text-width pagination and a centred visible count were verified. Desktop/tablet format cards maintained equal height, while the 320px 3v3 card is slightly taller because its three options wrap naturally. The agent closed its isolated browser space. No broad suite or production build was needed for this presentation/content refinement, and no independent reviewer was selected. No unresolved UI-063 issue, commit, or push.

## 2026-11-09 — UI-064: Battle Interface Screenshot and Eleven Bubbles

Replaced the Battle Instruction Chapter 04 reference image with the owner's exact 1919×954 capture at `web-ui/public/game-images/manual/Battle_Instruction_Interface.png` and re-anchored all numbered markers to its visible controls. There are now eleven distinct topics: Team Information, Round & Turn Order, Battlefield Targets, Target Preview, Hero Stats, Acting Hero, Skill Cards, Command Confirmation, Battle Log, Battle Speed, and Resign. Target Preview explains supported hover/focus estimates and current target HP; Hero Stats explicitly identifies the clickable gold bar-chart button; Command Confirmation refers to Cast Skill; Battle Speed describes ×1/×1.5/×2 only. The Manual no longer shows the gold `FIELD GUIDE · SIX CHAPTERS` header line. The live Auto Battle control, battle behavior, Manual navigation, and other chapters remain unchanged.

**Files:** `web-ui/public/game-images/manual/Battle_Instruction_Interface.png`, `web-ui/components/manual/BattleInstructionExperience.tsx`, scoped marker/image/header rules in `web-ui/app/globals.css`, `web-ui/content/battle-instruction/manual.yaml`, `web-ui/lib/manual/battleInstructionContent.generated.ts`, `web-ui/scripts/build-battle-instruction-content.mjs`, `web-ui/tests/ui-050-battle-instruction.test.tsx`, `web-ui/tests/ui-050-battle-instruction-content.test.ts`, `docs/web-ui/Style_Guide.md`, and the task/completion records. No Python/API, live Battle UI, or owner-controlled `UI_Review_Human.md` file changed for UI-064; pre-existing dirty changes were preserved.

**Roles:** Core assessed a single low-to-moderate UI/asset/content workstream and dispatched only `ui-developer` (`/root/ui064_ui`) for implementation, focused tests, and responsive visual checks. Core checked the screenshot checksum and final scope, then closed documentation. PM, engine, separate test automator, and reviewer had no distinct proportionate workstream.

**Validation:** The public PNG SHA-256 exactly matches the owner attachment (`5bd6437e283a34479ae4ea5a56875b548ba13703ad94cf1eb3bacb9be53387be`). Focused Manual/content/UI-062 frontend tests passed 17/17; generated-content check, frontend typecheck, targeted ESLint, and `git diff --check` passed. Browser checks at 1613px, 820px, and 320px found no horizontal overflow, marker overlap, or out-of-bounds markers. All eleven image markers opened their matching detail at desktop; all eleven marker-list controls worked at 320px. The failed-image schematic retained all eleven markers and the current selection. At 320px, screenshot-native details are small after proportional scaling; the numbered list and detail panel remain readable and usable. No broad suite, separate reviewer, commit, or push for UI-064.

## 2026-11-22 — Stage 4.2.1: Concurrent Battle Load Tester, local-only

Added `tests/tools/public_battle_load.py`, a guarded standard-library Python CLI for independent Public-player Stage journeys through legal 2v2 → 1v1 → 3v3 battles. It defaults to zero requests, uses separate authenticated sessions/owned slots, follows server-published legal actions, enforces global request/rate/time/error bounds, blocks redirects and ambient proxies, requires extra non-loopback opt-in flags, and emits credential-free metrics/optional exclusive-create CSV. `tests/test_stage421_load_tester.py` adds 16 focused guard, classifier, legal-action, metrics and redaction tests. `docs/Codex/Current_Task.md` records the pre-code selection and local closeout; `docs/Codex/Stage_4_2_1_Implementation_Report.md` contains the exact workflow, production-command **proposal only**, isolation/retention analysis and evidence. No application, frontend, API contract, deployment configuration or owner-controlled UI review file changed for this task.

**Roles and rationale:** PM `/root/load_pm` owned safety sequencing and permanent-record analysis; Python-tool worker `/root/load_engine` owned the CLI; test automator `/root/load_tests` owned focused tests; independent reviewer `/root/load_review` owned safety/contract review. Core owned contract integration, disposable local HTTPS execution, cleanup, documentation and final validation. UI was omitted because the task has no UI work. The reviewer found a real mismatch between classified and published battle-rule rejection codes; it was fixed and covered by tests. Final review approved **local-only** closeout with no remaining P0/P1 finding.

**Validation:** Final focused command `.venv/bin/python -m pytest -q tests/test_stage421_load_tester.py tests/test_release002_batch3_load.py` passed **19/19** (16 new, 3 existing); Python compile and `git diff --check` passed. Default dry-run printed `DRY_RUN_ZERO_REQUESTS`. A disposable loopback HTTPS Public server and Public-v5 SQLite database were used for two two-player samples: first 62/62 HTTP successes but only 1/2 complete 3v3 wins under three Stage attempts; second 143/143 HTTP successes and 2/2 complete 3v3 wins under six attempts, with 0 API/rule/rate-limit/capacity/timeout/tool errors, 13.89 ms average and 19.29 ms P95 request latency, 15 settled battles and 0 unfinished. The isolated DB passed integrity check and had 0 active leases; its four test players and 21 diagnostic/settlement records, temporary TLS files and server were removed with the disposable fixture. No production endpoint or real account was used; no commit or push.

**Remaining gate:** Local figures do not prove GCE/Nginx capacity. The installed Nginx rate threshold is undocumented here. On a durable Public database, test accounts, profiles, diagnostics, settlements and progression have no supported deletion API and would be permanent. The report's cautious first two-player production command is **not executed or authorized**; it requires separate Owner approval, acceptance of permanent dedicated test records, and confirmation of deployed rate limits. Higher concurrency and the final Alpha launch decision remain pending.

## 2026-11-22 — Reusable Dedicated Load-Test Player Pool (Stage 4.2.1 follow-up)

`tests/tools/public_battle_load.py` now explicitly separates create, reuse and reconcile. A private origin-bound `0600` Recovery-Code manifest outside Git, protected by a process lock and atomic writes, preserves dedicated test identities. Create mode resumes provisioning accounts before expanding toward 2/10/30/50/100 at an independently bounded concurrency; reuse recovers the same players, verifies owned slots and stage-3 access, loads rather than creates slots, and uses fresh attempt IDs. Pending battles or uncertain enrollment block silent replacement. An explicit reconciliation mode revokes an interrupted test session/battle and rechecks ownership/access; unrecoverable or missing-code entries remain blocked for operator direction. Existing production opt-ins, dry-run, rate/timeout/request ceilings, no-redirect/TLS policy and credential-free output remain intact. No application/API/GCE configuration or player-owned production data changed. `docs/Codex/Stage_4_2_1_Implementation_Report.md` and `Current_Task.md` record commands, security limits and evidence.

**Ownership:** Core handled the single Python-tool workstream, focused tests, isolated integration and documentation. No sub-agent was dispatched for this direct follow-up; UI and game-engine implementation roles were unnecessary because no application code or interface contract changed. Core performed a focused self-review of secret handling, local exclusivity, recovery effects, interrupted markers and permanent-data boundaries.

**Validation:** Focused `test_stage421_load_tester.py` plus the prior `test_release002_batch3_load.py` passed **27/27**; Python compilation and diff check passed. A disposable Public HTTPS/SQLite fixture first created two accounts (142 successful requests), then recovered/reused those same two accounts for 3v3 victories (84 successful requests, zero additional players). The first local recovery attempt failed 400 because the direct-Uvicorn fixture incorrectly declared its own peer a trusted proxy without `X-Forwarded-For`; correcting the disposable proxy setting allowed explicit reconciliation (10/10 successful requests) and reuse. Incremental local expansion 2→3 and 3→4 added exactly one account each, with 71/71 and 37/37 successful requests. The final isolated DB had integrity `ok`, four players/four occupied slots and zero active leases; the private Recovery-Code pool, test DB, certificate/key and server were removed. Test-only mock coverage exercises 2→10→30→50→100 pool targets without touching production.

**Limits:** The local lock does not coordinate copied pools on different hosts; recovery revokes a prior session and can invalidate an unfinished battle, so only one canonical private pool may be operated and interrupted accounts require explicit reconciliation. An uncertain enrollment before the one-time code is persisted cannot be automatically repaired; it blocks replacement pending operator investigation. No production request, commit or push was made. Production test records would be permanent; separate Owner approval, installed-rate-limit confirmation and load-level authorization remain required.

## 2026-11-24 — Pre-Stage 5.1 local Development environment recovery

The Mac mini's LAN frontend and API were long-lived processes started on 1 November before the current explicit Development-mode startup settings took effect. The browser showed the Public `Enter the Valley` dialog and requested `http://10.0.0.137:3001/api/v1/sessions/current`, which direct Vinext returned as HTTP 404; the LAN API health check separately returned HTTP 503 `publicStoreNotConfigured`. This was a stale runtime/configuration problem, not a missing Development route or damaged save. Both old LAN and loopback process pairs were stopped by their verified local PIDs, with no database deletion or reset. The current `make lan LAN_HOST=10.0.0.137` was started as a user-level background job so it survives Codex command-session termination. The running API and frontend now both have `LOCT_RELEASE_MODE=development`; the frontend has `NEXT_PUBLIC_BATTLE_API_URL=http://10.0.0.137:8001`. The API has no Public DB or Development DB override, so its existing repository-local `data/player_progression.sqlite3` remains the Development store. `docs/web-ui/PYTHON_ADAPTER_API.md` now documents the stale-process 404 symptom, exact restart/verification path, and Development/Public isolation warning. No application source, Production server, Production database, deployment, account, or gameplay rule was changed.

**Ownership:** Core handled runtime diagnosis, local process recovery, browser/API verification and the documentation note directly. No sub-agent or independent reviewer was dispatched; there was no separate implementation workstream, and the minimum fix was a local service restart rather than application code.

**Validation:** The restarted local API returned HTTP 200 from `/api/v1/health` and its OpenAPI included Development battle/debug routes. The browser at `http://10.0.0.137:3001` showed `LOCAL ADVENTURE`, loaded all five existing occupied slots, and sent `/api/v1/save-slots` to port 8001 with HTTP 200. Slot 1 loaded into Stage Map and Warrior's Barrack; the previously completed Battle 1 replay launched, accepted legal Mage/Paladin commands, and reached an authoritative round-5 enemy victory with a battle-complete dialog. Reloading Slot 1 showed its updated last-played timestamp and all nine previously completed Warrior battles still complete; Heroes, Progression and Stages requests returned HTTP 200, with no observed post-restart 404. A new reward/progression increment was intentionally not attempted because every local slot was occupied and preserving existing saves took priority. Focused release-isolation tests passed **6/6** with one existing Starlette/httpx deprecation warning; no application-code regression suite was needed. Production was not accessed or modified. The first transient Codex-owned server session ended when that command session was lost, so the final local services were moved to the persistent user-level background job and reverified. An unrelated observation is that the Battle Auto Battle checkbox did not issue player actions during this smoke test; no gameplay/UI change was made under this recovery task. No commit or push.

## 2026-11-26 — BUG-004: Battlefield-relative Hero Scaling — Owner Accepted / Closed

The Owner completed the Human Playtest and approved the existing shared battlefield-relative scene-scale implementation. The Owner explicitly accepts two residual risks with **no further action within Stage 5.1**: (A) the existing battlefield-size discontinuity at viewport breakpoints, including the 1599/1600 Monitor transition; and (B) the current small-screen hero sizes and interaction experience, including approximately 30 CSS px far figures in Pad Mini/Phone 3v3. No scaling, formation, hit-area, or HUD layout change was made for this closeout. The measurements, screenshots, scope, and risk details remain in `docs/Codex/Stage_5_1_Implementation_Report.md`; `docs/Codex/Current_Task.md` now records the closed state. This closes BUG-004 only, not Stage 5.1 or its release gates.

**Ownership and review:** Core recorded the Owner's decision and updated the project records. The earlier BUG-004 implementation, browser measurements, and tests were handled by Core. No sub-agent or independent reviewer was dispatched for BUG-004; the Owner's Human Playtest supplies the final visual acceptance, not independent reviewer approval.

**Validation and remaining gates:** Previously recorded BUG-004 validation includes 53/53 focused tests, 561/561 frontend tests, TypeScript typecheck, Public build, and six landscape browser modes plus the portrait guard. This documentation-only closeout did not rerun application tests or access Production. Stage 5.1 still requires lower-edge long-content and zoom-specific BUG-002 popup sign-off, an immutable reviewed candidate/hash and final build/diff/schema checks, rehearsal of old/new compatibility against a protected live-data copy, backup/rollback readiness, and separate Owner approval before Batch E Production deployment/rollback validation. Final Alpha launch approval remains separate. No commit or push was made for this closeout.

## 2026-11-27 — BUG-005: Acting Hero Panel Overflow & 1v1 Formation Vertical Alignment — Owner Accepted / Closed

The Owner completed the Human Playtest and approved both the Acting Hero card/name-overflow fix and the 1v1 foot-anchor adjustment. Monitor/Laptop Large allocate moderately more command-deck width to the Acting Hero card while retaining four equal skill cards and approximately stable Battle Log width. Long names wrap; compact skill cards keep their names and status readable. Both duel foot anchors changed from Battlefield Y=80% to the existing 2v2 Front/Rear Y=68% ground line; duel X/scales, individual hero rates, BUG-004 scene scaling, and all 2v2/3v3 coordinates remain unchanged. No implementation was changed for this closeout.

**Evidence and accepted limits:** The previous BUG-005 implementation passed 50/50 focused tests, 563/563 full frontend tests, typecheck, Public build, lint with zero errors/one existing warning, and diff check. Browser measurements covered all seven presentation modes, responsive resizing, fullscreen, different-size duel figures, 2v2 Front/Rear anchors, 3v3 unchanged anchors, long-name containment, target selection, and viewport-safe preview. The saved after screenshots and measurements are in `docs/Codex/Stage_5_1_Implementation_Report.md`. The automated before-screenshot capture failed, and Side-by-Side 2v2/all three 3v3 formations were not individually replayed for this follow-up. The Owner explicitly accepted these documented testing limitations. The Owner's Human Playtest is visual acceptance, **not** an independent code review.

**Closure boundary:** Core updated `Current_Task.md`, the Stage 5.1 plan and implementation report, and this completion record only; no application tests were rerun for this documentation-only closeout. BUG-005 is closed, but Stage 5.1 is not. Remaining release-candidate gates include lower-edge/long-content and zoom-specific BUG-002 popup sign-off, independent review of the final integrated diff, an Owner-authorized immutable candidate with final regression/build/hash/manifest checks, protected-copy old/new compatibility rehearsal, and backup/rollback readiness. Batch E Production deployment/observed rollback/redeployment and final Alpha launch each require separate Owner decisions. No commit, push, deployment, Production access or data change was performed for this closeout.

## 2026-11-27 — Stage 5.1 BUG-001–005 set — Owner Accepted / Closed

The Owner expressly closed all five Stage 5.1 bugs and requested no further bug-specific action. BUG-001–003 retain their previously recorded implementation, tests and independent review in `docs/Codex/Stage_5_1_Implementation_Report.md`; BUG-004/005 retain their individual Human Playtest acceptances above. For BUG-002, lower-edge/long-content and zoom-specific browser checks remain **unperformed**. The Owner accepts that documented evidence limitation for bug closeout; it is not represented as a passed check. This decision supersedes the earlier BUG-002 visual-sign-off item as a *bug* completion gate. No code, UI, combat rule, data, or Production system was changed for this documentation-only closure.

The prior Owner-authorized source commit `9182d68e` was pushed to `origin/main`; this new closure entry itself is not committed or pushed. Closing the bugs does **not** complete Stage 5.1 release/rollback validation or approve the final combined source as a release candidate. Independent integrated review, final build/test and artifact evidence, protected-copy compatibility rehearsal, backup/rollback readiness, and separately authorized Batch E remain distinct release matters. Final Public Alpha launch also requires its own Owner decision. No further work, commit, push, deployment or Production access is initiated by this closeout.

## 2026-11-27 — Stage 5.1 Batch D: Final Validation & Release Preparation — local work complete

Feature Freeze held; BUG-001–005 were not reopened and no application, engine, UI, API, dependency or configuration source changed. Core ran one final integrated regression/build/isolation cycle, compared deployed-versus-candidate Public schema/persistence/configuration source, and prepared the provisional RELEASE-004 notes/manifest/build sequence and conditional Batch E backup/deploy/actual-rollback/redeploy procedure. Files changed for this Batch D record: `docs/Codex/Current_Task.md`, `docs/Codex/Stage_5_1_Bug_Fix_Release_and_Rollback_Validation.md`, `docs/Codex/Stage_5_1_Implementation_Report.md`, `docs/Technical/Public_Deployment_Runbook.md`, and this file. One `reviewer` (`/root/stage51_batchd_review`) was dispatched for the independent combined-source review; Core owned validation and release preparation. PM was omitted because one Core-coordinated stream sufficed; UI/engine implementers were omitted because no implementation was authorized; a separate test automator was omitted because Core ran the single requested integrated cycle.

**Results:** explicit-Development backend **746/746** passed (one existing Starlette/httpx warning); frontend **563/563** passed (jsdom warnings); typecheck, lint (zero errors/one existing unused `_signal` warning), Development build, Public build, Public artifact policy, Python compile and Public route/isolation tests **6/6** passed. Reviewer independently ran 12 focused backend and 27 focused frontend tests, checked the combined `230c00b9..9182d68e` diff, and reported **no P0/P1 finding**. One P2 optional test-hardening suggestion concerns a direct target-preview portal/bounds unit test; the accepted BUG-002 evidence gap is not represented as passed. The candidate and Owner-reported deployed source `db7f3395` have identical Git blobs for `battle_api/progression.py`, `public_config.py`, and `public_db_ops.py`; relevant Python/frontend dependency manifests are unchanged, and no new Public environment variable was introduced. The local Public artifact's provisional digest and exact commands are recorded in the implementation report; they are not a final approved release hash.

**Gate:** the source is proposed for Owner release-candidate approval, with provisional identifier `RELEASE-004-9182d68e` only if that exact frozen source is selected. Actual Production account/save data, installed protected environment, backup freshness, disk headroom, old/new protected-copy rehearsal and rollback were not inspected or performed because Production access was prohibited. They remain Batch E preflight/operation gates, not verified compatibility claims. The final integrated review is complete, but no candidate, release ID, tag, deployment or Alpha launch has been approved. No commit, push, Production request or deployment occurred in Batch D. Stop at Owner approval; any further Git or Production action needs separate authorization.

## 2026-12-08 — Stage 6.1 WP2.1 Batch 2A Demo Edition Technical PoC — local implementation complete; Owner review pending

Core selected and dispatched `ui-developer` for the shared-code static packaging proof, `game-engine-developer` for the isolated Demo API/real engine battle, `test-automator` for integrated security/regression coverage, and `reviewer` for independent anonymous-session/API review. Core owned integration, the browser check, the reviewer finding fix and this evidence record. A separate project-manager was omitted because the two bounded gates and Core's sequence were sufficient. No unavailable agent is counted as having reviewed the result.

Gate A produced a ZIP with a root `index.html` and relative assets (102 files, 91,267,212 bytes extracted, 90,188,857 compressed), reused the shared battle presentation and representative hero art, and passed a real local Chrome iframe/background/image check. It remains fixture-only, not an integrated playable Demo or live Hero Gallery. Gate B added a separate process-local Demo namespace/service with opaque tokens, exact Origin checks, temporary state, authoritative Stage 1 2v2 battle/settlement, session isolation, expiry, bounded capacity and request limits; it does not open the Public database. Reviewer reproduced an initial concurrent battle-cap race; Core fixed it with an atomic pending reservation and two focused regression tests. Reviewer re-reviewed: no remaining P0/P1 finding.

Validation: backend demo tests **18/18** passed (one existing Starlette/httpx warning); frontend focused tests **4/4**, typecheck, focused lint, static build, ZIP integrity, Python compile and diff check passed. Local Chrome iframe loaded the corrected battlefield background with HTTP 200 and no broken visible images; representative catalogue assets loaded. Actual itch.io hosting, full catalogue/API UI integration, cross-browser/audio matrix, deployment capacity and proxy-aware rate limiting remain unproven. Files and exact evidence are in [the Batch 2A PoC report](Stage_6_1_WP2_1_Batch_2A_PoC_Report.md). No Production access, release, telemetry activation, itch.io upload, commit or push occurred. Batch 2B requires separate Owner approval.

## 2026-12-11 — Stage 6.1 WP2.1 Batch 2B Demo Edition — local implementation complete; Owner acceptance pending

The isolated anonymous Demo API and static shared-UI client now support all current campaigns, starter roster and sequential hero/reward unlocks, Learner/Tactics, 12-node Arena, Gallery/Manual, real engine-backed battles and temporary per-session progress. Reload starts fresh; no Public player/save data is used. The local ZIP has 103 files, 91,337,219 extracted bytes and 90,216,335 compressed bytes. Core integrated and browser-tested the result; PM, UI, engine and test roles contributed scoped work, and the independent reviewer approved the API/contract and responsive-header fixes without a blocker.

Focused Demo backend **27/27** and frontend **15/15** passed; relevant broader backend **144/144**, Public isolation/security **27/27** and frontend **89/89** passed. The focused backend suite includes real engine command/settlement paths for 1v1, 2v2 and 3v3. Typecheck, Python compile, source lint (zero errors/one existing warning), static build, archive integrity and diff check passed. A real local Chromium Stage 1 2v2 victory advanced Stage 2; session team retention, reload reset, Gallery/Instruction, local iframe rendering and 760×400 header reachability were checked. The [Batch 2B report](Stage_6_1_WP2_1_Batch_2B_Implementation_Report.md) records exact files, commands, security review, resource figures, browser limitations and the one unintended **read-only** official-site homepage load during diagnosis of a now-corrected overlapping Demo badge. No official-site authentication or data mutation occurred. Actual itch.io hosting, other browsers/mobile hardware and several advanced in-browser paths remain Batch 3 validation, not passed claims. No upload, release, telemetry activation, commit, push or Batch 3 was performed.
