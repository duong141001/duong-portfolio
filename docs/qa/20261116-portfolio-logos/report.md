# Portfolio logo and Scrum terminology retest

Date: 2026-11-16. Scope: local `docs/wireframes/portfolio-home.html` only. User requested corrected Scrum terminology and project logos from two local source repositories. No production integration, commit or deployment.

## Stable source snapshot

- HTML SHA256: `3F934DA48EB477EAF6C7F0BED70ABDD23FCECF3D9F98FDA8BA53CF5D430D24D8`.
- Motion JS SHA256: `8686892AA8BC82B186F03F4A8F096D13A1F072BBABDC21DC7DE3FB7C19C70D2E` (unchanged; `node --check` exit 0).
- Production index SHA256: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41` (unchanged).
- Cosu logo SHA256: `1456394AD5F6A854235B14152873DA0858E2062ECA90F3340765AD3636E8CB7F`.
- SkillToBand logo SHA256: `69D722054AD95060292DCDFE2F7679D207AEA0B673EC2D974F72D17455033373`.
- Both copied SVGs match their source file hashes. Provenance: `../../wireframes/project-logo-sources.md`.

## Controller live Chrome DevTools verification

Route: `file:///D:/duong-portfolio-responsive/duong-portfolio/docs/wireframes/portfolio-home.html`; page 3, existing isolated context `portfolio-wireframe-owner`. Bridge connected successfully on this pass. No browser restart or MCP configuration changes.

| Viewport / mode | Action | Expected | Observed | Outcome / evidence |
| --- | --- | --- | --- | --- |
| 1440×1000 / reduced | Reload, scroll to projects, decode images | Both real logos loaded, no distortion | Cosu 360×120 image box, SB 120×120; both naturalWidth > 0; object-fit contain | PASS runtime measurement |
| 1440×1000 / reduced | Measure overflow and animation | Width fits; no reduced-motion triggers | document/viewport 1440/1440; 0 ScrollTriggers | PASS runtime measurement |
| 1440×1000 / reduced | Read rendered skills list | Full event names; refinement separate activity | Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective; separate Product Backlog refinement clause | PASS rendered content inspection |
| 1440×1000 / reduced | Capture project screenshot | Persistent screenshot | `Page.captureScreenshot timed out` after 120 seconds; no screenshot produced | BLOCKED; no visual PASS claimed from this attempt |
| 375×812 / reduced | Emulate mobile, inspect logo boxes | Logos fit inside cards | Cosu 245.515625×120 box; SB 120×120; both loaded/contain and within card bounds | PASS runtime measurement |
| 375×812 / reduced | Measure overflow, reduced-motion content | Fits screen, skills visible, zero triggers | document/viewport 375/375; skills visibility visible; 0 ScrollTriggers | PASS runtime measurement |

Controller console buffer after reload/mobile inspection contained no warning or error messages. Its seven listed stylesheet/script/image requests returned 200, including both logos.

## Independent live DevTools QA

Independent tester used its own isolated browser context and verified the same HTML hash. Screenshots: `independent-desktop.png` (project section) and `independent-mobile.png` (full page). Controller opened and visually inspected both: logo colors retained, no logo cropping, mobile cards stacked with readable content. Controller's own screenshot timeout remains recorded above and is not silently replaced by a successful claim.

| Viewport / mode | Action | Expected | Actual | Result |
| --- | --- | --- | --- | --- |
| Desktop 1440×1000 / normal | Inspect both images and card bounds | Loaded logos contained in cards | naturalWidth 300/512; contain; both inside cards | PASS; desktop screenshot |
| Mobile 375×812 / normal | Inspect images and overflow | Loaded logos, no horizontal overflow | Both loaded/contained; document width 375 | PASS; mobile screenshot |
| Desktop / normal | DevTools click brand, four nav links, hero CTA | Matching internal hash | 6/6 hashes correct; project target additionally measured ~16px from top | PASS hash navigation; other target offsets not measured |
| Mobile / normal | Same six DevTools clicks | Matching internal hash | 6/6 hashes correct; project target ~16px from top | PASS hash navigation; touch hardware not tested |
| Desktop / normal | Tab from page start, Enter skip link | Skip link receives focus, navigates to main | Focused skip link; hash #noi-dung after Enter | PASS narrow keyboard action; full Tab traversal not tested |
| Both / normal | Inspect animation engine and visible project cards | Normal motion enabled, cards visible after navigation | 24 triggers desktop / 21 mobile; cards visible | PASS narrow engine/card check; full reveal timeline not measured |
| Both / reduced | Inspect animation engine | No ScrollTriggers | 0 triggers at both sizes | PASS |
| Both | Console/network buffer | No observed errors; logos load | No observed console warn/error; SVGs 200 | PASS observed buffer only |

Independent source review after reading the main-workspace absolute files found no confirmed introduced defect in logo sizing, alt text, hover selectors, GSAP hooks or Scrum terminology. Its initial isolated-worktree lookup failed and was not treated as a completed review; the subsequent absolute-file source read completed.

Remaining limits: full keyboard traversal/mobile keyboard, complete scroll-reveal timing sequence, every non-project anchor's final pixel offset, real touch hardware and external contact destinations are NOT TESTED. No unit/build/coverage suite applies to this narrow static-content/asset edit; JS syntax check passed. No confirmed defect remains in tested scope; visual approval and production integration remain pending. Prior red/black screenshots predate this source and are not evidence for these logo/content changes. External contact destinations are not part of the logo change and are not activated by the controller. No unsupported states are marked PASS.
