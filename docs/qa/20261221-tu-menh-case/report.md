# QA case study Tứ Mệnh — 21/12/2026

Chrome riêng với hồ sơ tách biệt, điều khiển qua Chrome DevTools Protocol; chạy trên máy chủ cục bộ từ bản đang chuẩn bị commit. Không truy cập website sản phẩm hay dùng dữ liệu người thật cho lá số. Ảnh lá số là bản cắt từ ca kiểm thử `muc-cung-nam`, dùng dữ liệu người giả.

| Thao tác | Kỳ vọng | Kết quả trên 16 tổ hợp: VI/EN × 320/375/768/1440 px × thường/giảm chuyển động |
|---|---|---|
| Nhấn Tab đầu tiên trên trang chủ | Liên kết bỏ qua điều hướng nhận focus nhìn thấy được | 16/16 đạt |
| Bấm nút khám phá dự án | Đến `#du-an` cùng ngôn ngữ | 16/16 đạt |
| Cuộn đến thẻ Tứ Mệnh | Ảnh tải đúng tỷ lệ, trạng thái đúng ngôn ngữ, không tràn ngang | 16/16 đạt |
| Mở case study từ thẻ | Đúng dự án, ngôn ngữ và trạng thái; không tràn ngang | 16/16 đạt |
| Đổi VI ↔ EN trên trang chi tiết, sau đó đổi lại | Nội dung, ngôn ngữ trang, trạng thái nút và URL đổi cùng nhau | 16/16 đạt |
| Bấm nút quay lại dự án | Đến đúng thẻ Tứ Mệnh trong ngôn ngữ đang xem | 16/16 đạt |
| Đổi ngôn ngữ từ trang chủ | Mở đúng phiên bản trang chủ còn lại | 16/16 đạt |
| Bật chế độ giảm chuyển động | Trình duyệt nhận đúng lựa chọn; các thao tác trên vẫn dùng được | 8/8 tổ hợp giảm chuyển động đạt |
| Kiểm tra liên kết nội bộ hiển thị trên ba trang đã kiểm | Đích HTTP trả về 200, không thiếu đích neo cùng trang | 10/10 URL khác nhau trả về 200; 0 neo cùng trang bị thiếu |
| Kiểm Console và yêu cầu tải tài nguyên trên các trang đã kiểm | Không có lỗi | 0 lỗi ở lượt chạy lại |

| Bản | Thẻ | Trang chi tiết |
|---|---|---|
| VI · 375 px | [Ảnh](vi-375-card.png) | [Ảnh](vi-375-case.png) |
| EN · 375 px | [Ảnh](en-375-card.png) | [Ảnh](en-375-case.png) |
| VI · 1440 px | [Ảnh](vi-1440-card.png) | [Ảnh](vi-1440-case.png) |
| EN · 1440 px | [Ảnh](en-1440-card.png) | [Ảnh](en-1440-case.png) |

Đã sửa và kiểm tra lại lỗi ảnh bị kéo giãn, nút quay lại không bấm được ở 768 px, và lỗi xử lý click khi mẫu trang không có menu di động. Kiểm thử dùng khổ mô phỏng, không phải thiết bị thật. Chờ duyệt hình ảnh; chưa push hay deploy.
