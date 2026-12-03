# Personal project full-role ownership verification report

Date: 2026-11-16. Scope: narrow text-wrap and copy verification in `#du-an` of `docs/wireframes/portfolio-home.html`.

## Snapshot
- HTML: `docs/wireframes/portfolio-home.html` — SHA256 `E869CE355407DF7FC4B8CFEDACD626EB0E28752F04E24491756E4F11861F1DB0`.
- Motion JS unchanged: `docs/wireframes/portfolio-motion.js` — SHA256 `2DF9A3262A3B1F0BC2DE58A1F113A1029D3B40C555B6F13621CC9DA7C582D20B`.
- Production entry unchanged: `index.html` — SHA256 `265625E6AF52846F03DEE78805FAE27787917E5AEBB454F9818A3ED9A141DF41`.
- Owner portrait & logos unchanged: `portrait-owner-monochrome.png` (`BE734308FD7055333C0D32F21E5495FB0402847179E5FAEF9FD5F3B0965C6647`), `portrait-owner-source.png` (`570DC0497F931EA467CC1B15FAF4BCEFEF4479EF0875969952C4CE920C86241E`), `cosu-logo.svg`, `skilltoband-logo.svg`.

## Verification matrix (Source grep + Live Chrome DevTools MCP)

| Tool / Viewport | Action | Expected | Observed | Outcome | Evidence |
| --- | --- | --- | --- | --- | --- |
| Source grep (`Select-String`) | Verify old narrow contribution strings absent and new full-role + SDLC copy + owner portrait active | Old `Phần phụ trách:` & old intro absent; exact new copy + `portrait-owner-monochrome.png` present | `0` old matches; exact intro, Cosu `.contribution`, SkillToBand SDLC `.contribution`, and `portrait-owner-monochrome.png` present | PASS | CLI output |
| Live DevTools MCP (`isolatedContext=agy-project-ownership`, `1440×1000` normal) | Scroll `#du-an`, check wrap/overflow/opacity/portrait/console, capture screenshot | `0` overflow, exact copy visible (`opacity: 1`), portrait loaded `1086`, `0` console errors | `docWidth: 1425/1440`, `portraitLoaded: true` (`portrait-owner-monochrome.png`), `Cosu` `576×367`, `SkillToBand` `576×394`, both `opacity: "1"`, `0` console errors | PASS (Live DevTools MCP) | [devtools-desktop-projects.png](devtools-desktop-projects.png) |
| Live DevTools MCP (`375×812x2,mobile,touch`) | Emulate mobile, scroll `#du-an`, check `.contribution` wrap/overflow, capture screenshot | `0` overflow, `.contribution` wraps cleanly within `343px`, `opacity: "1"` | `docWidth: 375/375`, both `.contribution` blocks `343×151`, `opacity: "1"` | PASS (Live DevTools MCP) | [devtools-mobile-projects.png](devtools-mobile-projects.png) |

## Remaining limits & gaps
- Isolated DevTools tab (`pageId: 4`) was closed cleanly, leaving `3: about:blank` untouched.
- Reduced motion was not re-run for this text-only edit (no JS/CSS/animation rules changed; covered in prior snapshots).
- Independent third-party QA, physical touch hardware, owner final visual sign-off, and production integration into `index.html` remain **PENDING**.
