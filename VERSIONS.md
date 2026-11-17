# Shoptet cache-bust versions (`?v=`)

Live HTML links custom CSS/JS with long cache. After Julie uploads a file, she bumps `?v=` in the shop HTML head and reports the new number here (or we update this file when she reports).

**Agents never upload via admin.** Julie owns File Manager + version bumps.

| File | Live path | Current `v=` | Notes |
|------|-----------|--------------|--------|
| `styles/fonts.css` | `/user/documents/upload/styles/fonts.css` | `3` | |
| `styles/base.css` | `/user/documents/upload/styles/base.css` | `5` | |
| `styles/home.css` | `/user/documents/upload/styles/home.css` | `7` | |
| `styles/navigation.css` | `/user/documents/upload/styles/navigation.css` | `18` | **re-upload** → bump to **`20`** (ham/logo/tools exact mid-Y) |
| `styles/style.css` | `/user/documents/upload/styles/style.css` | `50` | |
| `scripts/nav.js` | `/user/documents/upload/scripts/nav.js` | _(missing `?v=`)_ | **re-upload** → add **`?v=2`** (ensure cart link on /kosik/) |

`banner.html` is not a File Manager asset — paste into homepage **textový banner** when content changes.

## Next upload (header mid-Y fix 2026-11-17c)

1. Replace `styles/navigation.css` + `scripts/nav.js` (delete then upload).
2. Záhlaví: `navigation.css?v=20`; `nav.js?v=2`.
3. Hard refresh https://759082.myshoptet.com/ and `/kosik/`.

## History

| Date | Change |
|------|--------|
| 2026-11-17 | Ham/logo/tools exact vertical mid (44px slot + abs glyph) → css→20. |
| 2026-11-17 | Header: logo 50px, ham optical center, cart/search on /kosik/ → css→19, nav.js→2. |
| 2026-11-17 | Live bugs: kill 64px mobile gutter, fullscreen menu, hide submenu commas, restore header → base→5, home→7, css→18. |
| 2026-11-17 | UX: left/fullscreen drawer, close X, accordion + arrow split, gutters → css→17, nav.js→2. |
| 2026-11-17 | Bugfix: contacts overlap, CSS-only hamburger, menu color/width → css→16. |
| 2026-11-17 | Mobile nav &lt;1024: css→15, nav.js, menu.svg optional. |
| 2026-11-14 | Synced live `v=` from homepage `<link>`. |
| 2026-10-28 | Seeded from live homepage `<link>` tags. |
