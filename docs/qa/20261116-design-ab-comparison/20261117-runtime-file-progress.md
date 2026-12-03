# QA runtime cục bộ — 2026-11-17

Reviewer: duong-portfolio-03 [9d3637]. **Đã kiểm được runtime một phần; chưa nghiệm thu toàn bộ.** Báo cáo này thay trạng thái browser lock/0 ảnh của các báo cáo lịch sử, không thay kết quả nguồn hoặc phê duyệt visual của Sếp.

## Môi trường và snapshot

Chrome DevTools đã kết nối sau khi điều phối xử lý lock theo phê duyệt riêng. QA chỉ tạo và dùng page2, isolatedContext `qa-runtime-final-9d3637`; không đụng page1 about:blank. Không restart server/browser, không sửa source/production.

Transport: `file:///D:/duong-portfolio-responsive/duong-portfolio/docs/wireframes/portfolio-home-b.html` và `portfolio-home-b-en.html`. Server8771 đã bị system dừng; không kiểm HTTP trong lượt này. Status200 của file resources trong DevTools không phải HTTP deployment acceptance.

Hash sau tương tác khớp handoff và hash kiểm đầu lượt (đầu lượt PowerShell table hiển thị rút gọn):
- VI `D82039B7E0FED6CEC3C376506CD524C854138F1D27AA7A6BE437F13F4B3242B1`
- EN `87A0B229E7B6166AAF1A65EA903FB4A506EF8BD5E78A0EAEA685ED6D42443842`
- JS `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`

## Ma trận hành động đã quan sát

Mọi hàng áp dụng snapshot trên. Desktop đo thực1440×1000; mobile emulation đo thực375×812, không phải thiết bị thật.

| Route / viewport | Hành động | Kỳ vọng | Thực tế / bằng chứng | Kết quả phạm vi |
|---|---|---|---|---|
| VI desktop | Click CTA từ navigation mới không hash | Own B#du-an, heading nhìn thấy, không trôi muộn | scrollY2085, headingTop136.796875 ngay và sau900ms; 3ảnh loaded | PASS local |
| VI desktop | Focus CTA + Enter (lượt trước compaction) | Như trên | scrollY2085, headingTop136.796875 | PASS local |
| VI desktop | Reload tại #du-an | Giữ heading visible | headingTop136.796875, fonts loaded | PASS local |
| VI desktop | Back rồi Forward | Back top không hash; Forward về dự án | Back scrollY0/hash rỗng; Forward scrollY2085/headingTop136.796875 | PASS local |
| VI desktop → EN desktop | Native EN click | Chỉ sang B-EN, lang en | Đúng B-EN, lang en; ảnh hero tự chụp/mở kiểm | PASS local |
| EN desktop | Focus CTA + Enter | Own EN#du-an, heading visible | headingTop136.796875 ngay/sau900ms | PASS local |
| EN mobile | Focus CTA + Enter | Own EN#du-an, heading visible | scrollY3303, headingTop112.953125 ngay/sau900ms, không overflow | PASS local |
| EN mobile → VI mobile | Native VI click | Chỉ về B-VI | Đúng portfolio-home-b.html | PASS local |
| VI mobile | DOM click 4nav anchors và brand | Hash đúng, heading visible | Skills112.53125; Projects113.046875; Experience112.828125; Contact356.296875; brand h1 418.5625px | PASS local; DOM activation, không tính pointer/keyboard traversal |
| VI mobile | Tab đầu tiên | Focus skip link rõ | text Đi đến nội dung, rect16/8/144.64/46.25; ink rgb9,8,8 trên rgb245,240,233, outline3px | PASS local |
| VI mobile | Enter skip link | Tới main | #noi-dung, mainTop24.171875; active BODY. Chưa kiểm Tab kế tiếp có bỏ qua header đúng hay không | PARTIAL |
| VI mobile | DOM click CTA | Own B#du-an, heading visible | headingTop113.046875 sau900ms;3ảnh loaded;0figcaption | PASS local; không phải pointer click |
| VI mobile normal | Scroll 3vị trí timeline | Progress tăng và reveals hoạt động | scrollY0→5117→6579; progress0→0.388362→1; animations0→2→4 | PASS mẫu progress; chưa chứng minh đầy đủ keyframes midflight |
| VI mobile | Đổi normal → reduce | Huỷ animation, xoá inline progress, content vẫn hiện | reduced=true;0animations;progress rỗng;0 sampled elements opacity0 | PASS mẫu cleanup; chưa lấy ngay midflight |

## Ảnh tự chụp và đã mở kiểm

1. `vi-desktop-cta.png`: heading dự án rõ; logo Cosu và phần đầu SkillToBand hiện; copy Cosu đúng; không thấy cắt ngang.
2. `en-desktop-hero.png`: header/portrait/foreground/aside đọc được, không thấy chồng lên nhau; CTA hiện cuối hero.
3. `en-mobile-full.png`: ảnh toàn trang375×7672; cấu trúc đủ, nhưng logo lazy chưa tải lúc capture nên ô ảnh trống. **Không dùng ảnh này làm bằng chứng logo lỗi hay loaded PASS.** Tỷ lệ hiển thị nhỏ, không thay kiểm đọc từng section.
4. `en-mobile-projects.png`: chụp sau scroll; logo Cosu đã hiện, heading/copy đọc được, không clipping ngang.
5. `vi-mobile-skip-focus.png`: skip link rõ và outline thấy được.
6. `vi-mobile-hero.png`: portrait phía trên prose, tên/role đọc được, không clipping ngang; prose tiếp tục bên dưới viewport như thiết kế đã chọn.

6ảnh đã tự chụp và mở kiểm, **không phải bộ10cặp A/B20ảnh**. Ảnh fullpage không đủ chứng minh các mục lazy/reveal đã settle.

## Logs và sự cố công cụ

- Console errors/warnings preserved tối đa3navigation cuối: không có. Không suy toàn bộ mọi navigation đều không lỗi.
- Network navigation VI mobile cuối:24requests, tất cả status200 trong DevTools gồm file HTML/JS/3ảnh và Google fonts. Chỉ fonts là HTTPS; không suy HTTP server đã nghiệm thu.
- Một click dùng uid cũ sau reload bị tool từ chối trước hành động; refresh snapshot rồi click EN thành công. Không tính đây là lỗi sản phẩm.
- Lượt đầu trước compaction chờ toàn bộ lazy image decode bị treo; đã dừng task riêng. Sau đó chỉ lấy mẫu giới hạn thời gian. First CTA anomaly scrollY0 không tái hiện sau navigation sạch và cache ảnh; có khả năng bị ảnh hưởng bởi async scrollTo cũ, **chưa đủ căn cứ kết luận bug hoặc root cause**.

## Còn thiếu — không PASS toàn bộ

- CTA pointer click/Enter/deeplink/BackForward đầy đủ cả4language×viewport; hiện chỉ VI desktop có reload/BackForward.
- Skip-link next Tab/traversal, focus tất cả controls ở cả2viewport/ngôn ngữ; chưa mở mail/external để tránh tác động ngoài.
- EN nav anchors; desktop VI/EN toàn section, mobile VI/EN tất cả section ảnh đọc được ở tỷ lệ thực.
- Normal animation midflight keyframes/settle, reduce ngay khi animation đang chạy, no-JS/font-failure fallback; không sửa feature để kiểm.
- Bộ ảnh so sánh A/B10cặp20ảnh chưa thực hiện. Chưa có quyết định A/B tốt hơn hoặc phê duyệt visual.
- HTTP/deployment/server availability chưa kiểm hiện tại. Không tự restart server.

## Bổ sung sau báo tiến độ

- VI mobile normal: cuộn tới skills rồi lấy mẫu sau100ms thấy2animation `.skill`, currentTime90.116ms/duration480ms; keyframes opacity0.35→1, translateY14→0. Lấy mẫu tiếp sau thao tác bàn phím thấy0animation và không skill opacity0. Đây là bằng chứng midflight hữu hạn và settle, không phải chỉ đọc source; chưa đổi reduce đúng khi đang midflight.
- VI mobile keyboard: Tab→skip, Enter→#noi-dung, Tab kế tiếp focus đúng CTA (bỏ qua header), Enter→own B#du-an, headingTop113.046875. Bổ sung đầy đủ chức năng skip trong mẫu này.
- VI mobile reload tại #du-an giữ headingTop113.046875; Back về #noi-dung/mainTop24.171875; Forward về #du-an/headingTop113.046875. Đây là history từ skip tới CTA, không phải Back về URL không hash.
- EN mobile: navigation trực tiếp deep-link #du-an giữ headingTop112.953125 ngay/sau900ms. DOM activation5nav/brand: headingTop Skills112.53125, Projects112.953125, Experience112.734375, Contact329.453125, brand418.5625; hash đúng và không overflow ở5mẫu. Không tính DOM activation thành physical click.

- EN mobile: DevTools click CTA từ fresh route đúng own EN#du-an/headingTop112.953125 ngay và sau900ms; reload giữ112.953125; Back về nohash/scrollY507 (vị trí tool cuộn CTA để click, không phải đầu trang); Forward headingTop112.953125. Không gọi mobile emulation là chạm thiết bị thật.

- EN desktop: DOM activation5nav/brand có headingTop Skills137.140625, Projects136.796875, Experience136.5625, Contact695.265625, brand330.5625; tất cả hash đúng và không overflow. DevTools click CTA từ #dau-trang tới own EN#du-an/headingTop136.796875 ổn900ms. Reload headingTop163.796875 (vẫn visible); Back về #dau-trang/h1Top330.5625; Forward #du-an/headingTop163.796875. Chênh27px được ghi thực tế, không suy font/lazy root cause hoặc yêu cầu pixel-identical restoration.

- EN desktop capability fallback: initScript chỉ ở navigation QA làm `Element.prototype.animate` undefined, không sửa file. DOM CTA vẫn tới heading136.796875;0sampled opacity0; progress rỗng;khôngoverflow. Navigation kế tiếp không initScript đã xác nhận animate trở lại function. Đây là **unsupported Web Animations fallback**, không gọi no-JS hoặc failed-script test.

- Thử no-script/font-block bằng CSP qua initScript **không thành công**: lần đầu documentElement chưa tồn tại gây TypeError của QA injection; lần2policy ngoài head bị Chrome bỏ qua, script/fonts vẫn chạy. Không tính hai lượt này là no-JS/font-failure PASS hoặc bug sản phẩm. Đã navigation sạch không initScript để bỏ injection. Cần cơ chế chặn script/font đáng tin cậy; chưa thay config/source hoặc dùng tool browser thứ hai.

- Lượt CSP sửa đúng head đã **chặn thành công** B motion script và fonts: Console xác nhận script-src/font-src blocked,0loadedFonts, progress rỗng,0sampled hidden, CTA DOM activation headingTop137.21875, khôngoverflow ENdesktop. Đây là external-script + web-font failure simulation, không phải JavaScript engine disabled. `en-desktop-script-font-blocked.png` đã chụp và mở kiểm: body/copy/logo hiện; fallback heading nặng và sít hơn font chuẩn, không lấy làm visual parity PASS. Hai injection lỗi trước vẫn giữ lịch sử, không tính PASS.

- VI mobile direct navigation #du-an: heading113.046875 ngay/sau900ms; sau navigation sạch fresh nohash, DevTools click CTA cũng113.046875 ngay/sau900ms, own Bpath. CSP=false/fontsloaded chứng minh đã bỏ injection khi trở lại normal. Như vậy4language×viewport đều đã có DevTools CTAclick và nativeEnter samples; direct-deeplink entry chưa đủ cả4 (reload không đánh đồng navigation trực tiếp).

- Direct deep-link desktop VI và EN đã kiểm navigation riêng: cả2headingTop136.796875 ngay/sau900ms. Cùng mobile samples phía trên, direct-deeplink4matrix đã có chứng cứ local.

- EN desktop native keyboard: fresh navigation Tab focus Skip to content rect16/8/143.19/46.25, outline3px; Enter#noi-dung rồi TabfocusCTA, mainTop24.171875; tiếp Tab lần lượt Send email→visible email→LinkedIn→GitHub, mỗi control outline3px. Không activate external/mail. Header traversal và cùng chuỗi ở3matrix khác chưa hoàn tất.

Các mục còn thiếu phía trên cần đọc cùng bổ sung này: VI mobile Enter/skip-nextTab/reload/history và normal midflight sample đã có thêm chứng cứ. Chưa có đủ4matrix pointerclick/deeplink/history, fullkeyboard và fallback/A/B gallery.

## Gallery và số đếm cập nhật

Đã hoàn tất10cặp/20ảnhA/B tự chụp và mởkiểm sau các lượt runtime bên trên; xem `20261117-gallery-progress.md`. Tổng27ảnh đã chụp/mở trong phiênruntime:6ảnhbanđầu+1ảnhfallback+20ảnhgallery. TrongđófullpageENlazyblank không làlogoPASS. Hash cuốiA/VI/EN/JS khớpđầu gallery. Những dòng thiếu20ảnh trướcđó làtrạng thái tại thờiđiểmviết, đãđược hoàn thành, không cònpending. Fullkeyboard4matrix vàreduce-midflight vẫnchưađủ; HTTPuntested. External-script/fontfailure chỉsampleENdesktop, không gọi engine-noJS/fullfallback4matrix.

Không finding mới được xác nhận trong phạm vi trên. Task vẫn mở; không clear/commit/deploy.
