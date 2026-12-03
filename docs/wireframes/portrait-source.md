# Portrait provenance

## Active owner-supplied portrait (2026-11-16)
- **Supplied original source:** Copied from owner-supplied temp file `C:/Users/kudos/AppData/Local/Temp/orca-paste-1794830606680-801c793d-b817-4841-98b9-15f56ab35d1e.png` to persistent local file `portrait-owner-source.png` (SHA256 `570DC0497F931EA467CC1B15FAF4BCEFEF4479EF0875969952C4CE920C86241E`), `1086×1448` RGBA, alpha range `0–255` (transparent background). Source preserved unchanged.
- **Active monochrome asset (`portrait-owner-monochrome.png`):** Generated locally offline using `python -I` + Pillow (`ImageOps.grayscale` on RGB converted back to RGBA with the original alpha channel reattached byte-for-byte; SHA256 `BE734308FD7055333C0D32F21E5495FB0402847179E5FAEF9FD5F3B0965C6647`), `1086×1448` RGBA, verified `R=G=B` on every pixel (`diff_rg: None`, `diff_gb: None`) and `alpha_exact: True` (`0–255`).
- **Processing & usage:** No background-removal service, remote API, or AI image generation was used. CSS renders `.portrait` over the `PORTFOLIO` SVG (`z-index: 1` over `z-index: 0`) with bottom-edge fade mask (`linear-gradient`) and `brightness(.8)`. Supplied directly by the portfolio owner for monochrome preview use; no broader external licensing audit claimed.

## Retired placeholder (retained on disk, no longer rendered)
- Downloaded 2026-11-16 from `https://pngimg.com/uploads/man/man_PNG6531.png`
- Local file: `portrait-placeholder.png` (SHA256 `04A1512DEB3CA90120E8168976FFBF9E040E1EE210E24491756E4F11861F1DB0`), `900×1520` RGBA, alpha `0–255`.
- Historical placeholder only; image reuse rights were not verified and it must NOT be deployed to production. Replaced in `portfolio-home.html` by `portrait-owner-monochrome.png` on 2026-11-16.
