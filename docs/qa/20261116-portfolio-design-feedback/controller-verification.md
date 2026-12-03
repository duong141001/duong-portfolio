# Controller verification of targeted feedback

Date: 2026-11-16. Scope: the five changes in `docs/handoffs/20261116-agy-design-feedback.md`, not full-site acceptance.

## Snapshot
- HTML SHA256 independently checked: `4C00401D5FA0041AC983CBAB5155E22D56E05DFAEFBA5F15DD12D740B0BDCB81` (matches owner result).
- Motion JS unchanged: `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`.
- Production index unchanged: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`.

## Independent live Chrome DevTools checks
Reloaded file:///D:/duong-portfolio-responsive/duong-portfolio/docs/wireframes/portfolio-home.html in existing isolated context `portfolio-layout-revision`. Reduced motion enabled; no browser restart or config changes.

| Viewport | Action/check | Actual result | Outcome |
| --- | --- | --- | --- |
| 1440×1000 | Inspect Cosu art label and logo | 0 art-label elements; logo loaded with nonzero natural width | PASS |
| 1440×1000 | Inspect SkillToBand subtitle | Exact new paraphrase present; bounding rectangle within artwork | PASS |
| 1440×1000 | Compare career DOM to job order | 07/2026 Kazuo, 11/2025 Sabo PC/SM, 03/2024 Sabo QA Leader, 09/2023 Koei Tester | PASS |
| 1440×1000 | Inspect every career pseudo-element | Four computed `::before` content values are `none` | PASS |
| 1440×1000 | Inspect headings | `Dự Án Cá Nhân`; `Liên Hệ` | PASS |
| 1440×1000 | Inspect preservation and overflow | 32 skill SVGs, 4 path dots, 6 project SVGs; document width1425 ≤ viewport1440 | PASS |
| 1440×1000 | Inspect reduced-motion triggers | 0 ScrollTrigger instances | PASS |
| 375×812 mobile/touch emulation | Scroll SkillToBand subtitle into view; inspect containment | Subtitle contained, height46.828125px; scroll/client width375/375 | PASS |
| 375×812 | Recheck arrows/contact | All four arrow content values `none`; heading `Liên Hệ` | PASS |
| 375×812 | Inspect console errors/warnings since reload | No error/warn messages returned | PASS |

Opened and visually inspected owner's `desktop-projects.png`; Cosu label removed, logos visible, expanded copy and wrapped SkillToBand subtitle present. This is owner headless evidence, not a new live DevTools screenshot.

## Limits
This closes the narrow live DOM/layout verification gap for these five edits only. No new live screenshot capture, full interaction matrix, independent normal-motion run, physical touch testing or user visual approval performed here. Owner's supplemental normal/reduced-motion and screenshots remain attributed to owner. Portrait replacement and production integration remain pending. No commit/push/deploy.
