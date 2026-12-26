# Shoptet cache-bust versions (`?v=`)

Live HTML links custom CSS/JS with long cache. After Julie uploads a file, she bumps `?v=` in the shop HTML head and reports the new number here (or we update this file when she reports).

**Agents never upload via admin.** Julie owns File Manager + version bumps.

| File | Live path | Current `v=` | Notes |
|------|-----------|--------------|--------|
| `styles/fonts.css` | `/user/documents/upload/styles/fonts.css` | `3` | |
| `styles/base.css` | `/user/documents/upload/styles/base.css` | `5` | |
| `styles/home.css` | `/user/documents/upload/styles/home.css` | `11` | **re-upload** → bump to **`12`** (hairline under last hair-type split + Pořádáme mobile picture) |
| `styles/navigation.css` | `/user/documents/upload/styles/navigation.css` | `23` | **re-upload** → bump to **`24`** (mobile gutter 16px) |
| `styles/style.css` | `/user/documents/upload/styles/style.css` | `51` | |
| `scripts/nav.js` | `/user/documents/upload/scripts/nav.js` | `3` | |

`banner.html` is not a File Manager asset — paste into homepage **textový banner** when content changes.

## Next upload (2026-12-26, after v11 went live)

1. Upload `assets/home/optimized/workshopy-mobile.jpg` to `/user/documents/upload/assets/home/workshopy-mobile.jpg`.
2. Replace `styles/home.css` (delete then upload) → záhlaví `home.css?v=12`.
3. Replace `styles/navigation.css` (delete then upload) → záhlaví `navigation.css?v=24`.
4. Paste the current `banner.html` into the homepage textový banner (Pořádáme `<picture>`).
5. Hard refresh homepage below 1024px (header, open menu incl. currency row, Pořádáme) and check 1024px+.

## History

| Date | Change |
|------|--------|
| 2026-12-26 | Mobile Pořádáme background `workshopy-mobile.jpg` via `<picture>` → home.css→12 (same pending bump), banner paste. |
| 2026-12-26 | Mobile nav: header/menu/currency side inset 20→16px (currency row no longer double-inset) → navigation.css→24 (pending). |
| 2026-12-26 | Mobile: hairline under „Lupy a mastné vlasy“ → home.css→12 (pending). |
| 2026-12-26 | Julie uploaded homepage mobile T0–T10: home.css→11 live, banner pasted, mobile images live. |
| 2026-12-26 | Homepage mobile T0–T10 vs mobile-final-2; 8 new split mobile crops; hero.jpg from 600px → home.css→11 (pending), banner paste. |
| 2026-12-23 | Homepage below 1024 matches mobile-final-2; hero uses hero-mobile.png → home.css→11, banner paste. |
| 2026-12-21 | Homepage below 1024: equal 2×2 cards, Pořádáme content width → home.css→10. |
| 2026-12-20 | Desktop subpage content width matches nav column → navigation.css→23. |
| 2026-12-20 | Desktop subpage hairline under bottom nav → navigation.css→22, nav.js→3. |
| 2026-12-20 | Restore full-width split hairlines; enlarge category arrow hit area → home→9. |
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
