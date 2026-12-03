# Independent content QA result — partial source snapshot

Ngày: 2026-11-16. Reviewer/session: `duong-portfolio-03 [9d3637]`.

Status: **DONE_WITH_CONCERNS** cho partial-source audit. **Live Chrome DevTools BLOCKED. Không acceptance.**

Báo cáo đầy đủ: `docs/qa/20261116-portfolio-content-audit/independent/partial-source-audit.md`.
Chuẩn bị/blocker: `docs/qa/20261116-portfolio-content-audit/independent/readiness.md`.

## Snapshot

Hash trước/sau đọc toàn bộ hai HTML khớp nhau và khớp điều phối viên:

- VI `566FD66CDCE1235BC9523B98D0DD09CFE8DAFF07964AB3E5763BAB75E7A3FC9E`
- EN `BEF59EABDC5D3DD1EFFCAF45A1BA5193BE3791B1ADB6D9BAC08C88DE4294DEBB`
- Shared motion hash quan sát: `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`

Coordinator báo AGY exited, thiếu author result; audit theo yêu cầu trên snapshot có thể chưa hoàn tất, không chờ/giả định tác giả DONE. Không sửa feature.

## Findings cần route chủ sở hữu

1. Lỗi thuật ngữ mức thấp, cả VI/EN `:310`: gọi Task Log là metric (`các chỉ số như Task Log` / `Sprint Metrics—including task logs`). Task Log là nguồn bản ghi; nên phân biệt bản ghi với số đo thời gian. Không bịa metric mới.
2. Biên tập, không factual defect: Skills lặp Scrum Events ở `:267/:298`, refinement `:271/:302`, DoD `:275/:298/:370`; project ownership lặp `:467/:492/:523`; Tools `:391–392` mang lời dẫn theo CV/trộn kiến thức với công cụ; Sabo `:566` vẫn nặng danh sách thuật ngữ hơn tình huống đã phỏng vấn. Ưu tiên rút gọn mà giữ từ khóa và chứng cứ thật.
3. Nhóm thấp hơn: VI `:559` cụm `phối hợp quy trình hồi quy` cứng; slogan PSPO II/contact có thể ngắn hơn nhưng không sai credential. Hero không nêu PM motivation không đồng nghĩa mâu thuẫn với career narrative đã nêu đúng mục tiêu PM từ đầu.

Không tìm thấy lỗi factual nghiêm trọng được xác nhận trong chức danh/ngày/credential/ownership/parity. Không khẳng định không còn mọi lỗi; nguồn không thay cho runtime và giấy tờ gốc. Không kết luận AI/human authorship hay ATS score.

## Kiểm chứng và gap

Đọc 2 HTML đầy đủ (604 dòng/bản) + 1 JS đầy đủ (217 dòng). 10 nhóm kiểm tra tĩnh có kết quả trong report: language/link/IDs, asset path tồn tại, CSS parity/motion guards, titles/career, credential/course, Scrum, prohibited claims/tags, project parity, contact targets. Visible 40%/35% đều 0; tìm toàn-file 35% gặp CSS, đã loại false positive. Lần Python đầu lỗi encoding console cp1252; chạy lại escaped ASCII thành công, không lỗi feature.

1 DevTools prerequisite attempt failed do existing profile lock; **0 live interactions, 0 screenshots**. Không restart/config bypass/headless substitute. Ma trận desktop/mobile VI/EN, tablet wrapping, language controls/anchors/keyboard, portrait/logo, normal/reduced motion và console/network đều **BLOCKED**, chưa được PASS. File tồn tại không chứng minh image load/readability.

Chờ coordinator route fixes và hash mới nếu cần retest; acceptance chỉ có thể đóng sau khi các gap được giải quyết. Không commit/deploy/production integration; chưa có visual owner approval hay hardware-touch verification.
