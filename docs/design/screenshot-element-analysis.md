# Phân tích và tách thành phần ảnh mẫu

Ngày: 16/11/2026. Trạng thái: phân tích tham chiếu, chưa duyệt lại bố cục và chưa đổi trang chính.

## 1. Nguồn và giới hạn

- Ảnh JPG người dùng cung cấp: **736 × 1307 px**.
- [Ảnh gốc lưu trong project](reference-assets/crops/reference.jpg).
- [Ảnh đánh số vùng](reference-assets/crops/annotated.jpg).
- [Tọa độ các vùng](reference-assets/crops/regions.json).
- Tọa độ bên dưới là xấp xỉ trên ảnh tham chiếu, không phải thông số responsive phải sao chép cứng.
- Đây là ảnh đã ghép phẳng. Các file cắt giữ nguyên pixel gốc, **không phải layer thiết kế gốc**, không phải ảnh nhân vật PNG tách nền.
- Không xác định được tên template, font chính xác hoặc quyền sử dụng từ ảnh này. Không dùng tên, số liệu, lời nhận xét hay ảnh người mẫu của bản tham chiếu như hồ sơ thật của Dương.

## 2. Phân vùng toàn trang

| Vùng | Khoảng pixel (x1,y1 → x2,y2) | Thành phần | File |
| --- | --- | --- | --- |
| Thanh đầu | 20,12 → 718,51 | Nghề nghiệp trái, trạng thái phải, đường phân cách | [01](reference-assets/crops/01-topbar.jpg) |
| Hero tổng | 20,51 → 721,548 | Tiêu đề nền + nhân vật + hai cột nội dung | [02](reference-assets/crops/02-hero.jpg) |
| Chữ nền | 20,56 → 722,381 | PORTFOLIO, đỏ, cao/hẹp, bị nhân vật che | [03](reference-assets/crops/03-title-composite.jpg) |
| Vùng nhân vật | 220,100 → 606,548 | Đầu, thân, áo đen; ảnh cắt vẫn chứa nền/chữ | [04](reference-assets/crops/04-person-composite.jpg) |
| Giới thiệu trái | 21,216 → 226,539 | Lời chào, tên hai dòng, vai trò, mô tả, trạng thái | [05](reference-assets/crops/05-identity.jpg) |
| Nội dung phải | 535,272 → 718,538 | Ghi chú, biểu tượng, ba hàng số liệu | [06](reference-assets/crops/06-aside.jpg) |
| Dự án | 20,550 → 719,789 | Tiêu đề section, ba thumbnail, số thứ tự, tên, mũi tên | [07](reference-assets/crops/07-projects.jpg) |
| Học vấn/kỹ năng | 20,791 → 285,1091 | Học vấn, chứng chỉ, tag kỹ năng | [08](reference-assets/crops/08-education-skills.jpg) |
| Quy trình | 286,791 → 573,1091 | Các bước theo trục dọc, icon, mô tả | [09](reference-assets/crops/09-process.jpg) |
| Trích dẫn | 574,791 → 735,1091 | Panel đỏ, quote, chữ ký, lời mời | [10](reference-assets/crops/10-quote.jpg) |
| Liên hệ | 20,1094 → 735,1306 | CTA lớn trái, danh sách liên hệ giữa, mockup phải | [11](reference-assets/crops/11-contact.jpg) |

## 3. Hero: thứ tự lớp cần tái dựng

**Sai ở bản bố cục trước:** chữ PORTFOLIO là một hàng ở trên, ảnh hình chữ nhật nằm ở một cột riêng phía dưới. Không tạo được chiều sâu trong ảnh tham chiếu.

**Đúng theo mẫu:** tất cả nằm trong cùng một khung hero có vị trí tương đối; nhân vật không có khung nền chữ nhật và chồng lên chữ nền.

| Lớp từ sau ra trước | Vai trò | Yêu cầu khi dựng |
| --- | --- | --- |
| 0 — nền | Nền gần đen | Phủ hero, không phải ảnh chân dung hình chữ nhật |
| 1 — chữ PORTFOLIO | Typography làm nền, chiếm gần hết chiều ngang | Tạo bằng HTML, font condensed rất đậm; không dùng crop chữ vì crop có nhân vật che |
| 2 — nhân vật | Đầu và thân che phần giữa chữ | Ảnh PNG/WebP có alpha thật; đặt cùng hệ tọa độ với chữ, không đặt bên cạnh như grid thông thường |
| 3 — hòa đáy | Phần áo tối hòa với nền ở đáy | Có thể dùng mask hoặc gradient phủ chân ảnh khi triển khai; vẫn giữ khuôn mặt rõ |
| 4 — nội dung trái/phải | Tên, vai trò, mô tả, thông điệp | Nằm trên nền, không bị thân ảnh che chữ; giới hạn vùng đọc ở hai bên |
| 5 — tương tác | Link, nút, focus | Trên các lớp trang trí; chữ nền không chặn click |

Từ ảnh JPG không thể kết luận tác giả dùng CSS mask hay ảnh đã xử lý sẵn. Điều cần tái tạo là **kết quả nhìn thấy**, không khẳng định kỹ thuật gốc.

### Tỷ lệ xấp xỉ

- Chữ bắt đầu ở khoảng **y = 60px**, cao khoảng **320px**, chạy từ **x = 22px đến gần 720px**.
- Đỉnh đầu nhân vật khoảng **y = 105px**, tức thấp hơn đỉnh chữ khoảng **45px**.
- Nhân vật lệch phải nhẹ; khuôn mặt nằm ở khoảng giữa trang, thân mở rộng về phía phải.
- Phần đầu che vùng chữ giữa; vai và thân che phần dưới chữ. Chữ vẫn đọc được ở hai mép.
- Nội dung trái bắt đầu khoảng **y = 220px**, tên khoảng **y = 265px**; không đặt tên trùng tâm khuôn mặt.
- Chân nhân vật tới khoảng **y = 545px**, sát ranh giới sang phần dự án.
- Hero chiếm khoảng **42% chiều cao ảnh tổng**, là điểm nhấn chính chứ không phải một banner nhỏ.

### Typography và màu quan sát được

- PORTFOLIO và tên: kiểu sans-serif cao, hẹp, rất đậm; chưa xác minh được tên font.
- Lời chào và chữ ký: dạng viết tay, chỉ là chi tiết trang trí.
- Body: sans-serif gọn, cỡ nhỏ trong ảnh mẫu. Khi triển khai cần tăng cỡ đọc được trên màn hình thật, không sao chép tỷ lệ chữ nhỏ của poster.
- Nền gần đen, chữ trắng/ngà, accent đỏ sẫm; chữ nền có cảm giác tối hơn ở phía đáy.
- Đường phân cách mảnh; góc vuông; hầu như không có bento bo tròn hay đổ bóng nổi.

## 4. Thành phần nên giữ và chuyển đổi cho hồ sơ này

| Thành phần mẫu | Áp dụng cho portfolio |
| --- | --- |
| Nghề nghiệp ở thanh đầu | Scrum Master / Project Coordinator |
| PORTFOLIO lớn phía sau | Giữ cơ chế chữ nền và người che chữ |
| Chân dung người mẫu | Thay ảnh khác tạm, phải tách nền; ghi rõ là minh họa |
| Tên trái | Dương Nguyễn, cân lại dòng theo chiều rộng thực tế |
| Vai trò designer | Đổi sang điều phối Scrum, không dùng Founder |
| 3 hàng số liệu phải | Không copy 3+/40+/20+. Thay bằng điểm mạnh hoặc thông điệp đã xác minh, không tự thêm thành tích |
| 3 thẻ dự án | Rút thành **2 thẻ: Cosu và SkillToBand** |
| Education & Skills | Scrum Master là chính; PSPO II bổ trợ tư duy PO; AWS Essentials là khóa học nền tảng |
| Work Process | Dùng bố cục trục dọc cho career path từ 09/2023; chi tiết công ty vẫn mới nhất trước |
| Quote panel/chữ ký | Không bịa lời chứng thực hoặc chữ ký. Chỉ dùng thông điệp của hồ sơ đã được duyệt |
| Contact | Email, LinkedIn, GitHub thật; không copy thông tin mẫu |

## 5. Bộ tài sản cần có để dựng đúng

1. **Ảnh nhân vật tách nền**: PNG/WebP alpha, thấy đủ đầu/vai/thân, không cắt đỉnh tóc; góc và hướng mặt phù hợp bố cục.
2. **PORTFOLIO dạng chữ HTML**: không cần ảnh riêng, chỉnh kích thước/độ rộng và phân lớp độc lập.
3. **Tên, vai trò và mô tả dạng text**: đảm bảo đọc và chọn được, không gộp thành ảnh.
4. **Ảnh preview dự án**: screenshot thật hoặc ảnh minh họa ghi rõ. Không cắt thumbnail của template để coi là dự án Cosu/SkillToBand.
5. **Icon/đường phân cách**: SVG hoặc CSS, không crop thành ảnh bitmap nhỏ.

**Ảnh stock hình chữ nhật của bản trước chỉ dùng để giữ chỗ; chưa đáp ứng yêu cầu người đè lên chữ.** Crop vùng 04 cũng không phải ảnh có thể dùng ngay để ghép hero vì nền và chữ đã dính vào ảnh.

## 6. Responsive trước khi sửa bố cục

- Ảnh tham chiếu rộng 736px là ảnh chụp một bố cục nhiều cột thu nhỏ; không phải bằng chứng thiết kế mobile đã hoạt động.
- Desktop: giữ chữ nền chạy ngang, người ở giữa/lệch phải, nội dung trái và ghi chú phải.
- Mobile: vẫn giữ một cảnh chữ nền + người chồng lớp, nhưng đưa đoạn giới thiệu dài xuống dưới để không che khuôn mặt hoặc bắt người dùng đọc chữ quá nhỏ.
- Dự án hai cột trên desktop, một cột trên điện thoại; career path tránh trục ngang quá chật.
- Chưa sửa wireframe hiện tại. Bước kế tiếp là sửa **riêng bố cục hero chồng lớp** theo phân tích này, sau đó duyệt lại trước phần visual.
