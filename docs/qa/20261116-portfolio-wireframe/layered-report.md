# Layered hero revision QA

Date: 2026-11-16. Local structural prototype only; not production or design approval.

Source: `docs/wireframes/portfolio-home.html`.
SHA256: `AB6851CFDD9D4713D0928815D3E4E8EC9CB8D208CE330B617F53DE67D698EA6A`.
Independent live Chrome context: `layered-hero-qa`.

## Evidence
- [Before desktop](desktop.png), [before mobile](mobile.png): separate title/image composition.
- [After desktop](layered-qa-desktop.png), [after mobile](layered-qa-mobile.png): shared title/person stage.
- [Owner desktop](layered-owner-desktop.jpeg).

Controller opened and inspected the final desktop and mobile evidence. Person visibly occludes the middle title without an opaque rectangular background. Mobile keeps the shared composition and puts long copy below it.

| Viewport | Action/check | Expected | Observed | Outcome |
| --- | --- | --- | --- | --- |
| 1440×1000 | Hero layering | Title behind transparent portrait, readable foreground copy | Visually confirmed in screenshot | PASS |
| 375×812 | Hero layering | Person overlaps title; long copy clear of face | Visually confirmed in screenshot | PASS |
| Both | Horizontal overflow | No page overflow | None measured | PASS |
| Both | Project CTA | >=44px height; click reaches #du-an | 131.69×44px; clicks reached target | PASS |
| Mobile | Brand and four nav links | Correct fragments and existing sections | All five clicked successfully | PASS |
| Desktop | Brand and four nav links | Correct destinations | Hrefs checked only, individual clicks not repeated on new snapshot | STATIC ONLY |
| Desktop | Keyboard focus | Skip link and brand reachable, visible focus | Tab reached both; brand outline 3px | PASS for tested controls |
| Desktop | Full keyboard traversal | All controls reachable in order | Not completed | NOT TESTED |
| Both | Image/document loading | Successful local assets | Observed 200 responses; image loads | PASS |
| Both | Console | No runtime warnings/errors | None at inspection time | PASS for observation |

## Scope and limitations
- Initial owner PNG capture timed out (`Page.captureScreenshot`). Later owner JPEG capture and independent QA PNG captures succeeded; no browser/MCP restart or configuration change.
- A one-line owner Python static-check attempt failed due to shell quoting; it did not modify source. SHA256 was subsequently recorded with Get-FileHash. No build or automated suite executed for this static prototype.
- Source QA from the earlier layout must not be treated as a complete regression pass for this snapshot. Desktop individual nav clicks, full keyboard traversal and external destinations remain untested here.
- Temporary local PNG has verified alpha 0–255; see `docs/wireframes/portrait-source.md`. Its publication rights are not verified; replace before deployment.
- Production `index.html` unchanged; SHA256 remains `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`.
- Other sections/content unchanged. No visual theming approval, production integration, commit or deployment.
