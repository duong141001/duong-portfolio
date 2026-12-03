# Independent A/B comparison QA — local scoped evidence hoàn tất

## Native keyboard cuối — 4matrix đã kiểm thực

[Local scope final](20261117-local-scope-final.md) ghi44nativekeyactions:36Tab+4ShiftTab+4Enter,40focusreadings. Cleanloadtop từngVI/ENdesktop/mobile, Tabskip→brand→VI→EN→4nav→CTA,ShiftTabvềContact,Enterđúngown#lien-he;mọifocusvisible/outline3px. KhôngDOMsetfocus thayTab;hash3filetrước/saukhớp. NativeheaderTabgap trong các mục lịch sử bên dưới đãđóng. LocalPASSchỉcáchàngđãproven;HTTPuntested/visualapprovalpending,reducepausedcancellimitationgiữnguyên.

## Bổ sung focus / cancellation / fallback

[Local scope final](20261117-local-scope-final.md):52programmatic focus checks qua4matrix đều nhậnfocus/visible/outline3px;1paused-midflight cancellation;3fallbacksamples bổ sung, tổng4matrix external-script/fontblocking samples. Không gọi DOMfocus lànativeTab,không gọi pause-midflight làswitchngaykhitựchạy. NativeheaderTab4matrix vẫnthiếu;khôngfullkeyboardPASS. Hash cuốiD820/87A0/E25Ekhớp;HTTPuntested;khôngfindingmới.

## Gallery hiện tại — 10 cặp / 20 ảnh đã chụp và mở kiểm

Đủ Hero/Skills/Projects/Experience/Contact A/B ở1440×1000 và375×812 emulation, normal-motion. HashA566FD/BVID820/EN87A0/JSE25E cuối khớp đầu lượt. [Ma trận capture và nhận xét](20261117-gallery-progress.md); [trang liên kết ảnh](comparison.html). Ảnhviewport không chứng minh toànsection dài, không làphê duyệtvisual. Runtime bên dưới làtiến độ trước gallery; phần thiếu20ảnh đã được hoàn thành, các gapHTTP/fullkeyboard/reduce-midflight còn mở.

## Current runtime file:// — 2026-11-17

Bridge đã hoạt động; QA dùng page2/context riêng, không restart server. Snapshot D820/87A0/E25E giữ nguyên. Đã kiểm CTA landing thực VI desktop, EN desktop/mobile và VI mobile (một phần DOM activation), VI desktop reload/BackForward, B language switches, VI mobile nav/skip focus, timeline progress và reduced-motion cleanup mẫu. Đã tự chụp và mở kiểm6ảnh; không finding mới xác nhận trong phạm vi. [Ma trận hành động, chứng cứ và khoảng trống](20261117-runtime-file-progress.md). **Chưa nghiệm thu toàn bộ; chưa đủ20ảnh A/B; HTTP hiện chưa kiểm, không coi file status200 là HTTP acceptance.** Các trạng thái lock/0ảnh phía dưới là lịch sử trước tháo lock.

## Current Cosu/caption delta — D820 / 87A0

Hash đầu/cuối sourcecheck tự tính khớpVID82039B7…/EN87A0B229…/JSE25E…;9nhóm sourcechecks đạt phạm vi,không finding mới.0figcaptions/orphanCSS,Cosu exactapprovedcopy,26anchors/Bswitch/CTA/assets/IDs/syntax đúng nguồn.2routeHTTP200:server unavailable cũ là lịch sử. Tuy nhiên1list_pages probe vẫnprofilelock,đã dừng:0liveactions/0ảnh,CTAlanding vàmọi runtime acceptance BLOCKED. [Báo cáo current](20261117-cosu-caption-acceptance.md). Không coi sourcechecks/HTTP200 là nghiệm thu browser;older entries below historical.

## Current repaired VI/EN — source retest

Tự kiểm hash đầu/cuối VI `55C00EDA0AF9C55A433F5404528CF510A920B6C1F8348CF192D06BEB74BE7676`, EN `662A1DC415BAE6CE1E2995A90D37D1FFA87BD1773C5371B38E9193F6B674543B`, JS E25E…unchanged. Skip-link contrast **FIXED source**, tự tính17.64355:1.8nhóm regression nguồn không finding mới:IDs/26anchors/Bswitch/ownCTA/assets/imageattributes/CSS+tags/syntax. [Retest current](20261117-bilingual-technical-retest.md).0probe/live/ảnh;runtime vẫnBLOCKED,CTA landing vàkeyboard acceptance chưa proven. Báo cáo initial finding dưới đây được giữ lịch sử,không còn pendingsourcefix.

## Current frozen B VI/EN — independent technical source QA

Hash đầu/cuối tự kiểm khớp: VI `AD3C450389C4739508BEE22E24EE1B42008C42C3C9762EC9BEBFA70AA565AF17`, EN `AA35A36E3F5E2B7E5CC281C8A9A970C956F077C670DEE036032B8CEE76A93AE0`, JS `E25E4D7…`. 10nhóm static checks;26anchors total không missing local target,own CTA vàB↔B-EN đúng;8local src references tồn tại;CSS equal sau normalize xuống dòng;node syntax PASS. **1finding confirmed:** cả2HTML:29 skip link trắng trên nền#f5f0e9 contrast1.134:1, cần owner sửa scoped màu. [Báo cáo kỹ thuật current](20261117-bilingual-technical-source.md). Source-only DONE_WITH_CONCERNS, live vẫn BLOCKED vì profile lock/server unavailable;0live/0ảnh, không nghiệm thu. Editorial review riêng pane61. Các snapshot dưới là lịch sử.

## Prerequisite bổ sung: server8771 unavailable

Điều phối thông báo system dừng job `bi3jy3q8i` vì critically low RAM; QA không probe lại, không coi là lỗi code và không tự restart. Cả bridge lock lẫn server unavailable đang chặn QA. Chỉ mở lại server khi có yêu cầu mới của Sếp; source7535… giữ frozen.

## Nghiệm thu theo yêu cầu mới — B7535

Đã tự kiểm hash B7535… và JS E25E… trước/sau, khớp frozen snapshot. Inventory59 browser processes aggregate, WorkingSet6705.12MiB/Private4549.2MiB; không suy ownership/leak. Đúng1 list_pages read-only probe vẫn lỗi profile lock trước page list; đã dừng,0live/0ảnh. **Cần Sếp/người quản lý kết nối xác định phiên giữ profile và cung cấp bridge DevTools QA khả dụng; mọi thay config/dừng phiên khác cần ownership và phê duyệt riêng.** Không PASS URL-only hay lấy owner checks thay QA. [Báo cáo nghiệm thu BLOCKED hiện tại](20261117-acceptance-7535-blocked.md).

## Latest handoff — PM-origin hero copy

Đã đọc current result/feature ngày2026-11-17. Hash do owner/coordinator bàn giao (chưa tự tính lại trong lượt chờ này): HTML `7535F1414DF46AC5F8F5D8611699D023D82C806665120534FE9F1C1D001D0CF4`, JS `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`. Supersede C659…; CTA explicit B giữ nguyên. Copy hero mới nói PM intention từ đầu rồi actual Project Coordinator / Scrum Master; cần đối chiếu source và kiểm readability/overlap, CTA landing sau reflow khi prerequisite khả dụng. Owner báo hero tăng52.5px ở hai viewport: đây chưa là số đo độc lập, và exact height parity A không còn là acceptance criterion; vẫn cần giữ layout rules/layering/order theo quyết định mới. Không thêm probe/browser trong lượt này; 0 tương tác/ảnh mới. Bridge vẫn BLOCKED; tất cả mục runtime còn pending, content QA chưa accepted. Các mục dưới là lịch sử snapshot cũ.

## Current CTA snapshot — 2026-11-17

HTML B `C65938034BF9E3B00A49707062E256E591D293C2A971F41E1A825585F2F2C7F8`, JS `E25E4D7…` giữ nguyên trước/sau probe. Đã inventory process/RAM (56 process chrome/msedge aggregate; WorkingSet6398.82MiB, Private4423.46MiB; không chứng minh leak/ownership). Một read-only list_pages probe vẫn profile lock; không new_page/launch/retry. CTA landing chưa tái hiện, chưa PASS URL-only, chưa kết luận cause. 0 interactions/ảnh. [Báo cáo CTA current](20261117-cta-blocked.md). Các snapshot bên dưới là lịch sử.

## Current2026-11-17 — UI/motion B

B hiện là UI đỏ–đen + motion riêng, không phải grayscale/static. Hash B HTML `8741011E2A038CA3852F29D24E1489B95BCE85B3A10C63FA200FF843D93C7EEB`; JS `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`; A giữ `566FD66C…`. Hash trước/sau probe khớp. Một probe DevTools mới được điều phối cho phép vẫn lỗi profile lock; đã dừng. 0 live interactions, 0 viewport readings, 0 screenshots. Normal/reduced/fallback/midflight/timeline/geometry đều BLOCKED, không PASS. Chi tiết: [Báo cáo current UI/motion](20261117-ui-motion-blocked.md).

---

## Lịch sử2026-11-16 — SUPERSEDED

**Cập nhật điều phối:** Sếp yêu cầu giữ header/hero A trên B ở desktop/mobile. Snapshot B `04C9A620…` dưới đây đã superseded, không phải B current. Đã dừng tại điểm an toàn; chưa chụp được ảnh nào. Giữ báo cáo prerequisite cũ, chờ stable B hash mới. Không tiếp tục đánh giá snapshot cũ.

Ngày: 2026-11-16. Reviewer: `duong-portfolio-03 [9d3637]`.

## Trạng thái

**BLOCKED tại prerequisite Chrome DevTools. Không có kết luận A hay B tốt hơn; không nghiệm thu cấu trúc, visual, motion hoặc production.**

Đã đọc brief `docs/handoffs/20261116-design-b-comparison.md` và stable handoff `docs/handoffs/20261116-design-b-result.md`. Không sử dụng owner PASS hoặc số đo owner làm kiểm chứng của QA. A/B là phần bằng chứng nối tiếp revision đang hoạt động; content QA/repair trước đó vẫn mở, báo cáo cũ không sửa hoặc ghi đè.

## Snapshot tự xác minh

PowerShell Get-FileHash SHA256 trước và sau prerequisite attempt: hai lần đều thành công, giữ nguyên và khớp handoff.

| Nguồn | Hash trước = sau |
|---|---|
| A `docs/wireframes/portfolio-home.html` | `566FD66CDCE1235BC9523B98D0DD09CFE8DAFF07964AB3E5763BAB75E7A3FC9E` |
| B `docs/wireframes/portfolio-home-b.html` | `04C9A620CC2F98019426D54B86A408DA480CAACF7FA3C278D0F6D1E3C5015D42` |

Routes dự kiến:
- A: `http://127.0.0.1:8771/docs/wireframes/portfolio-home.html`
- B: `http://127.0.0.1:8771/docs/wireframes/portfolio-home-b.html`

Hash đúng chỉ xác minh snapshot file, không chứng minh nội dung đang được server phục vụ hoặc trình duyệt hiển thị đúng.

## Prerequisite thực tế

Một lần duy nhất gọi Chrome DevTools `new_page` với route A, `background=true`, `isolatedContext=independent-ab-9d3637`, timeout 20000ms.

Tool trả lỗi trước khi tạo trang:

> The browser is already running for C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile. Use --isolated to run multiple browser instances.
> Cause: The browser is already running for C:\Users\kudos\.cache\chrome-devtools-mcp\chrome-profile. Use a different userDataDir or stop the running browser first.

Không có page/context riêng được tạo thành công. Không chuyển sang tab tác giả, không restart browser/server/config, không chạm port8769, không gọi lại để polling, không dùng headless hay ảnh lịch sử thay live DevTools. Không mở mail hoặc gửi external.

## Ma trận 10 cặp section / 20 ảnh yêu cầu

Mỗi hàng là một cặp A/B. Expected: viewport thực đo bằng innerWidth/innerHeight, scroll settle A normal finite reveals và lazy images, B static grayscale, tự chụp rồi mở ảnh để kiểm clipping/visibility và so cấu trúc. Tất cả chưa thực hiện vì cùng prerequisite trên; không giả định ảnh hay số đo.

| Viewport yêu cầu | Section | A actual | B actual | Evidence ảnh |
|---|---|---|---|---|
| 1440×1000 | Hero | BLOCKED | BLOCKED | Chưa có |
| 1440×1000 | Skills | BLOCKED | BLOCKED | Chưa có |
| 1440×1000 | Projects | BLOCKED | BLOCKED | Chưa có |
| 1440×1000 | Experience | BLOCKED | BLOCKED | Chưa có |
| 1440×1000 | Contact | BLOCKED | BLOCKED | Chưa có |
| emulation 375×812 | Hero | BLOCKED | BLOCKED | Chưa có |
| emulation 375×812 | Skills | BLOCKED | BLOCKED | Chưa có |
| emulation 375×812 | Projects | BLOCKED | BLOCKED | Chưa có |
| emulation 375×812 | Experience | BLOCKED | BLOCKED | Chưa có |
| emulation 375×812 | Contact | BLOCKED | BLOCKED | Chưa có |

## Các kiểm tra hành động còn thiếu

| Kiểm tra/expected | Actual | Outcome |
|---|---|---|
| Đúng route/nội dung server8771 | Không load được trang QA | BLOCKED |
| Đo innerWidth/innerHeight đúng 1440×1000 và 375×812 | Không có runtime reading; resize chưa chạy | BLOCKED |
| Scroll toàn nội dung, A reveals/lazy load hoàn tất | Chưa chạy | BLOCKED |
| B static, không đánh đồng motion với A | Chưa tự xác minh runtime; chỉ là mô tả handoff | BLOCKED |
| CTA và các anchor tới đúng section | 0 click | BLOCKED |
| Keyboard skip link/focus/traversal | 0 keystroke | BLOCKED |
| Overflow, clipping, logo/portrait loaded/readable | Chưa đo/nhìn qua live page | BLOCKED |
| Console/network failures | Không thu thập được log | BLOCKED |
| Tự chụp/mở kiểm 20 screenshot | 0 ảnh | BLOCKED |

**Đếm thực tế phiên A/B:** 2 lần kiểm hash cặp file (trước/sau); 1 prerequisite DevTools attempt thất bại; **0 trang live mở thành công, 0 tương tác control/keyboard/scroll, 0 viewport readings, 0 screenshot**. Không cộng hàng pending thành tests PASS.

## So sánh và bước tiếp

`comparison.html` là trang trạng thái/ma trận thiếu chứng cứ, không phải gallery đã hoàn thành. Không có căn cứ độc lập từ ảnh để kết luận ưu/nhược điểm bố cục A/B. Theo handoff, B VI-only grayscale static, A là bản visual có motion; khi kiểm tiếp chỉ so cấu trúc và phải ghi rõ khác biệt motion, không gọi visual/motion parity.

Chờ điều phối viên xử lý prerequisite theo thẩm quyền, không tự dừng phiên giữ profile. Khi bridge sẵn sàng và có lệnh retest, kiểm lại hash trước/sau và thu đủ 10 cặp, mở kiểm ảnh, đo viewport thực, kiểm hành động và lỗi console/network. Ưu: giữ đúng chứng cứ độc lập và không ảnh hưởng phiên khác; nhược: chưa có ảnh để Sếp chọn cấu trúc. User structure approval vẫn pending; chưa có hardware touch, visual approval hoặc production integration. Content QA repair cũ không bị đóng bởi báo cáo này.
