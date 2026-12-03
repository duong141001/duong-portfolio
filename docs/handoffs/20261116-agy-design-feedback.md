# Targeted portfolio design feedback

Date: 2026-11-16. Addendum to the same active, unaccepted local revision. Complete personal-project copy work/checks serially, then apply these explicit user requests. No clear, no interruption, no concurrent HTML editing by controller.

## Ownership and constraints
Workspace: D:/duong-portfolio-responsive/duong-portfolio. AGY retains exclusive HTML ownership. Read README.md, .claude/features/portfolio-home.md and current docs/wireframes/portfolio-home.html before editing. Work directly; no subagents, model/provider changes, browser restart/config changes, production edits, commit/push/deploy. Preserve latest credential copy, expanded personal-project copy, skill icons, section order, logos, portrait and motion graphics. Update mandatory feature/status docs after changes.

## Exact requested changes
1. Remove only the first Cosu `<small class="art-label">Logo dự án / 01</small>` element. Preserve Cosu logo, subtitle, SVG, project index/title. Do not expand to SkillToBand's art-label without user instruction.
2. Replace SkillToBand image subtitle `Luyện tiếng Anh 4 kỹ năng · AI Pipeline` with: `Biến kiến thức chuyên môn thành bài tập tiếng Anh — học chuyên môn và ngoại ngữ song song.` User explicitly asked to paraphrase this idea. Preserve surrounding structure. If wrapping needs a narrow scoped style adjustment for readable containment, keep it minimal; no unrelated redesign.
3. Remove arrows from career path items. Source identified: `.path li::before { content: '↗'; ... }`. Remove this arrow rule, not the meaningful SVG path dots/rail, hero CTA arrow or unrelated skill styling.
4. Reorder actual `ol.path > li` DOM newest first, matching adjacent `.experience .job`: 07/2026 Kazuo Game / Scrum Master / PC; 11/2025 Sabo Game / PC / Scrum Master; 03/2024 Sabo Game / QA Leader; 09/2023 Koei Tecmo VN / Tester. Move each whole existing li with SVG intact. Adjust accessible list label to describe newest-first order accurately. Keep corresponding dates/roles and timeline motion intact; do not merely use CSS reverse.
5. Change contact h2 exactly from `Cùng kết nối` to `Liên Hệ`.

## Narrow verification and result
Verify targeted old strings absent, exact new subtitle and contact heading present once; Cosu logo intact and SkillToBand art-label retained; path newest-first DOM order matches job order, computed pseudo content has no arrow on every path item. Preserve 4 path-dot SVGs, rail, project SVGs, 32 skill icons, motion JS and production index hashes.
Check affected project/career/contact sections at desktop1440/mobile375, subtitle wrapping/no overflow, normal/reduced motion as appropriate. Use live Chrome DevTools if available; if blocked, state blocker and distinguish supplemental headless checks. No unrelated expensive full QA. Save evidence under docs/qa/20261116-portfolio-design-feedback/. Update .claude/features/portfolio-home.md and docs/PORTFOLIO_STATUS.md. Write docs/handoffs/20261116-agy-design-feedback-result.md with actual checks, hashes, evidence and remaining acceptance gaps. Reply Vietnamese Sếp/Em.
