# Skill icon visualization follow-up

Date 2026-11-16. User requests visualizing skills with icons so they are easier to scan. Continue the same unaccepted local portfolio revision. Exclusive HTML ownership stays with AGY; controller does not edit concurrently. Do not clear active revision context.

## Read / ownership
Workspace `D:/duong-portfolio-responsive/duong-portfolio`. Read README.md, `.claude/features/portfolio-home.md`, latest `docs/wireframes/portfolio-home.html`, `portfolio-motion.js`, previous `docs/handoffs/20261116-agy-skills-first-result.md`.
Modify HTML only in #ky-nang and its scoped CSS; supporting local icon SVG permitted if necessary. Update feature doc, status and `docs/handoffs/20261116-agy-skill-icons-result.md`. QA evidence in `docs/qa/20261116-portfolio-skill-icons/`.
Work directly, no subagents. Keep current model/provider. No production index, other page, logo/portrait, global settings or other repo edits. No commit/push/deploy. Preserve existing motion scripts unless a reproduced regression requires a narrow fix.

## Implement
- Keep skills-first position and exact four CV skill domains plus supporting PSPO II/education/course. Retain real skill facts and foundational AWS/Ubuntu/EC2 framing.
- Add a consistent meaningful outline SVG icon beside each skill group heading: delivery/board, team/coaching, technical/code or server, tools/workflow, certification, education. Primary Scrum/coordination header also gets an appropriate icon. Do not use emoji or inconsistent icon sets.
- Use inline self-contained SVG (24x24 viewBox, consistent ~1.75/2 stroke, currentColor) or local SVG sprite; no extra JS/CDN/library solely for icons. All redundant icons aria-hidden=true, focusable=false; text labels remain visible. Do not fake official vendor logos.
- Strengthen visual scanning: category icon badges, aligned headings, small icons per key skill row if they distinguish meaning rather than repetitive decoration; tools can be compact labeled chips with generic relevant icon (Jira, Trello, n8n, Lark Base, AWS Management Console, AI reporting/automation), while concise descriptions retain how used and human validation. No buttons/hover-only information for static skill labels.
- Reduce duplicated prose between primary summary and four domains; keep essential CV keywords. This task is icon/layout readability, not new expertise/metrics. No percentage gauges, radar charts or skill scores.
- Preserve near-black/red editorial style, open rows and readable whitespace; don't turn the section into huge nested card grids. Icons should help hierarchy, not dominate content. Maintain readable mobile text and no horizontal overflow at375/768/1440.
- Keep animation subtle: use existing skill-group reveal hooks; no independent looping icon animations. Preserve hero/project/career motion, reduced-motion behavior and native navigation. Scoped CSS must not alter .path-dot / hero SVG / project graphics.

## Verify and report
Live Chrome DevTools own isolated context where available, no browser restart/reconfigure. Verify all headings/icon alignments, icon accessibility (decorative excluded from focus/a11y), visible names when SVG absent, no new focusable controls, same section/nav order, no duplicate SVG IDs, no overflow desktop1440/tablet768/mobile375, normal and reduced motion. Check #ky-nang anchor and heading visibility. Console/network errors. Capture desktop/mobile skill screenshots persistently, open/inspect. If DevTools blocked, state blocker and use supplemental headless only without mislabeling it DevTools.
Update mandatory feature docs and status. Result: changed paths, final hashes, actual tests/evidence, limits. Vietnamese Sếp/Em final, distinguish DONE implementation from pending independent acceptance. No final production-ready claims.
