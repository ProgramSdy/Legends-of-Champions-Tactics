# Current Task

**Stage 5.3 Batch D — FINAL LAUNCH READINESS REVIEW COMPLETE AND INDEPENDENTLY APPROVED, 2026-11-29 AEDT; final Stage 5 Owner acceptance pending.** The Owner formally accepted/closed C3 and authorized a consolidated Stage 1–5 evidence review, Stage 6 prerequisite checklist, Stage 5 closure recommendation, independent review, and a documentation-only commit/push. The [Batch D report](Stage_5_3_Batch_D_Final_Launch_Readiness_Report.md) recommends Stage 5 technical closure while carrying explicit Stage 6 launch gates; the reviewer approved with no blocking finding. No application change, Production operation, telemetry enablement, new release, Stage 6 commencement or Public Alpha launch is authorized. Stop at the final Stage 5 Owner acceptance gate.

**Batch D proportional role/sequence gate:** This is a cross-stage evidence and release-gate assessment, not implementation. `project-manager` was dispatched read-only to map Stage 1–5 evidence, unresolved dependencies and the Stage 6 handover; Core owns the report, records, repository inspection and authorized docs-only Git delivery; `reviewer` is reserved for independent final assessment after the draft. `ui-developer` and `game-engine-developer` are omitted because no product code/contract changes are authorized; `test-automator` is omitted because the Owner directed reuse of completed validation rather than new tests. Main risks: confusing stage acceptance with launch authorization, treating the 200 configured battle ceiling as tested capacity, treating dormant telemetry as Production capture evidence, or erasing historical accepted risks. Sequence: reconcile C3 acceptance → assess Stage 1–5 reports and technical state → enumerate Stage 6 prerequisites and conditional go/no-go → independent review → docs-only diff/secret check → commit/push only intended records, excluding unrelated Funding files.

**Stage 5.3 Batch C3 — OWNER ACCEPTED / CLOSED, 2026-11-29 AEDT.** RELEASE-005 is active after backup-first live additive migration, 30/30 settled telemetry-disabled 2v2 load validation (battle P95 1,263.94 ms below 1,307.95 ms), actual RELEASE-004 rollback and RELEASE-005 restoration, and Owner-authorized Single-Release cleanup. Final Production is healthy with zero active leases, SQLite integrity/foreign keys valid, 32 players/33 profiles/160 player-save-slot rows preserved, and 2,572,448 KiB root free. Both Public telemetry gates remain off. The independent reviewer approved with no blocking finding. [Exact C3 evidence](Stage_5_3_Batch_C3_Production_Report.md). The Owner separately authorized Batch D above; **no telemetry enablement or Public Alpha launch is authorized.** Older C2/C1 pending-gate wording below is dated history.

**C3 role/sequence gate:** This is a high-risk Production/data-operation task, not an application implementation. Selected and actually dispatched `project-manager` for read-only sequencing/stop-gate assessment (the first dispatch hit a usage limit; a reset follow-up completed), `test-automator` for read-only load-tool/account/metrics preparation, and `reviewer` for independent final operational evidence review after execution. Core alone owns all Production commands, database and release switches, performance test, cleanup and documentation. `ui-developer` and `game-engine-developer` are omitted because no UI, combat, API or schema design change is authorized; reselect on a source-level defect. Sequence: local archive/dependency verification → fresh read-only server/zero-lease/data/config/disk preflight → protected backup and isolated migrated-copy/RELEASE-004 compatibility → streamed independent staging → offline live migration and activation → bounded smoke and 30-player performance → actual rollback/redeploy → conditional cleanup → independent review/report. Critical stop gates: active player battle, identity/config mismatch, DB integrity/fingerprint drift, insufficient real disk/WAL margin, failed old-code compatibility, interrupted load accounts, unexpected 429/error or unhealthy service. No stale DB restore over player progress.

**Stage 5.3 Batch C2 — RELEASE-005 PREPARED; OWNER ACCEPTANCE PENDING, 2026-11-29 AEDT.** The frozen release source is commit `b06a2df253e157b52f2b348b2948432429508b31`, annotated tag `RELEASE-005-b06a2df2`, both verified on GitHub. The clean-tag, allowlisted, default-off Public archive and its verified SHA256/manifest/notes are in the local `LoCT-Releases` store. Focused validation and final independent release-integrity review passed; the C2 report below records the exact evidence and proposed C3 gates. This final status entry is documentation-only and does not change the release tag/package. **Stop for Owner acceptance; no Production access, migration, deployment, telemetry enablement or C3 test is authorized.**

**Owner release-tree decision:** The unrelated Funding PDF and Google Docs pointer are excluded from the RELEASE-005 commit and archive and left untouched locally. Any earlier pending-decision wording below is superseded.

**Current Owner decision:** Batch C1 is formally accepted and closed. Its older pending-acceptance checkpoint below is retained as historical evidence and is superseded by the C2 authorization. C2 must stop at its own Owner acceptance gate; C3 is not authorized.

**C2 preparation checkpoint:** The [C2 release report](Stage_5_3_Batch_C2_Release_Preparation_Report.md) records the reviewed scope, focused regression, default-off Public build, frontend build-time/backend runtime gate distinction, allowlisted package design and proposed C3 backup/migration/disk/performance procedure. Independent review found no C1 source defect but requires the allowlisted archive audit and a decision on two unrelated Funding files before final Git/tag/package. No Production operation has been performed.

**Stage 5.3 Batch C2 — OWNER AUTHORIZED RELEASE-005 PREPARATION, 2026-11-29 AEDT; in progress.** The Owner formally accepted/closed Batch C1 and authorized final release-scope review, proportionate validation, Git commit/annotated tag/push, local immutable package/checksum/manifest/notes, and a C3 deployment plan. **Pre-work role gate:** This is a high-risk release-integrity and operations-planning task with no requested application implementation. Select `project-manager` for dependency/approval/disk/rollback sequencing, `test-automator` for bounded final validation and default-off gate evidence, and an independent `reviewer` for release scope/secret/package/rollback review after integration. Core owns release-tree reconciliation, documentation, Git/tag/package and final remote verification. `ui-developer` and `game-engine-developer` are omitted because Batch B/C1 application code is already implemented and no new UI/backend behavior is authorized; reselect if a release-blocking source defect is found. Preserve unrelated owner files and the established no-Production boundary. No Production access, live migration, deployment or live telemetry enablement; **stop at C2 Owner acceptance before C3**.

**Stage 5.3 Batch C1 — P0 finding corrected and independently reviewed, 2026-11-29 AEDT; FORMAL OWNER ACCEPTANCE PENDING.** The Owner accepted the original C1 evidence but withheld formal closure until the authenticated hard-reload telemetry/CSRF race was resolved. `TelemetryProvider` now waits for the existing Public session bootstrap to leave `loading` before its first telemetry POST; no CSRF/auth control or backend contract changed. Focused UI tests **9/9**, typecheck and lint (zero errors/one existing warning) passed. An isolated real Public browser without follow-up interaction observed authenticated session GET **200** then landing POST **202** after a 31-minute analytics timeout, with no new 403; immediate repeat reload added no session/event. Anonymous GET **401** then landing POST **202** and default-off zero-request behavior passed. The independent reviewer approved with no blocking finding. Full evidence and C2/C3 unapproved plan are in the [C1 report](Stage_5_3_Batch_C1_Validation_Report.md). **Stop at the C1 Owner acceptance gate; no Production access, RELEASE-005, C2, commit or push.**

**Historical C1 correction pre-code role gate:** This security-sensitive change affected one frontend/auth sequencing boundary. Selected and actually dispatched: `ui-developer` owned the telemetry readiness implementation; `test-automator` owned focused frontend regression cases; `reviewer` performed independent final review. Core owned local Public browser/API verification, documentation and integration. The first UI/test dispatch wave was interrupted by usage limits and resumed after reset; both roles then completed. `project-manager` was omitted because there was one short dependent implementation/test/review sequence; `game-engine-developer` was omitted because the backend CSRF rule and telemetry contract were unchanged. Principal risks checked: CSRF relaxation, retry loop, duplicate events/sessions, gameplay blocking and default-off regression.

**Historical initial C1 validation checkpoint — 2026-11-28 AEDT:** Batch B was **Owner accepted / closed**. The [C1 report](Stage_5_3_Batch_C1_Validation_Report.md) records the real isolated-Public browser journey (acquisition/player/save, 2v2 victory, 1v1 defeat and same-encounter retry, team switch, return session, optional feedback), three authoritative battle records, restricted exports, 29/29 focused tests and extended unmodified RELEASE-004 migrated-copy compatibility including a real Stage 1 completion and a separate controlled reward-settlement fixture. It also preserves the original 403 capture finding, now superseded by the focused correction above. No Production access, live migration, release, code change, commit or push occurred in the initial validation pass.

**Historical Batch B acceptance — 2026-11-28 AEDT:** The Owner accepted the local P0 implementation and independent review. Backend 773/773 and frontend 568/568 passed, as did typecheck, lint (one existing warning), Public build, Python compilation, diff check, disposable additive migration and initial unmodified RELEASE-004 old-code compatibility. Exact evidence and role ownership are in the [Batch B report](Stage_5_3_Batch_B_Implementation_Report.md). Public collection remains default-off; acceptance of implementation did not authorize Production, privacy policy, release or deployment.

**Pre-code role/sequence gate — Core:** This is a high-risk cross-system persistence, API, frontend, privacy and measurement task. Selected roles: `project-manager` owns workstream dependencies and risk coordination (dispatched first); `game-engine-developer` owns additive Public schema, migration and post-commit authoritative battle/identity capture; `ui-developer` owns bounded first-party browser/session capture and configurable external Settings Menu link; `test-automator` owns deterministic KPI, isolation, migration and UI regression tests; `reviewer` owns independent final security/correctness/rollback review. Core owns KPI/export/operational integration, documentation and final validation. No role is omitted. Dispatch implementation specialists after this gate; testing and review follow integrated code in coordinated waves because only three child slots are available. Sequence: schema/contract → backend and UI integration → KPI/export/retention → focused and isolated-copy compatibility tests → independent review → report. Major risks: telemetry in critical transactions, incorrect KPI denominators, an old-release-incompatible schema, unsafe anonymous ingress/export, SQLite write contention and collection accidentally enabled in Public.

**Historical gate — Stage 5.3 Batch A Owner review and scope refinement, 2026-11-28 AEDT:** The Owner accepted the main telemetry gap findings and set the P0/privacy/KPI/external-feedback boundaries. The [revised Batch B plan](Stage_5_3_Batch_B_Telemetry_Implementation_Plan.md), [Technical proposal](../Technical/Pre_Alpha_Telemetry_Architecture.md), [Batch A analysis addendum](Analysis/2026-11-28_Stage_5_3_Pre_Alpha_Telemetry_Gap_Analysis.md) and Marketing requirements were updated. Batch B implementation was subsequently approved as recorded above. The Stage 5.2 closure and older entries below are preserved as historical status.

**Stage 5.2 — OWNER ACCEPTED / CLOSED, 2026-11-28 AEDT.** After the accepted actual rollback/redeployment, the Owner authorized Single-Release cleanup. The inactive RELEASE-003 server directory was verified unused and removed; RELEASE-004 remains active and healthy without a cleanup restart. The verified local RELEASE-003 archive and both release tags remain preserved. Exactly **1,472,604 KiB** was reclaimed; follow-up free root space is **2,312,728 KiB (75% used)**. Public database integrity, 32 players, 32 profiles, 160 save slots, zero leases and 329 settlements remain intact; the protected backup remains. See the [Stage 5.2 report](Stage_5_2_Implementation_Report.md). **Next: Stage 5.3 Final Launch Readiness Review, not yet commenced or authorized for execution by this closure.** Stage 6 Public Alpha launch remains separate.

The remaining Stage 5.2 and Stage 5.1 entries below are historical checkpoints, superseded by this closure status.

**Stage 5.2 — Rollback Validation executed 2026-11-28 AEDT; STOP at Owner acceptance.** After the Owner finished the active manual-test battle, zero leases and healthy Production passed a fresh preflight. A protected pre-operation backup was verified; the application was actually switched RELEASE-004 → RELEASE-003, smoke-checked, then switched back to RELEASE-004 and smoke-checked. Live Public player/save/progression/reward rows matched the backup exactly; the live DB was not restored or overwritten. The first API interruption was bounded by first unhealthy and first confirmed healthy samples at <23 seconds (API startup near 10 seconds); the redeployment monitor measured API **8.199 seconds** and Web **5.544 seconds**. Final RELEASE-004 is healthy, both releases remain installed, and root free space is **840,172 KiB (91% used)**. See the [Stage 5.2 report](Stage_5_2_Implementation_Report.md). **Do not remove RELEASE-003 or begin Stage 5.3/launch without separate Owner decisions.**

The dated preflight and Stage 5.1 entries below are historical checkpoints; their then-current stop instructions are superseded by the Stage 5.2 execution result above.

**Stage 5.2 — Rollback Validation, authorized 2026-11-28 AEDT; preflight HALTED safely.** One non-test-player active battle lease was present and remained active on recheck, so no backup, service switch, Production mutation or rollback was performed. RELEASE-004 and API/Web/Nginx remained healthy; Public DB integrity/schema and player/save counts passed, with 841,600 KiB free (91% used). See [Stage 5.2 implementation report](Stage_5_2_Implementation_Report.md). Resume only after a fresh zero-active-lease preflight and adequate disk check; do not abandon the battle. Stage 5.2 is **not complete** and awaits the actual rollback/redeployment and Owner acceptance.

**Current gate — 2026-11-28 AEDT: Stage 5.1 OWNER ACCEPTED / CLOSED.** The Owner accepted the RELEASE-004 Production deployment and validation. Observed API interruption was approximately 11 seconds; Public health, player entry/manual flows, one settled 2v2 test-account battle, database integrity and preservation of player/save data passed as recorded in the [implementation report](Stage_5_1_Implementation_Report.md). The latest read-only follow-up found 828,252 KiB free (91% used), the principal residual operational risk. Both installed releases, release tags and local archives are preserved. **Next: prepare Stage 5.2 actual rollback validation, but do not execute rollback/redeployment or other Production changes without separate Owner authorization.** Stage 5 and Public Alpha launch are not closed. The following dated deployment checkpoint preserves its then-pending status as historical evidence.

**Stage 5.1 RELEASE-004 Production deployment — executed 2026-11-27; STOP at Owner acceptance.** The Owner authorized an immediate maintenance window. `RELEASE-004-fe332708` is active at `/opt/loct/current`; API, Web and Nginx are healthy. The protected release-time SQLite backup and isolated old/new compatibility checks passed. The verified archive was streamed directly into a new release directory; unchanged Linux runtimes were copied independently, with the copied `uvicorn` launcher corrected to the new path. An API monitor observed ~11 seconds of interruption (11:10:49–11:11:00 UTC). Public HTTPS, browser start/player-entry/manual, Public Engineering-route absence and one bounded existing-test-account 2v2 battle/settlement passed. Live DB integrity/foreign keys are clean; 32 players, 32 profiles, 160 save-slot records, zero active leases and 326 settlements remain after the one expected smoke-battle settlement. The old release and local archive are preserved. Root disk has 841,760 KiB (~822 MiB) free at 91% use; monitor this constraint. Full evidence and the expected one-test-account session/last-played changes are in `Stage_5_1_Implementation_Report.md`. **Stage 5.1 is not Owner-accepted/closed yet. Do not perform the planned Stage 5.2 rollback exercise, commit/push, or Alpha publication without separate authority.**

**Follow-up read-only stability check, 2026-11-28 AEDT:** At 2026-11-27 21:26 UTC, RELEASE-004 was still active; API, Web and Nginx remained active; external HTTPS health and web root returned 200; the Public database remained integrity `ok` with 32 players, 32 profiles, 160 save-slot records, zero active leases and 326 settlements. RELEASE-003 remained installed. Free root space measured 828,252 KiB (91% used). No new Production change, test battle, rollback or restart occurred in this check.

**Stage 5 roadmap / RELEASE-004 deployment-preparation gate (2026-11-27):** The Owner accepted RELEASE-004 candidate preparation and the initial read-only Production preflight, and confirmed the separate local RELEASE-003 archive is backed up. The current authoritative sequence is [Stage 5–6 Roadmap](Stage_5_and_6_Roadmap.md): **5.1 deploy and verify RELEASE-004; 5.2 actual rollback to RELEASE-003 and redeploy RELEASE-004; 5.3 final launch-readiness review; Stage 6 itch.io preparation, tester onboarding/feedback, then Public Alpha publication.** Stage 5 is archived only after Owner acceptance of 5.3. The frozen application source/package/tag remain `RELEASE-004-fe332708`; BUG-001–005 stay closed. Read-only sizing favors streamed extraction with copied unchanged runtimes, retaining the old installed release: projected ~852 MiB free after staging/backup/restore copies, versus ~387 MiB if the archive is also stored on the VM. See the roadmap and implementation report for assumptions and stop gates. **Stop at Stage 5.1 Production Deployment approval.** No Production write, service restart, deployment, disk expansion, rollback, commit or push is authorized by this task.

**RELEASE-004 candidate approval / preflight (2026-11-27):** The Owner accepted Batch D and authorized a documentation-only final commit, annotated exact-commit release tag, GitHub push, immutable local Public package, and read-only Production preflight. The application source remains byte-for-byte the validated `9182d68e` tree; only documentation is pending in the final commit. Read-only preflight confirmed installed `RELEASE-003-db7f3395`, active API/web/Nginx, Public schema v5 and battle revision 2 with SQLite integrity `ok`, 32 players/profiles, 160 owned slot records, zero active battle leases, protected 0600 environment/DB files, daily backup timer active with a 2026-11-27 backup, and 2.5 GiB free disk. No Production modification or deployment is authorized. The final RELEASE-004 suffix must come from the actual approved commit, not the earlier provisional `9182d68e` label. Batch E deployment, actual rollback/redeployment, and final Alpha launch still require separate Owner decisions.

**Batch D local work completed 2026-11-27; STOP at Owner release-candidate approval.** Feature Freeze holds and BUG-001–005 remain Owner-accepted/closed. Core ran one integrated backend/frontend, build/isolation and offline compatibility cycle, then prepared the release notes, provisional manifest and conditional Batch E procedure in `Stage_5_1_Implementation_Report.md`. One `reviewer` (`/root/stage51_batchd_review`) independently reviewed the combined source and found no P0/P1 issue. PM was omitted because this was one coordinated release-preparation stream; UI/engine implementers were omitted because no bug or feature implementation was authorized; a separate test automator was omitted because Core ran and recorded the one requested integrated cycle. Backend 746/746 and frontend 563/563 passed, as did typecheck, lint (one existing warning), Development/Public builds, Public API/asset isolation and Python compile. Public schema/persistence/config modules are byte-identical to the reported deployed source. Actual Production data/configuration, protected-copy old/new rehearsal, backup and rollback were **not** verified because Production access was prohibited; these remain Batch E preflight/operation gates. The proposed release sequence is RELEASE-004, with provisional ID `RELEASE-004-9182d68e` only if the Owner approves that exact frozen source. No commit, tag, push, Production access, or deployment occurred in Batch D; no final release ID or candidate approval is asserted.

**Owner decision (2026-11-27): Stage 5.1 BUG-001–005 are OWNER ACCEPTED / CLOSED.** The Owner authorizes closing all five bugs with no further bug-specific implementation or verification. For BUG-002, the previously recorded lower-edge/long-content and zoom-specific browser-evidence gaps are accepted as limits of the bug closeout, **not** retrospectively claimed as tested. BUG-004/005 retain their separately recorded accepted limitations. This closes the bug set only; it does not assert that Stage 5.1 release/rollback validation or the Final Public Alpha Launch Readiness Review is complete. No release-candidate approval, Production deployment/rollback, or new work is inferred from this decision. The prior Owner-authorized commit `9182d68e` was pushed to `origin/main`; this closure record is uncommitted. Do not commit, push, deploy, or access Production without a separate request.

**Owner acceptance (2026-11-27): BUG-005 — OWNER ACCEPTED / CLOSED.** The Owner completed the Human Playtest and approved both the Acting Hero card overflow/layout correction and the 1v1 ground-anchor adjustment. The documented evidence limits—no saved before screenshot and no individual manual replay of every Side-by-Side/3v3 formation—are accepted for this BUG-005 closeout; no further BUG-005 implementation is requested. Monitor and Laptop Large allocate more deck width to the Acting Hero card while four skill cards remain equal and the log approximately stable. Duel foot anchors now use the 2v2 Front/Rear 68% ground line instead of 80%; duel X/scales and 2v2/3v3 geometry remain unchanged. Details and prior validation are in `Stage_5_1_Implementation_Report.md`. **BUG-005 closure does not complete Stage 5.1 or authorize a commit, push, Production access/deployment, or Batch E.**

**Owner acceptance (2026-11-26): BUG-004 — OWNER ACCEPTED / CLOSED.** The Owner completed the Human Playtest and approved the current shared battlefield-relative scene scale without further scaling or HUD layout changes. Two residual risks are explicitly accepted with **no further action within Stage 5.1**: (A) the existing battlefield-size discontinuity at viewport breakpoints, including the 1599/1600 Monitor transition; and (B) the current small-screen hero sizes and interaction experience, including approximately 30 CSS px far figures in Pad Mini/Phone 3v3. The 1897×868 Laptop Large reference remains calibrated to a 1351×560 battlefield, BG03 cover scale 0.87956, and hero scene rate 0.7. Existing seven modes, formation coordinates/depth, individual scales, combat authority, and BUG-001–003 remain unchanged. See the BUG-004 evidence and risk record in `Stage_5_1_Implementation_Report.md` and screenshots in `Analysis/BUG-004/screenshots/`. **BUG-004 closure does not complete Stage 5.1 or authorize Batch E, a commit/push, Production access, or deployment.**

**Historical assignment (2026-11-24): Stage 5.1 — Bug Fix Release & Rollback Validation.** The Owner authorized Core to proceed with **Batches A–D** of `docs/Codex/Stage_5_1_Bug_Fix_Release_and_Rollback_Validation.md`: fix the three confirmed bugs, verify them, and prepare a reviewed release candidate. **Batch E — production deployment and actual rollback validation — still requires separate Owner approval after candidate review.** Do not deploy, change the live GCE server, or treat release-candidate preparation as Public Alpha launch authorization. The original BUG-002 browser-evidence requirement covered every `battlePresentationConfigFor` viewport mode—monitor, laptop-large, laptop-medium, pad, pad-mini, phone and portrait; the later Owner decision above accepts the remaining evidence gap for bug closeout. The Owner resolved the BUG-003 Tactics Level ambiguity by reusing existing specialization AI. Preserve existing player data and the installed capacity setting of 200. Stage 4 remains Owner-accepted/closed; final Alpha launch approval remains pending.

## Stage 5.1 pre-code coordination gate — Core, 2026-11-24

This is a cross-boundary gameplay validation, Engineering-only control, responsive UI, and release-candidate task. The Owner confirmed that Debug Auto Battle must reuse each hero's existing specialization AI (no new Tactics Level). Selected and dispatched: game-engine-developer owns authoritative duplicate-team validation and Development-only AI action boundary; ui-developer owns player selection, popup positioning, and Debug-only control/lifecycle; test-automator owns independent backend/frontend regression coverage. Reviewer is selected for a later independent integrated review wave after validation. Core owns sequencing, seven-mode browser evidence, documentation, and release-candidate handoff. Project-manager is omitted because the approved batch plan already supplies dependencies and Core is coordinating the three workstreams directly.

Sequence: baseline/contract inventory → A/B implementation in parallel → C integration on the agreed API boundary → focused and broad regression, real browser matrix, Public isolation and artifact checks → independent review and candidate record. Do not begin Batch E. Principal risks: a duplicate check that uses display name/faculty instead of stable profession ID, a Public route bypass for auto actions, overlapping automatic commands, popup stacking or focus regressions, and claiming a release candidate without seven-mode visual evidence or independent review.

## Stage 5.1 Batches A–D local checkpoint — Core, 2026-11-25

BUG-001–003 implementation is in the shared worktree and independently reviewed
with no P0/P1 finding. Explicit-Development backend full regression passed
746/746; frontend full regression passed 555/555; typecheck, lint (zero errors,
one pre-existing warning), Python compile, Development/Public builds, Public
route/artifact isolation, and diff check passed. Real local-browser checks
covered all seven presentation modes, status/target-preview bounds, and a
Debug 1v1 Auto Battle action followed by safe disable. The exact evidence,
role contributions, and manual limits are in
`docs/Codex/Stage_5_1_Implementation_Report.md`. Lower-edge long-content and
zoom-specific popup sign-off, an immutable candidate/hash, and rehearsed old/new
compatibility against a protected live-data copy were open at that checkpoint.
The later Owner decision above accepts the popup evidence gap for bug closeout.
No commit, push, Production access/deployment, actual rollback, or database
change has been made. Stage 5.1 is **not Completed**; Batch E still requires
separate explicit Owner approval.

## Historical status — Stage 4 closure and earlier assignments

**Current status (2026-11-23): Stage 4 — Performance & Load Testing is OWNER-ACCEPTED / CLOSED.** Stages 1 and 2 are complete for their defined Alpha scope; Stage 3 is Owner-accepted. The final Stage 4.3 production run had 30/30 selected players start and settle a battle, and a read-only server observation found 30 simultaneous active leases. The installed battle-capacity setting is now 200, but only 30 concurrent leases were demonstrated. The authoritative measurements, prior 10/20-player runs, unsuccessful earlier 30-player participation attempt, and limits are in `docs/Codex/Stage_4_2_1_Implementation_Report.md`. **No further Stage 4 production load testing is currently authorized.**

**Next gate: Final Public Alpha Launch Readiness Review — not yet approved or completed.** Review remaining launch requirements and accepted residual risks, then seek an explicit Owner go/no-go decision. Stage 4 closure does not authorize launch, a new implementation stage, 50/100-player tests, or production changes. See `docs/Codex/RELEASE_002_Public_Launch_Readiness_Checklist.md`.

## Historical Stage 4.2.1 assignment and local closeout

**Original assignment (2026-11-22): Stage 4.2.1 — Concurrent Battle Load Tester.** Core was initially authorized to implement a guarded Python load-testing tool and verify it only against a local or isolated environment. The original brief is `docs/Codex/Stage_4_2_1_Concurrent_Battle_Load_Tester.md`. At that point, no production load test, production write, live GCE change, or use of real player accounts was authorized. Later production trials and the capacity-only change had separate Owner approvals; see the implementation report. Tool support for 10/30/50/100 players did not itself authorize a live escalation.

**Local implementation completed 2026-11-22; production trial not authorized.** The guarded CLI, 16 focused new tests, disposable two-player HTTPS Public API run, data-isolation/retention analysis and independent local-only review are recorded in `docs/Codex/Stage_4_2_1_Implementation_Report.md`. The successful second local sample was 2/2 complete 3v3 friendly victories with 143/143 requests succeeding; this does not establish deployed GCE or Nginx capacity. The proposed first production command is **only a proposal** in that report and still requires separate Owner approval, confirmation of installed rate limits, and acceptance of permanent dedicated test-player records. No further Stage 4 load level was started.

**Reusable-pool follow-up completed locally 2026-11-22.** At the Owner's direct request, the tester now has explicit protected create/reuse/reconcile modes and incremental pool-size targets. The dated follow-up in `Stage_4_2_1_Implementation_Report.md` records the additional focused tests, disposable HTTPS creation/recovery/reuse, privacy controls and interrupted-run procedure. The current test file has 24 focused cases; no production run, production data change or higher-concurrency load level occurred. The initial Stage 4.2.1 validation above remains its historical evidence.

## Stage 4.2.1 pre-code coordination gate — Core, 2026-11-22

This is a security- and data-sensitive external test tool, not a game or UI
feature. Selected: project-manager (safe sequence, data/production gates),
Python/API implementation specialist (guarded CLI and actual Public contract),
test-automator (independent deterministic guard/metrics/local integration tests),
and reviewer (final independent security and correctness review). The first
three were dispatched before implementation; reviewer is reserved for the
post-validation wave. UI-developer is omitted because no frontend work is
authorized. Core owns documentation, integration and final handoff.

Sequence: verify Public authentication, slot, Stage launch, command and receipt
contracts plus installed-rate-limit unknowns; implement default no-write and
strict non-production targeting; exercise two independent disposable local
players; run focused tests; obtain independent review; record permanent-data
implications and a proposed, **unexecuted**, two-player production command.
Main risks are accidentally hitting the known public host (including redirects),
retaining secrets in output/CSV, unsafe account creation on a durable database,
and mistaking a battle-rule rejection or expired session for performance loss.

## Historical completed assignment — RELEASE-002 Batch 3

**Task:** RELEASE-002 — Batch 3 Implementation: Public Frontend Integration, Deployment Readiness & Final Release Validation

**Status:** Historical Batch 3 implementation completed and independently reviewed. Public HTTPS and core-gameplay milestones passed on 2026-11-19. Stages 1–2 passed their defined checks, and Stage 3 Security & Release Management was Owner-accepted for Public Alpha with residual risks on 2026-11-20. Final Alpha launch readiness remains pending.

**Historical planning snapshot (2026-11-20, superseded):** This earlier documentation update assigned no new Core task. At that date Stages 1–2 were complete for their defined checks, Stage 3 was Owner-accepted, and Stage 4 had not yet started. The Owner reported Nginx hardening, tested rate limiting, HTTPS/TLS with a passed Certbot renewal dry-run, and reviewed SSH/firewall exposure. The selected Single-Release Strategy retained one deployed release; actual rollback was deferred to the next release. Public SSH port 22 with key authentication and local-only seven-backup SQLite protection were accepted Alpha risks. The then-planned Stage 4 sequence was 2, 5, 10 and 20 concurrent players; the actual later production runs and closure are recorded at the top of this file. Do not infer final Alpha launch approval or a tested rollback from Stage 3 or Stage 4. The historical Batch 3 prohibitions below describe its original 2026-11-18 scope, not later separately authorized deployment, battle activation or operations work.

**Owner authorization date:** 2026-11-17

## Objective and authority

Complete Phase 8 (Public frontend integration) and Phase 9 (deployment-readiness tooling, configuration templates, backup/restore, isolated load tests and final release validation) of `docs/Codex/Task_B_Implementation_Plan.md`, with checkpoints A–C. Batch 1 and Batch 2 are complete and independently reviewed: see their implementation reports and `docs/Codex/Completed.md`. The prior `Current_Task.md` explicitly marked Batch 2 complete, so this replaces a finished task, not active work.

The owner's **full attached brief is authoritative**: `/Users/daoyu/.codex/attachments/53ea379a-56cf-4b18-9cf7-d39fb2e77f92/Pasted text.txt`. Read it in full before implementation. This task is a handoff summary, not a reduction of its requirements. **Deployment readiness is not deployment permission:** do not deploy to GCE, expose Public access, change live infrastructure/DNS/TLS/firewall, migrate a real database, launch the game, commit or push without separate owner authorization. Keep `BATTLE_API_ENABLE_PUBLIC_BATTLES` default-off; `=1` is allowed only in isolated local integration/test environments.

## Preparation and baseline

Read `docs/README.md`, `docs/onboarding/ONBOARDING_SUMMARY.md`, `docs/Codex/{Project_Rules,Agent_Roles,Current_Task,Task_B_Implementation_Plan,Task_B_Batch_1_Implementation_Report,Task_B_Batch_2_Implementation_Report}.md`; `docs/Technical/{Architecture,Networking,Player_Data_and_Save_System}.md`; and `docs/web-ui/{WEB_UI_ARCHITECTURE,Style_Guide,Screen_Flow,BATTLE_DATA_CONTRACT_V1,PYTHON_ADAPTER_API}.md`. Read selected role definitions. Inspect the **actual** Batch 1/2 API contracts and current `web-ui/lib/battle/liveProvider.ts`, Startup, Stage/Arena/Battle screens, session/save callers, `battle_api/{app,public_identity,progression}.py`, release configuration, tests, build scripts and deployment files. Do not assume the original plan's endpoint shapes are final. Record a relevant isolated baseline suite before significant edits; preserve unrelated dirty and owner-controlled files.

## Phase 8 — Public frontend integration

### Player entry, recovery and five slots

Implement a minimal dark-fantasy onboarding flow: Create New Player; validate 3–20 ASCII `[A-Za-z0-9_]` name (preserve case; duplicates allowed); use server-issued Player ID; display the securely generated `XXXX-XXXX-XXXX-XXXX` Recovery Code **only** at issue; Copy; explicit saved-code confirmation via the backend before normal Public access; then show that player's five slots. Explain that losing both session and code prevents self-service recovery. Support code-only Recover Existing Player and authenticated Forgot Recovery Code replacement, which invalidates the old code. No email/password, rename, ordinary Regenerate or unnecessary account feature. Never persist code/token in browser durable storage, URL, analytics or logs.

Centralize a Public session-aware frontend/provider and credentialed, same-origin transport using Batch 1's `Secure; HttpOnly; SameSite=Lax` host-only cookie and actual CSRF/Origin contract. Never read the HttpOnly token or invent client auth. Handle new/existing session, explicit protected refresh (ordinary GET/polling must not renew), sliding expiry, logout, recovery/revocation, CSRF rejection, network failure and multiple tabs. On revocation, stop protected requests, clear sensitive in-memory/player-specific views and return to onboarding/recovery; stale UI must confer no authority. Preserve Development anonymous behavior.

After authentication plus server acknowledgment, keep exactly five player-owned save slots, independent active selection and existing create/load/overwrite behavior. Use authenticated Public APIs; never treat client Player/Profile ID as authority. Keep roster, Stage, Arena, progression and Hero screens functionally and visually stable; avoid broad redesign or cross-player data leakage.

### Battle flow, Resign, warnings and receipts

Connect Public Stage/Arena launch, protected state/command/preview, server terminal/receipt, session errors, capacity/expiry/abandonment and existing 1v1/2v2/3v3 presentation to the **implemented** Batch 2 contract. Do not call Development generic creation or send caller-selected seeds in Public. Preserve combat mechanics and Development completion flow. Do not turn on the default-off Public battle feature gate outside isolated local tests.

Keep the existing Resign Yes/No modal. No sends nothing; Yes sends authenticated server Resign and waits for authoritative acknowledgment before leaving. On failure/timeout, do not claim success; keep a recoverable retry or state-refresh path. Handle Victory, expiration and revocation races without duplicate side effects.

Use Batch 2 `serverNow` and `expiresAt` for non-intrusive, one-time warnings at five and one minute per relevant deadline, correcting clock skew and updating only on authoritative deadline changes. Rerender/polling/UI/preview/playback must not extend server inactivity or duplicate warnings. Do not show a false timeout against server-active state. Server terminal/expired state wins.

Confirmed Victory already has a durable settlement/receipt. Display authoritative outcome and original receipt only; never invent reward or send a second reward-granting operation. Recover the same receipt after a lost response. Terminal-pending failures must not appear as confirmed Victory; offer only backend-permitted recovery. Never retry a timed-out command with a **different** command ID automatically.

**Checkpoint A — Frontend:** Automated and isolated browser checks cover new player/name/code/copy/acknowledgment/recovery/replacement, session refresh/expiry/multi-tab/old-device revocation, five slots, reload/direct navigation, no browser-stored secrets or cross-player data, Public Stage/Arena/state/command/preview, Resign success/failure/retry, 5/1 warnings with skew/rerender, durable receipt recovery, Development parity and desktop/narrow layouts. Resolve failures before Phase 9 closeout.

## Phase 9 — deployment readiness and local release validation

### Reproducible artifacts and configuration

Keep one repository with Development/Public configurations. Verify Public frontend build excludes `/debug`, `/assets` and page-specific engineering bundles; Public API omits Engineering Debug and generic battle creation; no secrets/Development data leak into artifacts; normal assets and player routes remain. Development engineering workflows must continue. Inventory the Production source/runtime/generated/config files needed to deploy. Hiding UI alone is not a security control.

Prepare **templates/runbooks only** for GCE e2-micro (~1 GB), one FastAPI worker, Nginx, same-origin HTTPS, persistent SQLite, process supervision/restart, frontend build, secure cookie, exact Origin/CSRF, trusted proxy/client IP, environment variables, logs, safe upgrade and rollback. Mark required domain/IP/certificate/topology values as unknown; do not provision or modify cloud infrastructure. Do not add Redis/PostgreSQL/Kubernetes/extra workers without an approved need.

Review recovery HMAC/verifier key, session/CSRF material, DB path, proxy/Origin, release mode and battle gate. No secret in source, DB, frontend bundle, docs or logs; Public missing critical settings fail closed, with no Development fallback. Document restrictive file permissions and protected backup/recovery of the verifier key.

### SQLite backup, schema and rollback

Implement locally testable **consistent SQLite online backup** tooling: daily backups, pre-release backup, seven daily retained, separately designated release backups, integrity check and isolated restore validation; plan protected off-VM GCS transfer and credentials. Do not raw-copy a live WAL database. If GCS credentials/access are unavailable, mark remote transfer **NOT VERIFIED**, not successful. Never overwrite live DB during a restore drill. Document schedule, retention, commands, integrity/schema checks, key recovery and rollback limitations.

Document explicit clean Public v5 initialization, durable path and `public_battle_schema_revision=2` verification. Prepare the backup-first, offline upgrade path from legitimate Batch 1-shaped databases if needed, and test it **only on disposable copies**. Runtime must not silently rewrite schema. Do not import Development v4 saves or migrate a real DB.

### Load and release gates

Run isolated representative tests for 20 simultaneous 3v3 battles and 21st rejection, one-per-player, concurrent commands, session recovery, expiry/Resign capacity release, concurrent Victory settlement, SQLite contention/busy, disk-full/write-failure and restart reconciliation. Measure CPU, peak RSS, transaction/lock behavior, latency, failure counts and recovered capacity. Local results **do not prove e2-micro capacity**; if measured risk warrants, recommend a lower limit. Do not claim GCE/TLS/proxy/GCS behavior verified without actual evidence.

**Checkpoint B — Security/artifact/operations:** Public and Development builds/mode routes, default-off battle gate, cookie/CSRF/Origin/trusted proxy/rate limit, DB role/schema fail-closed, no secrets, backup and isolated restore, startup missing-config failure all pass locally; deployment-only checks remain visibly pending.

**Checkpoint C — Stress and final regression:** Batch 1, Batch 2, RELEASE-001, Development backend, frontend integration, typecheck/lint/build, Stage/Arena/combat, fault/concurrency and capacity checks pass or have explicit truthful blockers. Record exact commands, counts, warnings, failures and limitations. Do not hide or weaken tests, use live player data, or present local VM-independent measurements as GCE evidence.

## Documentation deliverables and stop

Update directly affected Technical, web-ui/API, deployment and operational docs. Create `docs/Codex/Task_B_Batch_3_Implementation_Report.md` with Phase 8/9 implementation and changed files; onboarding/code/session/CSRF/five-slot/battle/Resign/warning/receipt behavior; build exclusions; GCE/Nginx/secret readiness; backup/restore and schema-upgrade evidence; stress measurements; exact tests; reviewer findings; and remaining deployment-only validation. For every significant claim label **IMPLEMENTED**, **LOCALLY VERIFIED**, **REQUIRES DEPLOYMENT VERIFICATION**, **BLOCKED**, or **NOT IMPLEMENTED**.

Also create `docs/Codex/RELEASE_002_Public_Launch_Readiness_Checklist.md` covering source/build, identity/session, data isolation, battle ownership/capacity, Resign/timeout, settlement, RNG/diagnostics, SQLite backup/restore, HTTPS/Nginx/proxy, GCE resources, rollback/recovery and **owner launch authorization**. Each item needs status, evidence, remaining action and whether it blocks Public launch; clearly mark actual GCE-only checks.

Core must stop for a product-level decision, material gameplay change, unsatisfied security gate, live infrastructure requirement or real DB migration. At completion, report concise results and both file paths, then **wait for explicit owner deployment/Public-launch authorization**. Do not deploy, enable Public users, change live resources, migrate real saves, push, commit/tag/release or declare the game publicly launched.

## Pre-code coordination gate — Core, 2026-11-17

This is a high-risk frontend/authentication plus operations release candidate,
not a Public launch. All five roles are selected with distinct work: PM owns
Checkpoint A→B→C dependencies and stop gates; UI owns Phase 8 frontend and
responsive behavior; engine owns bounded backend contract/backup/schema and
deployment-readiness tooling; test automator owns independent integration,
fault/load and restore coverage; reviewer owns independent security and
readiness review. PM, UI and engine were dispatched in the first wave; test
automator and reviewer are scheduled for later waves under the four-agent
concurrency limit. Core owns cross-boundary integration, documentation and
final validation. No role is omitted. The critical sequence is actual Batch
1/2 contract inventory and isolated baseline → Phase 8 implementation and
Checkpoint A → safe local Phase 9 tooling/validation and Checkpoint B → stress,
full regression and independent review at Checkpoint C. Key risks: secret
exposure in browser state, wrong CSRF/cookie same-origin assumptions,
duplicate battle command on timeout, unacknowledged Resign, incomplete or
unsafe SQLite backup, and claiming local measurements prove GCE readiness.

Before significant edits, the isolated Public baseline
`.venv/bin/python -m pytest -q tests/test_release002_batch2.py
tests/test_release002_batch1_security.py tests/test_release001_isolation.py`
passed **78/78** with one existing Starlette/httpx deprecation warning;
targeted frontend release tests passed **7/7**. Existing dirty work, owner
files, live databases and deployment configuration remain preserved.

## Current closeout checkpoint — 2026-11-18

Batch 3 source, operations templates, the 21-section implementation report,
and the Public Launch Readiness Checklist are in the shared worktree. Focused
Public backend checks pass 96/96; separate explicit-Development backend
regression passes 572/572; relevant frontend groups pass 103/103; typecheck,
lint (one pre-existing warning), Public/Development builds, Python compile,
and diff check pass. Disposable local HTTPS browser checks exercised
onboarding, code acknowledgment/replacement/recovery, five slots, protected
reload/logout, a Public 2v2 preview/command, Resign, and Secure cookie
attributes. Narrow 390px DOM widths fit; screenshot capture timed out twice.
Test-only stale-expectation repairs resolved the five older presentation
files. The **full** frontend suite now passes 58 files/553 tests; one
intervening run had a single intermittent UI-033 timing failure, then its
isolated 6-test file and the next full 553-test run passed. The independent
reviewer rechecked source, the full frontend suite, report/checklist and diff,
then approved local Batch 3 closeout with no remaining P0/P1 code or
documentation-claim issue. This Completed status does not approve deployment
or Public launch.
GCE/Nginx/TLS/GCS/real-legacy-DB and owner-launch gates remain
explicitly open regardless of local results. The local test browser, API,
frontend and disposable DB/certificate were closed/removed. No commit, push,
deployment or real database change occurred.

## Agent assignments

**Assessment:** High-risk, cross-system release integration. Select and actually dispatch `project-manager` for A→B→C dependencies/scope and release gates; `ui-developer` for onboarding, session-aware transport, save/battle/Resign/warnings and responsive accessibility; `game-engine-developer` for API/settlement compatibility, safe offline schema/backup tooling and backend security boundaries (no combat-rule edits); `test-automator` for integration, multi-tab/device, backup/restore, stress/fault and mode regressions; and independent `reviewer` for auth/secret exposure, deployment/backup safety and settlement/race review. Core integrates, records actual dispatch/contributions, and may run roles in waves. Keep cross-chat traffic to one completion report or a genuine owner-decision blocker.
