# Shoptet cache-bust versions (`?v=`)

Live HTML links custom CSS/JS with long cache. After Julie uploads a file, she bumps `?v=` in the shop HTML head and reports the new number here (or we update this file when she reports).

**Agents never upload via admin.** Julie owns File Manager + version bumps.

| File | Live path | Current `v=` | Notes |
|------|-----------|--------------|--------|
| `styles/fonts.css` | `/user/documents/upload/styles/fonts.css` | `3` | |
| `styles/base.css` | `/user/documents/upload/styles/base.css` | `5` | |
| `styles/home.css` | `/user/documents/upload/styles/home.css` | `10` | **re-upload** → bump to **`11`** (mobile homepage T0–T10 match, see `temp/home-mobile-plan.md`) |
| `styles/navigation.css` | `/user/documents/upload/styles/navigation.css` | `23` | |
| `styles/style.css` | `/user/documents/upload/styles/style.css` | `51` | |
| `scripts/nav.js` | `/user/documents/upload/scripts/nav.js` | `3` | |

`banner.html` is not a File Manager asset — paste into homepage **textový banner** when content changes.

## Next upload (homepage mobile T0–T10, 2026-12-26)

Live is still `home.css?v=10` and the old banner; none of the mobile images are uploaded yet (all 404).

1. Upload to `/user/documents/upload/assets/home/` (from `assets/home/optimized/`):
   - `hero-mobile.png`
   - `banner-byliny-mobile.jpg`, `banner-barvy-mobile.jpg`
   - `jemne-vlasy-mobile.jpg`, `silne-vlasy-mobile.jpg`, `mastne-vlasy-mobile.jpg`
   - `barveni-doma-mobile.jpg`, `barveni-v-salonu-mobile.jpg`, `konzultace-mobile.jpg`
   - `kurz-barveni-mobile.jpg`, `skoleni-mobile.jpg`
2. Replace `styles/home.css` (delete then upload).
3. Záhlaví: `home.css?v=11`.
4. Paste the current `banner.html` into the homepage textový banner.
5. Hard refresh homepage below 600px, 600–1023px and at 1024px+.

Below 600px the hero uses `hero-mobile.png` (darkened); from 600px it uses `hero.jpg`. Below 1024px the
content is one full-width column with a 16px inset; split photos use the `*-mobile.jpg` crops.
Desktop from 1024px is unchanged. Open: Pořádáme mobile background (see plan).

## History

| Date | Change |
|------|--------|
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
