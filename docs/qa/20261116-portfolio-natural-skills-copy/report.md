# Natural Vietnamese skills copy verification report

Date: 2026-11-16. Scope: `#ky-nang` natural Vietnamese rewrite in `docs/wireframes/portfolio-home.html`.

## Snapshot
- HTML: `docs/wireframes/portfolio-home.html` — SHA256 `F46883085E176036CC13FA8BF5780F673676A63AF837485E764881763890D1AD`.
- Motion JS unchanged: `docs/wireframes/portfolio-motion.js` — SHA256 `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`.
- Production entry unchanged: `index.html` — SHA256 `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`.
- Owner portrait & assets unchanged: `portrait-owner-monochrome.png` (`BE734308FD7055333C0D32F21E5495FB0402847179E5FAEF9FD5F3B0965C6647`).

## Verification matrix (Source grep + Live Chrome DevTools MCP)

| Tool / Viewport | Action | Expected | Observed | Outcome | Evidence |
| --- | --- | --- | --- | --- | --- |
| Source grep (`Select-String`) | Verify old heading & AI-style clichés absent in `#ky-nang` and exact `<h2>Kỹ năng &amp; cách làm việc</h2>` present | `0` hits for old `#ky-nang` buzzwords; exact escaped `h2` once | `0` cliché matches inside `#ky-nang`; line 236 exact `<h2>Kỹ năng &amp; cách làm việc</h2>`; line 546 Kazuo untouched | PASS | CLI output |
| Live DevTools MCP (`isolatedContext=agy-natural-skills-copy`, `1440×1000` normal) | Scroll `#ky-nang`, inspect `h2`, 32 SVGs, 6 tool chips, 7 `.skill-head` alignments, portrait, career narrative, overflow, console | `h2: "Kỹ năng & cách làm việc"`, `svgCount: 32`, `iconsA11yOk: true`, `centerDeltaY: 0`, 6 chips intact, `0` overflow, `0` console errors | `docWidth: 1425/1440`, `h2: "Kỹ năng & cách làm việc"`, `svgCount: 32`, `iconsA11yOk: true`, 6 chips exact, all 7 groups `op: "1"` & `centerDeltaY: 0`, `portraitSrc: "portrait-owner-monochrome.png"`, `careerNarrativeLen: 487`, `0` console errors | PASS (Live DevTools MCP) | [devtools-desktop-skills.png](devtools-desktop-skills.png), [devtools-desktop-skills-lower.png](devtools-desktop-skills-lower.png) |
| Live DevTools MCP (`375×812x2,mobile,touch`) | Emulate mobile, scroll `#ky-nang`, verify text wrapping, 32 SVGs, tool chips width, overflow | `0` overflow, all labels & chips fit cleanly within `343px`, `32` SVGs intact | `docWidth: 375/375`, `svgCount: 32`, `primaryW: 343`, tool chips `69px–342px` | PASS (Live DevTools MCP) | [devtools-mobile-skills.png](devtools-mobile-skills.png) |

## Remaining limits & gaps
- Isolated DevTools tab (`pageId: 6`) was closed cleanly, leaving `3: about:blank` untouched.
- Reduced motion was not re-run for this text-only edit inside `#ky-nang` (motion JS and CSS untouched; verified on prior snapshots).
- Independent third-party QA, physical touch hardware, owner visual/copy sign-off, and production integration into `index.html` remain **PENDING**.
