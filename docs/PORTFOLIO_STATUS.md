# 📊 BÁO CÁO TIẾN ĐỘ & BACKLOG PORTFOLIO (SCRUM MASTER & PRODUCT OWNER)

> **Cập nhật:** 16/11/2026  
> **Định hướng vị trí:** Scrum Master · Product Owner · Agile Coordinator  
> **Dự án trọng tâm:** Cosu — Nền tảng Marketplace Cosplay đầu tiên tại Việt Nam  
> **Nguyên tắc cốt lõi:** Bỏ hoàn toàn danh xưng "Founder", tập trung chứng minh năng lực điều phối Agile, quản trị Backlog và kết nối Tech-Business.

---

---

---

---

---

---

---

---

---

---

## Cập nhật ngày 17/11/2026 — B VI/EN hoàn thiện nội dung và kiểm tra mã nguồn độc lập

- **Candidate hiện tại:** [B tiếng Việt](wireframes/portfolio-home-b.html), [B tiếng Anh](wireframes/portfolio-home-b-en.html), dùng chung motion B riêng. Chuyển ngôn ngữ và CTA dự án trỏ trong B tương ứng; giữ bố cục header/hero, cho phép nội dung mới xuống dòng tự nhiên. Khối phụ chuyển sang góc nhìn sản phẩm; giữ định hướng PM từ đầu, chức danh thực tế SM/Project Coordinator, Product Thinking và thực hành tự host service nhỏ AWS; Essentials vẫn là khóa học.
- **Snapshot sau sửa:** VI `55C00EDA0AF9C55A433F5404528CF510A920B6C1F8348CF192D06BEB74BE7676`; EN `662A1DC415BAE6CE1E2995A90D37D1FFA87BD1773C5371B38E9193F6B674543B`; JS `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`.
- **Review nội dung độc lập:** Reviewer đã kiểm tra lại và đóng 6 phát hiện nội dung/VI–EN trong [báo cáo nội dung](qa/20261117-portfolio-content-final-review.md). Không còn sửa bắt buộc trong phạm vi nội dung đã kiểm tra; không đồng nghĩa nghiệm thu tuyển dụng hay toàn bộ website.
- **QA kỹ thuật mã nguồn độc lập:** Đã sửa tương phản skip link, tính lại đạt 17,64:1; 8 nhóm kiểm tra hồi quy không phát hiện lỗi mới trong phạm vi. 26 anchor không hỏng đích local, IDs/tài nguyên/đích B và cấu trúc hai bản khớp; cú pháp JS đạt. Chi tiết [technical retest](qa/20261116-design-ab-comparison/20261117-bilingual-technical-retest.md).
- **CHƯA nghiệm thu trình duyệt:** 0 tương tác/ảnh mới trong các lượt QA này. Server8771 bị hệ thống dừng vì RAM thấp, QA DevTools vẫn khóa profile. Vị trí cuộn CTA, bàn phím/focus render, responsive, normal/reduced motion và fallback vẫn BLOCKED. Không tự restart server/browser, không lấy source checks làm runtime PASS. Chưa có ảnh sản phẩm công khai xác nhận, chưa tích hợp index/commit/push/deploy. Các bản thử và hash bên dưới là lịch sử, không phải candidate hiện tại.

## Cập nhật ngày 17/11/2026 — Bản B thử UI và hiệu ứng, giữ bố cục phần đầu

- **Theo yêu cầu của Sếp:** Bản B riêng tại [portfolio-home-b.html](wireframes/portfolio-home-b.html) giữ bố cục header/hero của A trên desktop/mobile; các phần dưới dùng UI đỏ–đen, ba nhóm kỹ năng và một timeline. Logo SkillToBand giữ màu gốc trên nền sáng. B hiện chỉ có tiếng Việt; nút EN dẫn sang A tiếng Anh.
- **Hiệu ứng thử:** [portfolio-motion-b.js](wireframes/portfolio-motion-b.js) riêng, nội dung hiện khi cuộn một lần, orbit chỉ thay độ mờ, timeline theo cuộn và hover/focus nhẹ. Không thêm thư viện animation ngoài; nội dung mặc định hiển thị khi JavaScript không chạy; có xử lý giảm chuyển động.
- **Snapshot bàn giao:** HTML `8741011E2A038CA3852F29D24E1489B95BCE85B3A10C63FA200FF843D93C7EEB`; JS `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`. Chi tiết kiểm tra hẹp của người triển khai và lịch sử ở [handoff B](handoffs/20261116-design-b-result.md), mục current ngày 17/11. A VI/EN, index production, shared motion và tài nguyên cũ không đổi theo hash bàn giao.
- **Chưa nghiệm thu:** QA độc lập đã được giao snapshot mới; kết nối Chrome của pane QA trước đó bị khóa hồ sơ trình duyệt, chưa có bộ ảnh A/B hoàn tất. Chưa chứng minh hiệu ứng giữa chuyển động, toàn bộ bàn phím/fallback hoặc visual acceptance. Ảnh sản phẩm công khai vẫn thiếu; không tạo bằng chứng giả. Các sửa nội dung A còn mở, không bị thay thế bởi thử nghiệm B. Không commit/push/deploy.

## Cập nhật ngày 16/11/2026 — Tách nền trong suốt cho logo ngang SkillToBand (`skilltoband-logo-horizontal-transparent.png`)

- **Phạm vi thực hiện:** Áp dụng yêu cầu mới của Sếp trong [20261116-agy-logo-transparent.md](handoffs/20261116-agy-logo-transparent.md) (thay thế hướng dẫn giữ nền trắng trước đó): tạo phiên bản PNG nền trong suốt cục bộ cho lockup ngang **SkillToBand** và gắn vào cả hai bản VI và EN; giữ nguyên worktree nguồn bên ngoài (chỉ đọc), bản gốc `skilltoband-logo-horizontal.png` (`7281B5AA...`), `portfolio-motion.js` (`2DF9A326...`), `index.html` production (`265625E6...`) và chân dung đơn sắc (`BE734308...`); không API ngoài, không commit/push/deploy.
- **Tài nguyên & cập nhật:**
  - Tách nền trắng cục bộ bằng `python -I` (Pillow + NumPy, khử viền màu từ lõi) để tạo [skilltoband-logo-horizontal-transparent.png](wireframes/skilltoband-logo-horizontal-transparent.png) (`1872×424` RGBA, alpha `0–255`, 4 góc `0`, SHA256 `E112D6C6...CF1`), tách sạch khoảng trắng giữa hai dải chữ S và bên trong ruột chữ `o`, `B`, `a`, `d` mà vẫn giữ nguyên màu navy/teal thương hiệu và kích thước `1872×424` (không bôi đen hay dùng blend CSS giả lập).
  - Cập nhật dòng `src="skilltoband-logo-horizontal-transparent.png"` và rút gọn phụ đề phân loại sản phẩm dưới logo SkillToBand cho đồng bộ cách đặt nhãn của Cosu (`Tiếng Anh chuyên ngành` ở bản VI, `English for Specific Purposes` ở bản EN, giữ nguyên toàn bộ nội dung giải thích ở `.project-body`) trong [portfolio-home.html](wireframes/portfolio-home.html) (`75FFDF9F...`) và [portfolio-home-en.html](wireframes/portfolio-home-en.html) (`66D6F567...`) với `width: min(78%, 380px)`, chiều cao dự trữ `120px`, `object-fit: contain`. Giữ bản gốc trắng [skilltoband-logo-horizontal.png](wireframes/skilltoband-logo-horizontal.png) cùng hai file cũ `skilltoband-logo.png`/`skilltoband-logo.svg` trên đĩa; cập nhật nguồn gốc tại [project-logo-sources.md](wireframes/project-logo-sources.md).
- **Kiểm tra thực tế:** Kiểm tra crop phóng to trên nền `#100c0c` bằng `python -I` xác nhận viền sạch không còn vệt viền trắng (`halo`); Live Chrome DevTools MCP (`isolatedContext=agy-logo-transparent` & `agy-subtitle-fix`) xác nhận `1440×1000` (VI → EN, `380×120` contain) và `375×812` (EN → VI, `266×120` contain) tải HTTP `[200]`, phụ đề ngắn nằm gọn 1 dòng (`16px`), nội dung giải thích dự án giữ nguyên, `0` tràn ngang, `0` lỗi/cảnh báo console (4 ảnh chụp lưu tại [QA SkillToBand brand update](qa/20261116-portfolio-skilltoband-brand-update/report.md) và [20261116-agy-logo-transparent-result.md](handoffs/20261116-agy-logo-transparent-result.md)). Ghi chú trung thực để Sếp duyệt hình: do giữ nguyên sắc navy đậm gốc (`~#112943`) trên nền tối `.project-art`, chữ `SkillTo` có độ tương phản trầm hơn phần chữ `Band` màu teal. Vẫn chờ QA độc lập, thiết bị chạm thật, Sếp duyệt visual cuối và tích hợp production.

## Cập nhật ngày 16/11/2026 — Cập nhật logo ngang đầy đủ tên thương hiệu SkillToBand (`skilltoband-logo-horizontal.png`)

- **Phạm vi thực hiện:** Áp dụng đính chính từ Sếp cho bàn giao [20261116-agy-skilltoband-brand-update.md](handoffs/20261116-agy-skilltoband-brand-update.md): dùng lockup ngang đầy đủ chữ thương hiệu **SkillToBand** tương đồng với Cosu trên cả bản VI và EN; giữ nguyên worktree nguồn bên ngoài (chỉ đọc), `portfolio-motion.js` (`2DF9A326...`), `index.html` production (`265625E6...`) và chân dung đơn sắc (`BE734308...`); không commit/push/deploy.
- **Tài nguyên & cập nhật:**
  - Sao chép nguyên vẹn từng byte lockup ngang `skilltoband-horizontal.png` từ `design/brand-canvas.html` (`C:/Users/kudos/.codex/worktrees/skilltoband-logo/SkillToBand/static/media/logo/skilltoband-horizontal.png`) vào [skilltoband-logo-horizontal.png](wireframes/skilltoband-logo-horizontal.png) (`1872×424` RGB, SHA256 `7281B5AA...AD6`), giữ nguyên biểu tượng chữ S bậc thang navy/teal, chữ `SkillToBand` và nền trắng gốc (không tẩy nền hay đổi màu).
  - Bỏ ràng buộc chiều rộng hẹp `120px` cũ, cập nhật `.project-logo.skilltoband { width: min(78%, 380px); }` dùng chung chiều cao dự trữ `120px` và `object-fit: contain` cùng `src="skilltoband-logo-horizontal.png"` (`width="1872" height="424"`, `alt` mô tả đầy đủ) trong cả [portfolio-home.html](wireframes/portfolio-home.html) (`06C3421E...`) và [portfolio-home-en.html](wireframes/portfolio-home-en.html) (`05EC2454...`). Giữ lại trên đĩa không dùng các bản cũ `skilltoband-logo.png` (`080CA715...`) và `skilltoband-logo.svg` (`69D72205...`); cập nhật nguồn gốc tại [project-logo-sources.md](wireframes/project-logo-sources.md).
- **Kiểm tra thực tế:** Hash nguồn/đích trùng khớp (`7281B5AA...AD6`), quét mã nguồn xác nhận cả VI và EN trỏ tới `skilltoband-logo-horizontal.png`; Live Chrome DevTools MCP (`isolatedContext=agy-skilltoband-brand-update`) xác nhận trên mobile `375×812` (`VI → EN`, khung `266×120` contain) và desktop `1440×1000` (`EN → VI`, khung `380×120` contain) tải chuẩn `1872×424`, `0` tràn ngang, `0` lỗi hay cảnh báo console, phụ đề và nét SVG góc không bị che, đã kiểm tra 4 ảnh chụp tại [QA SkillToBand brand update](qa/20261116-portfolio-skilltoband-brand-update/report.md) và [20261116-agy-skilltoband-brand-update-result.md](handoffs/20261116-agy-skilltoband-brand-update-result.md). Vẫn chờ QA độc lập, thiết bị chạm thật, Sếp duyệt visual cuối và tích hợp production.

## Cập nhật ngày 16/11/2026 — Phiên bản song ngữ VI/EN & ghi đầy đủ `Project Coordinator`

- **Phạm vi thực hiện:** Hoàn tất bàn giao [20261116-agy-bilingual-portfolio.md](handoffs/20261116-agy-bilingual-portfolio.md) ngay sau bước viết lại `#ky-nang` tự nhiên. Giữ bản tiếng Việt tại [portfolio-home.html](wireframes/portfolio-home.html) (`53284701...`) và tạo bản tiếng Anh đầy đủ tại [portfolio-home-en.html](wireframes/portfolio-home-en.html) (`31166623...`), dùng chung tài nguyên ảnh/logo, `portfolio-motion.js` (`2DF9A326...`) và các section ID; không sửa `index.html` production (`265625E6...`), không commit/push/deploy.
- **Thay đổi chính:**
  - **Ghi đầy đủ `Project Coordinator`:** Mở rộng toàn bộ chữ viết tắt `PC` đứng riêng ở cả hai bản (kể cả cột mốc `ol.path`: `Scrum Master / Project Coordinator`, `Project Coordinator / Scrum Master`), giữ nguyên `Project Manager (PM)` ở phần định hướng từ đầu để phân biệt với chức danh công việc thực tế.
  - **Bộ chuyển ngôn ngữ VI / EN trên header:** Thêm cụm nút liên kết thuần HTML `<a href="...">VI</a>` / `<a href="...">EN</a>` (`44×44px`, `hreflang`, `aria-current="page"`, vòng focus nổi bật, `<meta name="description">` và `<link rel="alternate">` tương đối), hiển thị 1 hàng trên desktop/tablet và 2 hàng gọn trên mobile không tràn ngang, hoạt động không cần JavaScript.
  - **Bản tiếng Anh hoàn chỉnh:** Dịch tự nhiên toàn bộ giao diện, kỹ năng mới viết lại, hai dự án cá nhân toàn vai trò (Cosu & SkillToBand SDLC), câu chuyện phỏng vấn sự nghiệp, danh sách kinh nghiệm, liên hệ, footer và thuộc tính `alt`/`aria-label`/`title` mà giữ nguyên sự thật, thuật ngữ chuyên ngành, bằng cấp và ranh giới số liệu.
- **Kiểm tra thực tế:** `Select-String` xác nhận `0` chữ `PC` đứng riêng ở cả hai trang và không sót văn bản tiếng Việt thừa trên bản EN (ngoại trừ tên riêng `Dương Nguyễn`, nhãn ngôn ngữ `Tiếng Việt` ở nút `VI` và ký hiệu UI); Live Chrome DevTools MCP xác nhận `VI -> EN` desktop `1440×1000`, `EN -> VI` mobile `375×812`, tablet `768×1024`, phím `Tab`, `reduced-motion` (`0` trigger, `0` tween chạy, toàn bộ nội dung hiện rõ), căn lề rail `0px`, tải đủ chân dung/logo, và đã kiểm tra 10 ảnh chụp tại [QA bilingual report](qa/20261116-portfolio-bilingual/report.md) cùng [20261116-agy-bilingual-portfolio-result.md](handoffs/20261116-agy-bilingual-portfolio-result.md). Vẫn chờ QA độc lập, thiết bị chạm thật, Sếp duyệt cuối và tích hợp production.

## Cập nhật ngày 16/11/2026 — Viết lại mục Kỹ năng tự nhiên, sát hành động thực tế (`#ky-nang`)

- **Phạm vi thực hiện:** Viết lại toàn bộ văn phong `#ky-nang` theo phản hồi tránh giọng AI/máy móc trong [20261116-agy-natural-skills-copy.md](handoffs/20261116-agy-natural-skills-copy.md) trên `docs/wireframes/portfolio-home.html` (SHA256 `F46883085E176036CC13FA8BF5780F673676A63AF837485E764881763890D1AD`). Giữ nguyên `portfolio-motion.js` (`2DF9A326...`), `index.html` production (`265625E6...`), ảnh chân dung đơn sắc (`BE734308...`), toàn bộ 32 SVG/7 badge/6 chip công cụ, phần dự án toàn vai trò và câu chuyện kinh nghiệm mới; không commit/deploy.
- **Nội dung đã chỉnh:**
  - Đổi tiêu đề `<h2>` sang `Kỹ năng & cách làm việc`.
  - Viết lại phần tóm tắt, 4 dòng cốt lõi (`Scrum Events`, `Backlog Refinement`, `Quality / Definition of Done`, `Impediment Management`) và mô tả trong 4 nhóm CV bằng tiếng Việt trực diện, nói rõ làm việc gì, như thế nào; bỏ hết cụm trừu tượng sáo rỗng; giữ đủ từ khóa tiếng Anh theo CV, phân tách 4 sự kiện Scrum vs refinement, khung kiến thức AWS/EC2/Ubuntu cơ bản, bước rà soát thủ công báo cáo AI và hai khối PSPO II / Học vấn đã chỉnh trước đó.
- **Kiểm tra thực tế:** `Select-String` xác nhận không còn từ sáo cũ trong `#ky-nang`; Live Chrome DevTools MCP (`isolatedContext=agy-natural-skills-copy`) xác nhận desktop `1440×1000` và mobile `375×812` xuống dòng tự nhiên, đủ 32 SVG (`aria-hidden="true"`), 7 badge căn `centerDeltaY: 0`, 6 chip công cụ đầy đủ, `0` tràn ngang, `0` lỗi console; ảnh chụp lưu tại [QA natural skills report](qa/20261116-portfolio-natural-skills-copy/report.md) và [20261116-agy-natural-skills-copy-result.md](handoffs/20261116-agy-natural-skills-copy-result.md). Vẫn chờ QA độc lập, Sếp duyệt cuối và tích hợp production.

## Cập nhật ngày 16/11/2026 — Chỉnh lại câu chuyện định hướng nghề nghiệp & hành động tại Sabo Game (`#kinh-nghiem`)

- **Phạm vi thực hiện:** Cập nhật đoạn dẫn `.career-narrative` và các gạch đầu dòng tại **Sabo Game** theo phỏng vấn thực tế trong [20261116-career-interview-content.md](handoffs/20261116-career-interview-content.md) và brief [20261116-agy-career-narrative.md](handoffs/20261116-agy-career-narrative.md) trên `docs/wireframes/portfolio-home.html` (SHA256 `0CAEA8A626750CF8A6A58D5C0D35EE0D886EACFD4B5B055709C946937CB13179`). Giữ nguyên ảnh chân dung đơn sắc mới (`BE734308...`), motion JS (`2DF9A326...`), `index.html` production (`265625E6...`), định vị toàn trang Scrum Master / Project Coordinator, tên chức danh/mốc thời gian, Kazuo Game, Koei Tecmo và mô tả vai trò toàn phần tại Cosu/SkillToBand; không commit/deploy.
- **Nội dung & ranh giới xác thực:**
  - **Định hướng ngay từ đầu:** Nêu rõ Sếp định hướng Project Manager (PM) ngay từ đầu và chủ động chọn QA để trực tiếp kiểm thử, tiếp nhận `User Feedback`; việc được ban lãnh đạo đề bạt sang Project Coordination đến sau nhờ góc nhìn toàn cảnh và khả năng tìm `Root Cause` tại Sabo Game (không kể theo hướng tình cờ chuyển nghề).
  - **Hành động xác thực tại Sabo Game:** Dùng `Task Log`, `Blocked Time`, `In-progress Time`, `Project Timeline` phát hiện `Bottleneck` / tồn đọng `WIP` cao; `QA` rà tài liệu trước để gợi mở `Dev` hỏi phần thiếu (`Requirement Gaps / Unclear Requirements`); `Requirement Review` có `Dev` và `QA` trước khi làm; chuẩn hóa `Bug Workflow` với `QA` gắn `Severity` và sửa theo `Priority` (không suy đoán ai gắn `Priority`), giữ `n8n/Lark Base` và `coaching 1-1`.
  - **Ranh giới loại trừ:** Không đưa số liệu `40%`/`35%` (do chưa xác minh baseline/khoảng thời gian/cách tính), không dùng `Technical Debt`, không gộp chuyện build của Kazuo sang Sabo và không đưa chi tiết sự cố cảm xúc cá nhân.
- **Kiểm tra thực tế:** `Select-String` xác nhận không có cụm cấm; Live Chrome DevTools MCP (`isolatedContext=agy-career-narrative`) xác nhận desktop `1440×1000` và mobile `375×812` xuống dòng rõ (`384px` / `343px`), `0` tràn ngang, `railAlign: 0px/0px`, `pathTraceDashOffset: "0px"`, `0` lỗi console; ảnh chụp lưu tại [QA career narrative report](qa/20261116-portfolio-career-narrative/report.md) và [20261116-agy-career-narrative-result.md](handoffs/20261116-agy-career-narrative-result.md). Vẫn chờ QA độc lập, Sếp duyệt visual cuối và tích hợp production.

## Cập nhật ngày 16/11/2026 — Đính chính vai trò toàn phần tại Cosu & SkillToBand (`#du-an`)

- **Phạm vi thực hiện:** Cập nhật chỉ phần mô tả vai trò cá nhân trong `#du-an` theo [20261116-agy-project-ownership.md](handoffs/20261116-agy-project-ownership.md) trên `docs/wireframes/portfolio-home.html` (SHA256 `E869CE355407DF7FC4B8CFEDACD626EB0E28752F04E24491756E4F11861F1DB0`). Giữ nguyên ảnh chân dung đơn sắc mới (`BE734308...`), motion JS (`2DF9A326...`), `index.html` production (`265625E6...`), toàn bộ CSS/icon/logo và định vị chính Scrum Master / Project Coordinator; không commit/deploy.
- **Nội dung đã chỉnh:**
  - Cập nhật đoạn dẫn `#du-an` và khối `.contribution` của cả **Cosu** lẫn **SkillToBand** theo xác nhận trực tiếp của Sếp: Sếp tự đảm nhiệm toàn bộ các vai trò trong hai dự án cá nhân (từ ý tưởng, phân tích yêu cầu, thiết kế đến phát triển, kiểm thử, quản lý tiến độ); riêng **SkillToBand** còn là dự án thực hành vòng đời phát triển phần mềm (SDLC) để nhìn lại điểm chưa hiệu quả và cải tiến cách làm sản phẩm qua từng vòng lặp (không gắn danh xưng Founder/CEO hay số liệu tự bịa).
- **Kiểm tra thực tế:** `Select-String` xác nhận không còn khung chữ hẹp cũ `Phần phụ trách:`; Live Chrome DevTools MCP (`isolatedContext=agy-project-ownership`) xác nhận desktop `1440×1000` và mobile `375×812` xuống dòng gọn (`576px` / `343px`), `0` tràn ngang, `0` lỗi console, ảnh chân dung tải chuẩn (`1086`), ảnh chụp lưu tại [QA project ownership report](qa/20261116-portfolio-project-ownership/report.md) và [20261116-agy-project-ownership-result.md](handoffs/20261116-agy-project-ownership-result.md). Vẫn chờ QA độc lập, Sếp duyệt visual cuối và tích hợp production.

## Cập nhật ngày 16/11/2026 — Thay ảnh chân dung đơn sắc thật của Sếp (`portrait-owner-monochrome.png`)

- **Phạm vi thực hiện:** Hoàn tất thay thế ảnh nhân vật minh họa tạm bằng ảnh chân dung nền trong suốt thật của Sếp theo [20261116-agy-owner-portrait.md](handoffs/20261116-agy-owner-portrait.md) trên `docs/wireframes/portfolio-home.html` (SHA256 `DF3E89C1D9D2C7301790715D357F771C3C4138FE7F08223B4DD2DF03D7558290`). Giữ nguyên `portfolio-motion.js` (`2DF9A326...`), `index.html` production (`265625E6...`), bố cục, icon, logo và toàn bộ nội dung chữ đã sửa; không commit/deploy.
- **Xử lý ảnh cục bộ (không API/AI):**
  - Lưu nguyên bản gốc vào [portrait-owner-source.png](wireframes/portrait-owner-source.png) (`570DC049...`, `1086×1448` RGBA, alpha `0–255`).
  - Tạo [portrait-owner-monochrome.png](wireframes/portrait-owner-monochrome.png) (`BE734308...`) bằng Pillow `ImageOps.grayscale` cục bộ và ghép lại chính xác từng byte kênh alpha gốc (`R=G=B`, `alpha_exact: True`). Cập nhật nguồn gốc tại [portrait-source.md](wireframes/portrait-source.md); giữ file `portrait-placeholder.png` cũ ở dạng lịch sử không còn sử dụng.
  - Gỡ nhãn ảnh tạm (`· ẢNH NHÂN VẬT MINH HỌA TẠM` và `<p class="portrait-note">`), giữ nhãn `BẢN THIẾT KẾ` và thứ tự lớp người đè chữ `PORTFOLIO`.
- **Kiểm tra thực tế:** Live Chrome DevTools MCP (context cô lập `agy-owner-portrait`, không chạm tab của Sếp) xác nhận ở `1440×1000` và `375×812` (cả normal và reduced motion) tải `portrait-owner-monochrome.png` [200], `25/25` request [200], `0` lỗi console, `0` tràn ngang, `0` trigger khi reduced motion, đã mở ảnh chụp DevTools và bổ sung tablet `768×1024` không cắt mặt/chữ. Chi tiết tại [20261116-agy-owner-portrait-result.md](handoffs/20261116-agy-owner-portrait-result.md) và [QA owner portrait report](qa/20261116-portfolio-owner-portrait/report.md). Vẫn chờ QA độc lập, Sếp duyệt visual cuối và tích hợp production.

## Cập nhật ngày 16/11/2026 — Áp dụng 5 phản hồi thiết kế chi tiết (`#du-an`, `#kinh-nghiem`, `#lien-he`)

- **Phạm vi thực hiện:** Áp dụng đúng 5 điểm chỉnh sửa theo [20261116-agy-design-feedback.md](handoffs/20261116-agy-design-feedback.md) trên `docs/wireframes/portfolio-home.html` (SHA256 `4C00401D5FA0041AC983CBAB5155E22D56E05DFAEFBA5F15DD12D740B0BDCB81`). Giữ nguyên motion JS (`2DF9A326...`), `index.html` production (`265625E6...`), logo, ảnh tạm, icon kỹ năng và toàn bộ câu chữ chứng chỉ/dự án mới; không commit/deploy.
- **5 chỉnh sửa đã thực hiện:**
  1. Bỏ `<small class="art-label">Logo dự án / 01</small>` ở thẻ Cosu (giữ nguyên logo, subtitle và `Logo dự án / 02` ở SkillToBand).
  2. Đổi phụ đề ảnh SkillToBand thành `Biến kiến thức chuyên môn thành bài tập tiếng Anh — học chuyên môn và ngoại ngữ song song.` kèm tinh chỉnh CSS hẹp cho `.project-art` và `small:not(.art-label)` để chữ xuống dòng cân giữa bên trong khung viền ở cả desktop/mobile.
  3. Gỡ rule mũi tên `.path li::before` ở cột mốc hành trình nghề nghiệp (giữ nguyên 4 SVG `.path-dot` và trục `.path-rail`).
  4. Đảo thứ tự DOM thật của `ol.path > li` từ mới nhất đến cũ nhất (`07/2026 Kazuo Game` → `11/2025 Sabo Game` → `03/2024 Sabo Game` → `09/2023 Koei Tecmo VN`) khớp hoàn toàn với `.experience .job`, cập nhật `aria-label` tương ứng.
  5. Đổi tiêu đề mục `#lien-he` từ `Cùng kết nối` sang `Liên Hệ`.
- **Kiểm tra & giới hạn:** `chrome-devtools-mcp` vẫn bị khóa `chrome-profile`; kiểm tra bổ sung bằng `Select-String` và Chrome headless cô lập ở `1440×1000` và `375×812` (normal & reduced motion) xác nhận `0` tràn ngang, `flowOverlapsContent: 0`, `pathBeforeContent` là `"none"` trên cả 4 mục, thứ tự mới nhất trước khớp DOM, đủ SVG bảo toàn, `0` trigger khi reduced-motion và đã rà soát ảnh chụp tại [QA design feedback report](qa/20261116-portfolio-design-feedback/report.md) và [20261116-agy-design-feedback-result.md](handoffs/20261116-agy-design-feedback-result.md). Vẫn chờ QA độc lập, Sếp duyệt visual, thay ảnh chân dung thật và tích hợp production.

## Cập nhật ngày 16/11/2026 — Làm rõ mô tả Dự Án Cá Nhân (`#du-an`)

- **Phạm vi thực hiện:** Cập nhật chỉ phần chữ hiển thị trong `#du-an` theo [20261116-agy-personal-projects.md](handoffs/20261116-agy-personal-projects.md) trên `docs/wireframes/portfolio-home.html` (SHA256 `25B10066516CABC12B131D3565C124B1177F10788B265713C4A6DAA16CBC9F8A`). Giữ nguyên icon kỹ năng, câu chữ chứng chỉ mới, CSS, motion JS (`2DF9A326...`), `index.html` production (`265625E6...`), logo Cosu/SkillToBand và ảnh tạm; không commit/deploy.
- **Nội dung đã cập nhật:** Đổi tiêu đề mục thành `Dự Án Cá Nhân`, cập nhật đoạn dẫn và tách rõ mô tả sản phẩm/người dùng + phần phụ trách (`.contribution`) cho cả **Cosu** (thuê/mua/trao đổi + Shop OS + Linear/Figma/Next.js/PostgreSQL/DoD) và **SkillToBand** (YouTube/PDF/chủ đề, song ngữ/IPA/Listening theo mốc âm thanh/AI nói viết + PRD/Linear/kiểm thử tự động & trình duyệt); không thêm số liệu hay link ngoài chưa xác minh.
- **Kiểm tra & giới hạn:** `chrome-devtools-mcp` vẫn bị khóa `chrome-profile`; kiểm tra tập trung bằng Chrome headless cô lập ở `1440×1000` và `375×812` xác nhận đúng tiêu đề `Dự Án Cá Nhân`, `0` tràn ngang, bố cục so le và logo hiển thị gọn, `0` chồng lấn khung SVG (chỉ ghi nhận nút cuối cầu nối desktop nằm sát mép trái dòng `Shop OS` ~2.5px trong khoảng hở 48px, không đè chữ). Chi tiết và ảnh chụp tại [20261116-agy-personal-projects-result.md](handoffs/20261116-agy-personal-projects-result.md) và [QA projects report](qa/20261116-portfolio-personal-projects/report.md). Vẫn chờ QA độc lập, Sếp duyệt visual, thay ảnh chân dung thật và tích hợp production.

## Cập nhật ngày 16/11/2026 — Tinh gọn câu chữ PSPO II & Học vấn/Nền tảng chuyên môn

- **Phạm vi thực hiện:** Chỉ sửa nội dung chữ của 2 khối phụ cuối `#ky-nang` theo [20261116-agy-credential-copy.md](handoffs/20261116-agy-credential-copy.md) trên `docs/wireframes/portfolio-home.html` (SHA256 `743DFCDA606E78CB2C26F41C01C2C7E314590E7C690B46E289E4AB4F47B05198`). Giữ nguyên toàn bộ icon SVG mới, CSS, motion JS (`2DF9A326...`), `index.html` production (`265625E6...`), logo và ảnh tạm; không commit/deploy.
- **Nội dung đã cập nhật:**
  - `PSPO II · Hiểu sản phẩm, phối hợp hiệu quả`: viết gọn cách áp dụng góc nhìn PO (Product Goal, ưu tiên, Product Backlog) để phối hợp với PO và hỗ trợ đội nhóm bám sát sprint.
  - `Học vấn & nền tảng chuyên môn`: tách thành 3 đoạn ngắn dùng `<strong>` cho **Cử nhân Công nghệ Thông tin** (RMIT · 2020–2023), **Registered Scrum Basic (RSB)** (12/2025) và **AWS Cloud Practitioner Essentials** (11/2026 — ghi rõ là khóa học kiến thức cloud cơ bản, bỏ câu phủ định dài dòng).
- **Kiểm tra & giới hạn:** `chrome-devtools-mcp` vẫn bị khóa `chrome-profile`; kiểm tra tập trung qua `Select-String` xác nhận không còn câu chữ cũ, cùng Chrome headless cô lập xác nhận đủ 32 SVG trong `#ky-nang`, badge căn `deltaY: 0`, hai khối hiển thị rõ ở `opacity: 1` và `0` tràn ngang tại `1440×1000` và `375×812`. Chi tiết tại [20261116-agy-credential-copy-result.md](handoffs/20261116-agy-credential-copy-result.md). Vẫn chờ QA độc lập, Sếp duyệt visual, thay ảnh chân dung thật và tích hợp production.

## Cập nhật ngày 16/11/2026 — Bổ sung icon SVG và chip công cụ cho mục Kỹ năng

- **Phạm vi thực hiện:** Hoàn tất bàn giao [20261116-agy-skill-icons.md](handoffs/20261116-agy-skill-icons.md) chỉ trong phạm vi `#ky-nang` và CSS tương ứng trên `docs/wireframes/portfolio-home.html` (SHA256 `5BED8203866B467B85EC0DA65D3CD89993A1522D0E47C99E8694B1BB793BE0F7`). Giữ nguyên `portfolio-motion.js` (`2DF9A326...`), `index.html` production (`265625E6...`), logo Cosu/SkillToBand, ảnh nhân vật tạm và không commit/deploy.
- **Trực quan hóa để dễ quét mắt:**
  - Thêm bộ icon vector nét đơn (`24×24`, `stroke-width="1.75"`, `currentColor`, không trùng ID SVG) trong badge cho đủ 7 tiêu đề nhóm kỹ năng/chứng chỉ/học vấn và các icon ngữ nghĩa `16×16` thay thế mũi tên lặp trên từng dòng kỹ năng.
  - Gọn lại phần mô tả trùng lặp giữa khối trọng tâm `.primary` và 4 nhóm từ CV; giữ nguyên phân tách 4 sự kiện Scrum vs refinement, tinh thần tự tổ chức và khung kiến thức nền tảng AWS/EC2/Ubuntu.
  - Bổ sung dãy chip tĩnh nhỏ gọn cho 6 công cụ theo CV (`Jira`, `Trello`, `n8n`, `Lark Base`, `AWS Management Console`, `AI-assisted Reporting & Workflow Automation`) kèm 3 dòng mô tả ngắn cách dùng và kiểm soát thủ công; không thêm nút bấm tương tác hay thông tin chỉ hiện khi hover.
- **Kiểm tra & giới hạn:** `chrome-devtools-mcp` vẫn bị khóa `chrome-profile`; kiểm tra bổ sung qua Chrome headless cô lập (`puppeteer-core@25.17.0`) xác nhận 32/32 SVG trong `#ky-nang` gắn `aria-hidden="true"` và `focusable="false"`, `0` phần tử focus mới, `centerDeltaY: 0` tại `1440`/`768`/`375`, chữ nhãn vẫn hiển thị đầy đủ khi ẩn SVG, `0` tràn ngang, giữ nguyên toàn bộ hiệu ứng motion Hero/Dự án/Kinh nghiệm và `0` trigger/tween ở reduced-motion. Chi tiết tại [20261116-agy-skill-icons-result.md](handoffs/20261116-agy-skill-icons-result.md) và [QA skill icons report](qa/20261116-portfolio-skill-icons/report.md). Vẫn chờ QA độc lập, Sếp duyệt visual, thay ảnh chân dung thật và tích hợp production.

## Cập nhật ngày 16/11/2026 — Đưa Kỹ năng lên ngay sau Hero & bổ sung 4 nhóm kỹ năng từ CV

- **Phạm vi thực hiện:** Hoàn tất bàn giao bổ sung [20261116-agy-skills-first.md](handoffs/20261116-agy-skills-first.md) trên `docs/wireframes/portfolio-home.html` (SHA256 `431ABBAB5CFA6A829BEFD52D246235DB984B15149FA84DD75CA5F33C39EA0326`) kèm 1 dòng sửa hồi quy hẹp trong `docs/wireframes/portfolio-motion.js` (SHA256 `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`). Giữ nguyên toàn bộ motion graphics hiện có, `index.html` production (`265625E6...`), logo Cosu/SkillToBand, ảnh nhân vật tạm, và không commit/deploy.
- **Thứ tự mới & nhóm kỹ năng CV:**
  - Đưa `#ky-nang` lên ngay sau Hero `#dau-trang` (trước `#du-an` và `#kinh-nghiem`); sắp xếp lại nav (`Kỹ năng`, `Dự án`, `Kinh nghiệm`, `Liên hệ`) và đánh số mục (`01 / Kỹ năng` → `04 / Liên hệ`), giữ nguyên số thẻ dự án `01` / `02`.
  - Bổ sung đủ 4 nhóm kỹ năng đối chiếu trực tiếp từ CV (`Agile & Delivery Management`, `Coaching & Leadership`, `Technical Knowledge`, `Tools`) bên dưới khối trọng tâm `.primary` (Scrum Master & Điều phối dự án) và trước 2 khối chứng chỉ/học vấn bổ trợ (`PSPO II`, `RMIT / RSB / AWS Cloud Practitioner Essentials`). Không dùng thanh phần trăm, không suy diễn kiến thức cloud/DevOps nâng cao cho `AWS EC2` / `Ubuntu Server`, giữ nguyên phân tách 4 sự kiện Scrum với hoạt động refinement và không gán `Linear` vào danh sách CV.
- **Sửa lỗi hẹp ở fold ngay dưới Hero:** Bỏ qua reveal `autoAlpha: 0 -> 1` trên `#ky-nang > .wrap > .eyebrow` và `h2` trong `portfolio-motion.js` vì mục đầu tiên nằm sát mép dưới `1001px` của viewport desktop, tránh chớp mờ khi mới bắt đầu cuộn (`scrollY = 120–200`).
- **Kiểm tra & giới hạn:** `chrome-devtools-mcp` vẫn bị khóa `chrome-profile`; kiểm tra bổ sung qua Chrome headless cô lập (`puppeteer-core@25.17.0`) xác nhận đúng thứ tự DOM/nav, không trùng ID, `opacity: 1` qua mọi bước cuộn mép fold và deep-link `#ky-nang`, toàn bộ motion graphics vẽ về `0` ở chế độ normal, `0` trigger/tween khi reduced-motion, `0` tràn ngang (`1440`/`375`). Chi tiết và ảnh chụp tại [20261116-agy-skills-first-result.md](handoffs/20261116-agy-skills-first-result.md) và [QA skills-first report](qa/20261116-portfolio-skills-first/report.md). Vẫn chờ QA độc lập, Sếp duyệt visual, thay ảnh chân dung thật và tích hợp production.

## Cập nhật ngày 16/11/2026 — AGY motion graphics (`docs/wireframes/portfolio-home.html`, `portfolio-motion.js`)

- **Phạm vi thực hiện:** Hoàn tất bàn giao [20261116-agy-motion.md](handoffs/20261116-agy-motion.md) trên bản preview local (`portfolio-home.html` SHA256 `32BEEE54AE5E31313E28B84E1E71B1984D2990991523B1DC9BA596AD45B00C8B`, `portfolio-motion.js` SHA256 `A13C75862917D4EC5430467BE849626E4B39C4D0E6C54F128A51589280DAC11F`); giữ nguyên bố cục mới, nội dung, logo Cosu/SkillToBand, cảnh báo ảnh tạm, `index.html` production (`265625E6...`) và các trang phụ. Không commit, push, deploy hay đổi cấu hình model/provider.
- **3 cụm motion graphic SVG + GSAP 3.12.5 / ScrollTrigger 3.12.5 (hữu hạn, không lặp vô tận, `aria-hidden="true"`, `focusable="false"`, `pointer-events: none`):**
  1. **Hero orbit & crosshair (`.hero-motion`):** Vòng quỹ đạo đỏ, cung đứt nét, trục chéo và điểm sáng phía sau ảnh nhân vật (`z-index: 0`), vẽ và xoay nhẹ rồi dừng hẳn sau ~1.35s (`overflow-x: clip` trên `.hero`).
  2. **Luồng nối dự án (`.project-flow-svg`, `.project-bridge`):** Đường nét và nút nối góc trong `.project-art` cùng cầu nối ngang ở desktop (`>=768px`, đảo chiều hàng chẵn, ẩn trên mobile) vẽ một lần khi cuộn tới từng dự án (`once: true`).
  3. **Trục nối hành trình nghề nghiệp (`.path-wrap`, `.path-rail`, `.path-dot`):** Đường dẫn đứng nối giữa 4 cột mốc sự nghiệp từ `09/2023` đến `07/2026`, tự đồng bộ tọa độ điểm đầu–cuối khi resize và dọn sạch khi đổi `matchMedia`.
- **An toàn & khả năng tiếp cận:** Hỗ trợ đầy đủ `prefers-reduced-motion: reduce` (0 ScrollTrigger, 0 tween/animation, đồ họa tĩnh hiển thị sẵn), giữ nội dung hiện ngay khi vào deep-link `#kinh-nghiem` hoặc khi CDN GSAP lỗi.
- **Kiểm tra & giới hạn còn lại:** `chrome-devtools-mcp` bị khóa profile (`chrome-profile` đang chạy ở phiên khác, không khởi động lại theo đúng quy định), nên đã kiểm tra bổ sung qua Chrome headless cô lập (`puppeteer-core@25.17.0`) ở `1440×1000`, `768×1024`, `375×812` (cả normal và reduced motion), đo tiến trình vẽ thực tế (`strokeDashoffset` về `0`), `0` tràn ngang, `0` chồng lấn khung dự án, `6/6` click anchor, phím `Tab`/`Enter` skip-link, deep-link và fallback CDN. Kết quả chi tiết và ảnh chụp lưu tại [20261116-agy-motion-result.md](handoffs/20261116-agy-motion-result.md) và [QA motion report](qa/20261116-portfolio-motion/report.md). Vẫn chờ QA độc lập, kiểm thử cảm ứng thiết bị thật, Sếp duyệt visual và thay ảnh chân dung thật trước khi tích hợp lên `index.html`.

## Cập nhật ngày 16/11/2026 — sửa bố cục trước, bàn giao AGY motion

- Đã sửa bản local: hero gọn hơn, tên đầy đủ trên mobile; hai dự án thành hàng logo–nội dung xen kẽ ở desktop; career path thành cột bên cạnh kinh nghiệm; công việc tách nhãn dự án và gạch đầu dòng; kỹ năng bỏ các khung hộp lớn; liên hệ chia hai cột desktop.
- Giữ logo, định vị Scrum Master / Project Coordinator và nội dung chứng chỉ. Sửa câu aside để không hiểu nhầm QA Leader bắt đầu 09/2023.
- Chrome DevTools đo ở 1440/768/375px không tràn ngang; 7/7 kích hoạt DOM link nội trang đúng hash; link tối thiểu44px ở tablet. Screenshot timeout nên chưa xác nhận visual toàn diện. [Kiểm tra bố cục](qa/20261116-portfolio-layout/report.md).
- Bàn giao tuần tự cho pane AGY thêm motion graphic SVG/GSAP, không chỉ fade chữ; tôn trọng giảm chuyển động và cuộn tự nhiên. [Brief](handoffs/20261116-agy-motion.md). Chưa có kết quả motion; không thay production/commit/deploy.

## Cập nhật ngày 16/11/2026 — logo thật và thuật ngữ Scrum

- Theo hai đường dẫn Sếp cung cấp, thay hình chữ minh họa bằng logo SVG của **Cosu** (bản nền tối) và app icon **SkillToBand** (SB xanh dương), giữ nguyên màu và không cắt ảnh. Nguồn: [project-logo-sources.md](wireframes/project-logo-sources.md).
- Sửa danh sách sự kiện thành Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective; ghi refinement riêng là hoạt động làm rõ Product Backlog.
- Chỉ sửa bản preview [portfolio-home.html](wireframes/portfolio-home.html), không thay production `index.html` hoặc `portfolio-motion.js`. Hash hai file được bảo toàn so với bàn giao AGY.
- Kiểm tra lại và giới hạn bằng chứng lưu tại [QA logo/thuật ngữ](qa/20261116-portfolio-logos/report.md). Các báo cáo trước dưới đây thuộc snapshot cũ.

## Cập nhật ngày 16/11/2026 — bản visual đỏ–đen chờ duyệt

- Theo yêu cầu mới của Sếp, đã đắp UI đỏ–đen trên bản local [portfolio-home.html](wireframes/portfolio-home.html): chữ PORTFOLIO đỏ phía sau người, font Barlow Condensed/Be Vietnam Pro, đường chia mảnh và hai thẻ dự án minh họa.
- Đã thêm **GSAP 3.12.5 + ScrollTrigger 3.12.5**: chuyển động mở đầu và xuất hiện khi cuộn, không chiếm quyền cuộn. Tôn trọng chế độ giảm chuyển động; thư viện không tải được vẫn hiện nội dung.
- QA độc lập: desktop/mobile không tràn ngang; 12/12 lượt kích hoạt liên kết bằng DOM đến đúng mục; đo được animation chạy thực; reduced motion mobile không còn trigger/tween đang chạy. Giới hạn và ảnh: [QA visual/animation](qa/20261116-portfolio-redblack/report.md).
- Đã fan-out phần animation, review và QA. Agent visual bị giới hạn worktree nên Em nhận lại phần HTML; không có chỉnh đồng thời cùng file.
- Stitch MCP không khả dụng, không tạo project/design ID. Bản này viết HTML/CSS thật trong repo. **Chưa thay index.html, chưa commit hoặc deploy; chờ Sếp duyệt visual**.

### Nội dung và các bước trước

- Giữ trọng tâm **Scrum Master / Project Coordinator**; PSPO II bổ trợ góc nhìn sản phẩm của PO, không đổi định vị chính sang PO.
- Trang chủ mới chỉ giới thiệu hai dự án cá nhân: **Cosu** và **SkillToBand**. Sếp đồng ý để SkillToBand là thẻ chờ nội dung vì chưa tìm thấy nguồn trong `E:/project`.
- Sếp xác nhận tên AWS là **Cloud Practitioner Essentials** (khóa học nền tảng), không phải AWS Certified Cloud Practitioner.
- Career path bắt đầu 09/2023. Dùng ngày tháng theo CV; `gawaru.io.vn` chỉ tham khảo cách trình bày vì lịch sử trên đó không khớp CV.
- Ảnh mẫu là tham chiếu bố cục; chưa xác định được template gốc. Ảnh stock thay thế sẽ có nhãn minh họa tạm.
- Đã dựng bản bố cục grayscale riêng ở [docs/wireframes/portfolio-home.html](wireframes/portfolio-home.html); **chưa thay trang chính và chưa duyệt visual**.
- Đã kiểm tra bố cục bằng Chrome DevTools trên desktop và mobile 375px, sửa vùng chạm nút khám phá dự án lên 44px. Bằng chứng và giới hạn: [QA report](qa/20261116-portfolio-wireframe/report.md). Không xem đây là nghiệm thu trang chính hay thiết kế đỏ–đen hoàn chỉnh.
- **Đã sửa bố cục hero theo yêu cầu mới:** PORTFOLIO phía sau, ảnh PNG nền trong suốt phía trước, tên/mô tả và ghi chú ở lớp trên; phần đáy nhân vật hòa vào nền grayscale. Mobile giữ cảnh nhân vật đè chữ, chuyển đoạn giới thiệu xuống dưới. Đã xem ảnh chụp Chrome desktop 1440px/mobile 375px xác nhận nhân vật che chữ; QA độc lập không phát hiện lỗi trong phạm vi đã kiểm tra. Bản mới chưa được Sếp duyệt. Ảnh tạm có [nguồn và giới hạn sử dụng](wireframes/portrait-source.md), cần thay ảnh có quyền sử dụng trước deploy.
- Phân tích thứ tự lớp và 11 vùng tham chiếu: [Phân tích element](design/screenshot-element-analysis.md).
- Tài liệu tính năng: [.claude/features/portfolio-home.md](../.claude/features/portfolio-home.md).

> Các mục hoàn thành bên dưới là ghi chép lịch sử của bản hiện tại, không phải kết quả nghiệm thu toàn diện. Các số liệu Cosu, tỷ lệ kỹ năng, “100%” và “0 blockers” chưa được đối chiếu nguồn thực tế; không đưa vào bản mới như thành tích đã xác minh. QA mobile đầy đủ vẫn chưa hoàn tất.

## ✅ I. CÁC CÔNG VIỆC ĐÃ HOÀN THÀNH

### 1. Kiến trúc giao diện & Design System (`index.html`)
- [x] **Cấu trúc Bento Grid:** Layout dạng khối thông tin cô đọng, bỏ hoàn toàn Hero 100vh cồng kềnh, tối ưu độ quét mắt của nhà tuyển dụng.
- [x] **Typography chuẩn chỉ:**
  - `Sora`: Headings, tiêu đề kỹ thuật.
  - `DM Sans`: Nội dung đọc chính xác, thân thiện.
  - `JetBrains Mono`: Số liệu, metric, nhãn sprint và thẻ tag.
- [x] **Hệ màu Dual-Theme (Light / Dark):**
  - Chuyển đổi tự động theo `prefers-color-scheme` và hỗ trợ override thủ công.
  - Nền cobalt slate (`#f4f5f8` / `#0d1117`), màu chủ đạo Cobalt Blue (`#2f56d6`), không dùng màu đen/trắng bệt.

### 2. Bộ biểu đồ & Minh họa năng lực Agile
- [x] **Radar Chart (Chart.js 4.4.1):** So sánh trực quan trọng tâm giữa Scrum Master (Facilitation, Servant Leadership, Team Coaching) và Product Owner (Backlog Ownership, Prioritization, ROI Focus).
- [x] **Burndown Chart (Sprint #12 - Marketplace Core):** Thể hiện Ideal line vs. Actual line, minh họa tính kỷ luật trong quản lý velocity và story points.
- [x] **Interactive Kanban Board:** Bảng kéo thả tương tác thật (HTML5 Drag & Drop) qua 4 cột: Backlog, To Do, In Progress, Done kèm bộ đếm tự động cập nhật.

### 3. Case Study Cosu (Marketplace Cosplay)
- [x] Đưa thông điệp vai trò Scrum Master / Product Owner điều phối sản phẩm.
- [x] Minh họa 3 mô hình giao dịch: Thuê đồ, Mua bán phụ kiện, Trao đổi trang phục.
- [x] Giới thiệu giải pháp Shop OS & Kiến trúc Trust-first (đặt cọc, kiểm duyệt trang phục).
- [x] Sprint Timeline 12 sprint hoàn thành với nhịp độ 2 tuần/sprint và tracking trên Linear.

### 4. Tích hợp Swarm Cursors (Hiệu ứng "Magic Rebuild")
- [x] Đã trích xuất và copy engine `swarm.js` từ repo `DhvanilPatel/swarm-cursors` vào project.
- [x] **Mặc định tự động chạy Tour khi vào trang:** Cursors tự động cuộn xuống và tái dựng toàn bộ trang theo thời gian thực.
- [x] **Tương tác thông suốt sau khi build:** Sau khi hoàn thành, tự động chuyển về trang thật ("Go Live") và gỡ bỏ lớp che phủ, cho phép người dùng click liên kết, chuyển trang hoặc chuyển section mượt mà không bị kẹt.

### 5. Nâng cấp mục Experience (Chuẩn Bento / Case Study nổi bật)
- [x] **Header Banner phong cách Case Study:** Dải gradient màu hiện đại, slogan kết hợp kỷ luật Game QA và Scrum.
- [x] **Bộ 4 Metrics năng lực:** `3+ Năm Agile`, `12+ Sprints SM & PO`, `100% Ceremonies chuẩn hóa`, `0 Unresolved Blockers`.
- [x] **Toàn bộ kinh nghiệm thực tế tại các công ty (xếp từ mới nhất đến cũ hơn):**
  1. **Cosu (2026 — Present):** Scrum Master · Product Owner (Cosplay Marketplace & Shop OS, 12+ sprints, 0 missed goal).
  2. **Kazuo Game (07/2026 — 10/2026):** Scrum Master / Project Coordinator (Tian Long Mobile, team 15 người, daily builds, AI reporting).
  3. **Sabo Game (11/2025 — 05/2026):** Project Coordinator / Scrum Master (Jian Xia World / GenZ / Horde Master, Shift-Left, DoD, Velocity +25%).
  4. **Sabo Game (03/2024 — 11/2025):** QA Leader (Jian Xia Viet / G4, xây team QA từ số 0, tăng 65% defect resolution efficiency).
  5. **Koei Tecmo Viet Nam (09/2023 — 12/2023):** Game QA Tester (Game AAA quốc tế: Rise of the Ronin, Fate Samurai Remnant DLC).
  6. **RMIT University & Chứng chỉ:** Cử nhân IT (2020–2023) + Chứng chỉ quốc tế PSPO II (Professional Scrum Product Owner II), RSB, AWS Cloud Practitioner.
- [x] Test thực tế trên trình duyệt: Cursors boids tự động vẽ lại DOM, đo kích thước khung, vẽ thước đo Figma và chạy mượt mà.

---

## ⏳ II. CÁC CÔNG VIỆC CHƯA LÀM (PENDING BACKLOG)

- [ ] **1. Đồng bộ style cho các trang phụ:**
  - `about.html` và `case-studies.html` hiện vẫn dùng layout/theme cũ, cần chuyển sang phong cách chung của `index.html` hoặc gom gọn về Single Page.
- [ ] **2. Tích hợp hình ảnh thực tế của Cosu:**
  - Thay thế các placeholder mockup hiện tại bằng screenshot UI thực tế của Cosu (từng màn hình theo userflow) khi Sếp cung cấp.
- [ ] **3. Cập nhật số liệu thực tế từ Linear:**
  - Thay số liệu mẫu bằng số Story Points, Velocity, Sprint Goal thực tế của team Cosu.
- [ ] **4. Nút tải CV (Download CV):**
  - Cung cấp link tải trực tiếp file PDF CV của Sếp hoặc mở modal xem CV.
- [ ] **5. Kiểm thử toàn diện Responsive trên Mobile:**
  - Kiểm tra bảng Kanban và thanh điều khiển Swarm Rebuild ở màn hình 375px - 414px để đảm bảo không bị tràn ngang.

---

## 🛠️ III. CÁC ĐIỂM CẦN SỬA THÊM / CẢI THIỆN (IMPROVEMENTS)

1. **Trải nghiệm nút Swarm Rebuild:**
   - Khi đang chạy rebuild, cần ẩn nút bấm hoặc chuyển thành nút `✕ Dừng lại` để người xem dễ dàng tắt hiệu ứng bất kỳ lúc nào (ngoài phím `Esc`).
2. **Tối ưu dung lượng file `swarm.js`:**
   - File gốc khoảng 149KB, nếu deploy production nên minify để trang tải nhanh hơn.
3. **Thêm tương tác phản hồi liên hệ (Contact Toast):**
   - Bổ sung nút "Copy Email" hoặc "Copy Số điện thoại" kèm toast thông báo nổi để nhà tuyển dụng thao tác trong 1 click.
4. **Kiểm tra độ tương phản (A11y Contrast):**
   - Rà soát các text mờ (`--ink3`) trong chế độ Dark mode để đảm bảo đạt chuẩn WCAG AA khi đọc trên màn hình độ sáng thấp.

---

## 📝 Cập nhật nội dung ngày 16/11/2026 — AGY Content Handoff (`docs/wireframes/portfolio-home.html`)

- **Phạm vi thực hiện:** Chỉ cập nhật phần chữ/nội dung tiếng Việt hiển thị trên [portfolio-home.html](wireframes/portfolio-home.html); giữ nguyên CSS, class names, bố cục hero chữ PORTFOLIO đỏ sau người, `portfolio-motion.js`, `index.html` production và các trang phụ. Không commit, push, deploy hay thay đổi cấu hình model/provider.
- **Định vị & độ chính xác sự thật:**
  - Nhấn mạnh trọng tâm **Scrum Master / Project Coordinator** (facilitation, impediment removal, coaching, kết nối stakeholder, DoD/Shift-Left). **PSPO II** (Scrum.org · 11/2026) đặt ở vai trò bổ trợ góc nhìn Product Owner về Product Goal, giá trị, ưu tiên và backlog. Không dùng danh xưng Founder.
  - Bổ sung học vấn **RMIT University (Cử nhân CNTT, 2020–2023)**, **RSB (12/2025)** và làm rõ **AWS Cloud Practitioner Essentials (11/2026)** là khóa học nền tảng (không phải chứng chỉ AWS Certified).
  - Rà soát lại **4 mốc kinh nghiệm** từ CV [NGUYEN-DANG-DUONG-TopCV.vn-121126.125202.pdf](file:///E:/Dowload/NGUYEN-DANG-DUONG-TopCV.vn-121126.125202.pdf) (đường dẫn `041126` trên Desktop không tồn tại trên đĩa), hiển thị mới nhất trước (`07/2026–10/2026 Kazuo Game` → `11/2025–05/2026 Sabo Game PC/SM` → `03/2024–11/2025 Sabo Game QA Leader` → `09/2023–12/2023 Koei Tecmo Viet Nam Tester`) và lộ trình 4 bước từ `09/2023`; không bịa số liệu chưa xác minh hoặc khoảng trống thời gian.
  - **Cosu:** mô tả rõ 3 mô hình thuê/mua/trao đổi + Shop OS và điều phối sprint trên Linear; loại bỏ các cụm chưa xác minh ("đầu tiên tại VN", "12+ sprints", "100% sprint goals", "0 blockers").
  - **SkillToBand:** đã xác minh an toàn qua tài liệu công khai và lịch sử git tác giả `duong141001` tại `E:/Projects/SkillToBand` (không chạy code, không đọc `.env`/secrets, không chạm file dự án đó). Cập nhật mô tả thật về ứng dụng học tiếng Anh chuyên ngành & luyện đề 4 kỹ năng cùng quy trình PRD/sprint/kiểm thử; vẫn giữ nhãn minh họa chữ (không phải ảnh giao diện thật).
- **Kiểm tra sau chỉnh sửa:** `chrome-devtools-mcp` đang bị khóa profile bởi phiên trình duyệt khác (`chrome-profile`) nên không dùng trực tiếp để tránh gián đoạn; đã kiểm tra thay thế bằng Chrome headless cô lập (`puppeteer-core`, profile tạm + HTTP server cục bộ tạm) ở desktop `1440×1000` và mobile `375×812` (cả normal và `prefers-reduced-motion: reduce`), chụp ảnh đối chiếu không chồng lấp chân dung, không tràn ngang, 25/25 phần tử reveal hiển thị sau cuộn, 6/6 liên kết điều hướng nội trang đúng đích. Chi tiết tại [20261116-agy-content-result.md](handoffs/20261116-agy-content-result.md).
