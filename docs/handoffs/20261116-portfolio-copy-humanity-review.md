# Portfolio copy review

Date: 2026-11-16
Reviewer: duong-portfolio-61
Requested by user: Read as an extremely AI-averse reader, identify mechanical wording, hand findings to orchestrator for fixes.
Scope: Vietnamese visible copy in docs/wireframes/portfolio-home.html, lines 193–601 as read this session. No runtime or visual review; English page not reviewed. Source may change under AGY ownership; locate by quoted text, not line number alone.
No website edits made. These are editorial findings, not proof of AI authorship.

## Verdict

Nội dung có dữ kiện thật nhưng bị phủ bởi cách viết như tài liệu competency: lặp lại thuật ngữ, nhiều câu kể mục đích thay vì hành động, giải thích textbook chen vào portfolio, và lời dẫn giống ghi chú biên tập. Điểm cần sửa nhất là Skills quá dài và trùng, các câu Contribution liệt kê toàn bộ SDLC, và phần kinh nghiệm bỏ qua tình huống thật đã khai thác trong phỏng vấn.

Keep English professional terminology as the user explicitly requested. The problem is repetitive/glossary-like use, not English itself. Do not hide genuine AI use or invent anecdotes, results, production readiness or causality to sound human.

## Findings, ranked

### 1. Skills repeats the same competence instead of adding evidence

Locations: 263–279 and 294–310; DoD again at 370; cross-team coordination at 326–342.
Quotes: “Scrum Events: Điều phối Sprint Planning…” repeated as “Scrum Events & Artifacts: Điều phối Sprint Planning…”; Backlog Refinement twice; Quality / Definition of Done then another Definition of Done entry.
Reader reaction: “Đang kéo dài danh sách keyword, không cho tôi biết thêm điều gì.”
Fix: Each capability should have one primary home. Remove duplicated visible explanations; preserve relevant concepts in the strongest entry. Keep existing approved section/order/layout unless separately authorized. A content edit need not become a redesign.

### 2. Editorial/source-tracking language leaked into public copy

Location: 391.
Quote: “Các công cụ trong hồ sơ phục vụ quản lý bảng việc, tổng hợp báo cáo (có rà soát thủ công) và kiến thức giao diện cloud cơ bản.”
Reader reaction: “Ai đang nói ‘trong hồ sơ’? Đây là ghi chú đối chiếu CV, không phải lời ứng viên.” Also combines tools, activities and knowledge into an unnatural category.
Fix: Delete the lead-in if chips and usage lines already explain it. Do not replace with another generic intro. The aria-label “Danh sách công cụ theo CV” at 392 can become a neutral descriptive label if editing this area.

### 3. Project ownership is buried inside a long SDLC inventory

Locations: 467, 492, 523.
Quotes: “tự thực hiện các khâu từ ý tưởng, phân tích yêu cầu, thiết kế đến phát triển, kiểm thử và cải tiến sản phẩm”; “Vai trò: tự thực hiện toàn bộ các khâu…”; “tự thực hiện toàn bộ dự án từ ý tưởng, yêu cầu, thiết kế đến phát triển và kiểm thử…”
Reader reaction: “Cùng một câu ‘tôi làm tất’ được viết ba lần. Tôi vẫn chưa thấy lựa chọn riêng của người làm.”
Fix: State solo ownership once in the intro, e.g. “Tôi tự làm cả hai dự án, từ ý tưởng đến phát triển và kiểm thử.” Retain project-specific details rather than repeat the role list. Do not invent a discovery story or design decision to fill the space.

### 4. SkillToBand learning point has no concrete object

Location: 523.
Quote: “dùng quá trình tự làm qua các chặng SDLC để nhìn lại điểm vướng và điều chỉnh cách triển khai sau mỗi vòng lặp.”
Reader reaction: “Một câu retrospective mẫu: điểm vướng gì, điều chỉnh gì? Không có gì để hình dung.”
Safe shorter candidate: “Tôi dùng SkillToBand để thực hành toàn bộ SDLC và rút kinh nghiệm cho cách làm sản phẩm.” This preserves the user-confirmed purpose without inventing iteration evidence. A concrete improvement example remains unavailable, not permission to fabricate it.

### 5. Sabo's real story is replaced by metric and process terminology

Locations: 566 and 573.
Quote: “Phân tích Task Log, Blocked Time, In-progress Time và Project Timeline để phát hiện Bottleneck (tồn đọng WIP cao) và phối hợp điều chỉnh quy trình…”
Reader reaction: “Tôi đọc được tên bốn nguồn dữ liệu nhưng không nhìn thấy chuyện gì đã xảy ra.”
Verified context worth recovering: Dev completed whole features before QA handoff; bugs then queued while Dev moved on. QA reviewed unclear docs and asked specific questions that helped Dev raise gaps.
Candidate: “Dev thường bàn giao cả tính năng khi đã làm xong, còn QA phát hiện bug lúc Dev đã chuyển sang việc khác. Tôi đối chiếu Task Log và thời gian task bị Blocked/In Progress để xác định Bottleneck, rồi cùng Dev và PO thống nhất lại cách review yêu cầu và xử lý bug.”
This may be split or shortened for available space. Attribution to QA Leader vs later PC period must stay aligned with confirmed chronology; the interview does not date every intervention precisely. Avoid duplicating the same intervention under both jobs.

### 6. Parenthetical glossary interrupts the candidate's voice

Locations: 275, 302, 370, 540, 566, 573.
Quotes: “phần sản phẩm bàn giao (Increment)”; “(tách riêng với các sự kiện Scrum)”; “quy trình phối hợp (Delivery Flow)”; “phần yêu cầu còn thiếu (Requirement Gaps)”; “quy trình báo lỗi (Bug Workflow)”.
Reader reaction: “Đây là người đang kể việc hay bản giải thích thuật ngữ?”
Fix: Keep English terms naturally in the sentence without repeatedly translating and attaching parentheses. Remove defensive textbook asides; preserve conceptual accuracy. Example: “Cùng PO, Dev và QA làm rõ User Stories và Acceptance Criteria trước khi triển khai.” This does not imply Refinement is a fifth Scrum Event.

### 7. Generic purpose clauses sound interchangeable across candidates

Locations: 263, 267, 275, 294, 326, 358, 374, 443, 458.
Examples: “nhằm hỗ trợ đội ngũ…”; “để trao đổi đúng ngữ cảnh…”; “để nắm bắt ngữ cảnh kỹ thuật…”; “phục vụ trao đổi với đội kỹ thuật”.
Reader reaction: “Câu nào cũng kết thúc bằng một lợi ích hợp lý nhưng không có bằng chứng riêng.”
Fix: Cut purpose tails when the action is already clear. For cloud, do not upgrade foundational learning into practical deployment experience. A direct “Kiến thức nền tảng về Cloud Computing, AWS EC2 và Ubuntu Server” is more honest and less padded than repeated justifications.

### 8. Hero and career narrative do not tell the same intentional story

Locations: 238 vs 540.
Quote hero: “Xuất thân từ Game QA và QA Leader, tôi chuyển sang…”
Career explicitly says PM was the goal from the beginning.
Reader reaction: Hero is an anonymous chronological summary; the more personal motivation is buried much later.
Fix: If the orchestrator judges it within accepted copy scope, bring intention into the hero without changing title. Candidate: “Tôi chọn QA làm bước đệm cho mục tiêu Project Manager: trực tiếp test sản phẩm và tiếp nhận User Feedback. Sau đó, tôi đảm nhiệm Project Coordination giữa PO, Dev và QA.” Current title stays Scrum Master / Project Coordinator; do not imply employed PM title.
Avoid claiming the user chose QA only to leave it or calling QA universally the fastest route.

### 9. PSPO II heading reads like a slogan, paragraph like a syllabus

Locations: 441–443.
Quote: “Hiểu sản phẩm, phối hợp hiệu quả”; “Hiểu cách xác định Product Goal, sắp xếp ưu tiên và quản lý Product Backlog theo giá trị sản phẩm.”
Reader reaction: “Một chứng chỉ được mở rộng thành câu khẳng định năng lực trơn tru.”
Fix: Prefer credential name/provider/date directly. If retaining application, one short sentence tied to actual Requirement Review/PO collaboration is enough. Certification supports knowledge, not proof of every competency. Preserve user's approved credential and SM/PC positioning.

### 10. Cosu product copy uses abstract connecting language where operations suffice

Locations: 489–492.
Quote: “kết nối hoạt động vận hành với nhu cầu giao dịch trên marketplace”; “nhằm liên kết quy trình đặt đồ với khâu quản lý tại cửa hàng.”
Reader reaction: “Hai câu đều nói ‘kết nối’, nhưng câu quản lý tồn kho/lịch thuê trước đó đã rõ hơn.”
Fix: Keep concrete nouns/actions already present: thuê/mua/trao đổi, đặt cọc, bàn giao/hoàn trả, tồn kho và lịch cho thuê. Cut the abstract connecting tails. Do not turn planned capabilities into verified live features; confirm status from existing project docs.

### 11. Kazuo has a useful concrete change but awkward literal wording

Location: 559.
Quote: “phối hợp quy trình hồi quy khi chuyển từ nhịp 3–4 ngày sang daily builds gọn hơn.”
Reader reaction: “‘Phối hợp quy trình hồi quy’ không giống cách người làm QA nói.”
Candidate: “Thực hiện Regression Testing và xác minh bug fix khi đội chuyển từ build mỗi 3–4 ngày sang daily builds.” Preserve actual role and no invented ownership of the transition.
The existing AI-assisted reporting claim should remain honest; do not delete AI just to please the review persona. “Dùng AI soạn báo cáo tiến độ và kiểm tra lại trước khi gửi” is a direct alternative if consistent with owner-confirmed workflow.

### 12. Contact sentence is another generic list

Location: 591.
Quote: “Sẵn sàng trao đổi về cơ hội Scrum Master, Project Coordinator, cách tổ chức quy trình Scrum và các dự án đã thực hiện.”
Reader reaction: “Câu kết được ráp từ keyword vừa đọc.”
Candidate: “Tôi đang tìm cơ hội Scrum Master / Project Coordinator. Có thể liên hệ với tôi qua email hoặc LinkedIn.” Only use “đang tìm” if current job-search intent remains confirmed; otherwise “Liên hệ với tôi để trao đổi về công việc hoặc hai dự án trên.”

## Content worth keeping

- PM intent from the start, deliberate QA stepping stone.
- Specific team size/composition at Kazuo, if already accepted and accurate.
- Build cadence 3–4 days to daily builds, without exaggerated causal ownership.
- QA asking Dev about specific Requirement Gaps.
- Clear bug status, Severity and Priority rules; do not claim QA assigned Priority without confirmation.
- Solo ownership of Cosu/SkillToBand and SkillToBand as SDLC learning practice.
- Concrete product operations and inputs (Cosu inventory/rental schedule; SkillToBand YouTube/PDF).
- Short factual Koei Tester sentence at 580: useful example of restrained copy, not everything needs rewriting.

## Implementation boundaries and acceptance

1. Orchestrator routes to original owner AGY; this reviewer does not edit HTML.
2. Read relevant feature docs and existing career/project handoffs first. Preserve structure, titles, factual boundaries, privacy, visuals and unrelated work. No commit/deploy authorization.
3. Apply surgical copy reductions; no new quotes, user research, project decisions, measurements or lived experience.
4. Keep English professional terms, but eliminate redundant glossary parentheses and keyword piles.
5. Read revised visible copy continuously: each paragraph must add a distinct fact, action or relevant motivation. Avoid replacing every entry with identical Problem–Action–Result templates.
6. Recheck desktop/mobile layout after shortening/reflow and update required feature docs. If English page is synchronized, review it separately; this review did not inspect its wording.
7. Report actual edits and checks; no claim this proves human authorship or guarantees hiring outcomes.
