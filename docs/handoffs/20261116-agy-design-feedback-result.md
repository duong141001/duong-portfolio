# AGY targeted portfolio design feedback result

Date: 2026-11-16
Handoff brief: `docs/handoffs/20261116-agy-design-feedback.md`
Status: **DONE** (local design feedback applied on preview; pending visual/independent QA and production integration)

## Changed paths
- `docs/wireframes/portfolio-home.html` — SHA256 `4C00401D5FA0041AC983CBAB5155E22D56E05DFAEFBA5F15DD12D740B0BDCB81`
  1. Removed only Cosu's `<small class="art-label">Logo dự án / 01</small>`, preserving Cosu's logo, subtitle (`Cosplay marketplace · Shop OS`), SVG flows/bridge, `01 Cosu` heading, and SkillToBand's `<small class="art-label">Logo dự án / 02</small>`.
  2. Replaced SkillToBand's image subtitle with `Biến kiến thức chuyên môn thành bài tập tiếng Anh — học chuyên môn và ngoại ngữ song song.` and added minimal scoped containment CSS (`.project-art { padding-block: 2.75rem; }` and `.project-art small:not(.art-label) { padding-inline: 1.75rem; max-width: 44ch; text-align: center; line-height: 1.5; }`) so the longer wrapped subtitle remains cleanly centered inside the `1rem` frame without touching corner SVGs at mobile `375px`.
  3. Removed the `.path li::before { content: '↗'; ... }` CSS arrow rule while preserving the 4 `.path-dot` SVGs, `.path-rail`, hero CTA arrow, and skill row icons.
  4. Reordered `ol.path > li` actual DOM nodes newest first (`07/2026 · Kazuo Game` → `11/2025 · Sabo Game` → `03/2024 · Sabo Game` → `09/2023 · Koei Tecmo VN`), keeping each `.path-dot` SVG intact, matching adjacent `.experience .job` order, and updating `ol.path` `aria-label` to `Các cột mốc nghề nghiệp từ mới nhất đến 09/2023`.
  5. Renamed `#lien-he h2` from `Cùng kết nối` to `Liên Hệ`.
- `.claude/features/portfolio-home.md` — documented targeted design feedback changes and verification.
- `docs/PORTFOLIO_STATUS.md` — appended 2026-11-16 design feedback status.
- `docs/qa/20261116-portfolio-design-feedback/` — saved `report.md`, `qa-metrics.json`, `desktop-projects.png`, `desktop-career.png`, `desktop-contact.png`, `mobile-full.png`.
- `docs/handoffs/20261116-agy-design-feedback-result.md` — this result report.

## Unchanged protected files (verified SHA256)
- `docs/wireframes/portfolio-motion.js`: `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`
- `index.html`: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`
- `docs/wireframes/cosu-logo.svg`: `1456394AD5F6A854235B14152873DA0858E2062ECA90F3340765AD3636E8CB7F`
- `docs/wireframes/skilltoband-logo.svg`: `69D722054AD95060292DCDFE2F7679D207AEA0B673EC2D974F72D17455033373`
- `docs/wireframes/portrait-placeholder.png`: `04A1512DEB3CA90120E8168976FFBF9E040E1EE210E24491756E4F11861F1DB0`
- `about.html`, `case-studies.html`, `app.js`, global settings/MCP config, and git branch/index/commits/deploy state untouched; no subagents or model/provider changes.

## Verification & remaining gaps
- `Select-String` confirmed `Logo dự án / 01`, `Luyện tiếng Anh 4 kỹ năng · AI Pipeline`, and `Cùng kết nối` are absent while `Logo dự án / 02`, the new SkillToBand subtitle, and `<h2>Liên Hệ</h2>` each appear once.
- `chrome-devtools-mcp` `list_pages` was **BLOCKED** by the external browser locking `chrome-profile` (left untouched per rules).
- Supplementary isolated headless Chrome (`puppeteer-core@25.17.0` + ephemeral HTTP server) verified at desktop `1440×1000` and mobile `375×812` (normal and reduced motion):
  - `cosuArtLabels: 0`, `cosuLogoNaturalW: 300`, `sbArtLabel: "Logo dự án / 02"`, SkillToBand subtitle contained (`133px` desktop / `17px` mobile horizontal insets, `61px` / `45px` bottom clearance, `flowOverlapsContent: 0`).
  - `ol.path` newest-first DOM order matches `.experience .job`; `pathBeforeContent: ["none","none","none","none"]`; `4` `.path-dot` SVGs + `.path-rail`, `6` project SVGs, and `32` skill icons preserved.
  - `railAlign: 0px/0px` (normal), `pathTraceDashOffset: 0`, `projectTracesDashOffset: [0,0,0,0]`, `docWidth: 1440/1440` and `375/375`, `0` triggers/tweens under `prefers-reduced-motion: reduce`, `invisibleTargets: 0`.
  - Visually inspected [desktop-projects.png](../qa/20261116-portfolio-design-feedback/desktop-projects.png), [desktop-career.png](../qa/20261116-portfolio-design-feedback/desktop-career.png), [desktop-contact.png](../qa/20261116-portfolio-design-feedback/desktop-contact.png), and [mobile-full.png](../qa/20261116-portfolio-design-feedback/mobile-full.png).
- **Remaining acceptance gaps:** Live Chrome DevTools verification, independent QA, physical touch device testing, visual owner approval, portrait replacement (`docs/wireframes/portrait-source.md`), and production integration into `index.html` remain **PENDING**.
