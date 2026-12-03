# QA kỹ thuật nguồn B VI/EN — 2026-11-17

Status: **DONE_WITH_CONCERNS source-only; runtime BLOCKED, không nghiệm thu browser**. Reviewer duong-portfolio-03. Editorial/full factual parity do reviewer61 phụ trách, không làm trùng. Không sửa feature, chạy browser probe/server/restart/jobs/watchers.

## Hash trước/sau kiểm nguồn

Python -I tự tính raw-byte SHA256 đầu/cuối đều khớp frozen dispatch:
- VI `AD3C450389C4739508BEE22E24EE1B42008C42C3C9762EC9BEBFA70AA565AF17`
- EN `AA35A36E3F5E2B7E5CC281C8A9A970C956F077C670DEE036032B8CEE76A93AE0`
- JS `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`

Đọc current feature/result; đọc toàn bộ hai HTML322 dòng/bản, đối chiếu JS71 dòng đã đọc (hash không đổi). Snapshot7535… và mọi ảnh/số đo owner cũ là lịch sử. Không scope nghiệm thu câu chưa implement ngoài cặp này.

## Finding xác nhận — ưu tiên vừa

**Skip link khó đọc khi dùng bàn phím vì chữ trắng trên nền gần trắng**, cả `docs/wireframes/portfolio-home-b.html:29` và `docs/wireframes/portfolio-home-b-en.html:29`.

Exact CSS: `.skip-link { ... background: var(--ink); color: white; ... }`; root `--ink:#f5f0e9` ở :13. Khi focus :30 đưa link về top8px; foreground #ffffff/background #f5f0e9 có contrast tính theo relative luminance **1.134:1**, thấp hơn4.5:1 cho chữ15px normal. Không có override màu riêng cho skip link ở phần CSS còn lại; focus-visible outline không sửa màu chữ. Điều này làm nhãn hành động bỏ qua navigation khó đọc với keyboard/low vision.

Đề nghị original owner đổi scoped foreground sang `var(--paper)` trên cùng nền hoặc cặp màu đủ tương phản và đồng bộ VI/EN. Ưu:1 thuộc tính nhỏ, không đổi layout/interaction. Nhược: vẫn phải retest focus trên browser, static ratio không chứng minh thứ tự focus/landing hoạt động. QA không sửa code và không claim đã Tab thực tế.

## 10 nhóm check tĩnh, kết quả thực tế

| # | Check | Kết quả |
|---|---|---|
| 1 | Snapshot consistency | Hash đầu/cuối khớp cả3file |
| 2 | IDs/fragments | 6IDs duy nhất/page;0duplicate;26anchor total (13/page);0broken local destinations sau resolve relative file+fragment |
| 3 | Own CTA | VI :206 own `portfolio-home-b.html#du-an`; EN :206 own `portfolio-home-b-en.html#du-an`; mỗi trang đúng1#du-an, không base |
| 4 | Native language control | :170–172 B↔B-EN; hreflang/lang/aria-label rõ; đúng1aria-current page/trang, không sang A; không JS dependency |
| 5 | Local resources | 4/4 local src tồn tại/page: BJS, portrait,Cosu,transparent SB;8references tổng. Không đồng nghĩa HTTP load/image readable |
| 6 | Image/decorative semantics | 3images/page đều alt,width,height;2decorative SVG/page aria-hidden true/focusable false; hero1h1 và4h2 cho lower sections; main/nav/header/footer có, timeline ol,project article+figure+dl |
| 7 | Focus/accessibility hooks | :18 focus-visible outline,:30 visible skip rule, native anchors, navigation labels; finding tương phản skip ở trên. :33/:45/:48/:68 có min-height44 cho controls chính; email phụ :140 không explicit44 (chưa đo runtime, không kết luận vi phạm size) |
| 8 | VI/EN structure/CSS | Start-tag sequence equal; CSS byte raw không equal vì CRLF/LF, unified diff không có nội dung khác; normalize newline thì CSS equal. Không report false-positive style parity defect |
| 9 | Motion stop/reduce | BJS :29–38 disconnect observer,cancel animations/rAF,remove scroll/resize,remove progress; :40–42 stop trước start và skip reduce/missing WAAPI/IO; :68 preference-change listener. CSS transitions chỉ no-preference. Chưa kiểm giảm chuyển động thực tế |
|10| Default-visible/fallback/syntax | Nội dung không CSS hidden-by-default; BJS animate reveal opacity.35→1 hữu hạn480ms,orbit1100ms; :11–14 finish cancel trả underlying default; timeline fallback scaleY default1 (:129). Không click interception/preventDefault/scroll API trong JS. `node --check docs/wireframes/portfolio-motion-b.js` exit0. External Google Fonts display=swap với fallback families; runtime failed-font/JS vẫn chưa test |

Đọc/source flow chưa thấy bug cleanup xác nhận. Không suy listener preference-change cấp document là leak (script sống cùng trang). Không nói unsupported browser được test; chỉ source guard có. Không chốt nguyên nhân CTA historical landing -1247; own href đúng không đủ landing PASS.

## Runtime blocked — acceptance gaps

Hai prerequisites theo điều phối: Chrome DevTools profile lock và server8771 bị system dừng vì low RAM. Không probe mới trong lượt source này; không dùng headless/owner page9. **0live interactions,0viewport measurements,0screenshots,0network/console collection.**

Cần chạy thật cảVI/EN desktop1440×1000/mobile375×812 khi kết nối/server được khôi phục có thẩm quyền:
- B↔B-EN clicks và keyboard active language/focus.
- CTA click/Enter từ fresh top sau fonts/images settle; own path/hash lẫn heading/project visible; delayed position,deep-link reload,Back/Forward.
- Copy/aside reflow/overlap,portrait/logo loaded/readable,overflow và hero layout preservation (không exact-height parity sau dịch/copy mới).
- Normal motion midflight+settled,reduced preference change,timeline nhiều vị trí; no-JS/script failure/font failure content visible.
- Skip link keyboard/landing và contrast sau fix,full focus/anchors/hover; không gửi mail/external mutation.
- Console/network, paired screenshots tự chụp/mở kiểm. Không lấy ảnh lịch sử/số đo owner làm current proof.

Đếm actual:2HTML full read,1JS source reviewed từ context hash-identical;10nhóm static checks;1node syntax command PASS;1finding CSS contrast confirmed (hai trang cùng lỗi);0browser probe/tương tác/ảnh lượt này. Python đầu báo CSS unequal đã xác minh chỉ newline, không hidden test failure. Không report ATS/editorial verdict. Báo điều phối route sửa original owner rồi retest source hashes mới; content QA/acceptance chưa đóng.
