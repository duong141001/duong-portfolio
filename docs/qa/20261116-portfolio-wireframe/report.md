# Portfolio structural prototype QA

Date: 2026-11-16. Scope: local grayscale prototype only, not production.

- Source: `docs/wireframes/portfolio-home.html`
- SHA256: `C8A8164B048E0A9CFC18B6761247B53FB956266E08D5D4743D37292CF4F2FB6F`
- URL: `file:///D:/duong-portfolio-responsive/duong-portfolio/docs/wireframes/portfolio-home.html`
- Independent QA context: `portfolio-wireframe-qa` (page 4).
- Owner verification context: `portfolio-wireframe-owner` (page 3).
- Desktop: 1440×1000; mobile: 375×812 using device emulation.

## Evidence
- [Desktop final](desktop.png)
- [Mobile final](mobile.png)
- [Owner desktop final](owner-desktop-final.png)
- `owner-desktop.png` is the earlier snapshot, not the final version.

## Action matrix

| Viewport | Action / check | Expected | Observed | Outcome | Evidence |
| --- | --- | --- | --- | --- | --- |
| Desktop + mobile | Open prototype | Readable content, no page overflow | QA measured no horizontal overflow at 1440 and 375 | PASS | desktop.png, mobile.png |
| Desktop + mobile | Four nav anchors + brand | Each reaches matching section | Final-source retest: 10/10 clicks reached the correct fragment and existing target (5 actions × 2 viewports) | PASS | QA context page 4; final SHA256 above |
| Desktop + mobile | Hero project CTA | Reach #du-an, touch height >=44px | Click passed on final source; height 44px at both sizes | PASS | QA report returned to controller; owner independently measured 44px |
| Desktop | Tab then Enter on skip link | Visible focus and reach main | Passed on final source; focused link approximately 49px high | PASS | QA interaction report |
| Desktop + mobile | Project selection | Exactly Cosu and SkillToBand, latter pending only | Exactly two cards; no invented SkillToBand claims | PASS | desktop.png, mobile.png |
| Desktop + mobile | Company history | CV dates, newest first | Kazuo 07/2026–10/2026; Sabo PC/SM 11/2025–05/2026; Sabo QA 03/2024–11/2025; Koei 09/2023–12/2023 | PASS | desktop.png, mobile.png |
| Desktop + mobile | Skills labels | Scrum Master first, PSPO supports PO understanding, AWS is course | Final source and screenshots match | PASS | desktop.png, mobile.png |
| Desktop + mobile | Temporary portrait | Loads, labeled illustrative | Loaded with temporary-photo caption | PASS | desktop.png, mobile.png |
| Both | Console/network inspection | No runtime errors or failed assets | QA reported zero console warnings/errors and observed document/image responses 200 | PASS for observed requests | QA live DevTools report |
| Source only | Email/social hrefs | Correct destinations | mailto:duongnguyendang.work@gmail.com; LinkedIn /in/nguyen-dang-duong/; GitHub /duong141001 | STATIC CHECK ONLY | Source links |
| Both | External destination activation | Not in approved QA scope | Not opened; no email sent | NOT TESTED | None |
| Mobile | Full hardware-keyboard traversal | Not part of completed mobile pass | Not performed | NOT TESTED | None |

## Review and repair
- Source review found hero CTA lacked a minimum touch height.
- Original owner added `.hero-cta` with `display:inline-flex; align-items:center; min-height:44px`.
- QA retested CTA at both viewports. Controller independently measured 44px in live Chrome and inspected the final desktop and mobile screenshots.

## Boundaries
- This is a layout proposal awaiting user approval, not the requested finished red/black visual design.
- Original screenshot template not identified. No claim of template purchase or license.
- No production changes, build, deployment or full-site QA in this revision.
- SkillToBand source remains unavailable at the supplied location; user approved a pending-content card.
- Existing home metrics and Swarm behavior are outside this prototype test.
