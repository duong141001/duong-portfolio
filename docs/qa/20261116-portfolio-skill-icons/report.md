# Skill icons visualization verification report

Date: 2026-11-16. Scope: local preview `docs/wireframes/portfolio-home.html` (`#ky-nang` markup + scoped CSS only). No production integration, motion JS edits, commit, push, or deployment.

## Snapshot
- HTML: `docs/wireframes/portfolio-home.html` — SHA256 `5BED8203866B467B85EC0DA65D3CD89993A1522D0E47C99E8694B1BB793BE0F7`.
- Motion JS unchanged: `docs/wireframes/portfolio-motion.js` — SHA256 `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B` (`node --check` exit 0).
- Production entry unchanged: `index.html` — SHA256 `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`.
- Logo & portrait assets unchanged (`cosu-logo.svg`, `skilltoband-logo.svg`, `portrait-placeholder.png`).

## Chrome DevTools MCP status & supplementary runner
- Live Chrome DevTools MCP (`list_pages`) was **BLOCKED** by an existing browser session locking `C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile`. Per rules, browsers and MCP settings were not restarted or reconfigured.
- Supplementary verification ran in isolated headless Chrome (`puppeteer-core@25.17.0`, temporary `userDataDir`, ephemeral `127.0.0.1` HTTP server). Headless checks are supplementary only and are not claimed as live DevTools or independent QA.

## Per-action verification matrix

| Viewport / Mode | Action | Expected | Observed | Outcome | Evidence |
| --- | --- | --- | --- | --- | --- |
| Live DevTools MCP | `list_pages` | Connect without altering owner tabs | Profile lock error on `chrome-profile`; left untouched | BLOCKED | MCP error output |
| Desktop 1440×1000 / normal | Verify icon alignments, SVG a11y, focusable count, duplicate IDs, section/nav order | All 7 headings aligned with badges; all 32 SVGs `aria-hidden="true"` + `focusable="false"`; 0 new focusable controls; 0 duplicate IDs/SVG IDs; preserved order | `headAlignments` `centerDeltaY: 0` (44×44 primary, 38×38 categories); `iconsA11yOk: true` (32/32); `newFocusableInSkills: 0`; `duplicateIds: []`; `duplicateSvgIds: []`; section order `dau-trang, ky-nang, du-an, kinh-nghiem, lien-he`; nav `#ky-nang, #du-an, #kinh-nghiem, #lien-he` | PASS (supplementary headless) | [qa-metrics.json](qa-metrics.json), [desktop-skills.png](desktop-skills.png) |
| Desktop 1440×1000 / normal | Hide `#ky-nang svg` (`display: none`) to simulate absent SVG | Headings, skill row labels, and 6 tool chips stay visible | `headingsVisible: true`, `chipsVisible: true`, `rowsVisible: true` | PASS (supplementary headless) | [qa-metrics.json](qa-metrics.json) |
| Desktop 1440×1000 / normal | Scroll page, click `#ky-nang` nav link, check hero/project/career graphics & overflow | `0` overflow, all motion traces drawn to `0`, anchor `#ky-nang` active, heading opacity `1` | `docWidth: 1440/1440`; `heroMotionDashOffset: 0`; `projectTracesDashOffset: [0,0,0,0]`; `bridgeLinesDashOffset: [0,0]`; `pathTraceDashOffset: 0`; `anchorHash: "#ky-nang"`; `skillsHeadingOpacity: 1`; `invisibleTargets: 0` | PASS (supplementary headless) | [desktop-full.png](desktop-full.png), [qa-metrics.json](qa-metrics.json) |
| Tablet 768×1024 / normal | Scroll & inspect `#ky-nang` badges, chips, overflow | `0` overflow, `centerDeltaY: 0`, chips wrap cleanly | `docWidth: 768/768`, `centerDeltaY: 0` on all 7 heads, long AI chip wraps cleanly (`328×48`), `invisibleTargets: 0` | PASS (supplementary headless) | [tablet-skills.png](tablet-skills.png), [qa-metrics.json](qa-metrics.json) |
| Mobile 375×812 / normal | Scroll & inspect `#ky-nang` layout, chips, motion traces, overflow | Single-column readable stack, `0` overflow, motion traces complete | `docWidth: 375/375`, `centerDeltaY: 0` on all 7 heads, all 6 tool chips fit within 342px max, `projectTracesDashOffset: [0,0,0,0]`, `pathTraceDashOffset: 0`, `invisibleTargets: 0` | PASS (supplementary headless; touch hardware not tested) | [mobile-skills.png](mobile-skills.png), [mobile-full.png](mobile-full.png), [qa-metrics.json](qa-metrics.json) |
| Desktop 1440×1000 & Mobile 375×812 / `prefers-reduced-motion: reduce` | Scroll full page under reduced motion | `0` triggers/tweens/animations, static icons & content visible, `0` overflow | `scrollTriggers: 0`, `activeTweens: 0`, `cssAnimations: 0`, `docWidth` `1440/1440` and `375/375`, `invisibleTargets: 0` | PASS (supplementary headless) | [desktopReduced.png](desktopReduced.png), [qa-metrics.json](qa-metrics.json) |
| Desktop 1440×1000 / normal | Deep-link `#ky-nang` direct load | `#ky-nang` eyebrow and heading immediately visible | `skillsEyebrowOpacity: 1`, `skillsHeadingOpacity: 1`, `invisibleTargets: 0` | PASS (supplementary headless) | [qa-metrics.json](qa-metrics.json) |
| Desktop HTTP console | Observe console errors & responses | No JS/GSAP errors | Only automatic local server probe `404 /favicon.ico`; `0` JS/SVG/CSS runtime errors | PASS with `/favicon.ico` 404 noted | [qa-metrics.json](qa-metrics.json) |

## Remaining limits & gaps
- Live Chrome DevTools MCP remains blocked by external `chrome-profile` lock.
- Independent QA, real mobile touch hardware, visual owner approval, portrait replacement (`docs/wireframes/portrait-source.md`), and production integration into `index.html` remain **PENDING**.
