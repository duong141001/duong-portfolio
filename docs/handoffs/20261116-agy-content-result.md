# AGY Portfolio Content Handoff Result

Date: 2026-11-16
Handoff brief: `docs/handoffs/20261116-agy-content.md`

## Changed paths
- `docs/wireframes/portfolio-home.html` — SHA256 `C009685F8FB99A21233EEA9444C692E24B8D17AEC6FC566E86B3E48A4D0C490C` (visible Vietnamese copy & semantic content only; CSS, class names, hero layering, DOM hooks and IDs preserved).
- `.claude/features/portfolio-home.md` — updated SkillToBand verification status, CV/PSPO II facts, and latest browser checks.
- `docs/PORTFOLIO_STATUS.md` — appended 2026-11-16 content-revision status.
- `docs/handoffs/20261116-agy-content-result.md` — this result report.

## Unchanged protected files (verified SHA256)
- `docs/wireframes/portfolio-motion.js` — `8686892AA8BC82B186F03F4A8F096D13A1F072BBABDC21DC7DE3FB7C19C70D2E` (`node --check` passed).
- `index.html` — `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`.
- `about.html`, `case-studies.html`, `app.js`, other pages, and git/deploy state untouched; no commit, push, deploy, or model/provider change performed.

## Verified facts and content decisions
- **Positioning:** Scrum Master & Project Coordinator primary (facilitation, impediment resolution, 1-on-1 coaching, cross-functional alignment across GD/Dev/QA, Definition of Done, Shift-Left QA, workflow/reporting automation). No Founder positioning.
- **PSPO II:** Verified via `E:/Dowload/Professional Scrum Product Owner II.pdf` (Scrum.org, November 2, 2026). Framed as complementary Product Owner perspective (Product Goal, value, prioritization, backlog clarity) supporting SM delivery; no credential ID published.
- **Education & foundational certs:** RMIT University Bachelor of Information Technology (2020–2023), Registered Scrum Basic (12/2025), and **AWS Cloud Practitioner Essentials** (11/2026) explicitly described as a foundational AWS learning course (cloud basics, shared responsibility, security, cost), not AWS Certified Cloud Practitioner.
- **Career timeline & CV verification:** The brief's Desktop path `C:/Users/kudos/OneDrive/Máy tính/NGUYEN-DANG-DUONG-TopCV.vn-041126.153135.pdf` was not present on disk; verified against the newer CV on disk `E:/Dowload/NGUYEN-DANG-DUONG-TopCV.vn-121126.125202.pdf`. Path starts 09/2023 (Tester → QA Leader → PC / Scrum Master → Scrum Master / PC); experience list stays newest-first (Kazuo Game `07/2026–10/2026` Tian Long Mobile 15-member team 7 GD/6 Dev/2 QA; Sabo Game `11/2025–05/2026` Jian Xia World / Jian Xia - GenZ / Horde Master; Sabo Game `03/2024–11/2025` Jian Xia Viet / Jian Xia G4, trained 2 new QA members; Koei Tecmo Viet Nam `09/2023–12/2023` Rise of the Ronin / Fate Samurai Remnant DLC). No invented jobs for timeline gaps.
- **Cosu:** Marketplace for cosplay rental/purchase/exchange + Shop OS; 2-week sprint coordination on Linear, User Stories/AC, Figma→Next.js/PostgreSQL→DoD handoff. Excluded all unverified claims ("first in Vietnam", "12+ sprints", "100% sprint goals", "0 blockers").
- **SkillToBand (`E:/Projects/SkillToBand`):** Safely inspected read-only (`README.md`, `docs/01-ARCHITECTURE.md`, `landing.html`, `docs/landing-page-wireframe.md`, `docs/planning/00-PRD-AND-BUSINESS-MODEL.md`, `01-SPRINT-ROADMAP.md`, and `git log`/`git remote` showing author `duong141001 <duong.nd.141001@gmail.com>` and `duong141001/SkillToBand.git`). No code run, no `.env`/secrets read, no files modified. Updated card 02 with verified product identity (domain English & 4-skill IELTS/TOEIC learning from YouTube/PDF/topics with bilingual lessons, IPA vocabulary, timestamped Listening cues, and AI writing/speaking support) plus Linear sprint breakdown, PRD/data-flow specs, and automated/browser QA gates—without Founder framing, learner counts, revenue, or guaranteed score claims. Kept `.project-art.pending` class hook and explicit text-illustration label.
- **Assets & contacts:** Retained temporary portrait disclaimers (`portrait-placeholder.png` is NOT Dương's portrait) and verified contacts (`duongnguyendang.work@gmail.com`, LinkedIn, GitHub).

## Browser verification and honest limits
- **Chrome DevTools MCP blocker:** `list_pages` returned `"The browser is already running for C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile. Use --isolated to run multiple browser instances."` Per brief instructions not to disrupt existing browser contexts or alter MCP/global settings, Chrome DevTools MCP was not restarted or reconfigured.
- **Isolated headless Chrome check (used instead):** Ran `puppeteer-core` against `C:/Program Files/Google/Chrome/Application/chrome.exe` with an isolated temporary `userDataDir` and an ephemeral `127.0.0.1` HTTP server serving `docs/wireframes/`.
  - **Desktop `1440×1000` (normal):** GSAP `3.12.5` loaded, `24` ScrollTriggers, `25/25` reveal targets visible after scrolling, `6/6` internal anchors (`#dau-trang`, `#du-an`, `#kinh-nghiem`, `#ky-nang`, `#lien-he`, `#du-an`) reached targets on DOM click, `docWidth 1440 / viewportWidth 1440` (no horizontal overflow), interactive link heights `44px–61px`. Full-page screenshot visually inspected: hero text (`x=120..492`) and aside (`x=1116..1320`) sit clear of the portrait figure without overlap; `.skills-grid` left/right columns align cleanly. Only failed request was browser's automatic `/favicon.ico` probe (`404`).
  - **Mobile `375×812` (normal):** GSAP `3.12.5`, `24` ScrollTriggers, `25/25` targets visible after scrolling, `6/6` internal anchors reached targets, `docWidth 375 / viewportWidth 375`, `0` console errors, `0` failed requests. Full-page screenshot visually inspected: hero portrait/PORTFOLIO overlap intact, copy cleanly below figure, zero clipping/overflow.
  - **Reduced motion (`prefers-reduced-motion: reduce`, both `1440×1000` and `375×812`):** `0` ScrollTriggers, `0` active tweens, `25/25` reveal targets visible, `6/6` anchors reached targets, `0` horizontal overflow, `0` console/network errors.
- **Remaining untested / pending items:**
  - Full keyboard Tab/Enter traversal and physical mouse/touch tap matrix on the revised HTML were not re-executed in this pass (`NOT TESTED`).
  - `docs/qa/20261116-portfolio-redblack/` was left untouched per scope boundaries; visual approval of the updated copy, real portrait replacement (`portrait-source.md`), real project screenshots, and production integration into `index.html` remain pending user approval.
