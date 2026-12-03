# AGY skills-first follow-up result

Date: 2026-11-16
Handoff brief: `docs/handoffs/20261116-agy-skills-first.md`
Status: **DONE** (local preview only; pending visual/independent QA and production integration)

## Changed paths
- `docs/wireframes/portfolio-home.html` — SHA256 `431ABBAB5CFA6A829BEFD52D246235DB984B15149FA84DD75CA5F33C39EA0326`
  - Moved `#ky-nang` immediately after hero `#dau-trang` and before `#du-an` and `#kinh-nghiem` while preserving all IDs and existing SVG motion compositions (hero `.hero-motion`, project `.project-flow-svg`/`.project-bridge`, career `.path-wrap`/`.path-rail`/`.path-dot`).
  - Reordered `<nav>` to `Kỹ năng` (`#ky-nang`), `Dự án` (`#du-an`), `Kinh nghiệm` (`#kinh-nghiem`), `Liên hệ` (`#lien-he`) and renumbered section eyebrows (`01 / Kỹ năng`, `02 / Dự án`, `03 / Kinh nghiệm`, `04 / Liên hệ`) while preserving project card indices (`01`, `02`).
  - Restructured `#ky-nang` with `.skill-group.primary` (Scrum Master & Điều phối dự án — 4 concise bullets highlighting the 4 formal Scrum events separately from ongoing Product Backlog refinement, team self-management, Shift-Left QA, and Definition of Done) followed by the 4 exact CV skill groups (`Agile & Delivery Management`, `Coaching & Leadership`, `Technical Knowledge`, `Tools`) and the 2 existing supporting credential/education groups (`PSPO II · Góc nhìn PO bổ trợ`, `Học vấn & Nền tảng bổ trợ`).
  - Kept AWS EC2, Ubuntu Server, Cloud Computing Fundamentals, and AWS Management Console strictly framed as foundational basic knowledge, avoided percentage bars/fake experience levels, and avoided claiming `Linear` is listed in the CV.
- `docs/wireframes/portfolio-motion.js` — SHA256 `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`
  - Narrow 1-line regression fix in the section reveal loop: excluded `#ky-nang > .wrap > .eyebrow, #ky-nang > .wrap > h2` from the `fromTo(autoAlpha: 0 -> 1)` ScrollTrigger because `#ky-nang` now sits immediately on the 1001px desktop hero fold and briefly dipped opacity (`1 -> 0.41 -> 1`) at `scrollY = 120–200`. All other motion sequences and reduced-motion/deep-link rules remain intact.
- `.claude/features/portfolio-home.md` — updated with skills-first section order, CV groups, narrow motion fix, and latest verification.
- `docs/PORTFOLIO_STATUS.md` — appended 2026-11-16 skills-first follow-up status.
- `docs/qa/20261116-portfolio-skills-first/` — added `report.md`, `qa-metrics.json`, `desktop-skills.png`, `desktop-full.png`, `mobile-full.png`, `desktopReduced.png`, `mobileReduced.png`, `deeplink-skills.png`.
- `docs/handoffs/20261116-agy-skills-first-result.md` — this report.

## Unchanged protected files (verified SHA256)
- `index.html`: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`
- `docs/wireframes/cosu-logo.svg`: `1456394AD5F6A854235B14152873DA0858E2062ECA90F3340765AD3636E8CB7F`
- `docs/wireframes/skilltoband-logo.svg`: `69D722054AD95060292DCDFE2F7679D207AEA0B673EC2D974F72D17455033373`
- `docs/wireframes/portrait-placeholder.png`: `04A1512DEB3CA90120E8168976FFBF9E040E1EE210E24491756E4F11861F1DB0`
- `about.html`, `case-studies.html`, `app.js`, global tools/MCP config, and git branch/index/commits/deploy state untouched; no subagents or model/provider changes.

## Verification summary & limitations
- `chrome-devtools-mcp` `list_pages` was **BLOCKED** by an external session holding `chrome-profile`; per rules, no browser/MCP restart or reconfiguration was performed.
- Supplementary verification ran in isolated headless Chrome (`puppeteer-core@25.17.0` + ephemeral `127.0.0.1` HTTP server):
  - `node --check docs/wireframes/portfolio-motion.js`: exit `0`.
  - Confirmed exact DOM section order (`dau-trang`, `ky-nang`, `du-an`, `kinh-nghiem`, `lien-he`), nav order (`Kỹ năng`, `Dự án`, `Kinh nghiệm`, `Liên hệ`), eyebrows (`01`–`04`), preserved project indices (`01`, `02`), and `duplicateIds: []`.
  - Confirmed `#ky-nang` eyebrow and `h2` remain `opacity: 1` across initial load (`1440×1000` / `375×812`), fold scroll samples (`y = 40, 80, 120, 200, 400`), `#ky-nang` deep-link startup, and reduced motion.
  - Confirmed all existing hero/project/career motion graphics draw to `0` dash offset on scroll in normal mode, `0` ScrollTriggers / `0` active tweens under `prefers-reduced-motion: reduce`, `0` horizontal overflow (`1440/1440`, `375/375`), `44px` nav link height, and anchor clicks (`6/6` desktop, `5/5` mobile).
  - Visually inspected `desktop-skills.png`, `desktop-full.png`, `mobile-full.png`, `desktopReduced.png`, and `deeplink-skills.png`.
- **Remaining acceptance gaps:** Live DevTools MCP pass, independent QA, real mobile touch hardware, tablet re-capture on this exact hash, owner visual approval, portrait replacement (`docs/wireframes/portrait-source.md`), and production integration into `index.html` remain **PENDING**.
