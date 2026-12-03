# Design B structural prototype brief

Date: 2026-11-16. Request: a separate design for screenshot comparison against the existing preview. Orchestrator: duong-portfolio-12. Owner: duong-portfolio-e3. Independent QA is assigned separately by orchestrator.

## Scope and approval gate

Create only `docs/wireframes/portfolio-home-b.html`, a Vietnamese grayscale structural prototype. Preserve A VI/EN, production index and shared motion. No production integration, commit, deploy, new dependencies, fabricated product screenshots, metrics or destinations. B is not a finished visual alternative or user-approved design. Request structural approval before theming/codegen.

## Superseding user instruction

2026-11-16: “bố cục trang đầu cần giữ nguyên”. Orchestrator scoped header/hero B to retain A desktop/mobile layout/layers/order, including original image/name/role/CTA/aside. The information-first hero below is historical and withdrawn. Lower B sections remain unchanged grayscale. Current entry uses scoped A header/hero styles and existing Google fonts, with static visible SVG/no shared JS; EN links to A English, not a translated B. See current result handoff for hash and narrow geometry checks. New independent screenshots are required.

## Original structure (hero superseded above)

1. Hero: identity, role, concise introduction and project/contact links before decorative portrait on mobile. Desktop text and portrait in two columns. No giant decorative title/orbit or narrow aside.
2. Skills immediately after hero, preserving prior user decision: three concise capability groups, a tools paragraph and short credentials list. Preserve Scrum event/refinement distinction, self-management, basic cloud scope and manual review of AI reports.
3. Personal projects: consistent layout; actual existing logos only, explicitly labeled as identity rather than UI evidence. Bright neutral SB logo surface, no invented screenshot/case-study link. Keep full-role ownership and SDLC reflection.
4. Career: one newest-first timeline including company/dates/title/actions. Preserve deliberate PM ambition and QA choice; no duplicate summary timeline.
5. Contact: email primary, LinkedIn/GitHub secondary. Existing destinations only.

## Verification and comparison

Owner does narrow source/runtime checks only; QA owns acceptance and paired screenshots. QA must verify actual viewport 1440×1000 and emulated 375×812, capture the five corresponding sections for A/B, record hashes and motion states. Compare hierarchy/structure, not finished styling: A has approved red/black exploration and motion; B intentionally has neutral grayscale and no animation. Read `docs/qa/20261116-strict-uiux-review/report.md` and feature docs. Server: http://127.0.0.1:8771/docs/wireframes/portfolio-home-b.html.

## Acceptance criteria for handoff

- New self-contained local HTML, five named sections and working native anchors.
- No duplicate career timeline, repeated long skill explanations or fake interactive controls.
- Valid existing image paths, readable labels, 44px link height, visible focus, responsive columns.
- Protected files have identical before/after SHA256 hashes.
- B-specific feature docs, result handoff, known gaps and stable B hash delivered to orchestrator; no claim of QA/user acceptance.
