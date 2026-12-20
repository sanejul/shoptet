# Shoptet cache-bust versions (`?v=`)

Live HTML links custom CSS/JS with long cache. After Julie uploads a file, she bumps `?v=` in the shop HTML head and reports the new number here (or we update this file when she reports).

**Agents never upload via admin.** Julie owns File Manager + version bumps.

| File | Live path | Current `v=` | Notes |
|------|-----------|--------------|--------|
| `styles/fonts.css` | `/user/documents/upload/styles/fonts.css` | `3` | |
| `styles/base.css` | `/user/documents/upload/styles/base.css` | `5` | |
| `styles/home.css` | `/user/documents/upload/styles/home.css` | `7` | **re-upload** → bump to **`8`** (homepage Figma match) |
| `styles/navigation.css` | `/user/documents/upload/styles/navigation.css` | `21` | |
| `styles/style.css` | `/user/documents/upload/styles/style.css` | `50` | |
| `scripts/nav.js` | `/user/documents/upload/scripts/nav.js` | `2` | |

`banner.html` is not a File Manager asset — paste into homepage **textový banner** when content changes.

## Next upload (homepage Figma 2026-12-20)

1. Paste `banner.html` into homepage **textový banner** (wordmark as text, category arrows as `href="#"`, Pořádáme / CTA copy).
2. Replace `styles/home.css` (delete then upload).
3. Záhlaví: `home.css?v=8`.
4. Hard refresh https://759082.myshoptet.com/

## History

| Date | Change |
|------|--------|
| 2026-12-20 | Homepage Figma match: hero wordmark text, card arrows 2px links, split photo flush, Pořádáme + CTA → home→8, banner paste. |
| 2026-11-22 | Hide all `ul.menu-level-3` desktop + mobile → css→21. |
| 2026-11-17 | Ham/logo/tools exact vertical mid (44px slot + abs glyph) → css→20. |
| 2026-11-17 | Header: logo 50px, ham optical center, cart/search on /kosik/ → css→19, nav.js→2. |
| 2026-11-17 | Live bugs: kill 64px mobile gutter, fullscreen menu, hide submenu commas, restore header → base→5, home→7, css→18. |
| 2026-11-17 | UX: left/fullscreen drawer, close X, accordion + arrow split, gutters → css→17, nav.js→2. |
| 2026-11-17 | Bugfix: contacts overlap, CSS-only hamburger, menu color/width → css→16. |
| 2026-11-17 | Mobile nav &lt;1024: css→15, nav.js, menu.svg optional. |
| 2026-11-14 | Synced live `v=` from homepage `<link>`. |
| 2026-10-28 | Seeded from live homepage `<link>` tags. |
