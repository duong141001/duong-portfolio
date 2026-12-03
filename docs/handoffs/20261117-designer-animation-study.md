# Nghiên cứu chuyển động cho portfolio B

Ngày: 2026-11-17. Người thực hiện: pane duong-portfolio-e3 trong vai trò đánh giá UI/UX và owner B, không phải báo cáo của một designer độc lập khác. Tài liệu để orchestrator/Designer xem xét; chưa triển khai các đề xuất bổ sung vào snapshot đang chờ QA.

## Ràng buộc và snapshot

- Giữ nguyên bố cục header/hero A trên desktop/mobile: không đổi thứ tự ảnh/tên/role/CTA, kích thước hoặc điểm neo; không dùng animation để lách yêu cầu này.
- B HTML hiện tại SHA256 `C65938034BF9E3B00A49707062E256E591D293C2A971F41E1A825585F2F2C7F8`; JS `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`.
- B chỉ tiếng Việt, EN dẫn đến A EN. Chưa có ảnh giao diện dự án công khai được xác nhận; không thêm motion mockup như thể sản phẩm thật. Không thay A/index/shared JS/assets.
- QA độc lập nghiệm thu snapshot CTA trước. Tài liệu này không được hiểu là phê duyệt thêm animation, cũng không trì hoãn kiểm tra CTA.

## Inventory đã có — đọc source thực tế

| Vùng | B hiện có | Thời gian / kích hoạt | Nhận xét |
|---|---|---|---|
| Orbit hero | WAAPI opacity .25→1; không dịch chuyển hoặc scale | 1100ms ease-out; trang đầu/hash đầu | Giữ geometry, nhưng không tương đương intro A |
| Kỹ năng/tools/chứng chỉ/dự án/job/liên hệ | IntersectionObserver gọi WAAPI opacity .35→1 và translateY14→0, unobserve sau lần đầu | 480ms cubic-bezier(.2,.65,.3,1), threshold .08 | Nội dung không bị ẩn bởi CSS, không cần CDN; có thể quá đồng loạt với khối cao |
| Timeline | CSS pseudo rail scaleY theo custom property; scroll passive + rAF đọc rect | Theo cuộn, không time-loop | Không phải mức hoàn thành công việc; chỉ dẫn vị trí đọc, không trình bày như dữ liệu |
| Email/button/link | Đổi màu/nền/border khi hover/focus | 200ms khi no-preference | Focus outline vẫn tồn tại; mobile không phụ thuộc hover |
| Project figure | Border đổi màu khi hover project | 200ms khi no-preference | Không zoom logo hay giả ảnh sản phẩm |

`portfolio-motion-b.js` có stop khi đổi reduced-motion: disconnect observer, cancel animation/rAF, remove scroll/resize listeners, reset rail. Không scroll hijack hoặc vòng lặp vô hạn; không default-hidden. Giới hạn: chưa đo đầy đủ hành vi thực tế giữa animation, click trong lúc reveal, lịch sử Back/Forward và font/CDN failure.

## A hiện có để tham khảo, không sao chép máy móc

Đã đọc `docs/wireframes/portfolio-motion.js`216 dòng:

- GSAP/ScrollTrigger3.12.5 guard nếu không tải. Hero orbit quay-14→0°,scale.94→1 trong1.35s; ring/arc/axis vẽ nét0.85–1.2s, nodes stagger.08s. Title/person/content đi từ y24/32/16 với opacity vào trong.55–.8s.
- Dự án có circuit traces/bridge vẽ.45–.8s, nodes stagger.07s; bắt đầu top84%,once.
- Career summary rail vẽ1.1s, dots cách.28s, đo hình học lại khi refresh.
- Heading/card reveal y20 trong.6s, top90%,once; tránh deep-link và tiêu đề kỹ năng gần fold.

B đã bỏ summary timeline đôi và circuit trang trí. Không mang các hook A trở lại chỉ để tăng số hiệu ứng. Chuyển động dọc portrait/title A tác động hình ảnh hero trong thời gian chạy; yêu cầu giữ nguyên hero khiến phương án B an toàn hơn là animation nét SVG, không dịch lớp người/chữ.

## Đề xuất cho Designer — chưa implement

### Ưu tiên 1: Hero vẽ nét, không chuyển layout

- Vị trí: outer ring/arc/axis sẵn có; giữ nguyên toàn bộ viewBox, bounds và transform của portrait/name/role/CTA.
- Nhịp thử: outer ring700–900ms,arc600–800ms,axis450–600ms; overlap nhẹ, tổng≤1100ms; nodes fade150–200ms sau nét, một lần khi mở đầu trang.
- Ưu: giữ cá tính A và có chuyển động thực sự thay vì chỉ fade; không thay bố cục đã chốt.
- Nhược: thêm chuẩn bị độ dài SVG và cleanup; outer ring draw có thể làm mất dash gốc nếu áp nhầm mid ring. Chỉ xử lý solid outer/arc/axis, không ghi đè dash của mid ring.
- Reduced-motion/no-JS: hiện toàn bộ nét tĩnh; chỉ set dash thông qua JS sau capability/reduce checks; hoàn tất/cancel trả inline styles về mặc định. Không animate nếu vào deep-link ngoài hero.
- Mobile/performance: chỉ SVG decorative, không layout reads mỗi frame; không blur/filter animation. Không thêm intro nhân vật hay title translate.

### Ưu tiên 2: Reveal theo nhóm nhỏ, không stagger từng dòng chữ

- Vị trí: ba nhóm kỹ năng; hai project rows; các job.
- Nhịp thử: duration350–450ms,translateY tối đa8–12px; nếu ba nhóm cùng thấy trên desktop,delay0/60/120ms; mobile mỗi nhóm tự xuất hiện không delay tích lũy.
- Ưu: nhịp rõ, không “đội quân thẻ xuất hiện”; bớt chuyển động khi đọc văn bản dài.
- Nhược: thêm điều kiện breakpoint/visibility; delay sai có thể khiến người xem tưởng trang chưa tải.
- Fallback: luôn đọc được khi JS lỗi, tab focus vào vùng thì kết thúc reveal ngay; khi dùng anchor/deep-link không làm mờ khối đích.
- Performance: chỉ opacity/transform, tối đa vài animation đồng thời; không đo từng bullet; không thêm will-change thường trực.

### Ưu tiên 3: Timeline đánh dấu vị trí đọc

- Giữ một timeline hiện có, rail mảnh; thử tô node khi tâm node đi qua mốc65–75% viewport, không nhấp nháy.
- Timing150–200ms đổi màu node; rail theo rAF hiện có. Không tự đổi nội dung/chức danh hay gán trạng thái “hoàn thành”.
- Ưu: giúp định hướng trên phần kinh nghiệm dài.
- Nhược: có thể giống progress công việc nếu màu quá đậm; cần bảo đảm đây là vị trí đọc, không phần trăm thành tích.
- Reduce: rail/nodes tĩnh đầy đủ; mobile chỉ dùng màu/opacity, không mở rộng node hoặc rung chữ.

### Không ưu tiên

- Parallax ảnh người/chữ nền, magnetic cursor, cursor follower, pin section, scroll smoothing: làm thay đổi cảm giác bố cục hoặc tranh quyền cuộn, đặc biệt không phù hợp yêu cầu giữ hero.
- Logo xoay/zoom vô hạn, glow pulse, marquee kỹ năng: gây nhiễu, không bổ sung bằng chứng năng lực.
- Skeleton/loading giả: nội dung tĩnh đã có, không dựng chờ đợi không cần thiết.
- Thêm video/3D hoặc thư viện animation mới: chi phí tải/bộ nhớ không tương xứng trong môi trường đã thiếu RAM.

## Tiêu chí thử nghiệm trước khi chốt

1. CTA phải giữ đúng B#du-an và đưa phần đích vào vùng đọc sau font/lazy-load ổn định, click cả lúc intro/reveal đang chạy; kiểm Back/Forward. Owner mới xác minh URL, chưa xác minh landing (sample top âm1247px đã báo).
2. So geometry hero A/B trước/trong/sau hiệu ứng ở375/768/1440px; khác biệt decorative nét cho phép ghi rõ, không dịch portrait/name/CTA.
3. Reduced-motion từ đầu và đổi trong lúc chạy:0 animation/rAF/listener còn làm việc; nội dung/rail tĩnh rõ. No-JS, lỗi font/CDN, observer/WAAPI không hỗ trợ vẫn đọc/bấm được.
4. Sample animation midflight có thời điểm cụ thể, sau đó về trạng thái cuối; không suy runtime từ chỉ sự có mặt của file hay class.
5. Test keyboard focus trong reveal, không outline bị che, link touch≥44px; ảnh static A/B cùng viewport và clip ngắn nếu cần chứng minh motion (ảnh đơn không chứng minh animation).
6. Theo resource policy: inventory browser/page và process/memory trước launch, reuse một task-browser≤2task-pages, không đụng context QA độc lập, không restart/profile/service change; đo mới được tuyên bố memory/performance. Không có số FPS/RAM nào được đo trong tài liệu này.

## Handoff đề nghị

QA độc lập hoàn thành snapshot CTA trước → orchestrator xác minh findings → Designer chọn tối đa một hoặc hai cải tiến có ích → Sếp duyệt visual/motion → owner triển khai trong B riêng → QA retest. Hiện chỉ là nghiên cứu, chưa có Designer độc lập nhận việc hay thiết kế mới được phê duyệt.
