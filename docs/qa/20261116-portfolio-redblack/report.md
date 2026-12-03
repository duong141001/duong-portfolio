# Red/black visual and motion prototype QA

Date: 2026-11-16. Scope: local preview, not production.

## Snapshot
- HTML: `docs/wireframes/portfolio-home.html`
- SHA256: `CCC5CD38F840DA96D47BBC8176B0792DBF46A1DF558DF06A7D07AB5CE6AB2429`
- JS: `docs/wireframes/portfolio-motion.js`
- SHA256: `8686892AA8BC82B186F03F4A8F096D13A1F072BBABDC21DC7DE3FB7C19C70D2E`
- Independent Chrome DevTools context: `redblack-qa`.
- [Desktop evidence](desktop.png), [mobile evidence](mobile.png). Screenshots captured after traversing sections and settling scroll reveals; controller opened and inspected both.

## Action matrix

| Check | Desktop 1440×1000 | Mobile 375×812 | Evidence / limitation |
| --- | --- | --- | --- |
| Four nav links, brand, CTA | 6/6 correct hash/target positions | 6/6 correct hash/target positions | DOM activation in live browser, not individual physical clicks/taps |
| GSAP loaded | 3.12.5 | 3.12.5 | Runtime inspection |
| Scroll reveal | 24 initial triggers; project opacity .334→1, translate 13.3→0px | Same measured reveal behavior | Runtime transforms inspected, not just library presence |
| Hero entrance | Portrait opacity 0→near1, y32→near0 | Not sampled separately | No intro screenshot; mobile intro NOT TESTED separately |
| Hero composition/content | Visually inspected | Visually inspected | Person in front of PORTFOLIO, copy separate |
| Horizontal overflow | None, document1425/viewport1440 | None,375/375 | Runtime measurements |
| Projects | Cosu + SkillToBand, illustration/pending labels | Same | Full-page screenshots |
| Keyboard skip link | Tab reveals link at16px, outline3px | Tab and Enter set #noi-dung | Desktop Enter/full subsequent traversal NOT TESTED |
| Reduced motion | Not separately tested | 0 triggers,0 browser animations,no active tween,checked content visible;6/6 link hashes correct | Mobile-only reduced-motion runtime test |
| Console/network | No observed console warnings/errors;72 preserved listed requests200 | Combined observation | Does not certify unobserved requests |

## Review and boundaries
- Independent source review found no confirmed defects in scoped HTML/JS; runtime checks above remain the source of behavior claims.
- `node --check docs/wireframes/portfolio-motion.js` passed at author and controller integration.
- No unit suite, coverage or build command executed for this no-build static preview.
- Controller full-page screenshot attempt timed out; independent QA captures succeeded. No MCP restart/configuration change performed.
- Stitch MCP unavailable; page is hand-authored local HTML/CSS, not a Stitch export. No design ID was created.
- Temporary portrait rights remain unverified: see `docs/wireframes/portrait-source.md`; replace before deployment. Project art is intentionally labeled illustrative/pending.
- `index.html` unchanged; SHA256 `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`.
- Visual approval and production integration pending. No commit, push or deployment.
