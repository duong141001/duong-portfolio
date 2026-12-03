# Skills-first follow-up to active portfolio revision

Date: 2026-11-16. User now requests adding CV-matching skills first. Continue the same local portfolio revision; preserve all existing motion graphics. This is a scoped follow-up before final acceptance, not a new unrelated assignment; no /clear while revision remains unaccepted.

## Ownership / constraints
Work directly, no subagents. Workspace `D:/duong-portfolio-responsive/duong-portfolio`. You own `docs/wireframes/portfolio-home.html` for this change, feature/status docs and result report. Controller will not edit concurrently. Keep current model/provider. Do not touch production index.html, motion JS unless a demonstrated regression requires a narrow fix, logo files, portrait, other repos or global settings. No commit/push/deploy.

Read README.md, `.claude/features/portfolio-home.md`, latest HTML and motion JS, `docs/handoffs/20261116-agy-motion-result.md` before edits.

## User-facing change
- Move entire existing #ky-nang section immediately AFTER hero #dau-trang, BEFORE #du-an and #kinh-nghiem. Preserve IDs and all motion composition markup/hooks.
- Reorder nav to Kỹ năng, Dự án, Kinh nghiệm, Liên hệ. Renumber section eyebrows 01 Kỹ năng, 02 Dự án, 03 Kinh nghiệm, 04 Liên hệ. Do not change project card numbers01/02.
- Add CV-grounded skills in clearly scannable groups matching actual CV; prioritize Scrum/coordination and coaching. Do not add percentage bars, fabricated experience levels or new claims. Keep PSPO II complementary and AWS course vs certification distinction.
- Retain existing Scrum event correction: refinement is ongoing activity, not official Scrum event. Use self-management rather than suggesting the SM assigns every task.
- Existing primary group's bullets may be minimally regrouped; no need to duplicate huge lists. Suggested groups are CV's four exact categories below, followed by existing credential/education supporting blocks.

## Verified CV source
Controller independently extracted text on 2026-11-16 from `E:/Dowload/NGUYEN-DANG-DUONG-TopCV.vn-121126.125202.pdf` using `python -I -X utf8` + pymupdf (Read PDF rendering unavailable due missing pdftoppm; text extraction succeeded). Relevant SKILLS text verbatim:

Agile & Delivery Management:
Scrum Events & Artifacts, Kanban, Lean Thinking, Backlog Refinement, Sprint Metrics, Impediment Management.

Coaching & Leadership:
Team Facilitation, Cross-functional Collaboration, Stakeholder Communication, Conflict Resolution, Coaching & Mentoring.

Technical Knowledge:
Software Development Life Cycle (SDLC), Quality Assurance, Regression Testing, Definition of Done, Cloud Computing Fundamentals, AWS EC2, Ubuntu Server.

Tools:
Jira, Trello, n8n, Lark Base, AWS Management Console, AI-assisted Reporting & Workflow Automation.

Use concise Vietnamese labels/explanations with recognizable CV keywords. AWS EC2/Ubuntu/Cloud MUST be presented as foundational technical knowledge, not advanced cloud engineering/DevOps expertise. Linear is independently evidenced in project descriptions, but don't claim it is listed in CV. No need to expose CV contact/location in reports.

## Verification / handoff
- Confirm source order and nav order in DOM, anchors, unique IDs, rendering desktop1440/mobile375 with no overflow. Preserve current hero/project/career graphic sequences.
- Verify normal/reduced motion and first skills section appears readable; heading reveal logic must not keep first section hidden. Test #ky-nang deep link.
- Use live Chrome DevTools own isolated context where available; if locked don't restart/reconfigure; report blocker and supplement safely. Do not claim headless tests are DevTools tests.
- Update `.claude/features/portfolio-home.md` and `docs/PORTFOLIO_STATUS.md`; write `docs/handoffs/20261116-agy-skills-first-result.md` listing changed paths, exact verification, source hash and limitations. Save QA report/evidence to `docs/qa/20261116-portfolio-skills-first/` if available.
- Respond Vietnamese, address Sếp/self Em; no final production-ready claims. Report DONE or BLOCKED and current acceptance gaps.
