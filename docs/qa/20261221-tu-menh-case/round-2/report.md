# QA Tứ Mệnh — vòng hai, 21/12/2026

Kiểm tra `index.html`, `en.html`, `tu-menh.html` và `tu-menh-en.html` trên máy chủ cục bộ bằng Chrome có hồ sơ riêng, qua Chrome DevTools Protocol. Phạm vi: VI/EN × 320/375/768/1440 px × thường/giảm chuyển động. Đây là khổ mô phỏng, không phải thiết bị thật.

| Thao tác hoặc kiểm tra | Kỳ vọng | Kết quả |
|---|---|---|
| Nhấn Tab rồi Enter trên trang chủ và trang chi tiết | Liên kết bỏ qua điều hướng hiện rõ khi focus và dẫn tới nội dung chính | 16/16 đạt trên mỗi loại trang |
| Bấm nút khám phá dự án | Đến mục dự án cùng ngôn ngữ | 16/16 đạt |
| Cuộn đến thẻ, mở chi tiết | Ảnh giữ tỷ lệ trên hai trang; mở đúng ngôn ngữ, nền sáng, đúng trạng thái | 16/16 đạt |
| Kiểm tra bố cục và nội dung | Không tràn ngang; đủ bảy mục, năm dòng nguồn và sáu dòng giá | 16/16 đạt |
| Đổi ngôn ngữ từ trang chi tiết rồi đổi lại | Chuyển giữa hai trang chi tiết, trạng thái ngôn ngữ khớp | 16/16 đạt |
| Dùng nút quay lại rồi đổi ngôn ngữ trên trang chủ | Về đúng mục dự án, sau đó mở đúng bản trang chủ còn lại | 16/16 đạt |
| Bấm Liên hệ trên trang chi tiết và kiểm tra link CV | Đến đúng mục; máy chủ trả PDF tương ứng | 16/16 đạt |
| Bật giảm chuyển động | Trình duyệt nhận thiết lập; các thao tác vẫn dùng được | 8/8 tổ hợp giảm chuyển động đạt |
| Kiểm tra tất cả liên kết nội bộ | HTTP 200; mỗi neo trỏ đúng ID | 22/22 đích, gồm 6 đường dẫn HTTP khác nhau; không thiếu neo |
| Kiểm tra Console và lỗi tải tài nguyên | Không có lỗi | 0 lỗi |

| Bản | Thẻ trang chủ | Trang chi tiết | Bảng giá |
|---|---|---|---|
| VI · 375 px | [Ảnh](vi-375-card.png) | [Ảnh](vi-375-case.png) | [Ảnh](vi-375-pricing.png) |
| EN · 375 px | [Ảnh](en-375-card.png) | [Ảnh](en-375-case.png) | [Ảnh](en-375-pricing.png) |
| VI · 1440 px | [Ảnh](vi-1440-card.png) | [Ảnh](vi-1440-case.png) | — |
| EN · 1440 px | [Ảnh](en-1440-card.png) | [Ảnh](en-1440-case.png) | — |

Trang chi tiết dùng nền sáng; trang chủ giữ nguyên bảng màu của bản B đang có. Mẫu cũ khớp `fd28eef`. Chờ Sếp duyệt hình ảnh; chưa push hay deploy.
