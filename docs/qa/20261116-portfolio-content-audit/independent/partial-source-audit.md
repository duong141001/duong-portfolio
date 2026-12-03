# Audit nguồn độc lập — snapshot chưa hoàn tất

Ngày: 2026-11-16. Reviewer: `duong-portfolio-03 [9d3637]`.

## Kết luận và phạm vi

**DONE_WITH_CONCERNS cho audit nguồn; BLOCKED cho live Chrome DevTools; KHÔNG acceptance.**

Theo điều phối viên, terminal AGY đã exited và chưa có `20261116-agy-strict-content-audit-result.md`. Đây là tình trạng triển khai/bàn giao chưa hoàn tất, không phải bằng chứng mọi sửa đổi thất bại. Điều phối viên cho phép đọc snapshot hiện tại và giữ không sửa đồng thời. Em đọc toàn bộ hai HTML (604 dòng mỗi bản) và toàn bộ `portfolio-motion.js` (217 dòng), đối chiếu các nguồn trong `readiness.md`. Không sửa feature.

Hash trước và sau audit đều khớp hash điều phối viên:

| Nguồn | SHA256 trước = sau |
|---|---|
| `docs/wireframes/portfolio-home.html` | `566FD66CDCE1235BC9523B98D0DD09CFE8DAFF07964AB3E5763BAB75E7A3FC9E` |
| `docs/wireframes/portfolio-home-en.html` | `BEF59EABDC5D3DD1EFFCAF45A1BA5193BE3791B1ADB6D9BAC08C88DE4294DEBB` |
| Motion, hash quan sát bổ sung | `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B` |

Không xác nhận lỗi dữ kiện nghiêm trọng về chức danh, thời gian làm việc, credential, số liệu thành tích hay ownership trên cặp snapshot này. Có **1 lỗi phân loại thuật ngữ mức thấp** và **5 nhóm vấn đề biên tập được kiểm chứng từ nguồn**, bên dưới. Không đưa điểm ATS, kết luận AI/human authorship hay bảo đảm tuyển dụng.

## Phát hiện nội dung có thể kiểm chứng

### 1. Mức thấp — Task Log bị gọi là chỉ số

- VI `docs/wireframes/portfolio-home.html:310`: `Theo dõi các chỉ số như Task Log, Blocked Time, In-progress Time...`.
- EN `docs/wireframes/portfolio-home-en.html:310`: `Review Sprint Metrics—including task logs, blocked time, in-progress time...`.
- Sai ở đâu: Task Log là bản ghi/nguồn dữ liệu công việc, không tự nó là một chỉ số. Đặt nó cùng cấp với đại lượng thời gian dưới nhãn Metrics làm sai loại khái niệm, đặc biệt trong hồ sơ ứng viên nhấn mạnh phân tích luồng việc.
- Nguồn đối chiếu: `docs/handoffs/20261116-career-interview-content.md:24` xác nhận phân tích các nguồn này, không xác nhận tất cả là chỉ số Scrum; hai job bullets ở `:566` cũng dùng đúng động từ phân tích mà không gọi bản ghi là metric.
- Kỳ vọng: giữ kinh nghiệm và từ khóa thật, phân biệt bản ghi với số đo. Ví dụ nói xem Task Log và theo dõi Blocked/In-progress Time để phát hiện việc đứng lâu; không cần bịa metric mới.
- Ưu: đúng loại dữ liệu, vẫn giữ chứng cứ thật. Nhược: cần chỉnh đồng bộ hai bản; không phải lỗi chặn website hoạt động.

## Vấn đề biên tập — không gắn nhãn lỗi dữ kiện

### E1. Ưu tiên cao trong yêu cầu rút gọn: Skills vẫn lặp hai vòng

Cả VI/EN `:267` và `:298` cùng liệt kê nguyên bốn sự kiện được điều phối; `:271` và `:302` cùng giải thích refinement/AC; DoD lại xuất hiện ở `:275`, `:298`, `:370`; impediments ở `:279`, `:310`. Đọc liên tục không chỉ grep cho thấy người đọc gặp lại cùng năng lực trước khi đến chứng cứ nghề nghiệp. Bản sau có thêm artifacts, QA và sự phân biệt AC/DoD, nên không nên xóa mù toàn bộ. Kỳ vọng: mỗi năng lực có một chỗ giải thích chính, giữ phần thông tin mới. Ưu: ngắn và dễ tìm ý; nhược: phải giữ khả năng tìm từ khóa và không làm mất giải thích đúng.

### E2. Ưu tiên vừa: ownership lặp ba lần, một câu vai trò chưa tự nhiên trong EN

Cả hai bản `:467`, `:492`, `:523` đều lặp chuỗi tự làm requirement/design/dev/test. Ownership là dữ kiện được Sếp xác nhận, **không phải claim bịa**. Vấn đề là lặp cùng thông tin; EN `Role: build the project solo across all stages...` đọc như mệnh lệnh/ghi chú hơn câu giới thiệu. Kỳ vọng: nêu ownership một lần, giữ riêng SkillToBand là nơi thực hành SDLC; không tự tạo quyết định thiết kế/kết quả cá nhân để lấp chỗ. Ưu: tự nhiên, bớt dài; nhược: không được rút mất learning purpose đã yêu cầu.

### E3. Ưu tiên vừa: lời dẫn Tools mang dấu vết đối chiếu CV và trộn loại

VI `:391` `Các công cụ trong hồ sơ... và kiến thức giao diện cloud cơ bản`; `:392` `Danh sách công cụ theo CV`. EN `:391–392` tương ứng `Tools for ... foundational cloud interface familiarity` / `Tools listed on CV`. Câu đang nói về hồ sơ thay vì ứng viên, đồng thời ghép công cụ, hoạt động và kiến thức. Chip `AI-assisted Reporting & Workflow Automation` ở `:415` là loại hoạt động chứ không tên công cụ. Đây là cấu trúc đã có/được yêu cầu theo CV; không đề xuất tự bỏ từ khóa hoặc đổi layout. Có thể bỏ lời dẫn dư và dùng nhãn danh sách trung tính; cần chủ sở hữu cân nhắc riêng việc tách hoạt động khỏi công cụ. Ưu: rõ loại thông tin; nhược: đổi nhóm chip vượt text-only nếu làm lớn, không cần cho sửa tối thiểu.

### E4. Ưu tiên vừa: Sabo vẫn ưu tiên danh sách thuật ngữ hơn tình huống thật

VI/EN `:566` liệt kê bốn nguồn dữ liệu và high WIP, nhưng thiếu tình huống trong interview `:22–29`: Dev bàn giao nguyên tính năng rồi chuyển việc, QA phát hiện bug muộn và bug xếp hàng. QA Leader `:573` đã giữ chi tiết tốt về hỏi Dev phần thiếu và Severity/Priority; không đúng nếu nói toàn bộ câu chuyện thật đã biến mất. Kỳ vọng: thay một phần danh sách ở Sabo bằng tình huống đã xác nhận nếu cần rút gọn; không tự quy mọi can thiệp vào một giai đoạn khi interview chưa định ngày. Ưu: có hình dung cụ thể; nhược: thêm tình huống mà không cắt từ khác có thể làm dài hơn, rủi ro gán sai chronology.

### E5. Ưu tiên thấp: còn câu chữ cứng nhưng không sai dữ kiện

- VI `:559`: `phối hợp quy trình hồi quy` không tự nhiên bằng cách gọi đúng Regression Testing; EN tương ứng đã dễ hiểu hơn.
- VI/EN `:441–443`: heading PSPO II mang dạng slogan, phần sau dài; nhưng tên/provider/date đúng, có nền tảng nguồn cho kiến thức và không tự nhận đã làm PO. Đây không phải credential fraud.
- VI/EN `:591`: câu liên hệ là danh sách keyword chung. Không tự đổi thành `đang tìm việc` khi chưa kiểm chứng intent hiện tại.
- Hero `:238` không nêu PM intent, nhưng `:540` ở cả hai bản nêu rõ mục tiêu PM từ đầu. Hai đoạn **không mâu thuẫn**; đưa motivation lên hero chỉ là lựa chọn biên tập, không lỗi factual bắt buộc.
- Các giải thích bằng ngoặc ở VI `:275/:302/:540/:566/:573` có thể làm văn cứng nhưng đang giúp đúng nghĩa; không xóa chỉ để né thuật ngữ tiếng Anh mà Sếp yêu cầu.

Ưu của sửa nhóm này: tự nhiên hơn; nhược: giá trị nhỏ hơn E1–E4, dễ thành viết lại toàn trang không cần thiết. Không yêu cầu sửa mọi câu.

## Các điểm đã tự kiểm chứng đúng trong snapshot (chỉ static)

Em dùng 10 nhóm kiểm tra tĩnh riêng dưới đây, không tính thành số tương tác browser:

| # | Kiểm tra | Kết quả quan sát từ nguồn |
|---|---|---|
| 1 | Ngôn ngữ/metadata/control | `lang=vi/en`; alternate relative hrefs, aria-current đúng bản; label ngôn ngữ đầy đủ. Chưa click runtime. |
| 2 | IDs/anchors | Cùng 6 IDs, đúng thứ tự; 0 ID trùng; 0 href nội bộ thiếu target ở cả hai bản. |
| 3 | Local src | 4/4 đường dẫn local mỗi bản tồn tại (motion, portrait, Cosu, horizontal transparent SkillToBand). Tồn tại không chứng minh load/alpha/readability. |
| 4 | CSS/motion contract | CSS hai bản có SHA256 giống nhau `392c8b5717f021adbe48d6c16ef92f0c468e06efb8c55d172c1b043ddc464ef1`; motion matchMedia no-preference, CDN guard có trong nguồn. Chưa xác nhận triggers hay visibility runtime. |
| 5 | Chức danh/aspiration/lịch sử | Scrum Master / Project Coordinator; PM intent từ đầu ở cả `:540`; 4 mốc/job dates đúng newest-first; không tự nhận hiện còn ở Kazuo sau 10/2026. |
| 6 | Credentials/cloud | PSPO II Scrum.org 11/2026; RMIT 2020–2023; RSB 12/2025; AWS Essentials 11/2026 là khóa học; EC2/Ubuntu/cloud chỉ foundational. Kiểm khớp nguồn bàn giao, không xác minh lại file chứng chỉ. |
| 7 | Scrum/QA | Không có tổng `4 Scrum events`; refinement ongoing; không giao task cho Developers; AC khác DoD; EN nói usable Increment meets DoD. VI nói phần sản phẩm đạt DoD, không khẳng định task hoàn thành là Increment. Severity và Priority không bị gộp, không gán ai quyết Priority. |
| 8 | Claim/category hygiene | 0 standalone PC, 0 visible 40%/35%, 0 Linear/AI Pipeline tags, 0 placeholder logo label. Toàn-file tìm `35%` gặp CSS ở :56/:186, đã loại trừ false positive bằng text parser. Không thấy claim users/revenue/advanced cloud/Founder hay ATS score. |
| 9 | Projects/parity | Full-role hai dự án và SB learning SDLC có ở cả hai bản; cùng product scope/tags/category subtitle. Không có claim đã production/shipped mọi roadmap feature. Hero EN bỏ Design so với VI, nhưng cross-functional skills :334 có Game Design, không mất chứng cứ chính. Chưa thấy sai lệch factual cần sửa bắt buộc. |
| 10 | Contact | 3 href hai bản giống nhau: mailto và LinkedIn/GitHub; không gửi mail/mở external. |

Chạy kiểm tra hỗ trợ bằng Python `-I` HTMLParser/regex/hash. Lần đầu thất bại khi console cp1252 không in được tiếng Việt; lần chạy lại chỉ đổi output sang JSON escaped ASCII và chạy thành công. Không phải lỗi dự án. Một pass bổ sung phân tích text ngoài script/style xác nhận 0 visible 40%/35%/Linear/AI Pipeline. Hai lần PowerShell hash trước/sau thành công. Không chạy ATS service hay parser CV/downloadable CV test.

## Ma trận live — tất cả vẫn BLOCKED

Nguồn: cặp hash ở đầu báo cáo. Route dự kiến: `file:///D:/duong-portfolio-responsive/duong-portfolio/docs/wireframes/portfolio-home.html` và `portfolio-home-en.html`.

| Action/expected | Viewport/phạm vi | Actual/outcome | Evidence |
|---|---|---|---|
| Mở isolated context độc lập | prerequisite | Profile-lock trước khi tạo page — BLOCKED | `readiness.md`, nguyên văn tool error |
| VI → EN → VI, URL/lang/active control đúng | 1440×1000 và 375×812 | Chưa thực hiện — BLOCKED | Không screenshot |
| Brand/nav/CTA anchors đúng target, không che nội dung | hai ngôn ngữ, hai kích thước | Chưa thực hiện — BLOCKED | Không screenshot |
| Skip link Tab/Enter và traversal focus nhìn thấy | hai ngôn ngữ, desktop/mobile | Chưa thực hiện — BLOCKED | Không screenshot |
| Portrait thật load/layer đúng, logo transparent full wordmark đọc được | desktop/mobile; tablet 768×1024 | Chưa thực hiện — BLOCKED | Không screenshot |
| Hero/skills/projects/career không clipping/overflow | hai ngôn ngữ, desktop/mobile/tablet | Chưa thực hiện — BLOCKED | Không screenshot |
| Scroll normal reveal/project/career graphics | hai ngôn ngữ, desktop/mobile | Chưa thực hiện — BLOCKED | Không screenshot |
| Reduced-motion content visible, zero triggers | hai ngôn ngữ, desktop/mobile | Chưa thực hiện — BLOCKED | Không screenshot |
| Console/network không lỗi | mỗi route | Chưa thực hiện — BLOCKED | Không runtime log |

**Đếm thực tế:** 2 HTML đọc toàn bộ + 1 JS đọc toàn bộ; 10 nhóm kiểm tra tĩnh; 1 prerequisite DevTools attempt thất bại; **0 live page/control interactions, 0 screenshots**. Các row browser không phải PASS và không được cộng thành đã test.

## Phần triển khai chưa hoàn tất và bước tiếp

Các correction chính của strict audit đã hiện diện trên nguồn, nhưng nhiều mục humanity-review còn nguyên; không suy ra AGY đã/không đã đọc brief khi chưa có handoff. Thiếu author result/status/docs sync xác nhận hoàn tất là gap bàn giao, không tự gọi lỗi website.

Điều phối viên có thể giao chủ sở hữu sửa thuật ngữ và rút gọn E1–E4 trước; QA không sửa. Sau mỗi sửa cần hash mới/review lại vùng thay đổi; nếu thay nhiều copy thì đọc lại cặp VI/EN liên tục. Ưu: tập trung lỗi và giảm lặp thực tế; nhược: vẫn không đóng acceptance khi live bridge còn BLOCKED. Giữ browser/config/production nguyên trạng. Chủ website duyệt visual/copy, hardware touch và production integration đều chưa được chứng minh bởi báo cáo này.
