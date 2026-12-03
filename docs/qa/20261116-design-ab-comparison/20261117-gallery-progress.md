# Chứng cứ so sánh A/B — tiến độ 2026-11-17

**Đủ10cặp/20ảnh A/B đã tự chụp và mở kiểm desktop/mobile. Không phải nghiệm thu visual cuối hoặc chứng minh toàn bộ section dài.** QA03, cùng page2/context độc lập, file://; normal-motion, Fast4G,1440×1000 thực đo. Không thêm browser/page/server.

Hash trước lượt capture: A566FD66CDCE1235BC9523B98D0DD09CFE8DAFF07964AB3E5763BAB75E7A3FC9E; BVID82039B7E0FED6CEC3C376506CD524C854138F1D27AA7A6BE437F13F4B3242B1. Hash cuối capture A/VI/EN/BJS đã tự tính và khớp trước lượt, không đổi. Browser aggregate inventory67processes/WS8904.82MiB/Private6279.01MiB, so mẫu58/8426.54/6050.97 trước đó tăng9process/~478MiBWS; tổng nhiều phiên, chưa xác định instance chịu tăng, không suy leak. Chỉ reuse page2, không tạo thêm page.

| Viewport | Section | A evidence | B evidence | Phương pháp / actual |
|---|---|---|---|---|
|1440×1000|Hero|a-desktop-hero.png|b-desktop-hero.png|fonts.ready, settle A2200ms/B1200ms;0active mẫu;khôngoverflow|
|1440×1000|Skills|a-desktop-skills.png|b-desktop-skills.png|scrollIntoView;A1400ms/B650ms;heading146.03125/137.140625;A GSAPactive0/Banimations0|
|1440×1000|Projects|a-desktop-projects.png|b-desktop-projects.png|scrollIntoView;A1400ms/B700ms;heading146.140625/136.796875;3images loaded cả2;0active mẫu|
|1440×1000|Experience|a-desktop-experience.png|b-desktop-experience.png|scrollIntoView;A1400ms/B650ms;heading146.25/136.5625;0active mẫu|
|1440×1000|Contact|a-desktop-contact.png|b-desktop-contact.png|scrollIntoView;A1400ms/B650ms;heading612.0625/695.765625;0active mẫu;khôngoverflow|
|375×812|Hero|a-mobile-hero.png|b-mobile-hero.png|fonts.ready;A2200ms/B1200ms;0active mẫu;khôngoverflow|
|375×812|Skills|a-mobile-skills.png|b-mobile-skills.png|scrollIntoView;A1400ms/B650ms;heading114.625/112.53125;0active mẫu|
|375×812|Projects|a-mobile-projects.png|b-mobile-projects.png|scrollIntoView;A1400ms/B700ms;heading114.140625/113.046875;3ảnh loaded cả2;0active mẫu|
|375×812|Experience|a-mobile-experience.png|b-mobile-experience.png|scrollIntoView;A1400ms/B650ms;heading114.328125/112.828125;0active mẫu|
|375×812|Contact|a-mobile-contact.png|b-mobile-contact.png|scrollIntoView;A1400ms/B650ms;heading373.78125/356.296875;0active mẫu;khôngoverflow|

Đã dùng Read mở cả20ảnh desktop/mobile, không lấy ảnhowner. Screenshot viewport chỉ ghi phần nhìn thấy, không đại diện toànsection dài. A GSAPactive kiểm bằng globalTimeline; B kiểm document.getAnimations; không gọi hai motion tương đương.

## Quan sát so sánh desktop

- Hero giữ cùng cấu trúc trái prose/giữa portrait/phải aside. Bcopy mới dài hơn,CTA thấp hơn vàaside đổi sang productperspective; không yêu cầu pixel-height parity theo quyết định hiện hành. Không thấy text/portrait overlap cản đọc trong2ảnh.
- Bskills có3cột ngắn vàtools/credentials ngay bên dưới; A cókhốirole lớn rồicác nhóm chi tiết dài hơn, nhiều lặp thông tin trongviewport. B dễ quét nhanh hơn trongmẫu; A heading/visual lớn hơn. Đây là nhận xét bố cục,không kết luận nội dung A sai.
- Aprojects cókhung/ornament vàlayout xen kẽ; B đều logo trái/copy phải. BSkillToBand nằm nền sáng giúp logo chữ xanh đậm nổi rõ hơn A nền đỏ–đen. Không cóảnhproduct thực ởcả2,không gọi logo làscreenshot.
- Aexperience cósummarytimeline ởtrái cộng entries phảivàheading hẹp xuống nhiều dòng; B mộtlist ngày/vai trò thống nhất,íttrùnglặp hơn. Cần mobile đốichiếu trước kết luận toànthiết kế.
- Bcontact cóemailCTA đỏ riêng, A chỉlinkemail. Cả2 hiển thịcontact; chưaactivateemail/external.

## Quan sát mobile

5cặp ởviewport375×812 đã mở kiểm. Hero giữportrait phía trên text; BcopyPM-origin dài hơn, CTA ngoài viewport đầu là quyết định bảo toàn bố cục, không tự coi làbug. Bskills bỏkhốirole lặp, nhìn thấy nhóm capability sớm hơn. Bprojects cho tênCosu trướclogo vàlabelProblem rõ; Alogo đi trước tên vàornament nhiều hơn. Bexperience heading1dòng vàentryKazuo xuất hiện trongviewport đầu; Aheading4dòng/prose+summarytimeline, entrychi tiết ởdưới. Bcontact emailCTA nổi hơn; cả2emailwrap ổn, không cắt ngang trongảnh. Những khác biệt này làtrade-off visual/hierarchy, không tự sửaA hoặc kết luậnSếp đãduyệtB.

ƯuBtrongmẫu: hierarchy gọn,ítlặp,tương phảnlogo tốt. NhượcB: projectsítornament,headingnhỏhơnA; không cóproductevidence mới. Không tự chọn thay Sếp hoặc coi source/fivepairs là fullacceptance.
