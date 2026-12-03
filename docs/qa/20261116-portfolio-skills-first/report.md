# Skills-first follow-up verification report

Date: 2026-11-16. Scope: local preview `docs/wireframes/portfolio-home.html` and narrow fix in `docs/wireframes/portfolio-motion.js`. No production integration, commit, push, or deployment.

## Snapshot
- HTML: `docs/wireframes/portfolio-home.html` — SHA256 `431ABBAB5CFA6A829BEFD52D246235DB984B15149FA84DD75CA5F33C39EA0326`.
- Motion JS: `docs/wireframes/portfolio-motion.js` — SHA256 `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B` (`node --check` exit 0).
- Production entry unchanged: `index.html` — SHA256 `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`.
- Logo and portrait assets unchanged (`cosu-logo.svg`, `skilltoband-logo.svg`, `portrait-placeholder.png`).

## Chrome DevTools MCP status & supplementary runner
- Live Chrome DevTools MCP (`list_pages`) was **BLOCKED** by an existing browser session locking `C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile`. Per rules, browsers and MCP settings were not restarted or reconfigured.
- Supplementary verification ran in isolated headless Chrome (`puppeteer-core@25.17.0`, temporary `userDataDir`, ephemeral `127.0.0.1` HTTP server). Do not treat headless results as a live DevTools MCP pass or independent QA.

## Per-action verification matrix

| Viewport / Mode | Action | Expected | Observed | Outcome | Evidence |
| --- | --- | --- | --- | --- | --- |
| Live DevTools MCP | `list_pages` | Connect without altering owner tabs | Profile lock error on `chrome-profile`; left untouched | BLOCKED | MCP error output |
| Node syntax | `node --check docs/wireframes/portfolio-motion.js` | Exit code 0 | Exit code 0 | PASS | CLI output |
| Desktop 1440×1000 / normal | Verify DOM order, nav order, eyebrows, IDs, project indices | Sections `dau-trang, ky-nang, du-an, kinh-nghiem, lien-he`; nav `Kỹ năng, Dự án, Kinh nghiệm, Liên hệ`; eyebrows `01–04`; project indices `01/02`; no duplicate IDs | Exact DOM order, nav order, eyebrows, `01/02` project indices, 7 skill headings (Primary + 4 CV groups + PSPO II + Education/RSB/AWS), `duplicateIds: []`, nav heights `44px` | PASS (supplementary headless) | [qa-metrics.json](qa-metrics.json) |
| Desktop 1440×1000 / normal | Incremental fold scroll (`y = 40, 80, 120, 200, 400`) on first `#ky-nang` section | First section eyebrow/heading stay readable without fold-edge blink/hide | Before fix: `eyebrowOp` dipped to `0.4143` at `y=120`. After narrow 1-line guard in `portfolio-motion.js`: `eyebrowOp` and `h2Op` remained `"1"` across all fold steps (`40..400`) | PASS (supplementary headless) | [qa-metrics.json](qa-metrics.json), [desktop-skills.png](desktop-skills.png) |
| Desktop 1440×1000 / normal | Full scroll & motion graphic completion + click anchors | Hero/project/career motion graphics reach 0 offset; `0` overflow; 6/6 clicks match | `heroMotion.outerDashOffset: 0`, `projectTracesDashOffset: [0,0,0,0]`, `bridgeLinesDashOffset: [0,0]`, `pathTraceDashOffset: 0`, `docWidth: 1440/1440`, `invisibleTargets: 0`, 6/6 clicks matched | PASS (supplementary headless) | [desktop-full.png](desktop-full.png), [qa-metrics.json](qa-metrics.json) |
| Mobile 375×812 / normal | Full scroll, order, motion graphics, overflow, clicks | Single-column readable stack, `0` overflow, all motion traces complete, 5/5 nav/CTA clicks match | `docWidth: 375/375`, exact section/nav order, `projectTracesDashOffset: [0,0,0,0]`, `pathTraceDashOffset: 0`, `invisibleTargets: 0`, 5/5 clicks matched | PASS (supplementary headless; physical touch not tested) | [mobile-full.png](mobile-full.png), [qa-metrics.json](qa-metrics.json) |
| Desktop 1440×1000 & Mobile 375×812 / `prefers-reduced-motion: reduce` | Initial + scrolled states | `0` triggers/tweens/CSS animations, `0` hidden targets, `0` overflow | `scrollTriggers: 0`, `activeTweens: 0`, `cssAnimations: 0`, `invisibleTargets: 0`, `docWidth` `1440/1440` and `375/375` | PASS (supplementary headless) | [desktopReduced.png](desktopReduced.png), [mobileReduced.png](mobileReduced.png), [qa-metrics.json](qa-metrics.json) |
| Desktop 1440×1000 / normal | Deep-link `#ky-nang` direct startup | Target heading and primary skill group immediately visible | `eyebrowOpacity: 1`, `h2Opacity: 1`, `primaryOpacity: 1`, `invisibleTargets: 0` | PASS (supplementary headless) | [deeplink-skills.png](deeplink-skills.png), [qa-metrics.json](qa-metrics.json) |
| Desktop HTTP console | Check console errors | No JS/GSAP errors | 1 local HTTP server auto-probe `404 /favicon.ico`; `0` JS/GSAP runtime errors | PASS with `/favicon.ico` 404 noted | [qa-metrics.json](qa-metrics.json) |

## Remaining limits & gaps
- Live Chrome DevTools MCP remains blocked by external `chrome-profile` lock.
- Independent QA, real mobile touch hardware, tablet `768×1024` re-capture on this exact snapshot (verified on previous motion snapshot; layout rules unchanged), visual approval, portrait replacement, and production `index.html` integration remain **PENDING**.
