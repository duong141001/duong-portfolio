# Retest nguồn kỹ thuật VI/EN B — skip-link repair

Ngày2026-11-17. QA duong-portfolio-03. **Finding contrast FIXED ở nguồn. Runtime vẫn BLOCKED; không keyboard/landing/browser acceptance.** Editorial6copyedits do reviewer61 retest riêng.

## Snapshot tự tính đầu/cuối

Cả hai lượt Python -I raw-byte SHA256 khớp dispatch và không đổi:
- VI `55C00EDA0AF9C55A433F5404528CF510A920B6C1F8348CF192D06BEB74BE7676`
- EN `662A1DC415BAE6CE1E2995A90D37D1FFA87BD1773C5371B38E9193F6B674543B`
- JS `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895` unchanged.

## Retest finding

HTMLParser/regex đọc source cả hai bản xác nhận `.skip-link` dùng `background:var(--ink); color:var(--paper)`, root ink#f5f0e9/paper#090808. Tính độc lập relative luminance sRGB cho cặp màu này: **17.643551448793833:1** (làm tròn17.64:1), vượt4.5:1. Finding trắng-trên-gần-trắng ở `:29` trước đó đã **FIXED (source)**. Quy tắc focus đưa link về top8px vẫn có từ snapshot trước; chưa Tab/Enter, không claim thực tế focus/skip landing PASS.

## 8 nhóm source regression retest

1. Hash3file đầu/cuối:khớp,stable.
2. Contrast2skip links:17.64:1 theo giá trị CSS root,sourceFIXED.
3. IDs:6/page,0duplicate.
4. Anchors:13/page,26total;0missing local file/fragment sau resolve.
5. Own CTA:VI own `portfolio-home-b.html#du-an`, EN own `portfolio-home-b-en.html#du-an`; unique target tồn tại. Không URL-only acceptance.
6. B language pair:4language links đúng BVI/BEN,lang/hreflang/label/active current đúng source.
7. Resources/images:4local src/page tồn tại,3images/page cóalt+width+height. File existence không load/readability proof.
8. Shared source hygiene:CSS VI/EN equal sau normalize newline,element-tag sequence equal;BJS hashunchanged,`node --check` exit0. Không mới motion/cleanup claim vượt source review trước.

Không phát hiện regression kỹ thuật mới trong phạm vi8nhóm trên. Không thực hiện full editorial review hoặc chứng minh toàn bộ prose không đổi; reviewer61 chịu copy retest. Không dùng source tests thay rendered accessibility/responsive/motion test.

## Blocked runtime, đếm và bước tiếp

Lượt này0browser probes,0process/server/configchanges,0live interactions,0viewport readings,0screenshots. Hai prerequisite vẫn theo điều phối:server8771 bị system dừng do lowRAM vàDevTools profilelock. Không tự restart/kill/attach/headless/watchers.

Còn cần browser thật cảVIEN desktop1440/mobile375:language switches,CTA click+Enter đúng path/hash lẫn heading/project visible sau settle/delayed shifts/deeplink/BackForward,hero/aside reflow vàoverlap,keyboard skip vàfocus,normal/reduced/fallback/midflight/timeline multi-scroll,console/network vàảnh. Không ownerPASS thay độc lập. A/B gallery chưa hoàn tất. Context/contentQA/acceptance giữ mở; không clear/commit/deploy.
