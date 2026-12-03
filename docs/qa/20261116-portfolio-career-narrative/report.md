# Career narrative correction verification report

Date: 2026-11-16. Scope: `.career-narrative` and Sabo Game bullets in `#kinh-nghiem` of `docs/wireframes/portfolio-home.html`.

## Snapshot
- HTML: `docs/wireframes/portfolio-home.html` — SHA256 `0CAEA8A626750CF8A6A58D5C0D35EE0D886EACFD4B5B055709C946937CB13179`.
- Motion JS unchanged: `docs/wireframes/portfolio-motion.js` — SHA256 `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`.
- Production entry unchanged: `index.html` — SHA256 `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`.
- Owner portrait & assets unchanged: `portrait-owner-monochrome.png` (`BE734308FD7055333C0D32F21E5495FB0402847179E5FAEF9FD5F3B0965C6647`).

## Verification matrix (Source grep + Live Chrome DevTools MCP)

| Tool / Viewport | Action | Expected | Observed | Outcome | Evidence |
| --- | --- | --- | --- | --- | --- |
| Source grep (`Select-String`) | Verify no unbaselined `40%`/`35%` or `Technical Debt`; verify `.career-narrative` & Sabo terms | `0` hits for `40%`, `35%`, `Technical Debt`; new narrative & Sabo terms present | `0` hits for prohibited terms; `.career-narrative` and Sabo bullets matched | PASS | CLI output |
| Live DevTools MCP (`isolatedContext=agy-career-narrative`, `1440×1000` normal) | Scroll `#kinh-nghiem`, inspect `.career-narrative`, `ol.path`, `.path-rail`, `.job`, global role, portrait, overflow, console | `0` overflow, `.career-narrative` readable (`opacity: 1`), `railAlign: 0px`, `pathTraceDashOffset: 0px`, 4 newest-first entries & Kazuo/Koei Tecmo intact, global role SM/PC, `0` console errors | `docWidth: 1425/1440`, `globalRole: "Scrum Master & Project Coordinator"`, `portraitSrc: "portrait-owner-monochrome.png"`, `narrativeOp: "1"` (`w: 384`), 4 newest-first `pathOrder` entries, `railAlign: 0px/0px`, `pathTraceDashOffset: "0px"`, 4 jobs `op: "1"`, `0` console errors | PASS (Live DevTools MCP) | [devtools-desktop-career.png](devtools-desktop-career.png) |
| Live DevTools MCP (`375×812x2,mobile,touch`) | Emulate mobile, inspect `#kinh-nghiem` wrap, `.path-rail`, overflow | `0` overflow, `.career-narrative` wraps cleanly (`343px`), `railAlign: 0px/0px`, `pathTraceDashOffset: 0px` | `docWidth: 375/375`, `narrativeW: 343`, `narrativeH: 310`, `railAlign: 0px/0px`, `pathTraceDashOffset: "0px"` | PASS (Live DevTools MCP) | [devtools-mobile-career.png](devtools-mobile-career.png) |

## Remaining limits & gaps
- Isolated DevTools tab (`pageId: 5`) was closed cleanly, leaving `3: about:blank` untouched.
- Reduced motion was not re-run for this text/CSS-spacing addition (motion JS unchanged; covered on previous snapshots).
- Independent third-party QA, physical touch hardware, owner visual sign-off, baseline verification for 40%/35% CV metrics (intentionally excluded here), and production integration into `index.html` remain **PENDING**.
