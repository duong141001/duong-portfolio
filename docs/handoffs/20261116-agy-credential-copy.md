# Credential copy refinement

Date 2026-11-16. Same unaccepted portfolio revision. User explicitly requests rewriting language of PSPO II and education/foundations blocks. Only text edits below; preserve newly added icons, scoped CSS, motion, all IDs and ordering. Work directly, no subagents, no model/provider/config changes, no production/commit/push/deploy. Main workspace D:/duong-portfolio-responsive/duong-portfolio. Read feature doc and current HTML first; retain exclusive HTML ownership.

Replace exactly these two heading/body groups in docs/wireframes/portfolio-home.html, leaving SVG/icon wrapper markup intact:

Heading: PSPO II · Hiểu sản phẩm, phối hợp hiệu quả
Body: Professional Scrum Product Owner II — Scrum.org, 11/2026. Hiểu cách xác định Product Goal, sắp xếp ưu tiên và quản lý Product Backlog theo giá trị sản phẩm. Vận dụng góc nhìn này để phối hợp với Product Owner, làm rõ yêu cầu và hỗ trợ đội ngũ bám sát mục tiêu sprint.

Heading: Học vấn & nền tảng chuyên môn
Replace existing long single paragraph with three short paragraphs (use strong labels within p, existing styles; don't add new CSS):
1. <strong>Cử nhân Công nghệ Thông tin</strong> — RMIT University · 2020–2023.
2. <strong>Registered Scrum Basic (RSB)</strong> · 12/2025 — Kiến thức nền tảng về Scrum và cách tổ chức làm việc nhóm.
3. <strong>AWS Cloud Practitioner Essentials</strong> · 11/2026 — Khóa học về kiến thức cloud cơ bản, trách nhiệm chia sẻ, bảo mật và chi phí, phục vụ trao đổi với đội kỹ thuật.

Use HTML escaping for &. Do not call AWS course AWS Certified. No need defensive sentence "không phải chứng chỉ AWS Certified" on public copy, since explicitly labeling course preserves accuracy. Keep primary positioning Scrum Master, no invented credential/advanced skill claims.

Update .claude/features/portfolio-home.md and docs/PORTFOLIO_STATUS.md with short accurate note. Result docs/handoffs/20261116-agy-credential-copy-result.md. Verify no old verbose text, icons unchanged, only 2 headings/paragraph copy changed (no CSS or motion JS edits), render desktop/mobile without overflow if live DevTools available. If unavailable state actual blocker rather than fake pass. Give hash and actual checks; don't rerun unrelated expensive full QA for only text. Reply Vietnamese Sếp/Em.
