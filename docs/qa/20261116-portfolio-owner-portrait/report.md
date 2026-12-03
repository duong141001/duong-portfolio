# Owner portrait replacement verification report

Date: 2026-11-16. Scope: `docs/wireframes/portrait-owner-source.png`, `docs/wireframes/portrait-owner-monochrome.png`, `docs/wireframes/portrait-source.md`, and hero portrait replacement in `docs/wireframes/portfolio-home.html`.

## Snapshot
- HTML: `docs/wireframes/portfolio-home.html` — SHA256 `DF3E89C1D9D2C7301790715D357F771C3C4138FE7F08223B4DD2DF03D7558290`.
- Persisted source: `docs/wireframes/portrait-owner-source.png` — SHA256 `570DC0497F931EA467CC1B15FAF4BCEFEF4479EF0875969952C4CE920C86241E` (matches temp source `570DC049...` byte-for-byte).
- Active monochrome asset: `docs/wireframes/portrait-owner-monochrome.png` — SHA256 `BE734308FD7055333C0D32F21E5495FB0402847179E5FAEF9FD5F3B0965C6647`.
- Unchanged protected files: `portfolio-motion.js` (`2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`), `index.html` (`265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`), `portrait-placeholder.png` (`04A1512DEB3CA90120E8168976FFBF9E040E1EE210E24491756E4F11861F1DB0`), `cosu-logo.svg`, `skilltoband-logo.svg`.

## Verification matrix (Live Chrome DevTools MCP + Pillow + supplemental headless)

| Tool / Viewport / Mode | Action | Expected | Observed | Outcome | Evidence |
| --- | --- | --- | --- | --- | --- |
| `python -I` Pillow | Verify `portrait-owner-monochrome.png` vs `portrait-owner-source.png` | `1086×1448` RGBA, `R=G=B` on all pixels, exact byte-for-byte alpha `0–255` | `mode: RGBA`, `size: (1086, 1448)`, `diff_rg: None`, `diff_gb: None`, `alpha_exact: True`, `alpha_extrema: (0, 255)` | PASS | Pillow check output |
| Live DevTools MCP (`isolatedContext=agy-owner-portrait`, `1440×1000` normal) | Load `portfolio-home.html`, evaluate DOM/layers/network/console, capture screenshot | Monochrome portrait loaded `1086×1448`, `z-index` person `1` > display `0`, text `2`, no placeholder note, `0` overflow, `0` console errors, clean cutout | `src: portrait-owner-monochrome.png`, `complete: true`, `naturalW: 1086`, `naturalH: 1448`, `zIndexes: {display:"0", person:"1", content:"2"}`, `noticeText: "BẢN THIẾT KẾ"`, `hasPortraitNote: false`, `docWidth: 1425/1440`, `25/25` network `[200]`, `0` console messages, `outerDashOffset: 0px` | PASS (Live DevTools MCP) | [devtools-desktop-hero.png](devtools-desktop-hero.png) |
| Live DevTools MCP (`375×812x2,mobile,touch` normal) | Emulate mobile, verify bounds/overflow/layering, capture screenshot | Portrait visible above text, `0` overflow, no clipping or opaque box | `docWidth: 375/375`, `naturalW: 1086`, `personTop: 213`, `personBottom: 517`, `contentTop: 501`, `zIndexes: 0/1/2` | PASS (Live DevTools MCP) | [devtools-mobile-hero.png](devtools-mobile-hero.png) |
| Live DevTools MCP (`375×812` `prefers-reduced-motion: reduce`) | Reload with reduced motion | `0` ScrollTriggers, `0` active tweens, portrait visible (`opacity: 1`), `0` overflow | `scrollTriggers: 0`, `activeTweens: 0`, `portraitOpacity: "1"`, `portraitComplete: true`, `docWidth: 375/375` | PASS (Live DevTools MCP) | MCP evaluate result |
| Supplemental headless (`puppeteer-core@25.17.0`, `1440`, `768`, `375`, normal + reduced) | Inspect desktop/tablet/mobile hero & reduced motion | `0` overflow across all widths, `0` placeholder hits, clean tablet `768×1024` crop | `docWidth` `1440/1440`, `768/768`, `375/375`; `placeholderHits: false`; tablet `person` `w:408, h:656` clear of `content` (`r:292`, transparent margin) | PASS (supplemental headless) | [desktop-hero.png](desktop-hero.png), [tablet-hero.png](tablet-hero.png), [mobile-hero.png](mobile-hero.png), [qa-metrics.json](qa-metrics.json) |

## Remaining limits & gaps
- Live DevTools context `agy-owner-portrait` was closed after testing, leaving owner tab `1: about:blank` untouched.
- Independent third-party QA, physical mobile touch hardware, owner visual sign-off on the updated portrait hero, and production integration into `index.html` remain **PENDING**.
