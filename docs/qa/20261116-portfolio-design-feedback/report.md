# Targeted design feedback verification report

Date: 2026-11-16. Scope: targeted verification of the 5 design-feedback edits in `docs/wireframes/portfolio-home.html`.

## Snapshot
- HTML: `docs/wireframes/portfolio-home.html` — SHA256 `4C00401D5FA0041AC983CBAB5155E22D56E05DFAEFBA5F15DD12D740B0BDCB81`.
- Motion JS unchanged: `docs/wireframes/portfolio-motion.js` — SHA256 `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`.
- Production entry unchanged: `index.html` — SHA256 `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`.
- Logo & portrait assets unchanged (`cosu-logo.svg`, `skilltoband-logo.svg`, `portrait-placeholder.png`).

## Chrome DevTools MCP status & supplementary runner
- Live Chrome DevTools MCP (`list_pages`) remained **BLOCKED** by the external browser locking `C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile` (left untouched per rules).
- Supplementary verification ran in isolated headless Chrome (`puppeteer-core@25.17.0` + ephemeral `127.0.0.1` HTTP server). Headless results are supplementary only and not claimed as a live DevTools pass or independent QA.

## Per-action verification matrix

| Viewport / Mode | Action | Expected | Observed | Outcome | Evidence |
| --- | --- | --- | --- | --- | --- |
| Live DevTools MCP | `list_pages` | Connect without altering owner tabs | Profile lock error on `chrome-profile`; no browser/MCP restart performed | BLOCKED | MCP error output |
| Source grep (`Select-String`) | Search targeted old vs new strings | Old strings absent; SkillToBand `Logo dự án / 02`, new subtitle, and `<h2>Liên Hệ</h2>` present once | `Logo dự án / 01`, `Luyện tiếng Anh 4 kỹ năng · AI Pipeline`, `Cùng kết nối`: 0 matches; `Logo dự án / 02`, new subtitle, `<h2>Liên Hệ</h2>`: 1 match each | PASS | CLI output |
| Desktop 1440×1000 / normal | Verify Cosu/SkillToBand art, wrapping, overflow, career order/arrows, contact h2, SVG counts & motion | Cosu art-label 0, logo intact; SkillToBand label/subtitle contained; `ol.path` newest first matching `.job`; `::before` `"none"`; 32 skill SVGs, 6 project SVGs, 4 path-dots; `0` overflow; trace offset `0` | `cosuArtLabels: 0`, `cosuLogoNaturalW: 300`; `sbArtLabel: "Logo dự án / 02"`; `sbSubContained` insets `133px` L/R, `61px` bottom; `flowOverlapsContent: 0`; `pathOrder` 07/2026 → 11/2025 → 03/2024 → 09/2023 matches `jobOrder`; `pathBeforeContent: ["none","none","none","none"]`; `railAlign: 0px/0px`; `pathTraceDashOffset: 0`; `projectTracesDashOffset: [0,0,0,0]`; `contactHeading: "Liên Hệ"`; `docWidth: 1440/1440` | PASS (supplementary headless) | [qa-metrics.json](qa-metrics.json), [desktop-projects.png](desktop-projects.png), [desktop-career.png](desktop-career.png), [desktop-contact.png](desktop-contact.png) |
| Mobile 375×812 / normal | Verify wrapping, order, arrows, overflow, traces | `0` overflow, SkillToBand wrapped subtitle contained above corner SVG, newest-first order, `0` arrows | `docWidth: 375/375`; `sbSubContained` insets `17px` L/R, `45px` bottom; `flowOverlapsContent: 0`; `pathBeforeContent: ["none","none","none","none"]`; `railAlign: 0px/0px`; `pathTraceDashOffset: 0`; `contactHeading: "Liên Hệ"` | PASS (supplementary headless; touch hardware not tested) | [mobile-full.png](mobile-full.png), [qa-metrics.json](qa-metrics.json) |
| Desktop 1440×1000 & Mobile 375×812 / `prefers-reduced-motion: reduce` | Verify static visibility & zero motion triggers | `0` ScrollTriggers, `0` active tweens, `0` hidden targets, `0` overflow | `scrollTriggers: 0`, `activeTweens: 0`, `invisibleTargets: 0`, `docWidth` `1440/1440` and `375/375` | PASS (supplementary headless) | [qa-metrics.json](qa-metrics.json) |

## Remaining limits & gaps
- Live Chrome DevTools MCP verification, independent QA, real mobile touch hardware, visual owner approval, real portrait replacement (`docs/wireframes/portrait-source.md`), and production integration into `index.html` remain **PENDING**.
