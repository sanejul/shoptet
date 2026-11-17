# Shoptet cache-bust versions (`?v=`)

Live HTML links custom CSS/JS with long cache. After Julie uploads a file, she bumps `?v=` in the shop HTML head and reports the new number here (or we update this file when she reports).

**Agents never upload via admin.** Julie owns File Manager + version bumps.

| File | Live path | Current `v=` | Notes |
|------|-----------|--------------|--------|
| `styles/fonts.css` | `/user/documents/upload/styles/fonts.css` | `3` | |
| `styles/base.css` | `/user/documents/upload/styles/base.css` | `4` | |
| `styles/home.css` | `/user/documents/upload/styles/home.css` | `6` | |
| `styles/navigation.css` | `/user/documents/upload/styles/navigation.css` | `16` | Live 2026-11-17; **re-upload pending** (UX: left drawer, accordion, gutters) → bump to **`17`** |
| `styles/style.css` | `/user/documents/upload/styles/style.css` | `50` | |
| `scripts/nav.js` | `/user/documents/upload/scripts/nav.js` | _(add `?v=`)_ | **re-upload** (arrow vs label accordion) — bump/add **`?v=2`** (or +1 if already versioned) |

`banner.html` is not a File Manager asset — paste into homepage **textový banner** when content changes.

## Next upload (mobile nav UX)

1. Replace `styles/navigation.css` + `scripts/nav.js` (delete then upload).
2. Záhlaví: `navigation.css?v=17`; `nav.js?v=2` (add if missing).
3. Hard refresh https://759082.myshoptet.com/

## History

| Date | Change |
|------|--------|
| 2026-11-17 | UX: left/fullscreen drawer, close X, accordion + arrow split, gutters → css→17, nav.js→2. |
| 2026-11-17 | Bugfix: contacts overlap, CSS-only hamburger, menu color/width → css→16. |
| 2026-11-17 | Mobile nav &lt;1024: css→15, nav.js, menu.svg optional. |
| 2026-11-14 | Synced live `v=` from homepage `<link>`. |
| 2026-10-28 | Seeded from live homepage `<link>` tags. |
