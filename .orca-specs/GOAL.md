# GOAL: finish portfolio candidate B and prepare it for gwr1410.io.vn (Sếp approves visuals before deploy)

Owner: Sếp (Duong). Reply in Vietnamese ("Sếp" / "Em"). Code, comments, commits in English.
Start every session by reading this file, `ORCHESTRATOR-HANDOFF.md`, `lessons.md`, then
`docs/PORTFOLIO_STATUS.md` (top section 17/11), `docs/handoffs/20261117-portfolio-completion.md`,
`docs/handoffs/20261117-product-thinking-cloud-context.md`, `docs/handoffs/20261116-career-interview-content.md`,
`docs/handoffs/20261116-portfolio-copy-humanity-review.md`, `.claude/features/portfolio-home.md` (if present).

## Context (2026-12-03)
- This repo (`D:\duong-portfolio-responsive\duong-portfolio`, GitHub `duong141001/duong-portfolio`, PUBLIC, GitHub Pages `main` → https://gwr1410.io.vn/) is Sếp's real portfolio. The 16–17/11 sessions built candidate **B**: `docs/wireframes/portfolio-home-b.html` (VI), `portfolio-home-b-en.html` (EN), `portfolio-motion-b.js`.
- Sếp's uncommitted work was saved on local branch `portfolio-b-wip` (commit `5f1c96f`). Work from this branch. **Never push this repo** (public); the main session pushes after Sếp approves.
- Live site was restored to the September version + `files/CV-Nguyen-Dang-Duong-SM-PO-{VI,EN}.pdf` (commit `a70e428` on origin/main). A different Next.js project (`D:\Project\portfolio`) was deployed by mistake earlier today and rolled back; ignore that project.

## Decisions already made by Sếp (keep them)
- Positioning: Scrum Master / Project Coordinator; PM / Product Manager are aspirations. No "Founder" title anywhere.
- Personal projects: Cosu and SkillToBand (real logos). Career narrative from the 16/11 interview. AWS Cloud Practitioner Essentials is a course, not a certification. PSPO II supports the product view.
- Motion stays restrained (existing GSAP/ScrollTrigger in B). No fabricated metrics, roles, screenshots or destinations.
- Public pages show email + LinkedIn only: **no phone number, no home address**.

## Acceptance criteria
1. **Browser acceptance of B VI/EN** (the items blocked on 17/11): project CTA lands on `#du-an` in the same language page; VI↔EN switch; keyboard Tab/focus visible, skip link; widths 320, 375, 768, 1440; normal and `prefers-reduced-motion`; GSAP CDN failure fallback (content visible). One QA browser only (isolated headless/Playwright or a QA Chrome with its own profile under `E:\AgentData\chrome-qa\`), never Sếp's Chrome. Screenshots + per-action matrix in `docs/qa/20261203-b-acceptance/`. Defects go back to the coding worker, then retest.
2. **CV download**: a visible "Tải CV (PDF)" / "Download CV (PDF)" link in B VI/EN (hero or contact) → `files/CV-Nguyen-Dang-Duong-SM-PO-VI.pdf` / `-EN.pdf` (copy from `E:\CV\Tong-quat\web\`, phone-free, verified). Grep the whole candidate for `0559925415`, `tel:`, `+84` → must be 0.
3. **Fact check (propose, don't apply)**: compare B text with `E:\Knowledge-Hub\00 Sếp - Kinh nghiệm và thành tích đã xác nhận.md` (newer than B; e.g. about 40% blockers / about 35% escaped bugs are now confirmed, Shaak 4 co-founders, certificate dates). Write differences as a table in the handoff "Questions waiting for Sếp" with a suggested wording; apply only plain factual date/typo errors.
4. **Release prepared, not pushed**: branch `b-release` from `portfolio-b-wip`: B VI becomes `index.html`, B EN becomes `en.html` (or keep B's own file names if links depend on them; update internal links/assets accordingly). Keep untouched: ADHD pages/assets (`adhd-*.html`, `projects/`, `ADHD Knowledge Vault/`, ADHD files), `files/`, `CNAME`, `.nojekyll`. Do not delete the old about/contact/case-studies pages; list them in the handoff for Sếp to decide. Serve locally once, check every internal link/asset returns 200, stop the server.
5. **Stop for Sếp's visual approval**: final Vietnamese section in `ORCHESTRATOR-HANDOFF.md` with what changed, test evidence (who ran what), screenshot paths for VI/EN desktop + mobile, open questions. No push, no deploy.

## Constraints
- Orchestrator: Claude Code native login (Opus). Workers: Claude Code CLI through 9Router (Orca agent `claude`), never native, never Codex. **Max 2 worker panes**, run heavy jobs sequentially (RAM is low).
- Do not touch `.claude/worktrees/` or other sessions' panes. Do not kill processes you did not start; close servers/browsers you start. Caches only under `E:\DevCache`.
- Never change any session's model/provider. Commit per logical change on worktree branches (conventional English, no AI references), merge into `portfolio-b-wip` after verification.
