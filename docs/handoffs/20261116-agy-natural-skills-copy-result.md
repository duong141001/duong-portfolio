# AGY natural Vietnamese skills copy rewrite result

Date: 2026-11-16
Handoff brief: `docs/handoffs/20261116-agy-natural-skills-copy.md`
Status: **DONE** (natural Vietnamese rewrite across `#ky-nang` on local preview; pending independent QA, owner visual/copy approval, and production integration)

## Changed paths
- `docs/wireframes/portfolio-home.html` — SHA256 `F46883085E176036CC13FA8BF5780F673676A63AF837485E764881763890D1AD`
  - Renamed `#ky-nang` `<h2>` to `Kỹ năng &amp; cách làm việc`.
  - Rewrote `.skill-group.primary` summary & 4 rows (`Scrum Events`, `Backlog Refinement`, `Quality / Definition of Done`, `Impediment Management`) and the 4 CV skill domain descriptions/rows (`Agile & Delivery Management`, `Coaching & Leadership`, `Technical Knowledge`, `Tools`) into direct, concrete Vietnamese describing actual work actions without AI/marketing abstractions (`giữ nhịp giao hàng minh bạch`, `nhịp Scrum chuẩn mực`, `dòng chảy giá trị`, `chất lượng từ gốc QA`, `đồng hành`, `góc nhìn bổ trợ`, `tối ưu hóa`, `thông suốt`).
  - Preserved all CV English terms, formal Scrum event vs. ongoing refinement distinction, self-management/Sprint Goal meaning without slogans, foundational AWS/EC2/Ubuntu framing, tool human-review notes, `PSPO II · Hiểu sản phẩm, phối hợp hiệu quả`, `Học vấn & nền tảng chuyên môn`, all 7 heading badges / 32 decorative SVGs, 6 tool chips, CSS, IDs/classes, `portrait-owner-monochrome.png`, full-role personal projects, and interview-backed career narrative.
- `.claude/features/portfolio-home.md` — documented natural Vietnamese `#ky-nang` rewrite and verification.
- `docs/PORTFOLIO_STATUS.md` — appended 2026-11-16 natural skills copy update.
- `docs/qa/20261116-portfolio-natural-skills-copy/` — saved `report.md`, `devtools-desktop-skills.png`, `devtools-desktop-skills-lower.png`, `devtools-mobile-skills.png`.
- `docs/handoffs/20261116-agy-natural-skills-copy-result.md` — this result report.

## Exact final copy summary (`#ky-nang`)
- **Heading:** `Kỹ năng & cách làm việc`
- **Primary (`Scrum Master & Điều phối dự án`):**
  - Summary: *Tôi phụ trách sắp xếp công việc cho nhóm, làm rõ yêu cầu cùng PO và Dev, theo dõi tiến độ mỗi ngày và tận dụng nền tảng QA để rà soát chất lượng trước khi bàn giao.*
  - Rows: `Scrum Events` (4 sự kiện Scrum + tự quản lý quanh Sprint Goal), `Backlog Refinement` (làm rõ liên tục cùng PO và Dev), `Quality / Definition of Done` (kiểm tra sớm từ kinh nghiệm QA + chốt tiêu chí trước gộp code), `Impediment Management` (theo dõi việc kẹt/phụ thuộc để tháo gỡ kịp thời).
- **4 CV domains:** Direct action descriptions in natural Vietnamese paired with intact CV English keywords (`Scrum Events & Artifacts`, `Backlog Refinement`, `Kanban & Lean Thinking`, `Sprint Metrics & Impediment Management`; `Team Facilitation`, `Cross-functional Collaboration`, `Stakeholder Communication`, `Conflict Resolution & Coaching / Mentoring`; `Software Development Life Cycle (SDLC)`, `Quality Assurance & Regression Testing`, `Definition of Done`, `Cloud Computing Fundamentals, AWS EC2 & Ubuntu Server`; `Jira`, `Trello`, `n8n`, `Lark Base`, `AWS Management Console`, `AI-assisted Reporting & Workflow Automation` with manual verification before sending).
- **Supporting blocks:** Preserved exact approved wording for `PSPO II · Hiểu sản phẩm, phối hợp hiệu quả` and `Học vấn & nền tảng chuyên môn`.

## Unchanged protected files (verified SHA256)
- `docs/wireframes/portfolio-motion.js`: `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`
- `index.html`: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`
- `docs/wireframes/portrait-owner-monochrome.png`: `BE734308FD7055333C0D32F21E5495FB0402847179E5FAEF9FD5F3B0965C6647`
- `about.html`, `case-studies.html`, `app.js`, global settings/MCP config, and git branch/index/commits/deploy state untouched; no subagents or model/provider changes.

## Actual checks & remaining gaps
- **Source grep (`Select-String`):** Confirmed `0` matches for old `#ky-nang` buzzwords inside `#ky-nang`; exact `<h2>Kỹ năng &amp; cách làm việc</h2>` present once.
- **Live Chrome DevTools MCP (`isolatedContext=agy-natural-skills-copy`, closed cleanly after checks):**
  - Desktop `1440×1000`: `docWidth: 1425/1440`, `h2: "Kỹ năng & cách làm việc"`, `svgCount: 32`, `iconsA11yOk: true`, all 6 tool chip labels exact, all 7 `.skill-group` blocks `op: "1"` & `centerDeltaY: 0`, `portraitSrc: "portrait-owner-monochrome.png"`, `careerNarrativeLen: 487`, `0` console errors; inspected [devtools-desktop-skills.png](../qa/20261116-portfolio-natural-skills-copy/devtools-desktop-skills.png) and [devtools-desktop-skills-lower.png](../qa/20261116-portfolio-natural-skills-copy/devtools-desktop-skills-lower.png).
  - Mobile `375×812`: `docWidth: 375/375` (`0` overflow), `svgCount: 32`, `primaryW: 343`, tool chips `69px–342px`; inspected [devtools-mobile-skills.png](../qa/20261116-portfolio-natural-skills-copy/devtools-mobile-skills.png).
- **Remaining acceptance gaps:** Independent third-party QA, physical touch hardware, owner visual/copy sign-off, and production integration into `index.html` remain **PENDING**.
