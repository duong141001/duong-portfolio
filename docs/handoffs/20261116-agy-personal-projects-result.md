# AGY personal project copy clarification result

Date: 2026-11-16
Handoff brief: `docs/handoffs/20261116-agy-personal-projects.md`
Status: **DONE** (local text-only addendum on preview; pending visual/independent QA and production integration)

## Changed paths
- `docs/wireframes/portfolio-home.html` — SHA256 `25B10066516CABC12B131D3565C124B1177F10788B265713C4A6DAA16CBC9F8A`
  - Updated only visible copy inside `#du-an`:
    - Renamed section heading to `Dự Án Cá Nhân` and updated the section intro paragraph.
    - Updated `Cosu` to two clear product/user/Shop OS paragraphs plus the `.contribution` summary (`User Stories`, `Linear`, `Figma → Next.js/PostgreSQL`, `Definition of Done`).
    - Updated `SkillToBand` to two clear product/capability paragraphs (YouTube/PDF/topic inputs, bilingual lessons, IPA vocabulary, timestamped Listening, AI speaking/writing support) plus the `.contribution` summary (`PRD`, data-flow specs, `Linear`, automated & browser QA).
  - Preserved all IDs, classes, Cosu/SkillToBand logos, tags, `.project-flow-svg` / `.project-bridge` compositions, alternating layout, skills-first order, skill icons, credential copy, and CSS.
- `.claude/features/portfolio-home.md` — documented personal project copy clarification.
- `docs/PORTFOLIO_STATUS.md` — appended 2026-11-16 personal project copy update.
- `docs/qa/20261116-portfolio-personal-projects/` — added narrow evidence (`report.md`, `qa-metrics.json`, `desktop-projects.png`, `mobile-projects.png`).
- `docs/handoffs/20261116-agy-personal-projects-result.md` — this result report.

## Unchanged protected files (verified SHA256)
- `docs/wireframes/portfolio-motion.js`: `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`
- `index.html`: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`
- `docs/wireframes/cosu-logo.svg`: `1456394AD5F6A854235B14152873DA0858E2062ECA90F3340765AD3636E8CB7F`
- `docs/wireframes/skilltoband-logo.svg`: `69D722054AD95060292DCDFE2F7679D207AEA0B673EC2D974F72D17455033373`
- `docs/wireframes/portrait-placeholder.png`: `04A1512DEB3CA90120E8168976FFBF9E040E1EE210E24491756E4F11861F1DB0`
- `about.html`, `case-studies.html`, `app.js`, global settings/MCP config, and git branch/index/commits/deploy state untouched; no subagents or model/provider changes.

## Verification & blockers
- `Select-String` confirmed old heading `Dự án lựa chọn` is absent and `<h2>Dự Án Cá Nhân</h2>` appears once.
- `chrome-devtools-mcp` `list_pages` was **BLOCKED** by the external browser locking `chrome-profile` (left untouched per rules).
- Supplementary focused headless Chrome (`puppeteer-core@25.17.0` + ephemeral HTTP server) verified at `1440×1000` and `375×812`:
  - Preserved skills-first order (`dau-trang, ky-nang, du-an, kinh-nghiem, lien-he`), credential copy (`Học vấn & nền tảng chuyên môn`), alternating desktop project columns (`576px`/`576px`), contained logos (`300`/`512`), `0` horizontal overflow (`1440/1440`, `375/375`), `0` SVG bounding overlap (`bridgeOverlapsBody: 0`, `bridgeOverlapsArt: 0`, `flowOverlapsContent: 0`), and `pointer-events: none` on `.project-bridge`.
  - Visually inspected [desktop-projects.png](../qa/20261116-portfolio-personal-projects/desktop-projects.png) and [mobile-projects.png](../qa/20261116-portfolio-personal-projects/mobile-projects.png); noted minor tight `~2.5px` visual proximity of `Cosu`'s bridge end dot next to `"Shop OS..."` inside the `48px` gap (zero overlap).
- **Remaining gaps:** Live Chrome DevTools verification, independent QA, physical touch device testing, visual owner approval, portrait replacement (`docs/wireframes/portrait-source.md`), and production `index.html` integration remain **PENDING**.
