# Portfolio B — independent content review

Date: 2026-11-17. Reviewer: duong-portfolio-61. Assignment: orchestrator duong-portfolio-97.
Status: DONE_WITH_CONCERNS — content revisions requested; not browser acceptance.
Scope: read-only VI/EN candidate and fact/feature handoffs. No HTML/feature edits, browser, server, process/config change, subagents, commit or deployment.

## Source integrity

SHA256 before AND after review matched orchestrator freeze:
- docs/wireframes/portfolio-home-b.html: AD3C450389C4739508BEE22E24EE1B42008C42C3C9762EC9BEBFA70AA565AF17
- docs/wireframes/portfolio-home-b-en.html: AA35A36E3F5E2B7E5CC281C8A9A970C956F077C670DEE036032B8CEE76A93AE0

Read: feature portfolio-home-b.md current section; 20261116-design-b-result.md current completion section; 20261117-portfolio-completion.md; career-interview-content and product-thinking-cloud-context handoffs. Read visible VI body lines200–319 and EN170–319 continuously. This is editorial/factual/translation review, NOT HTML validation, rendered accessibility, UI/animation/control/CTA testing. Runtime remains outside this review.

## Verified content boundaries retained

- Hero205 and career291 in both languages correctly preserve deliberate PM intent before QA, and actual SM/PC title remains unchanged.
- Product perspective aside208 is not certificate advertising. Skills222 and credential250 acknowledge Product Thinking / intentional PO-perspective learning without claiming the certificate alone establishes outcomes or employed PO/Product Manager title.
- Cloud239 confirms self-hosting small services on AWS without inferred named service, architecture, project, production or expert claims. Essentials253 explicitly remains a course.
- Solo project ownership262/271/282 and SkillToBand SDLC learning purpose remain present; no invented product metrics, evidence or links.
- Severity vs Priority303 remains distinct; no invented QA ownership of Priority. Unsupported 40%/35% baselines are not added.
- Meaning parity is broadly good across hero, skills, credentials, project capabilities, dates/team composition and contact. English is not yet final-polished due to finding1 below.

## Actionable findings

### 1 — EN past employment is written as current duties (correctness / translation)

Files: portfolio-home-b-en.html:295,299,303,307. Dates294–306 show all listed roles ended by October2026, but bullets use present verbs.
Quotes: “Track progress and resolve…”; “Implement AI-assisted reporting…”; “as the build cadence changes…”; “Use Task Logs…”; “Establish QA workflows and train…”; “Execute test cases…”.
Effect: reads like a generic job-description template or ongoing employment, not completed personal experience. VI leaves tense implicit; EN must carry past context.
Fix: past tense consistently in employment bullets only: “Tracked…”, “Implemented…”, “Performed… as the build cadence changed…”, “Used…”, “Facilitated…”, “Consolidated…”, “Established…”, “Standardised…”, “Executed…”. Do not mechanically change skills or ongoing project verbs. Re-read all employment bullets after change.

### 2 — Strongest Sabo interview evidence is still replaced by keyword inventory (content specificity)

Files: portfolio-home-b.html:299; EN:299.
Quotes: “Đọc Task Log, theo dõi Blocked Time, In-progress Time và Project Timeline để tìm điểm nghẽn, nhận diện WIP cao và phối hợp điều chỉnh quy trình.” / “Use Task Logs… coordinate process adjustments.”
Effect: nearly repeats Skills223. The confirmed concrete Bottleneck—whole-feature handoff, bugs queued while Dev moved on—is missing. This was a high-priority concern in original 12-point review, not a request for more jargon.
Safe draft VI: “Khi QA nhận cả tính năng quá muộn và bug tồn đọng lúc Dev đã chuyển việc, tôi đối chiếu Task Log và thời gian task bị Blocked để xác định Bottleneck, rồi cùng các bên điều chỉnh quy trình.”
Safe draft EN: “Identified a bottleneck where QA received completed features late and bugs queued while developers moved on; used Task Logs and Blocked Time to discuss workflow changes with the teams.”
Use “late” as relative to development/feedback flow, not an invented deadline breach. Owner may shorten naturally. Do not claim reduced batch size or specific release outcomes not confirmed. Preserve chronology without asserting an exact date for every intervention.

### 3 — Requirement Gaps phrasing reverses the intended action (word choice)

File VI:299: “bổ sung Requirement Gaps”. EN counterpart correctly says “address gaps”.
Effect: literally says add gaps rather than fill missing requirements; also unnatural to a fluent Vietnamese reader.
Fix VI: “làm rõ các Requirement Gaps” or “bổ sung phần yêu cầu còn thiếu”. Keep review before implementation and Dev/QA participation. Could become “Cùng PO, Dev và QA review tài liệu trước khi triển khai để làm rõ các Requirement Gaps.” PO inclusion is supported by interview; do not add mandatory meeting attendance not established.

### 4 — Full SDLC ownership and vague iteration line survive repeated-copy review (naturalness)

Files VI262,271,282; EN262,271,282.
Quotes: intro lists concept→requirements→design→development→testing; Cosu repeats “tự phân tích yêu cầu, thiết kế, lập trình và kiểm thử”; SkillToBand ends “Dùng quá trình thực hiện qua các chặng SDLC để nhận ra điểm vướng và điều chỉnh sau mỗi vòng lặp.” / “Work through the SDLC to identify friction and adjust after each iteration.”
Effect: repetitive full-role declaration plus an iteration statement with no concrete change; this was already identified in earlier findings3–4. Current source still sounds like abstract project reflection.
Fix: keep full-role ownership once at intro; Cosu My work can focus on transaction flow / inventory / rental schedules. SkillToBand learning line can simply say “Tôi dùng dự án để thực hành toàn bộ SDLC và rút kinh nghiệm cho cách làm sản phẩm.” EN: “I also use the project to practise the full SDLC and improve how I build products.” Do not invent a specific iteration, user research result or live feature status.

### 5 — PM-origin statement repeated almost verbatim in hero and career (naturalness / redundancy)

Files VI205/291; EN205/291.
Quotes: “Tôi định hướng trở thành Project Manager từ đầu và chọn QA…” then “Tôi định hướng Project Manager (PM) ngay từ đầu và chủ động chọn QA…”.
Effect: a distinctive personal motivation becomes repeated boilerplate. The remainder of career paragraph already adds the Sabo promotion context.
Fix: keep deliberate QA/PM origin in hero; shorten career intro to distinct information, e.g. “Tại Sabo Game, tôi bắt đầu theo dõi cả cách công việc đi qua PO, Dev và QA, không chỉ lỗi sản phẩm. Sau đó, tôi được đề bạt sang Project Coordinator.” EN equivalent in past tense. No need to repeat ambition or User Feedback again. Must not reintroduce accidental-career-change framing.

### 6 — One VI skill line is grammatically compressed and means less than its EN counterpart (naturalness / minor parity)

Files VI231 vs EN231.
Quote VI: “tìm nguyên nhân bất đồng, hỗ trợ 1-1 và thành viên mới.” EN: “support teammates through one-to-one conversations and onboarding.”
Effect: VI coordinates a support format (“1-1”) with a group of people (“thành viên mới”), leaving the action incomplete.
Fix VI: “Tìm nguyên nhân bất đồng, trao đổi 1-1 và hỗ trợ thành viên mới hòa nhập.” No claim of a specific conflict outcome.

## Optional polish, not scope-expansion requirements

- VI239/253 uses translated shared responsibility/security/cost. User prefers English professional terms; “Shared Responsibility, Security và Cost” would align, but do not turn the entry into a larger syllabus.
- Current project “Bài toán / Problem” entries describe solutions, not observed pain points. Without discovery evidence, a neutral “Mục tiêu / Goal” label is more accurate than inventing unmet needs. Orchestrator chooses if within copy scope.
- Logo captions267/278 repeat defensive “not a product screenshot”; honest but bureaucratic. Can shorten to “Logo Cosu” / “Logo SkillToBand” if no surrounding layout implies UI evidence. Do not replace with fake screenshots or claim product evidence exists.
- VI239/253 duplicate course topics, but short skills application + credential metadata is less concerning than previous multi-card duplication. Optional reduction to course name/date in credentials while preserving explicit “Khóa học / Course”.

## Disposition — initial round

Requested original owner repair findings1–6, especially EN tense and Sabo specificity. Keep current title, product-thinking and hands-on AWS corrections. Independent browser QA remains separate and BLOCKED per completion brief; no runtime PASS or visual approval given here.

## Retest — 2026-11-17, repaired snapshot

Status: DONE — all six requested content findings resolved in the reviewed scope. This supersedes the initial content revision request, not browser or production acceptance.

Read current repair sections in `.claude/features/portfolio-home-b.md` and `docs/handoffs/20261116-design-b-result.md`; independently read VI/EN source218–309, plus hero and skip-link source through targeted search. Owner's assertions were not substituted for this verification.

SHA256 before AND after retest:
- VI: `55C00EDA0AF9C55A433F5404528CF510A920B6C1F8348CF192D06BEB74BE7676`
- EN: `662A1DC415BAE6CE1E2995A90D37D1FFA87BD1773C5371B38E9193F6B674543B`

| Finding | Independent observed result | Outcome |
|---|---|---|
| 1 EN employment tense | EN295/299/303/307 now consistently uses Tracked/Implemented/Performed/changed, Used/Discussed/Facilitated/Consolidated/provided/helped, Established/trained/reviewed/could/Standardised/tracked/analysed, Executed/identified/reproduced/documented. Present-tense skills/projects were not unnecessarily converted. | FIXED |
| 2 Sabo specificity | VI299/EN299 now describes whole-feature handoff to QA and queued bugs as Dev moved on; Task Log/Blocked Time connects to actual Bottleneck and discussion with QA/Dev/PO. No invented incremental-handoff solution or quantified result. | FIXED |
| 3 Requirement Gaps wording | VI299 now “làm rõ phần yêu cầu còn thiếu”; EN299 “clarify missing requirements”. Both retain review before work and learning for subsequent documentation. | FIXED |
| 4 Ownership/SDLC repetition | Cosu271 now describes booking/deposit/handover/returns and inventory/rental Shop OS, not full-role inventory. Solo scope remains intro262. SB282 learning sentence is short and no longer claims a change after every iteration. VI/EN preserve same meaning. | FIXED |
| 5 PM-origin repetition | Hero205 still preserves deliberate PM ambition/QA stepping stone. Career291 adds Sabo cross-team view, leadership recognition and promotion; no repeated opening ambition. This matches the interview and does not claim employed PM title. | FIXED |
| 6 VI mentoring grammar | VI231 now “trao đổi 1-1 và hỗ trợ thành viên mới hòa nhập”; matches EN one-to-one support/onboarding. | FIXED |

### Factual and parity regression check

Changed Cosu271, SB282, career291 and Sabo299 are meaning-equivalent VI/EN. EN career291 uses past tense and leadership recognition is supported by direct interview. Product Thinking222/PSPO250, self-hosted small AWS services239, Essentials course253, actual roles/dates/team composition, QA Severity vs unspecified Priority authority303 remain within source boundaries. No new service/architecture/production claim, outcome metric or invented personal incident found in the changed copy. Optional polish from the first round remains advisory, not an unresolved defect in these six items.

Both source29 now use `.skip-link ... background: var(--ink); color: var(--paper)`. This only acknowledges the coordinated CSS change; this reviewer did not calculate rendered contrast, operate keyboard focus or accept its live appearance. No browser, server or runtime test performed. Full visual/control/CTA acceptance and project evidence gaps remain owned by orchestrator/independent browser QA.

Final disposition: content findings1–6 CLOSED for these exact hashes. No further required content fix identified in this scoped retest. Ready for coordinator content settlement, not blanket portfolio approval.
