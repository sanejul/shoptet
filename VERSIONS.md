# Shoptet cache-bust versions (`?v=`)

Live HTML links custom CSS/JS with long cache. After Julie uploads a file, she bumps `?v=` in the shop HTML head and reports the new number here (or we update this file when she reports).

**Agents never upload via admin.** Julie owns File Manager + version bumps.

| File | Live path | Current `v=` | Notes |
|------|-----------|--------------|--------|
| `styles/fonts.css` | `/user/documents/upload/styles/fonts.css` | `3` | |
| `styles/base.css` | `/user/documents/upload/styles/base.css` | `6` | **re-upload** → bump to **`7`** (palette: functional colors removed) |
| `styles/home.css` | `/user/documents/upload/styles/home.css` | `12` | **re-upload** → bump to **`13`** (palette) |
| `styles/navigation.css` | `/user/documents/upload/styles/navigation.css` | `24` | **re-upload** → bump to **`25`** (palette + cart search icon) |
| `styles/style.css` | `/user/documents/upload/styles/style.css` | `53` | **re-upload** → bump to **`54`** (palette + Shoptet template colors → palette + visible link text) |
| `scripts/nav.js` | `/user/documents/upload/scripts/nav.js` | `3` | **re-upload** → bump to **`4`** (mobile cart icon → `/kosik/`) |

`banner.html` is not a File Manager asset — paste into homepage **textový banner** when content changes.

## Next upload (2026-12-30, product detail page)

Upload `style.css`, `nav.js` and `fonts.css` together. `?v=` numbers unchanged until Julie reports the upload.

- `styles/style.css` — product detail: rating block without extra left padding, underlined rating details, Fabrikat H3 price and variant prompt, section H2 title, question block without grey background, Detailní informace with the shop arrow shortened and pointing down beside the text, print and share hidden, black H3 review titles, Inter semibold reviewer names, H3 detail tabs
- `scripts/nav.js` — Detailní informace arrow-link markup
- `styles/fonts.css` — Inter SemiBold latin and latin-ext for reviewer names

## Next upload (2026-12-29, remaining arrow-link buttons)

Upload `style.css` and `nav.js` together. `?v=` numbers unchanged until Julie reports the upload.

- `styles/style.css` — remaining shop buttons as homepage arrow links, registration without Typ zákazníka, empty-cart category arrow links, listing load more, listing plus floating back-to-top with the same long arrow rotated upward, and mobile placement that keeps that arrow off full-width review cards
- `scripts/nav.js` — arrow-link markup for product, listing, login, registration, newsletter, empty cart, leftover conversion buttons, and the floating back-to-top control, including moving that control aside while review cards are on screen

## Next upload (2026-12-28, category listing pages)

Upload `style.css` and `nav.js` together. `?v=` numbers unchanged until Julie reports the upload.

- `styles/style.css` — category title as H3, expandable sections and plain descriptions, opened-section text, filters under the perex in a row, hide “Na skladě”
- `scripts/nav.js` — move listing filters below the category description or expandable sections, including after AJAX filtering

## Next upload (2026-12-28, checkout follow-up 4)

`?v=` numbers unchanged until Julie reports the upload.

- `styles/navigation.css` — desktop nav icons have equal gaps and the cart stays inside the nav edge
- `styles/style.css` — registration arrow link sits closer under the sentence on krok-1

## Next upload (2026-12-28, checkout follow-up 3)

Upload `style.css` and `nav.js` together. `?v=` numbers unchanged until Julie reports the upload.

- `styles/style.css` — registration and login arrow links, cart toasts without icons in palette green/red, cart preview arrow link and item typography
- `styles/navigation.css` — desktop nav icons ordered search, login, cart
- `scripts/nav.js` — registration and login link text, login icon opens the login page on desktop and mobile, cart preview arrow link and bold variant value

## Next upload (2026-12-28, checkout follow-up 2)

`?v=` numbers unchanged until Julie reports the upload.

- `styles/style.css` — cart sections aligned with navigation edges, closer recap arrows, tighter order button text
- `styles/navigation.css` — currency selector hidden on desktop, red hover on phone and email

## Next upload (2026-12-28, checkout follow-up)

Upload both together. `?v=` numbers unchanged until Julie reports the upload.

- `styles/style.css` — cart and checkout: card side padding 0, stepper Fabrikat Medium 35 px, arrow-link buttons, recap totals and items
- `scripts/nav.js` — arrow-link markup for checkout buttons, bold variant value in the recap

## Next upload (2026-12-27, cart typography)

Changed files ( `?v=` numbers unchanged until Julie reports the upload):

- `styles/style.css` — cart page typography (`/kosik/` only)
- `styles/style.css` — cart stepper, empty-cart layout, hide filled-cart help, mobile cart bar
- `styles/style.css` — filled cart: summary starts under the stepper, aligned with the first item
- `styles/style.css` — cart stepper 20 px, smaller “Dárky a slevy”, visible free-shipping bar, placeholders `--maly-text`
- `styles/style.css` — cart stepper Fabrikat, product names Fabrikat Medium 20 px, total Fabrikat Bold 29 px
- `scripts/nav.js` — cart variant line: bold only the value after the colon
- `styles/style.css` — checkout `/objednavka/krok-1/`: cart-like type and stepper, visible radio check, readable larger continue/back buttons
- `styles/style.css` — checkout `/objednavka/krok-2/`: same type, stepper, visible checkbox check, readable order/back; cart and customer-info back/continue 17 px
- `styles/style.css` — cart, shipping and customer info: headings and forms left; desktop card padding 20 px left and right

## Next upload (2026-12-26, palette unification)

Upload all four together — `base.css` v7 drops `--bg/--dark/--gray/--red`, which live `style.css` v53 and `navigation.css` v24 still use.

1. Replace `styles/style.css` → záhlaví `style.css?v=54`.
2. Replace `styles/navigation.css` → záhlaví `navigation.css?v=25`.
3. Replace `styles/home.css` → záhlaví `home.css?v=13`.
4. Replace `styles/base.css` → záhlaví `base.css?v=7`.
5. Hard refresh category (sidebar greys), product (variant error bar in rtenka), cart with a product (× in rtenka, free-shipping bar black), product (variant error), cart with a product, `/registrace/`, and the homepage below 600px (hero darkening) and below 1024px (loyalty row).

## History

| Date | Change |
|------|--------|
| 2026-12-30 | Product detail: rating alignment, Fabrikat titles/price/tabs, down-arrow details link, print/share hidden, Inter semibold reviewer names. `v=` unchanged. |
| 2026-12-29 | Remaining square shop buttons converted to arrow links; registration customer type hidden. `v=` unchanged. |
| 2026-12-28 | Category listings: H3 title, FAQ sections, plain descriptions, filters under perex in a row. `v=` unchanged. |
| 2026-12-28 | Desktop nav icon gaps evened, cart inside the nav edge; krok-1 registration link closer to its sentence. `v=` unchanged. |
| 2026-12-28 | Registration/login arrow links, cart toasts, desktop nav order, login link on desktop and mobile, cart preview arrow link and item type. `v=` unchanged. |
| 2026-12-28 | Checkout edges aligned with navigation, recap arrows closer, order button text; desktop currency hidden, red contact hover. `v=` unchanged. |
| 2026-12-28 | Checkout follow-up: card padding 0, H3 stepper, arrow-link buttons, recap alignment and item type. `v=` unchanged. |
| 2026-12-27 | Cart `/kosik/` typography from Haaro PNG scale (headings, body, cart items). `v=` unchanged. |
| 2026-12-27 | Cart `/kosik/`: plain stepper, hide filled-cart help, empty-cart search removed, mobile black bar removed. `v=` unchanged. |
| 2026-12-27 | Filled cart: total starts under the stepper, same height as the first item. `v=` unchanged. |
| 2026-12-27 | Cart stepper 20 px, “Dárky a slevy” one step smaller, free-shipping bar green/dark grey, placeholders `--maly-text`. `v=` unchanged. |
| 2026-12-27 | Cart: all stepper steps Fabrikat, product names Fabrikat Medium 20 px, variant values bold, total Fabrikat Bold 29 px. `v=` unchanged. |
| 2026-12-27 | Checkout shipping/payment: Fabrikat stepper like cart, Inter 17 text, black radio check, continue/back 17 px with contrast. `v=` unchanged. |
| 2026-12-27 | Checkout customer info: same type and stepper, black checkbox check, order/back contrast; cart and customer-info back/continue 17 px. `v=` unchanged. |
| 2026-12-27 | Cart, shipping and customer info: headings and forms left; desktop cards 20 px padding on both sides. `v=` unchanged. |
| 2026-12-27 | Mobile &lt;1024: cart icon skips overlay and opens `/kosik/`; desktop hover preview unchanged → nav.js→4 (pending). |
| 2026-12-27 | Cart/checkout: show header search icon (Shoptet `ordering-process` hid it) → still navigation.css→25 (pending). |
| 2026-12-27 | Visible text: links/hover that Shoptet paints with admin `--color-primary` `#ffffff` → `--dark-grey-text`; photo/hero whites kept → still style.css→54 (pending). |
| 2026-12-26 | Shoptet template colors → palette (plan T10–T13): template tokens, message bars, admin theme #111 colors, cart × always rtenka → still style.css→54 (pending, same batch). |
| 2026-12-26 | Palette unification (temp/color-palette-plan.md T2–T8): all repo colors from the Figma palette (mobile loyalty row black per Julie) → style.css→54, navigation.css→25, home.css→13, base.css→7 (pending). |
| 2026-12-26 | Julie uploaded style.css→53 (tiles variant B live). |
| 2026-12-26 | Product tiles variant B (Julie): name Fabrikat Regular 24/28, price Fabrikat Medium 20/24 → style.css→53. |
| 2026-12-26 | Julie uploaded base.css→6 and style.css→52 (product tiles live). |
| 2026-12-26 | Product tiles in listings: name H3 dark grey face at 24/28, price Fabrikat Bold 20 hořčice, prices aligned per row → style.css→52, base.css→6 (palette incl. `--horcice`). |
| 2026-12-26 | Live head shows home.css?v=12 and navigation.css?v=24 (Julie's upload of the previous batch). |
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
