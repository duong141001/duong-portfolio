# AGY bilingual VI/EN preview & full Project Coordinator title result

Date: 2026-11-16
Handoff brief: `docs/handoffs/20261116-agy-bilingual-portfolio.md`
Prior serial dependency: `docs/handoffs/20261116-agy-natural-skills-copy.md` (**DONE** on local preview prior to translation; translated from final natural text)
Status: **DONE** (complete VI + EN static preview pair with expanded `Project Coordinator` wording; pending independent QA, owner visual/copy approval, and production integration)

## Changed files & final hashes (SHA256)
- `docs/wireframes/portfolio-home.html` — SHA256 `5328470175A195B04F63DA42751C48C66C8D94DB05AD907B00E72236056930FF`
  - Expanded remaining standalone `PC` abbreviations in `#kinh-nghiem` career milestones (`ol.path`) to `Scrum Master / Project Coordinator` and `Project Coordinator / Scrum Master` (leaving career-intent `Project Manager (PM)` intact).
  - Added compact accessible native `<div class="lang-switch" role="group">` switcher links (`VI` with `aria-current="page"`, `href="portfolio-home.html"`, `hreflang="vi"`, `aria-label="VI, Tiếng Việt"`; `EN` with `href="portfolio-home-en.html"`, `hreflang="en"`, `aria-label="EN, English"`), matching `44×44` minimum tap targets, visible `:focus-visible` outline, two-row mobile wrapping without JS or overflow, `<meta name="description">`, and relative `hreflang` `<link rel="alternate">` tags.
- `docs/wireframes/portfolio-home-en.html` — SHA256 `311666237A43D01EED1E2E07AF9DE40F0F88F0B3B38A33BD8515DCD1B8869B56`
  - Created full English counterpart (`lang="en"`) sharing identical styling, red/black editorial palette, relative assets (`portrait-owner-monochrome.png`, `cosu-logo.svg`, `skilltoband-logo.svg`), `docs/wireframes/portfolio-motion.js`, and section IDs (`#noi-dung`, `#dau-trang`, `#ky-nang`, `#du-an`, `#kinh-nghiem`, `#lien-he`) so scroll-reveal triggers and deep links match byte-for-byte without duplicating motion scripts.
  - Translated 100% of visible UI prose, `<title>`, `<meta name="description">`, skip link, banner (`DESIGN PREVIEW`), header nav (`Skills`, `Projects`, `Experience`, `Contact`), hero/aside, all `#ky-nang` natural action descriptions (preserving CV terms, 32 SVGs/7 badges/6 tool chips, formal Scrum events vs. ongoing refinement distinction, foundational cloud/AWS framing, manual AI verification, PSPO II & RMIT/RSB/AWS Essentials lines), `#du-an` solo full-role Cosu/SkillToBand copy & SDLC reflection purpose, `#kinh-nghiem` PM-intent-from-outset career narrative + expanded `Project Coordinator` milestones + Sabo/Kazuo/Koei Tecmo actions (excluding unbaselined metrics or inferred handoffs), `#lien-he`, footer, and meaningful `alt`/`aria-label` strings.
- `.claude/features/portfolio-home.md` — documented both entrypoints, language switcher, expanded `Project Coordinator` rule, shared IDs/assets, and future VI/EN sync requirement.
- `docs/PORTFOLIO_STATUS.md` — recorded the bilingual VI/EN update & verification summary.
- `docs/qa/20261116-portfolio-bilingual/` — saved `report.md` and 10 live DevTools screenshots covering VI & EN across desktop and mobile.
- `docs/handoffs/20261116-agy-bilingual-portfolio-result.md` — this result report.

## Unchanged protected files (verified SHA256)
- `docs/wireframes/portfolio-motion.js`: `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`
- `index.html`: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`
- `docs/wireframes/portrait-owner-monochrome.png`: `BE734308FD7055333C0D32F21E5495FB0402847179E5FAEF9FD5F3B0965C6647`
- `about.html`, `case-studies.html`, `app.js`, global settings/MCP config, and git branch/index/commits/deploy state untouched; no subagents or model/provider changes.

## Actual checks & remaining gaps
- **Static grep (`Select-String`):** Confirmed `0` standalone `\bPC\b` occurrences in both `portfolio-home.html` and `portfolio-home-en.html`, and `0` leftover Vietnamese prose words in `portfolio-home-en.html` (non-ASCII limited to proper name `Dương Nguyễn`, target language name `Tiếng Việt` on the `VI` switch link, and typography glyphs).
- **Live Chrome DevTools MCP (`isolatedContext=agy-bilingual-portfolio`, clean close after test, ephemeral local HTTP `127.0.0.1:4179` stopped cleanly):**
  - Desktop `1440×1000` (VI & EN normal motion): Real keyboard `Tab` focus reached `EN` with `3px solid` `:focus-visible`; real click navigation `VI -> EN` verified `portfolio-home-en.html`, `lang="en"`, `aria-current="page"` swap, `44×44` switcher links, 1-row header (`top: 52`), all 5 matching section IDs, all 32 `#ky-nang` SVGs & 6 chips intact, `1086`/`300`/`512` images loaded, expanded `Project Coordinator` milestones aligned (`railTopDeltaPx: 0` / `railBottomDeltaPx: 0`), `0` overflow (`1425/1440`), `23/23` `[200]` & `0` console errors on EN (only `/favicon.ico` 404 on static VI load).
  - Mobile `375×812x2,mobile,touch` (EN & VI normal motion): Crisp 2-row header (`brandTop: 43` + `44×44` language buttons on row 1, `nav` on row 2), `Project Coordinator` milestones fit & aligned (`railTopDeltaPx: 0`), real click `EN -> VI` returned cleanly to `portfolio-home.html`, `375/375` (`0` overflow), `0` console errors.
  - Reduced motion (`prefers-reduced-motion: reduce`, VI `375×812` & EN `1440×1000`): `scrollTriggerCount: 0`, `activeTweens: 0`, `26/26` reveal targets visible (`opacity: 1`), `0` console errors.
  - Tablet `768×1024` (EN): 1-row header (`52px`), wrapped `Project Coordinator` milestone rows (`116px`), `0px` rail offset, `0` overflow.
- **Remaining acceptance gaps:** Independent third-party QA, physical touch hardware verification, owner visual/copy approval of both VI and EN pages, and production integration into `index.html` remain **PENDING**.
