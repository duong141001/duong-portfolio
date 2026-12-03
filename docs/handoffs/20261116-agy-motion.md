# AGY motion graphics handoff

Date: 2026-11-16. User: revise layout first, THEN hand existing AGY pane motion graphics. Controller completed layout stage and transfers exclusive ownership below; do not undo layout. This is a full sequential handoff, not authorization for production integration.

## Workspace / read first
- Work ONLY in `D:/duong-portfolio-responsive/duong-portfolio` (static HTML/CSS/JS, no build step).
- Read README.md, PRODUCT.md, `.claude/features/portfolio-home.md`, `docs/wireframes/portfolio-home.html`, `portfolio-motion.js`, `project-logo-sources.md`, `portrait-source.md`.
- Read `docs/qa/20261116-portfolio-layout/report.md` for current snapshot and actual limits. Earlier screenshots predate this layout.
- Preserve current model/provider. Do not spawn sub-agents (Agent/Task, ck:cook teams); work directly.
- Keep context budget modest; save a handoff before approaching your model context limit.

## Ownership
You may modify:
- `docs/wireframes/portfolio-motion.js`.
- `docs/wireframes/portfolio-home.html` ONLY for decorative SVG/graphic nodes, relevant motion CSS/classes/hooks; preserve revised layout, real content, IDs and logo asset sources.
- New local decorative asset file if necessary, small and no new runtime/build dependency.
- `.claude/features/portfolio-home.md`, append current status to `docs/PORTFOLIO_STATUS.md`, report `docs/handoffs/20261116-agy-motion-result.md`.
- QA evidence/report under `docs/qa/20261116-portfolio-motion/`.
Do NOT touch production `index.html`, other pages, logos, portrait file, other repos, global tools/config, git branch/index/commits or deploy state. No commit/push/deploy. Do not read .env/secrets.

## Layout already implemented (preserve)
- Layered hero: PORTFOLIO behind portrait, foreground identity; compact mobile hero with full-width name.
- Desktop project rows alternate logo vs copy; mobile stacks logo then copy. Two real logos retained in original colors.
- Project descriptions shortened; contribution callouts and existing-content tags.
- Career path sidebar beside newest-first work experience; project labels + bullet contributions.
- Open skill rows, desktop two-column primary skill list; contact copy and links split desktop.
- New hooks: `.project-body`, `.contribution`, `.project-tags`, `.experience-layout`, `.career-summary`, `.contact-layout`. Existing `.project`, `.job`, `.path li`, `.skill-group`, `.display`, `.hero-person`, nav IDs retained.

## Motion graphics goal
Add actual designed motion graphics, NOT only more fade-in text. Keep red/black editorial style. Use existing pinned GSAP3.12.5 + ScrollTrigger3.12.5 and lightweight inline SVG/CSS.
Suggested scope (choose a coherent small set): a decorative red orbit/line composition behind the hero portrait with a slow finite entrance; project-linked line/node flow that draws as the project enters view; a restrained career connector line tracing between existing path nodes. Decorative graphics must carry no fake metrics and no new user-facing copy. Do not invent charts, performance scores or achievements.
- Decoration is aria-hidden, focusable=false, pointer-events:none; stays behind text and must not obscure faces/logos or reduce readability.
- Preserve native scrolling, no scroll hijack, no pinning sections, no forced tour or autoplay audio.
- Prefer finite sequences; avoid relentless loops. If anything loops longer than5s provide a keyboard-accessible pause control or remove the loop. Easiest: finite entrance/draw animations.
- `prefers-reduced-motion: reduce`: static intelligible graphics, no animated decoration/triggers/tweens. On CDN/JS failure text and navigation remain visible and usable.
- Existing deep-link startup and GSAP-matchMedia cleanup must remain safe. Normal/minimal mobile versions should not overflow or interfere with taps.
- Keep at most1–2 dominant motions in one viewport; do not animate layout dimensions on every scroll.
- No generated logos or invented project screenshots; no new CDN libraries needed.

## Verify honestly
- Confirm live Chrome DevTools connection and open own isolated browser context; do not modify owner's tabs3/8. No restart/reconfigure browsers/MCP to solve profile locks.
- Desktop1440x1000, tablet768, mobile375x812: inspect hero/graphics/project rows/experience/skills and no horizontal overflow.
- Normal mode measure actual draw/transform progress, not just library presence. Reduced mode both desktop/mobile zero motion triggers/tweens and readable content.
- Check all relevant brand/nav/heroCTA/skip links with DevTools click and keyboard Tab/Enter where possible; contacts inspect hrefs without opening mail/external account pages.
- Console/network and fallback behavior; screenshots desktop/mobile stored persistently. Controller screenshot timed out on current bridge (do not endlessly retry); document blocker if needed. Headless fallback is supplementary, not a claimed DevTools screenshot pass.
- Report per-action matrix: viewport, action, expected, observed, PASS/FAIL/BLOCKED, evidence path. No claim of final independent QA if only self-tested. If true independent QA unavailable, explicitly pending.
- Update feature doc and status after edits. Result lists changed files, final hashes, verified tests vs gaps, screenshot paths and remaining blockers. Reply Vietnamese, address Sếp/self Em. Do not call work production-ready or deploy.

## Starting snapshot
- HTML SHA256 `B0F174BA28A4B58765A547D2E1613758E37BB469E27896115B4C7B3A619E56D5`.
- Motion JS SHA256 `8686892AA8BC82B186F03F4A8F096D13A1F072BBABDC21DC7DE3FB7C19C70D2E`.
- Production index SHA256 `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41` must remain unchanged.
