# Personal project copy clarification verification report

Date: 2026-11-16. Scope: narrow verification of visible copy updates inside `#du-an` of `docs/wireframes/portfolio-home.html`.

## Snapshot
- HTML: `docs/wireframes/portfolio-home.html` — SHA256 `25B10066516CABC12B131D3565C124B1177F10788B265713C4A6DAA16CBC9F8A`.
- Motion JS unchanged: `docs/wireframes/portfolio-motion.js` — SHA256 `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`.
- Production entry unchanged: `index.html` — SHA256 `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`.
- Logo & portrait assets unchanged (`cosu-logo.svg`, `skilltoband-logo.svg`, `portrait-placeholder.png`).

## Checks & blocker
- **Chrome DevTools MCP:** `list_pages` remained **BLOCKED** by the external browser holding `C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile` (left untouched per rules).
- **Source grep (`Select-String`):** Old heading `Dự án lựa chọn` absent; exact `<h2>Dự Án Cá Nhân</h2>` and new intro present once.
- **Focused supplementary headless Chrome (`puppeteer-core@25.17.0` + ephemeral HTTP server):**
  - **Desktop `1440×1000`:** `docWidth: 1440/1440` (`0` overflow); section order `dau-trang, ky-nang, du-an, kinh-nghiem, lien-he` and credential-copy block (`Học vấn & nền tảng chuyên môn`) preserved; alternating layout preserved (`Cosu` art `x=120`, body `x=744`; `SkillToBand` body `x=120`, art `x=744`; both `576px` wide); logos decoded/contained (`naturalWidth` 300/512, `object-fit: contain`); `bridgeOverlapsBody: 0`, `bridgeOverlapsArt: 0`, `flowOverlapsContent: 0`, `bridgePointerEvents: "none"`.
  - **Mobile `375×812`:** `docWidth: 375/375` (`0` overflow); single-column cards (`343px` wide); `.project-bridge` `display: none`; logos decoded/contained; `flowOverlapsContent: 0`.
  - **Visual observation ([desktop-projects.png](desktop-projects.png), [mobile-projects.png](mobile-projects.png)):** Because `Cosu`'s taller 2-paragraph `.project-body` centers `50%` alongside the `"Shop OS..."` line, `.project-bridge`'s terminal dot (`cx=42`, `r=3.5` in `48px` column gap) sits cleanly inside the gap `~2.5px` left of `"Shop OS"` with zero text overlap (`0px` bounding overlap).
- **Pending gaps:** Live DevTools MCP pass, independent QA, physical touch hardware, visual approval, real portrait replacement, and production integration into `index.html` remain **PENDING**.
