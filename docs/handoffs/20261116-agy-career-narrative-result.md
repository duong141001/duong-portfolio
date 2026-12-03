# AGY career narrative correction result

Date: 2026-11-16
Handoff brief: `docs/handoffs/20261116-agy-career-narrative.md` (with `docs/handoffs/20261116-career-interview-content.md`)
Status: **DONE** (career narrative & Sabo Game copy corrected on local preview; pending independent QA, owner visual approval, and production integration)

## Changed paths
- `docs/wireframes/portfolio-home.html` — SHA256 `0CAEA8A626750CF8A6A58D5C0D35EE0D886EACFD4B5B055709C946937CB13179`
  - Added scoped `.career-narrative` spacing style (`margin-bottom: 1.5rem; color: var(--muted); font-size: .95rem; line-height: 1.7;`) and placed `<p class="career-narrative">` inside `.career-summary` above `.path-wrap`.
  - Updated Sabo Game `Project Coordinator / Scrum Master` and `QA Leader` bullets with interview-verified actions using English professional terms inside Vietnamese prose, while preserving Kazuo Game, Koei Tecmo Viet Nam, job titles/dates, newest-first `ol.path`, global `Scrum Master & Project Coordinator` positioning, `portrait-owner-monochrome.png`, full-role Cosu/SkillToBand copy, icons, logos, and motion.
  - Excluded unresolved/unbaselined items per brief: no `40%`/`35%` metrics, no unverified `Technical Debt` claim (`Requirement Gaps / Unclear Requirements` used instead), no claim on who assigned `Priority` (only QA assigning `Severity`), no inferred incremental Sabo handoff, and no unconfirmed emotional incident/lesson copy.
- `.claude/features/portfolio-home.md` — documented corrected PM-intent career narrative & evidence boundaries.
- `docs/PORTFOLIO_STATUS.md` — appended 2026-11-16 career narrative update.
- `docs/qa/20261116-portfolio-career-narrative/` — saved `report.md`, `devtools-desktop-career.png`, `devtools-mobile-career.png`.
- `docs/handoffs/20261116-agy-career-narrative-result.md` — this result report.

## Exact edited copy
- **`.career-narrative` (`.career-summary` before `.path-wrap`):**
  > Ngay từ đầu, tôi định hướng trở thành Project Manager (PM) và chủ động chọn QA làm bước đệm để trực tiếp kiểm thử sản phẩm, tiếp nhận User Feedback. Tại Sabo Game, tôi mở rộng góc nhìn từ lỗi sản phẩm sang Delivery Flow giữa PO, Dev và QA — dùng Task Log, Blocked Time, In-progress Time và Project Timeline để phát hiện Bottleneck, làm rõ Requirement Review và Bug Workflow. Nhờ góc nhìn toàn cảnh và khả năng xác định Root Cause, tôi sau đó được đề bạt sang vị trí Project Coordination.
- **Sabo Game — `Project Coordinator / Scrum Master` (`11/2025 – 05/2026`):**
  1. Phân tích Task Log, Blocked Time, In-progress Time và Project Timeline để phát hiện Bottleneck (tồn đọng WIP cao) và phối hợp điều chỉnh quy trình giữa QA, Dev và GD/PO.
  2. Điều phối Requirement Review với sự tham gia của Dev và QA trước khi triển khai nhằm xử lý Requirement Gaps / Unclear Requirements, bổ sung thông tin thiếu và rút kinh nghiệm cho tài liệu sau.
  3. Tổng hợp dữ liệu bằng n8n/Lark Base phục vụ Sprint Retrospective; kết hợp coaching 1-1 và hỗ trợ xử lý vướng mắc trong quá trình giao hàng.
- **Sabo Game — `QA Leader` (`03/2024 – 11/2025`):**
  1. Xây dựng quy trình QA và đào tạo 2 thành viên mới; chủ động rà soát tài liệu trước để gợi mở Dev nêu các điểm thiếu thông tin (Requirement Gaps) thay vì tự suy đoán khi triển khai.
  2. Chuẩn hóa Bug Workflow minh bạch: yêu cầu đủ thông tin tái hiện, QA gắn Severity và trạng thái lỗi, theo dõi xử lý theo Priority; phân tích Root Cause và phối hợp trực tiếp giữa QA–Dev.

## Unchanged protected files (verified SHA256)
- `docs/wireframes/portfolio-motion.js`: `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`
- `index.html`: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`
- `docs/wireframes/portrait-owner-monochrome.png`: `BE734308FD7055333C0D32F21E5495FB0402847179E5FAEF9FD5F3B0965C6647`
- `about.html`, `case-studies.html`, `app.js`, global settings/MCP config, and git branch/index/commits/deploy state untouched; no subagents or model/provider changes.

## Actual checks & remaining gaps
- **Source grep (`Select-String`):** Confirmed `0` matches for `40%`, `35%`, and `Technical Debt`; confirmed `.career-narrative`, Sabo actions, and `portrait-owner-monochrome.png` active.
- **Live Chrome DevTools MCP (`isolatedContext=agy-career-narrative`, closed cleanly after checks):**
  - Desktop `1440×1000`: `docWidth: 1425/1440` (`0` overflow), `globalRole: "Scrum Master & Project Coordinator"`, `portraitSrc: "portrait-owner-monochrome.png"`, `narrativeOp: "1"` (`w: 384`), 4 newest-first `ol.path` entries preserved, `railAlign: 0px/0px`, `pathTraceDashOffset: "0px"`, 4 jobs `op: "1"`, `0` console errors; inspected [devtools-desktop-career.png](../qa/20261116-portfolio-career-narrative/devtools-desktop-career.png).
  - Mobile `375×812`: `docWidth: 375/375` (`0` overflow), `narrativeW: 343, narrativeH: 310`, `railAlign: 0px/0px`, `pathTraceDashOffset: "0px"`; inspected [devtools-mobile-career.png](../qa/20261116-portfolio-career-narrative/devtools-mobile-career.png).
- **Remaining acceptance gaps:** Independent third-party QA, physical touch hardware, owner visual approval, baseline resolution for CV 40%/35% metrics (omitted here), and production integration into `index.html` remain **PENDING**.
