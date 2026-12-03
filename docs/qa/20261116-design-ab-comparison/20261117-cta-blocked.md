# Independent CTA QA — 2026-11-17

**Status BLOCKED, không acceptance.** Snapshot CTA explicit B, UI đỏ–đen/motion B riêng. Reviewer `duong-portfolio-03 [9d3637]`.

Đã đọc current result/feature B. Owner báo URL B#du-an nhưng target top=-1247.234375; đây là dấu hiệu cần tái hiện, không phải reproduction độc lập của QA. Không kết luận cause là lazy images/font/scroll anchoring và không dùng URL-only làm PASS.

## Hash trước/sau

Hai lượt Get-FileHash thành công, khớp dispatch và không đổi:
- HTML `C65938034BF9E3B00A49707062E256E591D293C2A971F41E1A825585F2F2C7F8`
- JS `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`

## Resource inventory và một bridge probe

Đo trước automation bằng Get-Process chrome,msedge:
- Tổng process browser nhìn thấy:56.
- Tổng WorkingSet:6398.82MiB; PrivateMemory:4423.46MiB.
- Đây là tổng aggregate, không phải số browser instances/task và chưa xác minh ownership. Một sample không chứng minh leak/tăng trưởng. Không tuyên bố giải phóng RAM.

Lịch sử phiên QA: chưa từng tạo thành công page/context cho task này, nên không có QA-owned page đã biết để reuse. Owner page9/design-b-cta-check được đánh dấu không thuộc QA, không đụng vào.

Một lần read-only `mcp__chrome-devtools__list_pages` để inventory connection/pages đồng thời là prerequisite probe được dispatch cho phép. Tool thất bại trước khi trả page list:

> The browser is already running for C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile. Use --isolated to run multiple browser instances.
> Cause: The browser is already running for C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile. Use a different userDataDir or stop the running browser first.

Không xác định được page inventory/instance ownership hoặc connection sống qua bridge; không gọi new_page sau lỗi, không launch process mới, không attach real profile, không retry/restart/config/headless/watchers. Không đóng/kill tài nguyên nào; không chạm server8771/8769. Số process không dùng làm căn cứ dừng browser phiên khác.

## Ma trận acceptance pending

Route yêu cầu `http://127.0.0.1:8771/docs/wireframes/portfolio-home-b.html`.

| Kiểm tra | Expected | Actual |
|---|---|---|
| Desktop1440×1000/mobile375×812 | Đo innerWidth/innerHeight thực | BLOCKED,0 readings |
| Fresh top/fonts.ready/images settled | Xác minh assets/layout ổn định trước click | BLOCKED |
| CTA click desktop/mobile | Path B#du-an, heading/project B thực sự trong viewport | BLOCKED,0 clicks |
| CTA keyboard Enter | Focus đúng CTA, Enter tới B project visible | BLOCKED,0 keys |
| Delayed landing/scroll anchoring | Sample target rect và scrollY sau click theo thời gian, không trôi khỏi viewport | BLOCKED |
| Reload deep link B#du-an | Đúng section sau fonts/images settle | BLOCKED |
| Hero geometry so A | Layout giữ nguyên như scope | BLOCKED |
| Normal/reduced/fallback/midflight/timeline | Kiểm runtime phạm vi UI/motion đang mở | BLOCKED |
| Screenshot/console/network | Chứng cứ độc lập persist | BLOCKED,0 ảnh/log runtime |

Đếm lượt này:1 resource-memory sample,2 lượt hash trước/sau,1 read-only bridge inventory/probe thất bại;0 new_page calls,0 browsers/pages tạo mới,0 live control/keyboard/scroll interactions,0 screenshots. Không PASS landing; không xác nhận hay phủ nhận lỗi owner thấy khi chưa tái hiện.

Giữ report cũ và content QA còn mở. Chỉ tiếp tục khi prerequisite thay đổi hoặc có chỉ thị mới; không clear/commit/deploy/sửa feature. Nghiên cứu animation riêng không ghép snapshot.
