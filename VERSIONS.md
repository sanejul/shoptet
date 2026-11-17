# Shoptet cache-bust versions (`?v=`)

Live HTML links custom CSS/JS with long cache. After Julie uploads a file, she bumps `?v=` in the shop HTML head and reports the new number here (or we update this file when she reports).

**Agents never upload via admin.** Julie owns File Manager + version bumps.

| File | Live path | Current `v=` | Notes |
|------|-----------|--------------|--------|
| `styles/fonts.css` | `/user/documents/upload/styles/fonts.css` | `3` | |
| `styles/base.css` | `/user/documents/upload/styles/base.css` | `4` | **re-upload** → bump to **`5`** (mobile `--page-gutter: 0`) |
| `styles/home.css` | `/user/documents/upload/styles/home.css` | `6` | **re-upload** → bump to **`7`** (hn-container 20px inset) |
| `styles/navigation.css` | `/user/documents/upload/styles/navigation.css` | `17` | **re-upload** → bump to **`18`** (fullscreen, commas, header) |
| `styles/style.css` | `/user/documents/upload/styles/style.css` | `50` | |
| `scripts/nav.js` | `/user/documents/upload/scripts/nav.js` | _(missing `?v=`)_ | keep / add **`?v=2`** if not versioned yet |

`banner.html` is not a File Manager asset — paste into homepage **textový banner** when content changes.

## Next upload (live bugs 2026-11-17b)

1. Replace `styles/base.css`, `styles/home.css`, `styles/navigation.css` (delete then upload).
2. Záhlaví: `base.css?v=5`; `home.css?v=7`; `navigation.css?v=18`; `nav.js?v=2` if not already.
3. Hard refresh https://759082.myshoptet.com/

## History

| Date | Change |
|------|--------|
| 2026-11-17 | Live bugs: kill 64px mobile gutter, fullscreen menu, hide submenu commas, restore header → base→5, home→7, css→18. |
| 2026-11-17 | UX: left/fullscreen drawer, close X, accordion + arrow split, gutters → css→17, nav.js→2. |
| 2026-11-17 | Bugfix: contacts overlap, CSS-only hamburger, menu color/width → css→16. |
| 2026-11-17 | Mobile nav &lt;1024: css→15, nav.js, menu.svg optional. |
| 2026-11-14 | Synced live `v=` from homepage `<link>`. |
| 2026-10-28 | Seeded from live homepage `<link>` tags. |
