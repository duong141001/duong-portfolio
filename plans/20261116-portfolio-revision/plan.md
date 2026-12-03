# Portfolio revision

Status: red/black animated local visual prototype implemented, source-reviewed and browser-checked within documented scope; awaiting visual approval. Production integration not performed.

## Confirmed scope
- Scrum Master / Project Coordinator first; PSPO II supplies complementary PO product understanding.
- Personal projects: Cosu + SkillToBand (name-only pending content approved by user).
- AWS Cloud Practitioner Essentials, not AWS Certified Cloud Practitioner.
- Career path from 09/2023 with CV dates, company details newest-first.
- User screenshot: typography/portrait/project hierarchy reference. Original template not identified. Temporary photo must be labeled illustrative.

## Phases
1. Research — completed. README and current home reviewed; no SkillToBand source found in E:/project; live reference site's conflicting dates recorded.
2. Local grayscale structure — created. Delivered `docs/wireframes/portfolio-home.html`, kept `index.html` unchanged by this revision.
3. Prototype QA — completed within stated scope. Independent Chrome DevTools pass at desktop and 375px mobile; final-source nav/brand retest 10/10 passed. CTA repaired and retested at 44px; desktop skip link tested with Tab/Enter. Controller inspected final desktop/mobile screenshots and independently checked mobile width 375/375. Report: `docs/qa/20261116-portfolio-wireframe/report.md`. External destinations and full mobile hardware-keyboard traversal remain untested.
4. Structural approval — pending revised-hero review. User requested layout correction after element analysis. Hero now uses title/person/foreground layers in one stage, an actual transparent temporary portrait, and mobile copy below the overlapping scene. Revised browser QA completed within documented scope; controller inspected desktop/mobile screenshots. Original prototype QA does not certify this changed hero; see `docs/qa/20261116-portfolio-wireframe/layered-report.md` for results and untested actions. Temporary asset must be replaced with an owner-provided/licensed portrait before deployment.
5. Visual design and approval — user explicitly authorized red/black treatment plus animation libraries after hero revision. Implemented near-black/red local HTML/CSS with GSAP3.12.5/ScrollTrigger3.12.5. Stitch MCP unavailable and disclosed; no fabricated Stitch design IDs. Source review found no confirmed issues. Independent Chrome QA measured desktop/mobile scroll animation, 12/12 DOM link activations and no overflow; reduced-motion tested on mobile. Controller inspected both screenshots. Remaining untested actions and evidence in `docs/qa/20261116-portfolio-redblack/report.md`. Final visual approval still pending.
6. Production implementation — blocked on approvals; preserve other pages and existing local modifications.
7. Production QA/review/documentation — pending implementation.

## Acceptance for this delivery
- Prototype has 2 project cards, no invented SkillToBand description.
- Main role emphasizes Scrum Master coordination; no Founder label.
- PSPO II and AWS learning course differentiated correctly.
- Four company roles with exact CV dates; no unsupported outcome metrics.
- Temporary photo clearly marked, not presented as owner's portrait.
- Desktop and 375px content readable, no page overflow, navigation works.
- No production changes, commit or deploy.

## Dependencies and boundaries
- Full SkillToBand case study waits for correct source.
- True portrait and project screenshots remain optional future replacements, not fabricated evidence.
- Existing historical metrics are not validated by the old status document.
- Swarm integration/license and old pages are outside current prototype scope.
