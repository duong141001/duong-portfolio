# AGY SkillToBand horizontal logo background removal result

Date: 2026-11-16
Handoff brief: `docs/handoffs/20261116-agy-logo-transparent.md` (addendum superseding keep-white-canvas guidance in `20261116-agy-skilltoband-brand-update.md`)
Prior serial dependencies: `docs/handoffs/20261116-agy-bilingual-portfolio.md` & `docs/handoffs/20261116-agy-skilltoband-brand-update.md` (**DONE** on local preview)
Status: **DONE** (real RGBA transparent horizontal `SkillToBand` derivative integrated into both VI and EN preview pages; pending independent QA, owner visual approval, and production integration)

## Changed files & final hashes (SHA256)
- `docs/wireframes/skilltoband-logo-horizontal-transparent.png` — SHA256 `E112D6C6CBFDC1027ECC0691DD9E0A210CE51BCE8D572D9251FFD0F8E0263CF1`
  - Created locally (`python -I`, Pillow + NumPy, no remote API or ML service) from unmodified `docs/wireframes/skilltoband-logo-horizontal.png` (`1872×424`, `RGB` -> `1872×424`, `RGBA`). Derived hash intentionally differs from unmodified source copy (`7281B5AA...AD6`).
  - Uses eroded-interior core color propagation (`diff_w > 215` eroded 1px) + 2px boundary gating + linear background projection against `(255, 255, 255)` to cleanly remove outer white borders, S negative-space staircase backdrop, and enclosed counters (`o`, `B`, `a`, `d`) while preserving exact `1872×424` dimensions, full `S` symbol + `SkillToBand` lettering, and original navy (`~#112943`) / teal (`~#109c88`) colors with zero recoloring or CSS blend hacks.
- `docs/wireframes/portfolio-home.html` — SHA256 `75FFDF9FAD3D93CCA3A1266212E26D2D4B4A5C0BFC8BE7932D735F7591601574`
  - Updated line 516 `<img class="project-logo skilltoband" src="skilltoband-logo-horizontal-transparent.png" width="1872" height="424" alt="Logo SkillToBand với biểu tượng chữ S bậc thang" loading="lazy">`, preserving responsive `width: min(78%, 380px)` / shared `height: 120px` / `object-fit: contain`.
  - Shortened only the `.project-art` `<small>` category subtitle (line 517) per subsequent user copy correction to `"Tiếng Anh chuyên ngành"` (matching Cosu's short category label format while preserving `.project-body`, SVG motion traces, bilingual links, portrait, skills, and career copy).
- `docs/wireframes/portfolio-home-en.html` — SHA256 `66D6F5674E8C65A5141684C94EBDE0E5EBC0FADD421F8C722CD4CD6BEC7BB9B7`
  - Updated line 516 equivalently to `src="skilltoband-logo-horizontal-transparent.png"` (`alt="SkillToBand logo with staircase S symbol and wordmark"`).
  - Updated line 517 `<small>` artwork category label to exact `"English for Specific Purposes"` while leaving `.project-body` intact.
- `docs/wireframes/project-logo-sources.md` — documented transparent derivative generation, preserved unmodified source copy, retired icon/SVG retention, and dark-navy-on-dark contrast observation.
- `.claude/features/portfolio-home.md` & `docs/PORTFOLIO_STATUS.md` — updated active asset state & verification notes.
- `docs/qa/20261116-portfolio-skilltoband-brand-update/` — updated `report.md` and saved 4 live transparent screenshots (`desktop-vi-transparent.png`, `desktop-en-transparent.png`, `mobile-en-transparent.png`, `mobile-vi-transparent.png`).
- `docs/handoffs/20261116-agy-logo-transparent-result.md` — this addendum result report (plus pointer added in `20261116-agy-skilltoband-brand-update-result.md`).

## Unchanged & retained source/protected files (verified SHA256)
- `docs/wireframes/skilltoband-logo-horizontal.png` (unmodified local horizontal source copy): `7281B5AAA9753DF7012BC7D8A72E24B989011DDCAF30690D4FC094F3EF1ADAD6`
- `docs/wireframes/skilltoband-logo.png` (retired square icon retained unused on disk): `080CA7156A03A9C6F2F28625D7B8756C491A443E7BC5AAECDBD2CC4E48836B4B`
- `docs/wireframes/skilltoband-logo.svg` (retired blue SB SVG retained unused on disk): `69D722054AD95060292DCDFE2F7679D207AEA0B673EC2D974F72D17455033373`
- `docs/wireframes/portfolio-motion.js`: `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`
- `index.html`: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`
- `docs/wireframes/portrait-owner-monochrome.png`: `BE734308FD7055333C0D32F21E5495FB0402847179E5FAEF9FD5F3B0965C6647`
- External worktree `C:/Users/kudos/.codex/worktrees/skilltoband-logo/SkillToBand` untouched; `about.html`, `case-studies.html`, `app.js`, global settings, and git commit/push/deploy state untouched; no subagents or model changes.

## Actual checks & remaining gaps
- **RGBA matte & dark-composite check (`python -I`):** Confirmed `1872×424` RGBA, alpha `0..255`, all four corners `0`, `220,190` opaque / `11,759` semi-transparent edge / `561,779` fully transparent pixels; inspected zoomed dark `#100c0c` composites confirming clean anti-aliased edges and zero white halos or stray speckles.
- **Source & grep checks:** Confirmed unmodified source `skilltoband-logo-horizontal.png` retains exact external SHA256 (`7281B5AA...AD6`), and both VI and EN pages actively reference only `skilltoband-logo-horizontal-transparent.png`.
- **Live Chrome DevTools MCP (`isolatedContext=agy-logo-transparent` + `agy-subtitle-fix`, temp HTTP cleaned up & tab closed cleanly):**
  - Desktop `1440×1000` (VI -> EN) and Mobile `375×812` (EN -> VI): `skilltoband-logo-horizontal-transparent.png` loaded HTTP `[200]`, rendered cleanly within `380×120` desktop / `266×120` mobile (`object-fit: contain`), short category labels (`"Tiếng Anh chuyên ngành"` and `"English for Specific Purposes"`) rendered cleanly on a single `16px` line at both widths with `.project-body` preserved intact, `0` overflow (`1425/1440`, `375/375`), `0` console errors/issues, `VI <-> EN` links working smoothly, and updated screenshots saved & visually inspected cleanly over `.project-art`.
- **Honest visual observation & remaining acceptance gaps:** The transparent staircase and letter counters integrate cleanly without white halos; preserving original dark navy ink (`~#112943`) over the dark `#100c0c` / `#4a0b13` card gives `SkillTo` lower contrast than bright teal `Band`. Independent third-party QA, physical touch hardware verification, owner visual approval of dark-surface contrast, and production integration into `index.html` remain **PENDING**.
