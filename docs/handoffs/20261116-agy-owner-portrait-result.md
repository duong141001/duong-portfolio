# AGY owner portrait replacement result

Date: 2026-11-16
Handoff brief: `docs/handoffs/20261116-agy-owner-portrait.md`
Status: **DONE** (owner monochrome portrait integrated into local preview; pending independent QA, owner visual approval, and production integration)

## Changed paths
- `docs/wireframes/portrait-owner-source.png` — SHA256 `570DC0497F931EA467CC1B15FAF4BCEFEF4479EF0875969952C4CE920C86241E` (persisted byte-for-byte copy of owner-supplied temp image, `1086×1448` RGBA, alpha `0–255`).
- `docs/wireframes/portrait-owner-monochrome.png` — SHA256 `BE734308FD7055333C0D32F21E5495FB0402847179E5FAEF9FD5F3B0965C6647` (generated locally offline via `python -I` Pillow `ImageOps.grayscale` on RGB then RGBA with original alpha reattached unchanged).
- `docs/wireframes/portfolio-home.html` — SHA256 `DF3E89C1D9D2C7301790715D357F771C3C4138FE7F08223B4DD2DF03D7558290`
  - Replaced hero `img.portrait` with `src="portrait-owner-monochrome.png"`, `width="1086"`, `height="1448"`, `alt="Chân dung đơn sắc của Dương Nguyễn"`.
  - Removed visible temporary-photo disclaimer (`<p class="portrait-note">` and `· ẢNH NHÂN VẬT MINH HỌA TẠM` suffix in `.notice`), keeping `BẢN THIẾT KẾ` preview banner.
  - Preserved all person-over-`PORTFOLIO` layering (`z-index: 1` over `0`, foreground copy `2`), existing CSS grayscale/mask, hero orbital SVG motion, skills-first order, icons, credential/project copy, logos, and newest-first career path.
- `docs/wireframes/portrait-source.md` — documented active owner-supplied source & monochrome processing separately from retired `portrait-placeholder.png`.
- `.claude/features/portfolio-home.md` — updated portrait asset & verification status.
- `docs/PORTFOLIO_STATUS.md` — appended 2026-11-16 owner portrait replacement status.
- `docs/qa/20261116-portfolio-owner-portrait/` — saved `report.md`, `qa-metrics.json`, `devtools-desktop-hero.png`, `devtools-mobile-hero.png`, `desktop-hero.png`, `tablet-hero.png`, `mobile-hero.png`.
- `docs/handoffs/20261116-agy-owner-portrait-result.md` — this result report.

## Unchanged protected files (verified SHA256)
- `docs/wireframes/portfolio-motion.js`: `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`
- `index.html`: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`
- `docs/wireframes/portrait-placeholder.png`: `04A1512DEB3CA90120E8168976FFBF9E040E1EE210E24491756E4F11861F1DB0` (retained on disk, unused)
- `docs/wireframes/cosu-logo.svg`: `1456394AD5F6A854235B14152873DA0858E2062ECA90F3340765AD3636E8CB7F`
- `docs/wireframes/skilltoband-logo.svg`: `69D722054AD95060292DCDFE2F7679D207AEA0B673EC2D974F72D17455033373`
- `about.html`, `case-studies.html`, `app.js`, global settings/MCP config, and git branch/index/commits/deploy state untouched; no external APIs, subagents, or model/provider changes.

## Verification & remaining gaps
- **Pillow check (`python -I`):** `portrait-owner-monochrome.png` verified `1086×1448` RGBA, `diff_rg: None`, `diff_gb: None`, `alpha_exact: True` (`0–255`).
- **Live Chrome DevTools MCP (`isolatedContext=agy-owner-portrait`, closed cleanly after checks):**
  - Desktop `1440×1000` normal: `portrait-owner-monochrome.png` `[200]` (`naturalW: 1086, naturalH: 1448`), `25/25` network requests `[200]`, `0` console errors, `zIndexes: { display: "0", person: "1", content: "2" }`, `noticeText: "BẢN THIẾT KẾ"`, `hasPortraitNote: false`, `docWidth: 1425/1440`, `outerDashOffset: "0px"`. Captured & visually inspected [devtools-desktop-hero.png](../qa/20261116-portfolio-owner-portrait/devtools-desktop-hero.png).
  - Mobile `375×812` normal: `docWidth: 375/375`, portrait cleanly above copy (`personTop: 213..517`, `contentTop: 501`). Captured & visually inspected [devtools-mobile-hero.png](../qa/20261116-portfolio-owner-portrait/devtools-mobile-hero.png).
  - Mobile `375×812` `prefers-reduced-motion: reduce`: `0` ScrollTriggers, `0` active tweens, `portraitOpacity: "1"`, `docWidth: 375/375`.
- **Supplemental headless Chrome (`puppeteer-core@25.17.0`):** Verified `1440×1000`, `768×1024`, `375×812` normal + reduced motion (`0` overflow, `placeholderHits: false`), and visually inspected `desktop-hero.png`, `tablet-hero.png`, `mobile-hero.png`.
- **Remaining gaps:** Independent third-party QA, physical mobile touch hardware, owner visual approval of the updated portrait hero, and production integration into `index.html` remain **PENDING**.
