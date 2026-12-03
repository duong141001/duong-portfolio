# Design B implementation handoff

Date: 2026-11-16. Owner: duong-portfolio-e3. Status: DONE_WITH_CONCERNS — preserve-A-header/hero delta stable, ready for independent QA retest, not accepted design.

## Approved Cosu copy — 2026-11-17 (current frozen candidate)

Applied the exact user-approved VI Cosu description and exact corresponding EN text relayed by coordinator, changing only the first Cosu dd in each page. VI begins “Nền tảng thuê, mua bán và trao đổi trang phục cosplay giữa khách hàng…” and ends “…đến nhận và trả đồ.” EN begins “A platform for customers, shops and sellers…” and ends “…to pickup and returns.” Full exact wording is recorded in feature B and the HTML.

Frozen SHA256 VI `D82039B7E0FED6CEC3C376506CD524C854138F1D27AA7A6BE437F13F4B3242B1`; EN `87A0B229E7B6166AAF1A65EA903FB4A506EF8BD5E78A0EAEA685ED6D42443842`; JS unchanged `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`. Exact text once/page and byte-restoration hashes6FAF/5F12 passed, proving only requested dd changed. CSS parity passed. Labels/layout rules/links/resources/motion/other copy preserved; natural text reflow not measured. Feature updated; candidate frozen for QA. No browser/server restart, runtime claim, commit or deploy. Outstanding browser/CTA/visual acceptance remains separate.

## Project caption removal — 2026-11-17 (previous frozen candidate)

User requested removal of explanatory project captions, relayed by coordinator. Removed four figcaptions total (two per language) and only their unused CSS rule in both B pages. No substitute explanation added. Image alt text, images, anchors/resources, preview/header notes and other copy unchanged. No A/sharedJS/index/assets edits.

Frozen SHA256 VI `6FAF0FF4BB1B44916E9B07C304F5DE0A09BA576EAEC00EC143B71DDDE960441B`; EN `5F12DC531A3156A89866BF5CF1664A7FBEC622A8572879CE5B2231C3ACF8714B`; JS remains `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`. Static checks found no figcaption/removed text and three images per page. Re-inserting exactly the removed captions/rule reproduced previous55C00/662A byte hashes, proving surgical delta and unchanged links/assets/alt. Feature updated. No runtime or geometry claim; no browser/server probe/start/restart, no commit/deploy. Coordinator reports server now200 after a separate new user request; earlier killed-server status is historical, browser/CTA acceptance not established by this owner.

Reviewer61 closed all six editorial findings on preceding55C00/662A per coordinator; current delta only removes captions/rule. Source frozen for QA03/coordinator retest. Status DONE_WITH_CONCERNS pending independent technical/browser/visual acceptance.

## Review repair — 2026-11-17 (previous frozen candidate)

Coordinator verified QA03 source finding: changed skip-link text `white` → `var(--paper)` in both pages, keeping background and geometry. A byte-hash restoration check confirmed this intermediate edit changed only that declaration relative to AD3/AA35. Intermediate hashes E326240…/A2121A7… were not handed off as final; editorial changes below supersede them. Calculated source-token contrast is 17.64:1, not rendered focus acceptance. A first CSS parity assertion used raw CRLF/LF strings and failed; normalised text CSS parity passed. No browser workaround.

Also implemented all reviewer61 requested findings 1–6 from `docs/qa/20261117-portfolio-content-final-review.md`, verified against the interview handoff: EN past-employment tense; concrete Sabo whole-feature QA handoff/bug queue and Task Log/Blocked Time analysis; clarify missing requirements wording; remove repeated Cosu full-role inventory and simplify SkillToBand SDLC learning; keep PM-origin only in hero and distinct Sabo recognition/promotion context in career; fix VI mentoring grammar. No optional polish, new outcome metric, intervention date, release claim or employed PO/PM title added. Copy can naturally reflow; no new geometry claim.

Frozen VI SHA256 `55C00EDA0AF9C55A433F5404528CF510A920B6C1F8348CF192D06BEB74BE7676`; EN `662A1DC415BAE6CE1E2995A90D37D1FFA87BD1773C5371B38E9193F6B674543B`; B JS unchanged `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`. Feature updated. Static regression passed: IDs, local anchors/assets, own-page CTA, CSS/tag parity, `node --check`. One check printed approximate contrast17.66 before the actual calculation returned17.64; the latter is the measured source calculation. Reviewer61/QA03 must independently retest. Runtime still BLOCKED, CTA landing not accepted. No changes to A/index/sharedJS/assets, no process/server/browser restart, no commit/deploy. Status DONE_WITH_CONCERNS pending independent retest.

## VI/EN completion — 2026-11-17 (previous frozen candidate)

Status: DONE_WITH_CONCERNS — source implementation ready for independent review/QA; browser acceptance BLOCKED, not production-ready or deployed. Acceptance source: `docs/handoffs/20261117-portfolio-completion.md`. Historical sections below are superseded, including VI-only status and old geometry measurements.

### Changed files and content

- `docs/wireframes/portfolio-home-b.html`: product-perspective aside replaces credential promotion; Product Thinking added to skills; PSPO II learning purpose tied to coordination and future career direction; AWS copy confirms small-service self-hosting without invented specifics. Internal evidence-backlog notes removed, honest logo captions retained.
- New `docs/wireframes/portfolio-home-b-en.html`: equivalent complete English content, identical CSS and decorative SVG, native B-only language navigation and respective explicit project CTA.
- `.claude/features/portfolio-home-b.md`: current behavior, hashes, checks and limitations updated. B motion JS unchanged. No A VI/EN, index, shared JS or asset changes; protected hashes match the table below.

### Frozen SHA256

| Candidate | SHA256 |
|---|---|
| B VI | `AD3C450389C4739508BEE22E24EE1B42008C42C3C9762EC9BEBFA70AA565AF17` |
| B EN | `AA35A36E3F5E2B7E5CC281C8A9A970C956F077C670DEE036032B8CEE76A93AE0` |
| B JS | `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895` |

### Owner checks and honest gaps

Python standard-library HTMLParser assertions passed for both pages: unique IDs, existing local files and fragment destinations, explicit own-page CTA, four job entries/two projects, identical VI/EN element-tag sequence and CSS. Node syntax check for B JS passed. These are source checks, not a validating HTML linter, rendered accessibility test or independent semantic review. Initial long shell translation command failed to parse before execution; EN was subsequently authored locally and exact CSS/SVG synchronized from VI; checks above apply to the resulting files.

Source CTA investigation found native anchors, no base/click interception/scroll API/smooth-scroll rule. Portrait has intrinsic dimensions; logo images have declared dimensions and fixed CSS height. Web fonts use display=swap; logos use lazy loading, but neither proves the historical -1247px landing cause. No speculative JS change. QA must inspect actual click/deep-link/Back/Forward landing after assets settle on both languages, not just URL.

No new browser/server/process, restart, bridge probe or config change. Server8771 was killed for memory and QA bridge is locked; live testing/screenshots/keyboard/console/network/reduced-motion/no-JS remain BLOCKED for this snapshot. Header/hero arrangement remains, text can reflow differently across languages; no current geometry or overflow PASS claimed. Public product screenshots remain unavailable; no fabricated evidence/links/metrics. Reviewer61 owns copy/parity review; QA03 owns independent checks, coordinator owns tracker and final acceptance. No commit/push/deploy or new animation study implementation.

## Hero PM-origin copy — 2026-11-17 (previous stable snapshot)

Only B `.hero-copy` changed per user's new copy instruction relayed by coordinator, after reading feature B/interview: “Tôi định hướng trở thành Project Manager từ đầu và chọn QA làm bước đệm để trực tiếp kiểm thử sản phẩm, tiếp nhận User Feedback. Sau đó, tôi đảm nhiệm vai trò Project Coordinator / Scrum Master, phối hợp giữa PO, Design, Dev và QA để làm rõ yêu cầu và xử lý vướng mắc trong quá trình triển khai.” Preserves actual role vs PM aspiration. No CSS, ordering, motion, asset or A modifications. Explicit B CTA unchanged.

CURRENT HTML SHA256 `7535F1414DF46AC5F8F5D8611699D023D82C806665120534FE9F1C1D001D0CF4`; B JS unchanged `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`. Protected hashes remain table values. C659… is superseded for current acceptance.

Narrow owner check reused task-owned page9 after inventory (pages8blank/9B), no new browser/context/server. After fonts ready, reduced-motion375×812: hero966.5625px,copy183.75px,CTA y901.9375px;1440×1000: hero853.96875px,copy183.75px,CTA y884.359375px; no horizontal overflow in either. Hero/CTA naturally extend52.5px relative to prior sampled layout at both sizes; exact A-height parity is withdrawn because of new copy, not hidden or truncated to force geometry. Layout rules/layering/order remain intact. QA must verify text readability, overlap, landing and new paired screenshots; owner checks are not acceptance. No new animation study proposals implemented.

Status DONE_WITH_CONCERNS: stable for independent QA with copy-reflow disclosed; pending QA/visual acceptance/CTA landing investigation remain open.

## Explicit B CTA — 2026-11-17 (previous stable snapshot)

Hero href changed only from `#du-an` to `portfolio-home-b.html#du-an`, per user request relayed by coordinator. New HTML SHA256 `C65938034BF9E3B00A49707062E256E591D293C2A971F41E1A825585F2F2C7F8`; JS unchanged `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`; node --check passes. No hero geometry/UI or additional animations changed. No base tag, one #du-an, B script does not intercept clicks. Original native fragment was not reproduced navigating to A before edit; do not claim confirmed root cause.

Owner DevTools opened B then clicked CTA uid3_26: URL stayed B and became `http://127.0.0.1:8771/docs/wireframes/portfolio-home-b.html#du-an`. Subsequent sample target top was -1247.234375px, so correct viewport landing has NOT been verified; QA must investigate font/lazy-load/scroll anchoring and landing rather than marking PASS solely from URL. Browser reconnected since old calls; task-owned current page9 in design-b-cta-check. Resource policy received after creation: reuse page9, no extra browser launches/contexts or server restarts, preserve independent QA. No before-fix runtime recording, owner screenshot acceptance or external destination actions. B stable for independent QA first; animation research follows separately without touching this snapshot.

## UI/motion trial — 2026-11-17 (previous stable snapshot)

User request relayed by orchestrator duong-portfolio-97: try UI/effects while preserving A header/hero geometry. Lower B now uses matching red/black editorial tokens/fonts, existing three skill groups and one timeline; SkillToBand image panel stays light neutral. No copy changes apart from page metadata/footer identifying the UI trial. Header/hero geometry rules and markup remain, A/shared files untouched.

Current HTML SHA256 `8741011E2A038CA3852F29D24E1489B95BCE85B3A10C63FA200FF843D93C7EEB`. New independent `docs/wireframes/portfolio-motion-b.js` SHA256 `E25E4D7C96F61C0D56FADC6AA2F1694187890E0813B4E0067FCAE8A99CDDD895`.

Native Web Animations + IntersectionObserver, no external animation dependency:480ms finite reveal once per observed element,1100ms orbit opacity-only intro, rAF/passive timeline progress; lightweight hover/focus CSS. No scroll hijack, infinite animation or hidden-by-default content. Reduced-motion cancels effects, disconnects observers/listeners and restores full static timeline. Shared motion is never loaded/edited.

Owner narrow checks: node --check passed; protected hashes still identical to table below. Live owner context `design-b-ui-owner-check` used existing server8771 (coordinator reports separately user-authorized new server; owner did not restart killed task or add watchers). Mobile375×812 normal: no overflow,header134.1875/hero914.0625/CTA y849.4375 exactly previous geometry,body rgb9,8,8,SB figure rgb238,238,238; B-only script loaded. Desktop1440×1000 reduce: no overflow,header86.1875/hero801.46875,0 running animations,progress inline property removed,0 opacity-zero sampled content. Sampling after scroll saw no active animations, so DO NOT claim empirical midflight reveal verification; QA must sample transitions, verify timeline progress at multiple scroll positions, no-JS/failure fallback and screenshot pair parity. No screenshots/acceptance by owner. B orbit fade is not equivalent to A's full intro, intentionally no movement/size changes in preserved hero.

Stable for independent QA retest; old760AFF11 grayscale and04C9A620 information-first evidence remain historical only. No commit/deploy/model changes/subagents. UI trial is not final visual acceptance; B remains VI-only with EN linking to A; project evidence gap remains. Server may be memory-sensitive; if unavailable report blocker, do not restart without user request.

## Superseding instruction — keep first-screen layout (previous structural snapshot)

The user instructed “bố cục trang đầu cần giữ nguyên”, relayed and scoped by orchestrator to A's header/hero desktop/mobile. Replaced the earlier information-first B hero with A's header/hero markup and scoped CSS (layers, portrait, name/role/copy/CTA/aside, mobile ordering and tablet rules); preserved red/black colors and loaded A's Google fonts only for this region. Lower B sections and their styles remain unchanged. Orbit SVG is static; no shared JS or animations loaded. Content stays visible by default.

**CURRENT B SHA256: `760AFF1135B78E9BE74C9ED2B785EE7C6A5FDE50370DCF73882FC10CCB8D213E`.** Any previous04C9A620 screenshots/checks describe superseded B, not the current eligible comparison.

Narrow live DevTools geometry comparison after fonts settled: at1440×1000 A/B sampled boxes match exactly for notice/header/hero/stage/background title/person/content/name/role/CTA/aside. Header86.1875px, hero801.46875px. At375×812 sampled boxes likewise match exactly: header134.1875px, hero914.0625px, portrait x67.4375/y213.171875/w240.09375/h304, name y559.5625/h48, CTA y849.4375/h45.78125. Neither page overflowed horizontally. CTA is intentionally below initial mobile viewport as in A; the earlier above-fold improvement is withdrawn per explicit user decision. Desktop lower B heights unchanged: skills1056/projects1249/career1403/contact335px; mobile skills2062px unchanged. Geometry sampling is NOT visual approval or animation equivalence.

Header VI links to B. EN retains A's geometry but links to existing A English page, with accessible label explicitly stating B has no English version; there is no new English B. Region is visually preserved while lower B remains grayscale; do not claim a finished consistent themed page. QA must recapture current hash and inspect all five section pairs after fonts load. Protected A hashes below remain identical after delta; feature B updated. Owner stopped editing and handed off stable snapshot.

The remaining sections below document the original implementation/history and protected hashes; information-first hero and original B hash are historical only.

## Output and ownership

- New page: `docs/wireframes/portfolio-home-b.html`.
- Route: http://127.0.0.1:8771/docs/wireframes/portfolio-home-b.html . Root server on 8771 remains running; do not restart others' servers. 8769 belongs to SkillToBand.
- Brief created: `docs/handoffs/20261116-design-b-brief.md`; read orchestrator brief `docs/handoffs/20261116-design-b-comparison.md`.
- Feature docs created: `.claude/features/portfolio-home-b.md`; added only B row to `.claude/features/README.md`.
- No changes to A VI/EN, production, shared motion or assets; no subagents, model/provider changes, commit, push or deploy. Existing A content-repair work remains unresolved and untouched.

## Implemented

Static grayscale, no external dependencies: hero identity/role/CTA before portrait on mobile; concise skills immediately after hero; tools plus four credential/education items; two project descriptions with existing logos and explicit non-screenshot captions; bright neutral SkillToBand logo surface; one newest-first four-job timeline; primary email action and existing professional links. All five section IDs retained. Brand assets remain original colors. No giant decorative background text, orbit, duplicate timeline, generated screenshots, invented metrics, new project links or fake controls. B is Vietnamese-only pending structure approval, not synchronized styling/localization of A.

## Stable hashes

| Protected path | Before SHA256 | After SHA256 |
|---|---|---|
| docs/wireframes/portfolio-home.html | 566FD66CDCE1235BC9523B98D0DD09CFE8DAFF07964AB3E5763BAB75E7A3FC9E | 566FD66CDCE1235BC9523B98D0DD09CFE8DAFF07964AB3E5763BAB75E7A3FC9E |
| docs/wireframes/portfolio-home-en.html | BEF59EABDC5D3DD1EFFCAF45A1BA5193BE3791B1ADB6D9BAC08C88DE4294DEBB | BEF59EABDC5D3DD1EFFCAF45A1BA5193BE3791B1ADB6D9BAC08C88DE4294DEBB |
| docs/wireframes/portfolio-motion.js | 2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B | 2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B |
| index.html | 265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41 | 265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41 |

Historical original B SHA256 (superseded): `04C9A620CC2F98019426D54B86A408DA480CAACF7FA3C278D0F6D1E3C5015D42`. Current preserve-A delta hash is recorded at the top.

## Narrow owner checks only

Live Chrome DevTools page5, isolatedContext `design-b-owner-check`, left separate from QA contexts. No screenshots or acceptance checks performed by owner.

- Page loads with expected title and route.
- Emulated actual innerWidth375/innerHeight812: no horizontal overflow; five sections; no missing native anchor targets; no duplicate IDs; first CTA top≈516/bottom≈564px, height≈48px.
- Portrait loaded immediately; lazy Cosu and SkillToBand images initially not loaded above fold, then both loaded after scrolling to projects. This is expected lazy loading, not a failed resource.
- Emulated actual 1440×1000: no horizontal overflow; four career list items; CTA top≈513/bottom≈561px.
- Skills measured ≈2062px mobile /1056px desktop (A audit ≈4994/2356px); no claim these measures prove readability or design acceptance.
- `git diff --check` exit0. Existing tracked files emitted LF→CRLF warnings; note this command does not inspect newly untracked HTML. No lint/build/test framework exists for this static page in the read README; no fabricated automated test claims.

## QA handoff and gaps

Owner has stopped editing B. QA may now capture A/B pairs for hero, skills, projects, experience and contact at both 1440×1000 and emulated375×812, per orchestrator brief. Measure actual viewport, settle A reveals, record hashes and motion differences. B is static grayscale, so compare hierarchy/layout only, not finished styling or motion parity. Need independent full anchor/keyboard/console/network checks and screenshot inspection; no hardware-touch claim. No verified publishable product screenshots/artifacts supplied, so project evidence gap remains explicit rather than filled with invented UI. Structure approval required before visual styling/codegen or production integration.

Status: DONE_WITH_CONCERNS
Summary: Separate grayscale B is stable and protected A files retain identical hashes; QA can begin the assigned screenshot comparison.
Concerns/Blockers: User structure approval and independent QA pending; project screenshot evidence unavailable; no EN or finished visual B in current scope.
