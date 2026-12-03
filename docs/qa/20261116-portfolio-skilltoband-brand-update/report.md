# SkillToBand updated brand & transparent lockup verification report

Date: 2026-11-16. Scope: active transparent horizontal lockup `docs/wireframes/skilltoband-logo-horizontal-transparent.png` (`1872×424` RGBA) derived locally from preserved source `docs/wireframes/skilltoband-logo-horizontal.png` (`1872×424` RGB) across `docs/wireframes/portfolio-home.html` (VI) and `docs/wireframes/portfolio-home-en.html` (EN).

## Snapshot
- Unmodified local source copy: `docs/wireframes/skilltoband-logo-horizontal.png` — SHA256 `7281B5AAA9753DF7012BC7D8A72E24B989011DDCAF30690D4FC094F3EF1ADAD6` (`1872×424`, `RGB`, exact byte-for-byte match to external source)
- Active transparent RGBA derivative: `docs/wireframes/skilltoband-logo-horizontal-transparent.png` — SHA256 `E112D6C6CBFDC1027ECC0691DD9E0A210CE51BCE8D572D9251FFD0F8E0263CF1` (`1872×424`, `RGBA`)
- Retired assets preserved unused on disk: `docs/wireframes/skilltoband-logo.png` (`080CA715...B4B`) and `docs/wireframes/skilltoband-logo.svg` (`69D72205...373`)
- VI preview HTML: `docs/wireframes/portfolio-home.html` — SHA256 `75FFDF9FAD3D93CCA3A1266212E26D2D4B4A5C0BFC8BE7932D735F7591601574`
- EN preview HTML: `docs/wireframes/portfolio-home-en.html` — SHA256 `66D6F5674E8C65A5141684C94EBDE0E5EBC0FADD421F8C722CD4CD6BEC7BB9B7`
- Unchanged protected files:
  - `docs/wireframes/portfolio-motion.js`: `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`
  - `index.html`: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`
  - `docs/wireframes/portrait-owner-monochrome.png`: `BE734308FD7055333C0D32F21E5495FB0402847179E5FAEF9FD5F3B0965C6647`

## Verification matrix (Local RGBA analysis + Hash/grep + Live Chrome DevTools MCP over HTTP `127.0.0.1:4182`)

| Check / Viewport | Action | Expected | Observed | Outcome | Evidence |
| --- | --- | --- | --- | --- | --- |
| RGBA matte & dark-crop inspection (`python -I`) | Check `1872×424` RGBA dimensions, alpha range `0..255`, corner alpha `0`, dark `#100c0c` composite zoomed crops (`S` staircase & `llToBa` counters) | Alpha `0..255`, corners `0`, solid core preserved, zero white halos or corner artifacts | `(1872, 424)` RGBA, `alpha 0..255`, `corners [0,0,0,0]`, opaque `220,190`, partial `11,759`, transparent `561,779`; eroded-core decontamination removed earlier 1px top/staircase pale rim cleanly | PASS | Python inspection + dark composite visual review |
| Unmodified source, hashes & HTML grep | Confirm `skilltoband-logo-horizontal.png` SHA256 untouched; grep VI & EN for `skilltoband-logo` | Unmodified source preserved (`7281B5AA...`); VI & EN point only to `-transparent.png` | `skilltoband-logo-horizontal.png` matches `7281B5AA...`; both VI & EN line 516 reference `skilltoband-logo-horizontal-transparent.png` (`1872×424`); retired `.png`/`.svg` kept unused on disk | PASS | CLI output |
| Live DevTools MCP Desktop (`1440×1000`, VI -> EN) | Load VI `#du-an`, check `skilltoband-logo-horizontal-transparent.png` `[200]` & `380×120` contain, click `EN`, inspect EN `#du-an` & console | Loaded `[200]`, `1872×424` contained (`380×120`), `0` overflow, `VI->EN` intact, `0` console errors | VI & EN desktop both `380×120` `objectFit: contain`, `naturalWidth: 1872`, `naturalHeight: 424`, `docWidth: 1425/1440`, `200` loaded, `0` console errors/issues on EN (`/favicon.ico` 404 only on first static VI load); dark `#100c0c`/red glow shines cleanly through staircase & counters with zero halos | PASS (visual contrast note recorded below) | [desktop-vi-transparent.png](desktop-vi-transparent.png), [desktop-en-transparent.png](desktop-en-transparent.png) |
| Live DevTools MCP Mobile (`375×812x2,mobile,touch`, EN -> VI) | Scroll SkillToBand card on EN mobile, click `VI`, verify VI mobile `#du-an`, short category subtitles & console | `266×120` contain, single-line `"Tiếng Anh chuyên ngành"` / `"English for Specific Purposes"`, `0` overflow, `EN->VI` works cleanly, `0` console errors | EN & VI mobile both `266×120` `objectFit: contain`, `subtitleHeight: 16px` (`"English for Specific Purposes"` & `"Tiếng Anh chuyên ngành"`), `.project-body` intact, `docWidth: 375/375`, `EN->VI` intact, `0` console errors/issues | PASS (Live DevTools MCP) | [mobile-en-transparent.png](mobile-en-transparent.png), [mobile-vi-transparent.png](mobile-vi-transparent.png) |

## Visual contrast observation & remaining gaps
- **Visual contrast observation (honest note for visual sign-off):** Transparent edges and interior negative-space staircase/counters are crisp with zero white halos on dark `.project-art`. Preserving the brand's unmodified dark navy (`~#112943`) on the `#100c0c` / `#4a0b13` background means the navy `SkillTo` lettering & top S ribbon sit at subdued low contrast compared to bright teal `Band` & bottom S ribbon; no recoloring was applied per brief rules.
- **Cleanup & remaining gates:** Isolated DevTools tab (`pageId: 10`) closed cleanly (`3: about:blank` left intact) and temporary HTTP server (`127.0.0.1:4182`) stopped cleanly. Independent third-party QA, physical touch hardware verification, owner visual approval (specifically confirming acceptable dark-surface contrast of the original navy lettering), and production integration into `index.html` remain **PENDING**.
