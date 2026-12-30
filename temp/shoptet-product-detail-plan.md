# Detail produktu: hodnocení, typografie, odkazy a záložky

Produkce `https://www.haaro-naturo.cz/`.
Ověření: lokální CSS/JS vložené do živých stránek v headless Chrome, 1440 a 390 px.
Kontrola: produkt s variantami a recenzemi, například `/antistatic-sprej/` nebo `/sampon-na-objem-a/`.
Každá sekce má vlastní commit na `main`. Necommitované hunks v `styles/style.css` od Julie (dlaždice `justify-content`, mezera v objednávce) zůstanou mimo commity.
Nenasazovat. Julie nahraje soubory sama.

Typografie: skill `haaro-typography`.
- Sekční H2: Fabrikat Regular 46 px, prostrkání −0,4 px, `#484848`. Mobil 35 px.
- H3 sekce: Fabrikat Medium 35 px, `#484848`.
- Odkaz s šipkou: Fabrikat Medium 20 px (v obchodě 20,2 px jako `.hn-btn`).
- Černá z palety: `#000000` / `--black`, kde Julie řekne černá.

Živý stav na `/antistatic-sprej/`:
- Hodnocení leží v `.p-detail-info` uvnitř `.col-xs-12` s `padding-left: 20px`. Odkaz `Podrobnosti hodnocení` není podtržený. `Značka` na těchto produktech teď v textu není; padding se sundá z celého bloku, aby zmizel i kdyby se značka ukázala.
- Cena `.price-final` je Source Sans 30 px. `Zvolte variantu` je Inter 22 px a kvůli `.availability-label` zelená.
- Název `h1` je Fabrikat Medium 26 px.
- Blok `.detail-contact-button.has-bg` má šedé pozadí `#f7f7f7`. Nadpis je Inter 16 px, verzálky.
- `Detailní informace` je Inter 14 px s chevronem dolů.
- `TISK` a `SDÍLET` jsou v `.social-buttons-wrapper`.
- `Kdo už vyzkoušel` je Source Sans 26 px, hořčice. `Hodnocení obchodu` je Source Sans 26 px.
- Jména recenzentů `.vote-name` jsou Source Sans 3, weight 600. V `fonts.css` je Inter jen 400 a 700.
- Záložky `.shp-tab-link` (Popis, Parametry, Hodnocení, Diskuze, Ostatní informace) jsou Inter 14 px. Parametry doplní addon až po načtení.

## 1. Blok hodnocení
- Sundat levé odsazení u `.product-top > .col-xs-12` s `.p-detail-info` (hvězdy, počet, Podrobnosti hodnocení, případná Značka).
- `Podrobnosti hodnocení` podtrhnout.

## 2. Cena a Zvolte variantu
- Cena: Fabrikat Bold 35 px (H3 sekce, tučně).
- `Zvolte variantu`: Fabrikat Medium 35 px, `#484848`. `Skladem` po výběru varianty nechat.

## 3. Název produktu
- `h1` v `.p-detail-inner-header`: sekční H2.

## 4. Máte dotaz k danému produktu?
- Sundat šedé pozadí.
- Nadpis Fabrikat Medium ve velikosti odkazu s šipkou, bez šipky. Verzálky zrušit.

## 5. Detailní informace
- Odkaz se šipkou dolů. Původní `href="#description"` a scroll/tab nechat. Markup doplní `scripts/nav.js`.

## 6. Tisk a sdílení
- Skrýt `TISK`, `SDÍLET` a rozbalené sdílení.

## 7. Kdo už vyzkoušel a Hodnocení obchodu
- Oba nadpisy: H3 sekce, paleta černá.

## 8. Jména recenzentů
- `.vote-name` na Inter semibold. Do `fonts.css` doplnit Inter 600 latin a latin-ext, ať řez na webu opravdu je.

## 9. Záložky detailu
- Popis, Parametry, Hodnocení, Diskuze, Ostatní informace: H3 sekce. Platí i pro mobilní `.detail-tab-item`.

## Závěr
- Snímky do store `media/shoptet-product-detail/`.
- `VERSIONS.md`: doplnit změněné soubory, čísla `v=` neměnit.
- Nahrát: `styles/style.css`, `scripts/nav.js`, případně `styles/fonts.css`.
