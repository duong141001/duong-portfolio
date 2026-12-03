# Đánh giá UI/UX khó tính — Portfolio preview

Ngày: 2026-11-16. Phạm vi: đánh giá và đề xuất, không sửa giao diện.

## Nguồn và phương pháp

- Trang chính: http://127.0.0.1:8771/docs/wireframes/portfolio-home.html
- Trang EN: kiểm tra chuyển ngôn ngữ và chụp màn đầu; chưa audit toàn bộ nội dung EN.
- Không đánh đồng bản preview với index.html production hoặc website đã deploy.
- Chrome DevTools thật, context riêng `strict-designer-audit`, desktop 1440×1000 và mobile giả lập 375×812, normal motion. Đã cuộn qua trang, mở ảnh desktop/mobile, click nav Dự án và chuyển EN.
- Lưu ý kỹ thuật: resize cửa sổ Chrome xuống 375px ban đầu vẫn cho innerWidth=500. Ảnh mobile-01 đã được ghi đè sau khi dùng emulation và xác nhận innerWidth=375; các ảnh mobile trong báo cáo đều chụp sau bước này.
- Nguồn lúc kết thúc: VI SHA256 `566FD66CDCE1235BC9523B98D0DD09CFE8DAFF07964AB3E5763BAB75E7A3FC9E`; EN `BEF59EABDC5D3DD1EFFCAF45A1BA5193BE3791B1ADB6D9BAC08C88DE4294DEBB`; motion JS `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`.

## Kết luận

Giao diện có nhận diện riêng: đỏ–đen, ảnh thật đơn sắc, typography condensed, lề nhất quán. Không nên vứt bỏ để thay bằng bento/grid thẻ vô danh khác. Điểm yếu lớn là biên tập và phân cấp: đầu trang như poster, phần giữa như CV dàn dài, dự án giống trang giới thiệu thương hiệu hơn bằng chứng làm sản phẩm.

Đây là nhận định chuyên môn, không phải kết quả thử nghiệm với người tuyển dụng. Không khẳng định tác động chuyển đổi bằng số liệu chưa đo.

## Số đo hiện trạng

| Phần | Desktop cao (px) | Mobile cao (px) |
|---|---:|---:|
| Hero | 801 | 914 |
| Kỹ năng | 2356 | 4994 |
| Dự án | 1164 | 1948 |
| Kinh nghiệm | 1460 | 2648 |
| Liên hệ | 447 | 441 |

Trang desktop cao khoảng 6417px; mobile khoảng 11206px. Dự án bắt đầu ở y≈3275 desktop và y≈6073 mobile. Kỹ năng mobile chiếm hơn sáu chiều cao viewport 812px. Đây là độ dài hình học, không phải số lần vuốt thực tế của người dùng.

## Đánh giá và bố trí đề xuất

### 1. Hero: yếu tố trang trí đang thắng thông tin nghề nghiệp

Bằng chứng: [desktop](desktop-01-hero.png), [mobile](mobile-01-hero.png).

- PORTFOLIO, ảnh người, hai vòng quỹ đạo, tên lớn và aside chứng chỉ cạnh tranh cùng lúc. Chữ PORTFOLIO nhận nhiều diện tích hơn thông tin làm rõ năng lực.
- Desktop tên bị chia hai hàng dù cột ảnh vẫn rất rộng. Aside phải hẹp, chứa quá nhiều dòng cho vai trò bổ trợ.
- Mobile 165px đầu là notice/header/nav; ảnh và chữ trang trí chiếm tiếp phần lớn chiều cao. CTA nằm ngoài màn hình đầu 812px.
- CTA có cả ký hiệu ↗ và ↓ trong cùng một hành động nội trang, tạo hai hướng thị giác không cần thiết.

**Đề xuất:** Giữ phong cách đỏ–đen và ảnh thật. Desktop chia 7/5: trái tên → vai trò → một đoạn giới thiệu ngắn → CTA; phải chân dung. PORTFOLIO thành lớp nền tương phản thấp hơn và nhỏ hơn, không phải nhân vật chính. Bỏ aside riêng, gom PSPO II và nền tảng QA thành một dòng thông tin bổ trợ bên dưới mô tả. Giữ tối đa một vòng cung nếu cần nhận diện.

Mobile: tên → vai trò → giới thiệu ngắn → CTA → ảnh 220–260px; header hai hàng gọn, tổng khoảng 100–120px là mục tiêu thiết kế, cần thử lại với nội dung và cỡ chữ thật. CTA dùng một mũi tên xuống.

Ưu: hiểu nghề nghiệp và bước tiếp theo sớm hơn. Nhược: bớt kịch tính kiểu poster; cần giữ ảnh/chữ nền có tiết chế để không biến thành trang hồ sơ quá thông thường.

### 2. Kỹ năng: bức tường chữ lớn nhất trang

Bằng chứng: [đầu phần desktop](desktop-02-skills.png), [tiếp desktop](desktop-03-skills-cont.png), [mobile](mobile-02-skills.png).

- Khối Scrum Master / Project Coordinator nhắc Scrum Events, Refinement, DoD, Impediment; các nhóm bên dưới lặp lại nhiều ý đó.
- Các dòng kỹ năng được bôi đậm gần như toàn câu, khiến đoạn dài có cùng trọng lượng với từ khóa cần quét mắt.
- Quá nhiều icon, gạch chia và nhãn tiếng Anh dài; người xem phải phân loại thông tin thay tác giả.
- Tools vừa có chip tên, vừa có dòng giải thích lặp tên công cụ.

**Đề xuất chính:** Tôn trọng quyết định trước đó là kỹ năng ngay sau hero; không tự đảo dự án lên trước. Nhưng rút kỹ năng thành phần tóm tắt, không phải bản CV toàn văn: ba nhóm năng lực, mỗi nhóm 2–3 hành động ngắn; chỉ in đậm tên ý, không in đậm cả đoạn. Nội dung chi tiết chuyển vào bằng chứng dự án/kinh nghiệm tương ứng hoặc CV khi có tài liệu thật. Gộp công cụ thành một hàng tên với 1–2 câu nói rõ cách dùng. Chứng chỉ/học vấn thành danh sách ngắn, vẫn phân biệt bằng cấp, chứng chỉ và khóa học.

Mục tiêu thử nghiệm: giảm khoảng một nửa đến hai phần ba chiều dài phần này mà không làm mất thông tin nghề nghiệp cốt lõi. Không đạt bằng cách giảm font hoặc ép line-height.

Ưu: giữ thứ tự Sếp đã chọn, tăng tốc đọc và đưa dự án đến sớm. Nhược: không còn hiển thị mọi từ khóa CV cùng lúc; phải chọn nội dung thay vì chỉ thay CSS.

Phương án khác, chỉ khi Sếp đổi quyết định: đưa dự án lên ngay sau hero. Ưu là bằng chứng xuất hiện sớm; nhược là thay cấu trúc đã chọn và chưa giải quyết tận gốc nội dung lặp. Không ưu tiên chỉ đổi thứ tự mà giữ nguyên bức tường chữ.

### 3. Dự án: đang trưng logo thay vì cho xem sản phẩm

Bằng chứng: [desktop hai dự án](desktop-05-projects.png), [Cosu mobile](mobile-03-cosu.png), [SkillToBand mobile](mobile-04-skilltoband.png).

- Logo là nội dung chính trong một panel lớn, thêm khung kép, glow, đường circuit và cầu nối; nhưng không thấy màn sản phẩm, artifact hay luồng công việc.
- Kiểm tra DOM: `#du-an` có 0 liên kết. Người xem được mời khám phá dự án từ hero nhưng đến nơi chỉ có mô tả tĩnh.
- Vai trò toàn phần bị kể lại thành đoạn dài ở cả phần dẫn lẫn từng dự án.
- Chữ navy trong logo SkillToBand chìm trên nền tối đỏ. Đây là quan sát trực quan, chưa phải kết quả đo tỷ lệ tương phản chữ trong ảnh.

**Đề xuất:** Desktop dùng cấu trúc nhất quán ảnh bằng chứng trái khoảng 55%, nội dung phải khoảng 45%; không cần đảo trái/phải chỉ để trang trông đa dạng. Mobile thứ tự tên dự án → một câu bài toán → ảnh → vai trò/hành động → liên kết xem chi tiết nếu có đích thật.

Logo chuyển thành nhận diện nhỏ ở đầu hàng; panel lớn dùng ảnh sản phẩm thật hoặc artifact được phép công khai, chọn một ảnh đủ lớn và chú thích rõ đang chứng minh điều gì. Bỏ khung kép/circuit/cầu nối nếu không thể hiện luồng thực tế. Tách nội dung thành Bài toán / Tôi thực hiện / Bằng chứng, không tự chế số liệu hay trạng thái phát hành. Giữ nguyên vai trò tự thực hiện toàn phần nhưng kể ngắn hơn. Với SkillToBand, dùng nền trung tính sáng trong vùng nhận diện hoặc xin bản logo được phê duyệt cho nền tối; không tự đổi màu logo.

Ưu: tăng tính thuyết phục và đường đi tiếp. Nhược: cần ảnh/artifact thật, rà soát quyền công khai, và đích chi tiết thật; logo hiện có không thể thay thế phần bằng chứng còn thiếu.

### 4. Kinh nghiệm: timeline kể lại những gì cột bên cạnh đã kể

Bằng chứng: [desktop](desktop-06-career.png), [mobile](mobile-05-career.png).

- Tiêu đề HÀNH / TRÌNH / NGHỀ / NGHIỆP bị ép thành bốn tầng trên cả mobile lẫn desktop; CSS `.career-summary h2 { max-width: 9ch; }` là nguyên nhân trực tiếp.
- Cột trái có mô tả dài rồi timeline bốn mốc; cột phải lặp công ty, thời gian, chức danh. Mobile xếp timeline trước rồi mới đến chi tiết, khiến cùng dữ kiện được đọc hai lần.
- Tên công ty nhỏ và ít nổi bật hơn chức danh lặp lại, nên khó quét nơi làm việc.

**Đề xuất:** Tiêu đề toàn chiều rộng, tối đa 1–2 hàng tự nhiên. Giữ câu chuyện định hướng PM nhưng rút đoạn dẫn; không viết lại thành tình cờ đổi nghề. Dùng một timeline duy nhất, mỗi mốc chứa công ty + thời gian + chức danh + 2–3 gạch đầu dòng hành động. Desktop có thể dành cột nhỏ cho thời gian, cột lớn cho nội dung; mobile giữ cùng thứ tự dữ liệu. Bỏ timeline tóm tắt lặp lại, không bỏ các công việc thật.

Ưu: giảm lặp và giảm cuộn, nhìn rõ tiến trình. Nhược: mất motif hai cột cũ; cần thay bố cục timeline chứ không chỉ chỉnh kích thước chữ.

### 5. Liên hệ: rõ nhưng chưa có ưu tiên hành động

Bằng chứng: [desktop](desktop-07-contact.png), [mobile](mobile-06-contact.png).

Email, LinkedIn và GitHub đang gần như ngang cấp. Không cần thêm form nhiều bước cho nhiệm vụ đơn giản là liên hệ tuyển dụng.

**Đề xuất:** Email là hành động chính có nhãn “Gửi email”; vẫn hiển thị địa chỉ để người xem sao chép bằng thao tác thông thường. LinkedIn phụ, GitHub nhỏ hơn. Giữ tiêu đề “Liên Hệ” theo quyết định hiện tại. Desktop giữ hai cột nhưng thu chiều cao nếu không thêm nội dung thực sự hữu ích. Không tự thêm nút tải CV khi chưa có CV công khai và đích hợp lệ.

Ưu: hành động rõ, ít thao tác. Nhược: ít trang trí hơn; nên kiểm tra lại cân bằng khoảng trống sau khi giảm kích thước tiêu đề.

### 6. Hệ thống thị giác

Giữ: đỏ–đen, ảnh thật đơn sắc, bộ font hiện tại cho display, lề nhất quán, link ngôn ngữ rõ.

Giảm: all-caps ở quá nhiều tầng, icon trên từng bullet, viền chia lặp dày đặc, chữ đỏ nhỏ cho dữ liệu cần đọc kỹ, glow trang trí trong dự án.

Đề xuất cỡ chữ để thử, không phải thông số đã nghiệm thu: desktop tên 64–80px, section 44–56px; mobile tên 40–48px, section 30–36px; body 16px với line-height 1.6–1.75. Headings dùng condensed có chọn lọc, body giữ sans dễ đọc. Khoảng cách giữa section 72–96px desktop, 48–64px mobile; khoảng cách bên trong nhỏ hơn rõ rệt để thể hiện nhóm nội dung.

Ưu: phân cấp rõ hơn mà không thay nhận diện. Nhược: cần kiểm thử lại cả VI/EN, không thể áp một kích thước cố định cho mọi tiêu đề.

## Thứ tự làm đề nghị

1. P1: Cắt lặp kỹ năng; bỏ timeline đôi; bỏ giới hạn tiêu đề 9ch.
2. P1: Bổ sung bằng chứng thật và đường xem chi tiết cho dự án khi có nội dung/đích công khai hợp lệ.
3. P2: Tổ chức lại hero mobile để tên/vai trò/CTA đến sớm; đơn giản hóa hero desktop.
4. P2: Cải thiện vùng nền logo SkillToBand, nhấn email, giảm icon/khung không mang thông tin.
5. P3: Tinh chỉnh motion sau khi bố cục tĩnh đã rõ; xử lý favicon 404.

## Ma trận kiểm tra thực tế

| Viewport / trang | Thao tác hoặc kiểm tra | Kết quả | Bằng chứng |
|---|---|---|---|
| Desktop VI 1440×1000 | Xem hero, cuộn qua kỹ năng, chứng chỉ, dự án, kinh nghiệm, liên hệ | Đã quan sát, có các vấn đề phân cấp nêu trên | desktop-01 đến desktop-07 |
| Mobile VI 375×812 | Emulate touch, đo viewport, cuộn qua trang và chụp từng phần chính | Không tràn ngang tại thời điểm đo; chiều dài lớn và CTA dưới màn đầu | mobile-01 đến mobile-06 |
| Mobile VI | Click link nav Dự án bằng DevTools click | Đến #du-an, section top≈15.75px sau khi ổn định | URL và DOM đo thực tế |
| Mobile VI | Kiểm tra các đích trong khối dự án | Không có anchor, không có đường đi xem chi tiết | DOM #du-an a = [] |
| Mobile VI → EN | Click EN | Tải trang EN thành công | mobile-07-en.png, HTTP 200 |
| Console / network VI và EN | Xem lỗi/cảnh báo và request | Ghi nhận favicon.ico 404; tài nguyên chính đã thấy tải 200/304 | DevTools console/network |
| Liên hệ | Đọc href email/LinkedIn/GitHub | Đã xác nhận đích khai báo; chưa mở ứng dụng email hoặc gửi gì | accessibility snapshot |

Giới hạn: không phải full functional QA; chưa kiểm thử mọi anchor, bàn phím/focus đầy đủ, reduced-motion, thiết bị chạm thật, hay toàn bộ bản EN. Không có independent QA agent trong lượt đánh giá này. Không sửa code, không deploy, không commit. Các ảnh là bằng chứng hiện trạng, không phải bản thiết kế sau chỉnh sửa.

## Danh mục ảnh

- [Desktop hero](desktop-01-hero.png)
- [Desktop kỹ năng đầu](desktop-02-skills.png)
- [Desktop kỹ năng tiếp](desktop-03-skills-cont.png)
- [Desktop chứng chỉ và chuyển phần](desktop-04-credentials.png)
- [Desktop dự án](desktop-05-projects.png)
- [Desktop kinh nghiệm](desktop-06-career.png)
- [Desktop liên hệ](desktop-07-contact.png)
- [Mobile hero](mobile-01-hero.png)
- [Mobile kỹ năng](mobile-02-skills.png)
- [Mobile Cosu](mobile-03-cosu.png)
- [Mobile SkillToBand](mobile-04-skilltoband.png)
- [Mobile kinh nghiệm](mobile-05-career.png)
- [Mobile liên hệ](mobile-06-contact.png)
- [Mobile EN đầu trang](mobile-07-en.png)
