# Stage 6.1 WP2.1 — Batch 1 Technical Feasibility

**Owner authorization:** 2026-12-07 AEDT. The Owner approved the WP2.1 sequence of Batch 1 Technical Feasibility → Batch 2 Proof of Concept → Batch 3 Integration & Handback, but authorized **Batch 1 only**. This assignment is for Core/Technical Chat. Marketing retains Draft-page presentation and publication-readiness ownership. The local v1.2 `docs/Marketing/Marketing_Strategy.md` and `docs/Marketing/Pre_Alpha_Launch_Plan.md` mirror the authoritative native Google Docs; their WP2.1 handoff and existing Stage 6 gates apply.

## Mission and decision boundary

Determine whether a minimal itch.io HTML wrapper can safely display the **existing HTTPS LoCT game** in an iframe while retaining player identity, session security, save ownership, gameplay and usable presentation. This is an evidence-based, read-only feasibility investigation and PoC **proposal**, not approval of an iframe architecture. Evaluate a direct external-link fallback if embedding is unsupported, unsafe or unusable. Do not assume an itch.io project type, upload artifact, embedding permission, discoverability or indexing eligibility. Check current official itch.io requirements and support ticket `#426611`; its latest response is unknown, and a forum example is not formal platform approval.

## Required baseline reading and evidence

Read `docs/Codex/Project_Rules.md`, `Agent_Roles.md`, `Current_Task.md`, `Stage_6_Execution_Plan.md`, the two v1.2 Marketing documents, `docs/Technical/Architecture.md`, `Public_Deployment_Runbook.md`, `docs/web-ui/WEB_UI_ARCHITECTURE.md`, `BATTLE_DATA_CONTRACT_V1.md`, and directly relevant identity, telemetry and API-contract documents. Inspect actual source and repository-managed deployment configuration rather than assuming historical documentation or templates match the installed VM. Distinguish repository evidence, Owner-reported live configuration, official itch.io documentation, and unverified assumptions. Do not inspect or change the live VM in this batch without separate authorization.

## Investigation questions

1. Map the current browser → Nginx → Vinext/FastAPI request path, Public origin, release boundary and any headers controlling framing. Compare direct access with a proposed itch.io page → itch.io HTML frame → LoCT HTTPS frame chain. Identify the actual parent/child origins, sandbox attributes, iframe permissions and navigation behavior that must be verified.
2. Check whether the proposed chain is allowed by platform/project settings, HTTPS, CSP `frame-ancestors`, `X-Frame-Options`, CORS and the game's Origin/CSRF policy. Identify any required change to frame or security headers, but **do not** make or recommend a blanket security weakening. Confirm whether a minimal HTML wrapper is supported and how a Draft-only, non-public test could be isolated in Batch 2.
3. Trace host-only Secure/HttpOnly SameSite=Lax cookies, session bootstrap/rotation, browser storage, and third-party-cookie restrictions in nested frames. Analyze first-time player creation, Recovery Code acknowledgment/recovery, reload, direct-link return, session invalidation and multiple tabs/devices. Identify where the embedded origin may lose or fail to send credentials and how cross-player save isolation stays backend-enforced.
4. Assess login and recovery UX; Stage/Arena launch, commands and settlement; viewport/responsive presentation, scrolling, fullscreen and audio/autoplay permissions. Include failures such as denied storage, blocked framing, expired session, rejected CSRF, unavailable backend and iframe navigation.
5. Trace existing first-touch acquisition-source handling (`?source=itchio` and bounded campaign tags), consent/privacy boundaries and default-off Public telemetry. Determine whether wrapper navigation or iframe URL construction could lose or duplicate attribution. Do not activate telemetry or collect real-player data.
6. Estimate security, operations and cost implications of each approach, including any Nginx/header changes, static hosting or platform upload constraints, support burden and compatibility with the e2-micro deployment. The direct-link fallback should preserve the current HTTPS game and explain any itch.io classification/indexing uncertainty.

## Required Batch 1 output

Create a concise `docs/Codex/Stage_6_1_WP2_1_Batch_1_Feasibility_Report.md` with:

- Evidence-based feasibility verdict by approach: iframe wrapper, direct external link, and any narrower alternative worth considering. Mark unknowns explicitly.
- Exact inspected source/config paths, relevant current official platform references, and a distinction between local evidence and unverified live server behavior.
- Security, identity/save, browser-compatibility, attribution, infrastructure and operational blockers, with severity and minimum-safe mitigation options. Do not implement them.
- Minimal isolated **Batch 2 PoC proposal**: disposable wrapper, Draft/non-public route or isolated environment, test identities and data safeguards, success/fail criteria, cleanup and rollback. No PoC execution in Batch 1.
- Focused browser and functional test matrix covering desktop/mobile, normal/private and third-party-cookie-restricted modes; creation/recovery, reload/direct access, one representative battle/save journey, viewport/fullscreen/audio, CSRF/framing, failure handling and acquisition source. Distinguish proposed tests from tests actually run.
- Recommended approach and fallback, with required Owner decisions: platform/project type and eligibility, any security-header or cookie policy change, PoC authorization, upload settings, PLAY NOW destination, supported devices and any later release/Production work.

## Proportional role plan for Core

This is a bounded cross-origin frontend/backend security investigation, not an implementation sprint. **Recommended:** Core owns synthesis and the final report; `ui-developer` inspects browser, iframe, viewport, fullscreen, audio and client attribution boundaries; `game-engine-developer` inspects FastAPI authentication, CSRF/Origin, session/save ownership and backend route effects; `reviewer` provides a focused independent security/risk critique of the recommendation before handback. Omit a separate `project-manager` because the Owner's three-batch sequence and this brief define dependencies; omit `test-automator` because Batch 1 specifies a test matrix, not test execution. Core must record and actually dispatch its final proportional selection under `Project_Rules.md`; this recommendation alone does not claim agent participation.

## Stop gates

No application implementation, PoC execution, security-policy relaxation, Production access/change, new release, telemetry activation, itch.io publication, recruitment, data reset, commit or push. Preserve existing identities and saves. Stop after the Batch 1 report and hand the recommendation to the Owner/Technical Chat. Batch 2 and Batch 3 each require separate authorization; Marketing Chat receives the eventual technical handback for Draft-page decisions, not an implied WP2.1 closure.
