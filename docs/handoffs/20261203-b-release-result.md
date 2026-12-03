# Bàn giao Coding A — Portfolio B, 03/12/2026

Nhánh `b-release`, từ `e03d3b8`. Không push, không deploy. Báo cáo này nằm trong commit bước 3 (`feat: publish portfolio B as home page`).

| Bước | Commit | Phạm vi |
|---|---|---|
| 1 | `81ccb80` | Thêm liên kết CV VI/EN cạnh nút email trong hai wireframe; ghi tài liệu tính năng. |
| 2 | `54518cc` | [Bảng đối chiếu và câu chữ đề xuất](20261203-b-fact-check.md); không có lỗi ngày/lỗi gõ đủ căn cứ để sửa. |
| 2b | `44b558e` | Mỗi wireframe có một thẻ ChargeFair không ảnh, dùng CSS sẵn có; chỉ ghi tham gia/nộp bài. So sánh trên cùng kịch bản tổng hợp, không phải kết quả vận hành. |
| 3 | Commit chứa báo cáo này | `index.html` (VI), `en.html` (EN), bốn tệp `assets/portfolio-b/`, [tài liệu tính năng](../../.claude/features/portfolio-home-b.md) và báo cáo này. |

## Xác minh cục bộ — Coding A

- **34/34 yêu cầu HTTP 200** trên `127.0.0.1:8790`: 17 lượt mỗi trang, gồm 1 tải trang ban đầu, 2 alternate, 2 nút ngôn ngữ, 7 liên kết chứa đoạn neo (kể cả CTA `#du-an` đúng ngôn ngữ), 4 tài nguyên và 1 PDF. Kiểm tra ID trên HTML trả về cho cả 14 lượt có neo, và kiểu `application/pdf` cùng đầu tệp `%PDF-` cho hai CV. Không kiểm tra các URL ngoài repo hoặc `mailto:`. Lần dò sẵn sàng ban đầu hết thời gian; lần kiểm tra với khoảng chờ phù hợp hoàn tất. Tiến trình do Em khởi chạy đã thoát; xác nhận cổng 8790 không còn lắng nghe.
- **CV:** `python -I -B` với `pypdf` trích được văn bản của cả 4 trang mỗi bản, 0 kết quả khớp bốn mẫu số điện thoại yêu cầu và 0 liên kết điện thoại trong chú thích PDF. SHA-256 trùng cặp PDF nguồn trong thư mục CV web đã chỉ định; không sửa `files/`.
- **Mã nguồn:** 0 kết quả khớp ba mẫu yêu cầu khi `git grep -I` quét cả candidate và release. Quét nhị phân ban đầu báo ảnh chân dung; đối chiếu cấu trúc PNG xác nhận hai đoạn khớp chỉ nằm trong dữ liệu ảnh nén `IDAT`, không phải nội dung chữ; đọc metadata của cả hai PNG cho 0 kết quả. Ảnh sao chép không đổi. Không có từ khóa tuyên bố giải/thứ hạng trong hai thẻ ChargeFair.
- **Phạm vi:** Giữ nguyên các trang và tài nguyên ADHD, các trang cũ, `files/`, `CNAME`, `.nojekyll`. Không có vòng kiểm tra trình duyệt hoặc ảnh chụp trong phần việc A.

## Chờ điều phối và Sếp quyết định

- B không liên kết tới dự án ADHD. Trang chủ AuthKit ở commit `573af0e` từng có nút “View Project” đến `adhd-portfolio.html` và liên kết `case-study.html?id=adhd`; trang chủ ngay trước bản B tại `e03d3b8` không còn nút này. Chưa thêm lại.
- Các đích trang cũ từng có từ AuthKit nhưng không còn liên kết trực tiếp từ B: `about.html` (kể cả `#story`), `contact.html`, `case-studies.html`, `case-study.html` (các đích `adhd`, `cosplay`, `auction`), `playground.html` và `adhd-portfolio.html`. Các trang phụ/demo cũng vẫn ở nguyên vị trí. Không kết luận các trang này không có liên kết từ nơi khác.
- Bản release giữ nguyên nhãn ứng viên thiết kế từ wireframe theo phạm vi sao chép của spec. Nếu muốn bỏ các nhãn trước khi công khai, chốt riêng sau khi xem bản QA. Số liệu nghề nghiệp mới ở bước 2 chưa đưa lên giao diện.
- QA độc lập cần kiểm tra VI/EN trên desktop và mobile, bàn phím, chuyển động thường/giảm chuyển động và khi chặn script motion (không có GSAP CDN trong B). Chưa có bằng chứng nghiệm thu hoặc phê duyệt giao diện.
