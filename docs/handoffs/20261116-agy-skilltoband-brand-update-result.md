# AGY SkillToBand updated brand assets result

Date: 2026-11-16
Handoff brief: `docs/handoffs/20261116-agy-skilltoband-brand-update.md` (updated per user correction requiring full horizontal brand name lockup; **superseded cleanly for active background removal** by addendum `docs/handoffs/20261116-agy-logo-transparent.md` — see `docs/handoffs/20261116-agy-logo-transparent-result.md` for current active HTML/transparent asset hashes and live QA)
Prior serial dependency: `docs/handoffs/20261116-agy-bilingual-portfolio.md` (**DONE** on local preview pair)
Status: **DONE** (full horizontal `SkillToBand` navy/teal S-staircase lockup integrated byte-for-byte into both VI and EN preview pages; pending independent QA, owner visual approval, and production integration)

## Changed files & final hashes (SHA256)
- `docs/wireframes/skilltoband-logo-horizontal.png` — SHA256 `7281B5AAA9753DF7012BC7D8A72E24B989011DDCAF30690D4FC094F3EF1ADAD6`
  - Byte-for-byte copy of read-only external source `C:/Users/kudos/.codex/worktrees/skilltoband-logo/SkillToBand/static/media/logo/skilltoband-horizontal.png` (`1872×424`, `RGB`), matching source SHA256 `7281B5AAA9753DF7012BC7D8A72E24B989011DDCAF30690D4FC094F3EF1ADAD6`. Preserves complete staircase `S` symbol + `SkillToBand` wordmark, original navy/teal/white source canvas and colors without erasing white, blending hacks, recoloring, or tracing.
- `docs/wireframes/portfolio-home.html` — SHA256 `06C3421E54C5D44EB6D7E8D6B4AEE72DDD4E7C268DDB26714C6D88A0DF6EF0F0`
  - Replaced narrow `.project-logo.skilltoband { width: 120px; }` CSS override with `.project-logo.skilltoband { width: min(78%, 380px); }` inheriting shared `height: 120px; object-fit: contain;` from `.project-logo`.
  - Updated line 516 `<img class="project-logo skilltoband" src="skilltoband-logo-horizontal.png" width="1872" height="424" alt="Logo SkillToBand với biểu tượng chữ S bậc thang" loading="lazy">`.
- `docs/wireframes/portfolio-home-en.html` — SHA256 `05EC2454067855A1BCFDE25C6F798FEC343C0541752379866A33A6858D59114B`
  - Applied identical CSS update and line 516 `<img class="project-logo skilltoband" src="skilltoband-logo-horizontal.png" width="1872" height="424" alt="SkillToBand logo with staircase S symbol and wordmark" loading="lazy">`.
- `docs/wireframes/project-logo-sources.md` — updated provenance table & rationale to document `skilltoband-logo-horizontal.png` (`1872×424`) as active asset and retired both `skilltoband-logo.png` (`512×512`) and `skilltoband-logo.svg` on disk unused.
- `.claude/features/portfolio-home.md` & `docs/PORTFOLIO_STATUS.md` — updated to reflect final horizontal lockup selection cleanly without stale square-icon guidance.
- `docs/qa/20261116-portfolio-skilltoband-brand-update/` — updated `report.md` and 4 final screenshots (`desktop-vi-projects.png`, `desktop-en-projects.png`, `mobile-en-projects.png`, `mobile-vi-projects.png`).
- `docs/handoffs/20261116-agy-skilltoband-brand-update-result.md` — this result report.

## Unchanged & retained unused files (verified SHA256)
- `docs/wireframes/skilltoband-logo.png` (prior square icon retained unused on disk): `080CA7156A03A9C6F2F28625D7B8756C491A443E7BC5AAECDBD2CC4E48836B4B`
- `docs/wireframes/skilltoband-logo.svg` (retired blue SB icon retained unused on disk): `69D722054AD95060292DCDFE2F7679D207AEA0B673EC2D974F72D17455033373`
- `docs/wireframes/portfolio-motion.js`: `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`
- `index.html`: `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`
- `docs/wireframes/portrait-owner-monochrome.png`: `BE734308FD7055333C0D32F21E5495FB0402847179E5FAEF9FD5F3B0965C6647`
- External worktree `C:/Users/kudos/.codex/worktrees/skilltoband-logo/SkillToBand` untouched; `about.html`, `case-studies.html`, `app.js`, global settings, and git commit/push/deploy state untouched; no subagents or model changes.

## Verification & remaining gaps
- **Hash & source grep:** Confirmed source vs copied `skilltoband-logo-horizontal.png` SHA256 identical (`7281B5AAA9753DF7012BC7D8A72E24B989011DDCAF30690D4FC094F3EF1ADAD6`), `100%` of `#du-an` references on VI and EN point to `skilltoband-logo-horizontal.png` (`1872×424`), and retired icon/SVG remain untouched on disk.
- **Live Chrome DevTools MCP (`isolatedContext=agy-skilltoband-brand-update`, temporary local HTTP `127.0.0.1:4181`, cleanly stopped & closed):**
  - Final sizing (`width: min(78%, 380px)` + shared `height: 120px` `object-fit: contain`) tested across Mobile `375×812` (VI -> EN) and Desktop `1440×1000` (EN -> VI): rendered box `266×120` mobile / `380×120` desktop (`object-fit: contain`), `naturalWidth: 1872`, `naturalHeight: 424`, `0` overflow (`375/375` & `1425/1440`), `<no console messages found>` (`0` console errors and `0` lazy-load dimension issues), working native `VI <-> EN` navigation, and all 4 final screenshots visually inspected with complete readable wordmark/symbol, subtitle, and corner SVG traces clear.
- **Remaining acceptance gaps:** Independent third-party QA, physical mobile touch hardware verification, owner visual approval of the white-canvas lockup inside dark `.project-art`, and production integration into `index.html` remain **PENDING**.
