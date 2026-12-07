# Stage 6 — Public Alpha execution plan

**Batch A technical preparation, 2026-12-03:** The Owner authorized minimal local launch preparation. A concise `/privacy` notice and discreet Start Screen link were added without an entry gate; the existing external Game Manual feedback link, exact-ID telemetry classifier, bounded prune and restricted export are reused. The private local load-test manifest identifies 30 ready, distinct `Test_Player_001`–`030` IDs, but Production classification and other internal IDs still require Owner/operator confirmation. Raw telemetry retention is now approved at 90 days and operational logs at 30 days; daily prune templates and operating instructions are prepared, **not installed**. The installed 14-day journald setting does not yet meet the new 30-day target. Public analytics remains disabled pending privacy/consent review; the external Google Form URL, deletion contact, approved export operators and Production configuration remain Batch B/launch gates. No Production access, release, telemetry activation, feedback destination, recruitment or publication occurred.

**Status, 2026-11-29 AEDT: Owner accepted. Stage 6.1 preparation authorized; execution to be coordinated separately with Marketing Chat.** Stage 5 was Owner-accepted and closed as **Technically Ready**. Its accepted Production baseline is the immutable `RELEASE-005-b06a2df2`; the Stage 5 documentation closure commit is `332d1649`. Stage 5 evidence and limitations remain in the [Batch D final readiness report](Stage_5_3_Batch_D_Final_Launch_Readiness_Report.md) and [Completed](Completed.md). This acceptance does not change that release or authorize application changes, Production work, telemetry collection, external recruitment or Public Alpha publication.

## Purpose and decision boundary

Stage 6 shifts effort from technical construction to product validation: acquire the first genuine external players, observe whether they discover strategic options and develop mastery, and use their feedback to improve the playable experience. Keep the approved sequence **6.1 itch.io Store Page Preparation → 6.2 Alpha Tester Onboarding & Feedback → 6.3 Public Alpha Publication**. Preparatory drafting can overlap, but each substage requires a separate Owner acceptance before its successor is executed. No dates, recruitment targets, conversion thresholds, new game features, paid infrastructure, or telemetry policy are approved by this document.

The authoritative technical baseline is [Pre-Alpha Telemetry Architecture](../Technical/Pre_Alpha_Telemetry_Architecture.md). Marketing hypotheses and proposed small-cohort rollout are in the connected Pre-Alpha Launch Plan and Marketing Strategy documents under `docs/Marketing/`; they are not observed player results. The [Public deployment runbook](../Technical/Public_Deployment_Runbook.md) remains the operational source for the installed system.

## Pre-execution decisions common to all substages

| Decision or evidence | Accountable responsibility | Gate |
| --- | --- | --- |
| Public privacy notice, consent applicability and publication point, including external feedback platforms | Owner with appropriate privacy/legal review; Technical verifies implemented collection boundary | Written approval before enabling collection or inviting external testers; no assumption that a notice alone supplies required consent. |
| Final raw-telemetry retention and deletion policy | Owner approved 90 days for raw telemetry and 30 days for operational logs in Batch A; Technical verifies cleanup scheduling, backup implications and evidence | Policy approved; Production scheduling/log rotation remains **uninstalled and unverified**. Do not treat approval as permission to collect or purge live data. |
| Exact Production internal-test account classification | Owner identifies Player IDs; authorized operator applies the existing exact-ID classifier and verifies exclusion | No name/prefix guessing; resolve unknown historical test-account status in KPI caveats. |
| Restricted export authority and procedure | Owner names authorized Unix operators; Game Operations/Technical define private destination, access, audit trail, secure transfer and deletion | No public export endpoint or broad account access. Test access and secret redaction before KPI reporting. |
| External Feedback & Bug Report destination | Owner approves credential-free HTTPS URL, form/community ownership, moderation, privacy and response process | The implemented shared **Game Manual** link stays hidden until a valid URL is configured; no in-game survey/API/table. |
| Release and Production activation | Core/Technical prepares a separately reviewed immutable release and backup/rollback plan; Owner authorizes each live step | `RELEASE-005` has browser and API telemetry gates off. Its build-time browser gate cannot be enabled by a server-only environment change. Preserve player data, current battle capacity and Single-Release Strategy. |

## 6.1 — itch.io Store Page Preparation

**Objective:** Prepare an accurate, attractive discovery page that sends interested testers to the existing web game and explains its Pre-Alpha limits without claiming unpublished features or unverified capacity.

**Deliverables:** Draft page title, short/full description, accurate tags, screenshots and short gameplay media where available, browser/device guidance, known-issues and Pre-Alpha notice, privacy/support/feedback links, and a publication checklist. Review rights/provenance for published creative material. Define bounded source/campaign links and a channel log; verify platform settings and community rules before use. Marketing owns positioning and creative drafts; Game Operations owns player-support information; Technical checks the current build and links; Owner approves claims, materials and page visibility.

**Dependencies:** Privacy wording and external-link policy must be settled before any public page promises collection or feedback. Page drafting may precede those decisions; publishing may not.

**Acceptance and Owner gate:** Owner reviews final rendered draft and truthful feature/device claims, rights evidence, working links, privacy text and publication settings. **Acceptance of preparation does not publish the page, recruit testers or authorize telemetry.**

## 6.2 — Alpha Tester Onboarding & Feedback

**Objective:** Make a small initial external cohort able to enter, play, recover access, report issues safely and understand what feedback is requested.

**Deliverables:** Tester invitation and access instructions; Player Name, Recovery Code saving and recovery guidance; supported browser/device and known-limitations notes; approved external survey and bug-report destination(s), moderation/triage owner, response cadence and an instruction not to disclose Recovery Codes or personal secrets; support and incident/pause contacts; first-wave recruitment criteria and channel log. Treat the connected Pre-Alpha Launch Plan's 10–20-person initial wave as a **proposal**, not an approved quota. Separate voluntary survey responses from first-party telemetry; do not infer player-level linkage. Marketing owns recruitment and message testing; Game Operations owns onboarding, feedback, triage and privacy handling; Technical verifies the configured link and end-to-end access; Owner approves cohort, channels, forms and access boundaries.

**Dependencies:** 6.1 page readiness, approved privacy/consent and external-platform handling, final telemetry data policy, exact internal-account classification, authorized export operators, and reviewed release scope. Draft materials can proceed in parallel, but no external invitation or collection before the relevant gates.

**Acceptance and Owner gate:** Owner reviews a test onboarding journey, Recovery Code warning, approved HTTPS feedback path, moderation/access controls, safe reporting instructions and a bounded recruitment/pause plan. **Acceptance of preparation is not permission to invite players or open Public Alpha.**

## 6.3 — Public Alpha Publication

**Objective:** Launch a controlled test only after privacy, release, operations, feedback and measurement gates are met; then use player evidence to decide what to improve or whether to expand.

**Prelaunch evidence and sequence:**

1. Owner approves privacy notice, consent applicability, final retention/deletion policy, internal-test IDs, export operators/procedure, feedback URL and initial tester cohort. Record unresolved limitations explicitly.
2. Technical prepares and independently reviews a **new immutable telemetry-enabled and feedback-enabled release** with Public/Development isolation, security, gameplay, data-compatibility and rollback evidence. Do not mutate `RELEASE-005` or treat its dormant schema as enabled capture.
3. Owner separately approves a controlled Production maintenance window. Recheck zero active battle leases, protected database backup/restore validation, disk headroom, current configuration and stop conditions. Deploy the reviewed release, activate the backend gate only under the approved plan, and verify actual Public collection, consent boundary, event completeness/deduplication, internal-account exclusion, restricted export, deletion behavior and gameplay non-interference.
4. Run an Owner-approved, representative **telemetry-enabled** performance check and compare with the accepted telemetry-disabled 30-player baseline. Measure latency, errors, settlement, CPU/RAM, SQLite contention, disk/WAL growth and lost observations. The configured 200-battle ceiling is not a demonstrated sustainable load.
5. Owner reviews the full go/no-go packet: 6.1 and 6.2 acceptance, privacy/consent, technical/release and enabled-performance evidence, feedback and incident readiness, known issues, pause/rollback criteria, and first-cohort scope. Only an explicit **Public Alpha publication authorization** permits page publication and invitations.

**Post-launch operating loop:** Monitor health, capacity, backups and player-impacting failures; pause recruitment on privacy, data integrity, critical gameplay or service risks. Game Operations triages external reports; Marketing records channel effort and eligible responses; Technical performs restricted, aggregate KPI exports; Owner reviews evidence at an agreed cadence. Report the twelve Stage 5.3 KPI categories with exact denominators, cohort maturity, data completeness and separate API/battle/client error rates. Interpret first/second battle, retries, team changes and D1/D7 as potential Strategic Discovery & Player Mastery signals, not proof from tiny or immature samples. Do not backfill missing pre-activation telemetry. Expansion beyond the first cohort requires a further Owner decision based on observed experience and operational headroom.

## Accepted risks and stop conditions

Stage 5 acceptance retained local-only same-VM SQLite backups, public key-authenticated SSH, a Single-Release server installation (future rollback needs verified local-archive restaging), finite e2-micro disk/memory and no in-progress battle resume. The C3 30-player result was **telemetry disabled** and time-bounded. These are explicit launch-review risks, not automatically resolved by Stage 6 planning. Stop any proposed deployment or recruitment on failed backup/restore, incompatible old/new code, unsafe disk margin, unclassified internal accounts affecting reports, unapproved collection/consent, invalid feedback destination, degraded settlement or material enabled-telemetry performance failure. Never overwrite current player progress with a stale backup merely to roll application code back.

## Next authorized preparation assignment

**Stage 6.1 planning and creative pack is authorized for preparation, with Marketing leading and coordinating execution separately in Marketing Chat.** Marketing owns page content, positioning and promotional materials; Technical Development and Game Operations provide supporting input when needed. Prepare the itch.io page draft, asset/rights checklist and link/privacy placeholders **without publishing or recruiting**. In parallel, seek Owner decisions on privacy, retention, internal-account classification, export operators and the feedback destination. Stage 6.2, any new release, Production activation, telemetry collection and 6.3 publication require separate approval; none is implied by this preparation authorization.
