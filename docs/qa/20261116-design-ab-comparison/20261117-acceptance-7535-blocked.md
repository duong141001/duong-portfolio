# Nghiệm thu độc lập B7535 — BLOCKED

Ngày2026-11-17. Reviewer duong-portfolio-03. Thực hiện yêu cầu trực tiếp của Sếp được điều phối chuyển tiếp: “chjo QA nghiệm thu đi”. Chỉ snapshot frozen có PM-origin hero và CTA explicit B; aside draft/facts Product Thinking/AWS mới chưa implement không thuộc acceptance này.

## Hash tự kiểm trước/sau

Hai lần Get-FileHash thành công và không đổi:
- B HTML `7535F1414DF46AC5F8F5D8611699D023D82C806665120534FE9F1C1D001D0CF4`
- B JS `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`

Current feature/result PM-origin đã đọc ở lượt cập nhật trước. Không lấy owner measurements/PASS thay kiểm chứng độc lập.

## Resource policy và prerequisite

Inventory trước automation:59 process chrome/msedge aggregate, WorkingSet6705.12MiB, PrivateMemory4549.2MiB. Không suy instance ownership hay memory leak từ số tổng; không quy chênh lệch với sample cũ cho QA (QA chưa tạo thành công page/browser). Không đóng/kill hoặc claim RAM released.

Đúng một read-only `list_pages` probe được điều phối cho phép theo yêu cầu mới. Kết quả:

> The browser is already running for C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile. Use --isolated to run multiple browser instances.
> Cause: The browser is already running for C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile. Use a different userDataDir or stop the running browser first.

Không có page list nên không xác định/reuse QA-owned context được; không đụng owner page9. Dừng ngay, không new_page/retry/restart/config/profile attach/kill/headless/watchers. Không restart server8771/đụng8769. Bridge lỗi trước route load nên không nói server hỏng.

## Prerequisite bổ sung — server unavailable

Sau probe trên, điều phối viên thông báo system đã dừng server8771 job `bi3jy3q8i` vì critically low RAM. Đây là thông tin từ điều phối, QA không probe HTTP lại; không quy thành lỗi code/server. Hiện có hai blocker: bridge profile lock và local server unavailable. Không tự restart; chỉ mở lại khi có yêu cầu mới của Sếp. Snapshot7535… vẫn frozen theo điều phối.

## Kết quả acceptance

**BLOCKED, chưa nghiệm thu.** Đếm riêng lượt này:1 resource sample,2 hash checks trước/sau,1 failed bridge inventory/probe;0 live pages loaded,0 control/keyboard/scroll interactions,0 viewport measurements,0 screenshots.

| Checklist | Expected | Actual |
|---|---|---|
| Desktop1440×1000/mobile375×812 | Đo viewport thực | BLOCKED |
| CTA click+Enter | Path B#du-an và heading/project B trong viewport sau fonts/images/motion | BLOCKED,0 click/keys |
| Delayed shift/deep-link reload | Landing đúng sau settle, không chỉ URL | BLOCKED |
| PM-origin copy/reflow/overlap | Đúng source và readable, không che nội dung | BLOCKED runtime; chưa kết luận PASS |
| Hero layout | Giữ rules/layers/order; chấp nhận text reflow, không ép exact A height | BLOCKED |
| Normal/reduced/fallback | Motion hữu hạn, midflight/settled/content visible và no-JS/font failure | BLOCKED |
| Timeline multi-scroll | Progress đúng ở nhiều vị trí | BLOCKED |
| Keyboard/hover/focus/anchors | Thao tác thật và focus visible | BLOCKED |
| Console/network và 10cặp20ảnh | Thu bằng chứng independent, mở kiểm ảnh | BLOCKED,0ảnh |

Không xác nhận cause CTA cũ và không đánh FAIL feature chỉ vì không vào được browser. Không dùng owner target top=-1247 làm reproduction độc lập. Content audit/repair vẫn mở; không acceptance/clear.

## Cần gì từ Sếp để tiếp tục

Cần Sếp hoặc người quản lý kết nối **xác định phiên đang giữ automation profile** và cung cấp kết nối Chrome DevTools khả dụng cho QA với context riêng trong browser được phép. Nếu giải pháp cần thay cấu hình hoặc dừng phiên giữ profile, phải xác minh ownership và xin phê duyệt riêng trước; QA chưa có quyền tự thực hiện. Không cần sửa source để giải quyết lỗi prerequisite này. Sau khi kết nối thực sự thay đổi, QA inventory lại, kiểm hash frozen và thực hiện checklist; không probe lặp vô thời hạn.
