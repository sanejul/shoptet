# Shoptet cache-bust versions (`?v=`)

Live HTML links custom CSS/JS with long cache. After Julie uploads a file, she bumps `?v=` in the shop HTML head and reports the new number here (or we update this file when she reports).

**Agents never upload via admin.** Julie owns File Manager + version bumps.

| File | Live path | Current `v=` | Notes |
|------|-----------|--------------|--------|
| `styles/fonts.css` | `/user/documents/upload/styles/fonts.css` | `3` | |
| `styles/base.css` | `/user/documents/upload/styles/base.css` | `4` | Seen live 2026-11-14; comment-only change this round — re-upload optional |
| `styles/home.css` | `/user/documents/upload/styles/home.css` | `6` | Seen live 2026-11-14; comment-only change this round — re-upload optional |
| `styles/navigation.css` | `/user/documents/upload/styles/navigation.css` | `15` | Live 2026-11-17; **re-upload pending** (bugfix: contacts/hamburger/menu) → bump to **`16`** |
| `styles/style.css` | `/user/documents/upload/styles/style.css` | `50` | |
| `scripts/nav.js` | `/user/documents/upload/scripts/nav.js` | _(no `?v=` on live)_ | already on live from prior upload; no change this round |
| `assets/icons/menu.svg` | — | — | **not required** — hamburger is CSS-only now (3 lines) |

`banner.html` is not a File Manager asset — paste into homepage **textový banner** when content changes.

## Next upload (bugfix after mobile nav)

1. Upload/replace: **`styles/navigation.css` only** (delete then upload).
2. Záhlaví: `navigation.css?v=16` (was 15).
3. Hard refresh https://759082.myshoptet.com/

## History

| Date | Change |
|------|--------|
| 2026-11-17 | Bugfix after v15: contacts overlap, CSS-only hamburger, menu color/width harden → `navigation.css`→16. |
| 2026-11-17 | Mobile nav &lt;1024: `navigation.css`→15, `nav.js`, `menu.svg` (svg optional now). |
| 2026-11-14 | Synced live `v=` from homepage `<link>` (base 4, home 6, navigation 13). Later live showed navigation 14. |
| 2026-10-28 | Seeded from live homepage `<link>` tags. |
