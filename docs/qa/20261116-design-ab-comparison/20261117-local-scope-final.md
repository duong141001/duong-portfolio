# Local QA — kết quả bổ sung 2026-11-17

Reviewer QA03. Snapshot cuối giữ VI D82039B7E0FED6CEC3C376506CD524C854138F1D27AA7A6BE437F13F4B3242B1 / EN87A0B229E7B6166AAF1A65EA903FB4A506EF8BD5E78A0EAEA685ED6D42443842 / JS E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895.

## Bổ sung có số đếm chính xác

| Nhóm | Phương pháp | Số mẫu / actual | Kết luận giới hạn |
|---|---|---|---|
| Focus VI mobile375×812 | gọi DOM focus lần lượt13anchor, đọc activeElement/rect/computed outline |13/13 focus đúng,visible trong viewport sau focus,solid3px | PASS programmatic focus; không gọi native Tab traversal |
| Focus EN mobile375×812 | như trên |13/13,tabIndex0,visible,solid3px | PASS programmatic focus |
| Focus EN desktop1440×1000 | như trên |13/13,tabIndex0,visible,solid3px | PASS programmatic focus |
| Focus VI desktop1440×1000 | như trên |13/13,tabIndex0,visible,solid3px | PASS programmatic focus |
| Reduce khi có animation chưa hoàn tất | normal VI mobile, scroll tới skills; sau100ms pause2animation để giữ midflight rồi đổi emulation reduce |2animation tại90.168/480ms; đổi reduce→0animations/progressremoved/0sampled opacity<1 | PASS cancellation của paused-incomplete animations; không gọi switch tức thời trên animation tự chạy |
| Script/font failure VI desktop | inject CSP trong head trước parser, DOM CTA |0loadedfonts,heading136.96875,0sampled hidden,nooverflow | PASS mẫu nội dung/anchor khi external script/font bị chặn |
| Script/font failure VI mobile | fresh navigation cùng CSP; DOM nav projects fragment |0loadedfonts,heading113.203125,0hidden,nooverflow | PASS mẫu |
| Script/font failure EN mobile | fresh navigation cùng CSP; DOM nav projects fragment |0loadedfonts,heading112.953125,0hidden,nooverflow | PASS mẫu |

Tổng bổ sung52programmatic focus checks +1cancellation scenario +3fallback samples =56scenario/check rows theo số này; **không cộng thành56native keyboard tests**. ENdesktop fallback đã ởruntimeprogress trước đó; tổng4matrix fallback có samples nhưng không exhaustiveallcontrols/allstates. Ngoài ra1mẫu VI mobile sauresize/own-fileCTA đã fullnavigate làm mấtinjectedpolicy/fontsLoaded18:không tính fallbackPASS. Sau đó freshnavigation/CSP vàfragment-onlynav đã cho0loadedfonts nhưbảng. Đây làcaveatquantrọng:injection chỉápdụngmột navigation,ownfilenameanchor cóthể fullreload.

## Phạm vi tổng hiện có

- Gallery10cặp20ảnh tựchụp/mởkiểm: `20261117-gallery-progress.md`.
- CTAclick/nativeEnter/directdeeplink4matrix,history/reloadsamples,language/nav/timeline/skipnative samples: `20261117-runtime-file-progress.md`.
-7ảnhruntime/fallback +20ảnhgallery=27ảnhđãmởkiểm. Không chụp ảnh mới trong bổ sung focus/fallback này.
- Nativekeyboard đã cóskip→main→CTA VImobile/ENdesktop vàENdesktop contact traversal; **chưa kiểm native Tab từngheadercontrol ởcả4matrix**. Programmaticfocus52checks không thay thế gap này.
- Không finding mới confirmed; không sửa feature hoặc source. HTTP/deployment, real-device touch,screenreader,visualapproval chưa kiểm/duyệt. Không restartserver/browser,không thêmpage. Page2 vẫn được giữ để sửa/retest trong taskactive; khôngclear/commit/deploy.

## Native keyboard — gap đã đóng trong phạm vi yêu cầu

Kiểm bổ sung bằng `press_key` thực, không `.focus()`, không injection đầu navigation. Mỗi route clean load scrollY0; listener focusin chỉ đọc active target/rect/computed outline, không thay focus hoặc navigation. Reduced-motion bật trong lượt keyboard này. Cùng page2, không thêm page.

Mỗi matrix thực hiện đúng **9 Tab → 1 Shift+Tab → 1 Enter**:
1. Skip link
2. Brand Dương Nguyễn
3. VI
4. EN
5. Skills / Kỹ năng
6. Projects / Dự án
7. Experience / Kinh nghiệm
8. Contact / Liên hệ
9. Hero CTA
10. Shift+Tab trở lại Contact
11. Enter kích hoạt native #lien-he

| Route / viewport thực | Thứ tự thực tế | Focus readings | Enter actual | Outcome |
|---|---|---|---|---|
| VI375×812 | Đúng11bước trên |10focus events, tất cả visible đầy đủ trong viewport, outline rgb245/240/233 solid3px |own B#lien-he,heading356.296875 |PASS local |
| EN375×812 | Đúng11bước trên |10/10visible,outline3px |own B-EN#lien-he,heading329.453125 |PASS local |
| EN1440×1000 | Đúng11bước trên |10/10visible,outline3px |own B-EN#lien-he,heading695.265625 |PASS local |
| VI1440×1000 | Đúng11bước trên |10/10visible,outline3px |own B#lien-he,heading695.765625 |PASS local |

Tổng lượt bổ sung **44native key actions =36Tab+4ShiftTab+4Enter**,40focus readings; không cộng52DOMfocus cũ vào44nativekeys. Header/CTA nằm trongviewport khi focus, không bị mất focus; không có fixed-overlay sản phẩm được thấy trong gallery liên quan. Không gọi rect/outline check làscreenreader hoặc fullocclusionhit-testing. Không activate email/external. Hash3file trước/sau lượt44keys giữ nguyên như đầu báo cáo.

**Supersedes gap nativeheaderTab4matrix ở những đoạn trước**: gap đó đã đóng bằng chuỗi thực nêu trên. Các hàng cũ mô tả trạng thái tại thời điểm viết, không còn pending này.

## Trạng thái

DONE_WITH_CONCERNS: local rows đã liệt kê PASS, nativeheaderTab4matrix đã đóng; không tự phê duyệt visual/deployment. Giới hạn reduce cancellation dùngpaused-incomplete animation được giữ nguyên theo scope điều phối, không kéo thêmvariants. Script/fontfailure làexternal resource blocking,khôngJavaScriptengine-disabled. HTTPuntested,visualapprovalpending,realdevice/screenreaderuntested. Khôngconfirmedbugmới. Bàn giao local evidence đểđiềuphốichốtphạmvi,còn taskchưaclear/commit/deploy.
