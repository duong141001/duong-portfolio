# QA UI/motion B — 2026-11-17

Status: **BLOCKED**. Reviewer `duong-portfolio-03 [9d3637]`. Đây là snapshot UI đỏ–đen + motion B riêng, không phải grayscale/static lịch sử. Owner dừng sửa theo handoff; độc lập QA chưa nghiệm thu.

## Hash tự kiểm trước/sau probe

Hai lần Get-FileHash đều thành công, kết quả giữ nguyên và khớp dispatch:

| Nguồn | SHA256 trước = sau |
|---|---|
| A VI | `566FD66CDCE1235BC9523B98D0DD09CFE8DAFF07964AB3E5763BAB75E7A3FC9E` |
| B HTML | `8741011E2A038CA3852F29D24E1489B95BCE85B3A10C63FA200FF843D93C7EEB` |
| `portfolio-motion-b.js` | `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895` |

Đã đọc mục current2026-11-17 trong `docs/handoffs/20261116-design-b-result.md`, feature B và toàn bộ JS B 71 dòng. Chỉ xác nhận từ source rằng JS dùng native Web Animations, IntersectionObserver, matchMedia reduce và timeline progress theo scroll; không coi đọc mã là kiểm chứng animation hoạt động. Không tự nhận đã kiểm header/hero geometry, fallback hay visibility trên runtime. Không chỉnh feature docs hoặc A/B.

## Một prerequisite probe được điều phối cho phép

Lệnh DevTools `new_page` duy nhất cho snapshot hiện tại:
- URL `http://127.0.0.1:8771/docs/wireframes/portfolio-home-b.html`
- `isolatedContext=independent-ab-ui-20261117-9d3637`, background true, timeout20000ms.

Kết quả trước khi tạo page/context:

> The browser is already running for C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile. Use --isolated to run multiple browser instances.
> Cause: The browser is already running for C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile. Use a different userDataDir or stop the running browser first.

Đã dừng theo dispatch. Không retry, restart, đổi profile/config, headless substitute, polling/watchers hoặc đụng page owner. Không restart server8771 hoặc chạm8769. Không có kết luận server chết: probe lỗi profile trước khi QA có thể xác minh HTTP/runtime.

## Ma trận pending của snapshot hiện tại

| Phạm vi | Expected | Actual/outcome |
|---|---|---|
| Desktop1440×1000; mobile emulation375×812 | Đo innerWidth/innerHeight đúng | Không có runtime reading — BLOCKED |
| Hero ×2 viewports ×A/B | Header/hero geometry A được bảo toàn, fonts/layers/portrait settle | Chưa đo/chụp — BLOCKED |
| Skills ×2 viewports ×A/B | Ảnh cặp, text visible/không clipping | Chưa đo/chụp — BLOCKED |
| Projects ×2 viewports ×A/B | Logos lazy-load, SB wordmark readable, reveal settle | Chưa đo/chụp — BLOCKED |
| Experience ×2 viewports ×A/B | Timeline visible; B progress ở nhiều scroll positions | Chưa đo/chụp — BLOCKED |
| Contact ×2 viewports ×A/B | Ảnh cặp, không clipping | Chưa đo/chụp — BLOCKED |
| CTA/nav/skip/language | Native links và keyboard focus đúng; không gửi mail/external | 0 interactions — BLOCKED |
| Hover/focus | Hiệu ứng hữu hạn, focus nhìn thấy | Chưa test — BLOCKED |
| Normal motion | Reveal midflight rồi settled; orbit finite; không hide content | Chưa sample — BLOCKED |
| Reduced motion và đổi preference | Không active effects; content visible; timeline static | Chưa test — BLOCKED |
| JS không chạy/lỗi, font/CDN lỗi | Nội dung visible/fallback không phá layout; A và B dependency khác nhau | Chưa test — BLOCKED |
| Console/network | Log lỗi thực tế theo route | Không thu thập được — BLOCKED |
| Mở/kiểm screenshot | Đủ10 cặp20 ảnh tự chụp | 0 ảnh — BLOCKED |

**Đếm thực tế lượt này:** 2 lượt hash 3 file trước/sau; 1 prerequisite probe thất bại; 0 live page loads, 0 control/keyboard/scroll interactions, 0 viewport readings, 0 screenshots. Những hàng pending không được tính PASS. Không dùng số đo/owner checks thay independent QA.

## Trạng thái nối tiếp

A/B vẫn chờ chứng cứ browser; không kết luận bản nào tốt hơn, không visual/motion parity hoặc acceptance. B hiện là UI/motion trial VI-only, EN đi sang A theo handoff. Phiên bản04C9… và760AFF… chỉ lịch sử. Report cũ không xóa; `comparison.html` được cập nhật banner hiện tại và giữ lịch sử thiếu chứng cứ phía dưới. Content QA/repair trước vẫn mở. Không clear/context reset, commit/deploy hay production integration. Chờ điều phối viên xử lý prerequisite có thẩm quyền; không tự thử lại lock.
