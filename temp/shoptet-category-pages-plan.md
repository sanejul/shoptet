# Výpisy produktů: nadpis, sekce, popis a filtry

Stránky `body.type-category` na produkci `https://www.haaro-naturo.cz/`.
Platí pro každý výpis, ne jen jednu kategorii.
Ověření: lokální CSS/JS vložené do živých stránek v headless Chrome, 1440 a 390 px.
Kontrola: kategorie s rozbalovacími sekcemi (`/kondicionery-a-regenerace/`) a kategorie jen s popisem (`/praskove-bylinne-sampony/`).
Každá sekce má vlastní commit na `main`. Necommitované hunks v `styles/style.css` od Julie zůstanou mimo commity.

Živý stav:
- Nadpis `.category-title` je Fabrikat Medium 15 px, černá.
- Rozbalovací sekce jsou widgety Pobo `.pb-faq` / `.pb-faq__header` / `.pb-faq__content`. Šipka je `arrow-bottom.svg` z Pobo. Otevřená hlavička má třídu `active`.
- Kategorie bez `.pb-faq` mají jen `.category-perex` (odstavce nebo `h2`).
- Filtry jsou v levém `.sidebar`. Na desktopu je sloupec; „Na skladě“ je vidět, cena je schovaná, parametrické filtry až po „Rozbalit filtr“. Na mobilu jsou filtry za „Otevřít filtr“.

Typografie: skill `haaro-typography`. H3 sekce = Fabrikat Medium 35 px, `#484848`. Textový odkaz s šipkou = Fabrikat Medium 20 px. Text sekce = Inter 17 px. Chevron v menu u Vlasová kosmetika = `arrow.svg` 10×7, otevřený stav otočení 180°.

## 1. Nadpis kategorie jako H3 sekce
- `.category-title` → Fabrikat Medium 35 px, `#484848`, řádkování 1.25.
- Platí na desktopu i mobilu.

## 2. Rozbalovací sekce
- Hlavička `.pb-faq__header` → Fabrikat Medium 20 px, stejný řez a velikost jako odkaz s šipkou, barva `#484848`.
- Šipka = stejný `arrow.svg` jako chevron u Vlasová kosmetika, ne Pobo šipka.
- Při otevření (`.pb-faq__header.active`) se chevron otočí o 180°.
- Klikání a skrývání obsahu nechá na Pobo.

## 3. Popis kategorie bez rozbalovacích sekcí
- Když `.category-perex` nemá `.pb-faq`, text popisu dostane stejný styl jako hlavičky sekcí: Fabrikat Medium 20 px, `#484848`.
- Platí i když je popis v `h2` nebo v odstavcích.

## 4. Text uvnitř otevřených sekcí
- `.pb-faq__content` a vnořené `p` → Inter 17 px, řádkování 27 px, `#5b5b5b` (text sekce / malý text ze skillu).
- `strong` / `b` → Inter Bold 17 px.
- Odkaz v textu → stejná velikost jako okolní text, podtržený.

## 5. Filtry
- Přesunout `.filters-wrapper` pod `.category-perex` (pod sekce, nebo pod popis). Udělá `scripts/nav.js`, protože filtry jsou v postranním panelu.
- Po přesunu schovat prázdný sidebar a na mobilu tlačítko „Otevřít filtr“; filtry zůstanou vidět v toku stránky.
- Skrýt položku „Na skladě“ (`.filter-section-boolean`).
- Parametrické filtry ukázat bez „Rozbalit filtr“.
- Jednotlivé filtry (skupiny i volby) do řádku, s zalamováním na úzké šířce.
- Filtr ceny zůstane schovaný jako dosud (`.slider-wrapper`).
- Po AJAXu výpisu přesun zopakovat, kdyby Shoptet filtry vrátil do sidebaru.

## Závěr
- Snímky do store `media/shoptet-category-pages/`.
- `VERSIONS.md`: doplnit změněné soubory, čísla `v=` neměnit.
- Nahrát: `styles/style.css`, případně `scripts/nav.js`.
