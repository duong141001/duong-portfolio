# AGY motion graphics handoff result

Date: 2026-11-16
Handoff brief: `docs/handoffs/20261116-agy-motion.md`

## Changed files
- `docs/wireframes/portfolio-home.html` — SHA256 `32BEEE54AE5E31313E28B84E1E71B1984D2990991523B1DC9BA596AD45B00C8B`
  - Preserved revised layout, real Vietnamese content, IDs, `.project-body`, `.contribution`, `.project-tags`, `.experience-layout`, `.career-summary`, `.contact-layout`, Cosu/SkillToBand original SVG logos, and temporary portrait disclaimers.
  - Added decorative inline SVG compositions (`aria-hidden="true"`, `focusable="false"`, `pointer-events: none`) and supporting CSS positioning:
    1. `.hero-motion` (`z-index: 0` inside `.hero-stage`, behind `.hero-person` and foreground copy): red/crimson editorial orbit rings, dashed arc, diagonal axis, and spark/crosshair markers framing the portrait across desktop, tablet, and mobile (`overflow-x: clip` on `.hero`).
    2. `.project-flow-svg` (`.project-flow-tr` / `.project-flow-bl` inside `.project-art` at `z-index: 0`, behind logo/captions) + `.project-bridge` (desktop `>=768px` horizontal connector bridging `.project-art` and `.project-body`, mirrored on `.project:nth-child(even)`).
    3. `.path-wrap`, `.path-rail` (`.path-track` + `.path-trace`), and per-milestone `.path-dot` rings along `.career-summary .path`.
- `docs/wireframes/portfolio-motion.js` — SHA256 `A13C75862917D4EC5430467BE849626E4B39C4D0E6C54F128A51589280DAC11F`
  - Extended GSAP 3.12.5 + ScrollTrigger 3.12.5 motion inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`:
    - Finite hero orbital draw + rotation/scale entrance integrated into `intro` timeline (~1.35s, stops completely).
    - One-time (`once: true`) scroll-triggered SVG stroke/node flow draws on each `.project` row.
    - Geometry-synced career rail (`syncRailGeometry` on `refreshInit` + `matchMedia` cleanup revert) tracing from node 1 to node 4 with staggered milestone ring/core accents.
    - Preserved deep-link initial-viewport guards, existing section/card reveal triggers, and CDN-failure/reduced-motion default static visibility.
- `.claude/features/portfolio-home.md` — documented AGY motion graphics implementation and verification limits.
- `docs/PORTFOLIO_STATUS.md` — appended 2026-11-16 AGY motion graphics handoff status.
- `docs/qa/20261116-portfolio-motion/` — added `report.md`, `qa-metrics.json`, `desktop-hero.png`, `desktop-full.png`, `tablet-full.png`, `mobile-hero.png`, `mobile-full.png`, `desktopReduced.png`, `mobileReduced.png`.
- `docs/handoffs/20261116-agy-motion-result.md` — this result report.

## Unchanged protected files (verified SHA256)
- `index.html`: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`
- `docs/wireframes/cosu-logo.svg`: `1456394AD5F6A854235B14152873DA0858E2062ECA90F3340765AD3636E8CB7F`
- `docs/wireframes/skilltoband-logo.svg`: `69D722054AD95060292DCDFE2F7679D207AEA0B673EC2D974F72D17455033373`
- `docs/wireframes/portrait-placeholder.png`: `04A1512DEB3CA90120E8168976FFBF9E040E1EE210E24491756E4F11861F1DB0`
- `about.html`, `case-studies.html`, `app.js`, global tools/MCP config, and git branch/index/commits/deploy state untouched; model/provider preserved; no subagents used.

## Verified tests vs gaps & blockers
- **Passed (`node --check` + supplementary isolated headless Chrome via `puppeteer-core@25.17.0`):**
  - `node --check docs/wireframes/portfolio-motion.js` exited `0`.
  - Desktop `1440×1000` normal: measured hero orbit progression (`activeTweens` `6 → 0`, `orbitOpacity` `0.41 → 1`, `outerDashOffset` `978 → 0`, `arcDashOffset` `616 → 0`, `axisDashOffset` `602 → 0`), post-scroll project traces (`[94,86,94,86] → [0,0,0,0]`), bridge lines (`[42,42] → [0,0]`), career rail (`243 → 0`, `0px` top/bottom align delta), `docWidth 1440/1440`, `projectOverlapCount 0`, 6/6 physical `page.click` anchor checks, skip-link keyboard `Tab` + `Enter` -> `#noi-dung` and link `Tab` traversal, all 3 images decoded (`naturalWidth` 900/300/512), 12/12 decorative SVGs `aria-hidden="true"`/`focusable="false"`/`pointer-events: none`.
  - Tablet `768×1024` normal: `docWidth 768/768`, `.hero-aside` hidden, `railAlign 0px/0px`, `projectOverlapCount 0`, min interactive link height `44px`.
  - Mobile `375×812` normal: `docWidth 375/375`, `.project-bridge` hidden, corner traces & career rail drawn to `0`, `projectOverlapCount 0`, min link height `44px`, 6/6 clicks matched, `0` console errors.
  - Reduced motion (`prefers-reduced-motion: reduce`, both `1440×1000` and `375×812`): `0` ScrollTriggers, `0` active tweens, `0` CSS animations, `0` invisible sections, all SVG graphics statically visible, `0` horizontal overflow.
  - Deep-link `#kinh-nghiem`: `#kinh-nghiem h2` opacity `1`, `0` invisible sections.
  - GSAP CDN failure fallback (`cdnjs.cloudflare.com` aborted): static SVG graphics and text visible (`0` invisible sections), nav click `#du-an` succeeded.
  - Screenshots inspected directly: [desktop-hero.png](../qa/20261116-portfolio-motion/desktop-hero.png), [desktop-full.png](../qa/20261116-portfolio-motion/desktop-full.png), [tablet-full.png](../qa/20261116-portfolio-motion/tablet-full.png), [mobile-hero.png](../qa/20261116-portfolio-motion/mobile-hero.png), [mobile-full.png](../qa/20261116-portfolio-motion/mobile-full.png), [desktopReduced.png](../qa/20261116-portfolio-motion/desktopReduced.png), [mobileReduced.png](../qa/20261116-portfolio-motion/mobileReduced.png).
- **Blockers & pending gaps:**
  - `chrome-devtools-mcp` `list_pages` was blocked by an existing browser session locking `C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile` (left untouched per non-disruption rules). Headless `puppeteer-core` results are supplementary only, not a claimed live DevTools pass.
  - Independent QA, physical mobile touch hardware, external link destinations (`mailto:`, LinkedIn, GitHub), visual owner approval, portrait replacement, and production integration into `index.html` remain **PENDING**. Desktop local HTTP server reported only automatic `/favicon.ico` 404.
