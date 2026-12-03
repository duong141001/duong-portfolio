# Portfolio content handoff to AGY

Date: 2026-11-16. User explicitly requested handing the portfolio to the existing AGY/Antigravity pane beside/below the orchestrator to rewrite content. This is an ownership handoff, not a request to create another agent or change models.

## Workspace and ownership
- Project: `D:/duong-portfolio-responsive/duong-portfolio`.
- Editable content target: `docs/wireframes/portfolio-home.html`.
- Preserve CSS, class names, hero layering, DOM hooks and animation behavior. Edit visible text/semantic content only; do not redesign.
- Do not edit `portfolio-motion.js`, production `index.html`, unrelated pages, existing user modifications, or global settings.
- Update `.claude/features/portfolio-home.md` and append content-revision status to `docs/PORTFOLIO_STATUS.md` after changes. Store your concise handoff/results under `docs/handoffs/20261116-agy-content-result.md`.
- No commit, push, deployment, API configuration or model/provider change requested.

## Read first
1. Project README.md, PRODUCT.md and applicable CLAUDE instructions.
2. `.claude/features/portfolio-home.md` — confirmed facts and scope.
3. `docs/wireframes/portfolio-home.html` and `portfolio-motion.js` — preserve selector contracts.
4. `docs/design/screenshot-element-analysis.md` — design reference only.
5. `docs/qa/20261116-portfolio-redblack/report.md`, `desktop.png`, `mobile.png` — current stable preview and actual QA limits.
6. CV if needed and accessible: `C:/Users/kudos/OneDrive/Máy tính/NGUYEN-DANG-DUONG-TopCV.vn-041126.153135.pdf`. Do not fabricate claims if unavailable.

## Writing goal
Professional, concise Vietnamese portfolio copy for recruiters hiring **Scrum Master / Project Coordinator**. Explain real contribution rather than vague slogans or exaggerated expertise. PSPO II supports product understanding from the PO perspective; it must not overshadow Scrum facilitation, impediment handling, coaching and stakeholder coordination. Do not use Founder positioning.

## Content constraints
- Personal projects: **Cosu** and **SkillToBand** only.
- Cosu: cosplay marketplace for rental/purchase/exchange plus Shop OS. No unverified claims such as first in Vietnam, 100% sprint goals, zero blockers, 12+ completed sprints, or invented impact.
- SkillToBand: user previously approved a pending-content card because no source was found under the supplied `E:/project`. During terminal discovery, Orca listed a distinct workspace at **`E:/Projects/SkillToBand`**. This is a newly discovered candidate, not a verified source. If safe and accessible, read only its README/public project docs to verify identity before using any description; do not run code or read secrets/.env. If identity/facts cannot be verified, retain name-only pending content and report the blocker. Do not touch its active workers or files.
- AWS: user explicitly confirmed **Cloud Practitioner Essentials**, foundational learning, NOT AWS Certified Cloud Practitioner. Describe cloud fundamentals/shared responsibility/security/cost at a foundational level, not advanced DevOps certification.
- PSPO II: Professional Scrum Product Owner II, product goal/value/prioritization/backlog understanding. No invented credential ID.
- RSB: Registered Scrum Basic.
- Career begins 09/2023; company experience newest-first:
  - Kazuo Game — Scrum Master / Project Coordinator, 07/2026–10/2026; Tian Long Mobile, 15-member team.
  - Sabo Game — Project Coordinator / Scrum Master, 11/2025–05/2026.
  - Sabo Game — QA Leader, 03/2024–11/2025; trained 2 new QA team members.
  - Koei Tecmo Viet Nam — Tester, 09/2023–12/2023; Rise of the Ronin / Fate Samurai Remnant DLC.
- CV dates win over conflicting historical timeline on gawaru.io.vn. Gaps are not invented jobs.
- Contact: duongnguyendang.work@gmail.com, https://www.linkedin.com/in/nguyen-dang-duong/, https://github.com/duong141001.
- Temporary portrait is NOT the owner's image and rights unverified; keep temporary label. Project art is illustration/pending, not real UI screenshots. No deployment.

## Verification and completion
- Check content accuracy and render at desktop1440/mobile375 with live Chrome DevTools where available, without disrupting other contexts.
- Ensure longer copy does not overlap portrait or overflow; nav/CTA anchors and GSAP selectors unchanged.
- Do not mark untested controls or states PASS. Document browser blockers honestly.
- Final reply in Vietnamese, address user as Sếp and self as Em. Report changed paths, verified facts, checks, pending items. This handoff does not authorize production integration.

## Current snapshot
- HTML SHA256: CCC5CD38F840DA96D47BBC8176B0792DBF46A1DF558DF06A7D07AB5CE6AB2429.
- Motion SHA256: 8686892AA8BC82B186F03F4A8F096D13A1F072BBABDC21DC7DE3FB7C19C70D2E.
- Production index SHA256: 265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41.
- Red/black preview and animation already implemented, source reviewed and limited browser QA completed. Visual approval and production integration remain pending.
