# Zbývající čtvercová tlačítka → odkazy se šipkou

Produkce `https://www.haaro-naturo.cz/`.
Ověření: lokální CSS/JS vložené do živých stránek v headless Chrome, 1440 a 390 px.
Kontrola: detail produktu, výpis kategorie, přihlášení, registrace, prázdný košík, patička s newsletterem.
Každá sekce má vlastní commit na `main`. Necommitované hunks v `styles/style.css` od Julie (dlaždice `justify-content`, mezera v objednávce) zůstanou mimo commity.
Nenasazovat. Julie nahraje soubory sama.

Vzor: markup `.hn-btn` / `.hn-btn__label` / `.hn-btn__line` z titulky a košíku.
Typografie: skill `haaro-typography`, textový odkaz s šipkou = Fabrikat Medium 20 px.
Primární akce `--rtenka`, sekundární `--dark-grey-text`. Hover natahuje šipku.
Množstevní steppery (+/−) se nemění.
`banner.html` a `styles/base.css` se nemění.

Živý stav (čtvercová tlačítka, hover často celé černé včetně textu):
- Detail: `Přidat do košíku`; hodnocení `Přidat hodnocení`, `Odeslat hodnocení`, `Zobrazit další`; diskuze `Přidat komentář`, `Odeslat komentář`; widget „Kdo už vyzkoušel“ s `prohlédnout více`.
- Patička: newsletter `Přihlásit se`.
- Výpis: `Načíst X dalších`, `Nahoru`. Hledání má stejné `Načíst X dalších`.
- `/login/`: `Přihlásit se`. Popup přihlášení totéž. `/registrace/`: `Registrovat`. Zapomenuté heslo: `Odeslat`.
- Registrace: sekce `Typ zákazníka` s jedinou volbou Koncový zákazník.
- Prázdný košík: odkazy `Vlasová kosmetika`, `Konzultace`, `Kurzy` (seznam v `.empty-cart-boxes`).

Mimo rozsah, pokud nejde o čtvercové černobílé akční tlačítko obchodu: cookie lišta, stepper, ikona košíku, řazení výpisu, našeptávač.

## 1. Detail produktu
- `.add-to-cart-button` → šipka doprava, `--rtenka`. Stepper vedle zůstane.
- Tlačítka hodnocení a diskuze (`Přidat hodnocení`, `Odeslat hodnocení`, `Zobrazit další`, `Přidat komentář`, `Odeslat komentář`) → stejný odkaz. Odeslání `--rtenka`, ostatní `--dark-grey-text`.
- Widget hodnocení: `prohlédnout více` doplnit po vykreslení addonu.
- Markup doplní `scripts/nav.js`, původní tlačítko a odeslání zůstanou.

## 2. Newsletter v patičce
- `form#formNewsletterWidget button[type="submit"]` (`Přihlásit se`) → šipka doprava, `--rtenka`.
- Hover už nesmí přebarvit celé tlačítko ani text na černou.

## 3. Výpis produktů
- `.loadMore__button` (`Načíst X dalších`) → šipka doprava, `--dark-grey-text`. Stejně na hledání.
- `.goToTop__button` (`Nahoru`) → stejná šipka otočená nahoru, `--dark-grey-text`.
- Po AJAXu načtení dalších tlačítko označit znovu.

## 4. Přihlášení a registrace
- `/login/` i popup: `Přihlásit se` → šipka doprava, `--rtenka`.
- `/registrace/`: `Registrovat` → šipka doprava, `--rtenka`.
- Zapomenuté heslo: `Odeslat` stejně, je to stejný typ tlačítka.

## 5. Registrace: pryč Typ zákazníka
- Skrýt `fieldset` se nadpisem `Typ zákazníka`. Skryté `customerGroupId` zůstane odeslané.

## 6. Prázdný košík
- Odkazy v `.empty-cart-boxes` (`Vlasová kosmetika`, `Konzultace`, `Kurzy` a další v tom seznamu) → odkazy se šipkou, `--rtenka`.

## 7. Kontrola zbytku obchodu
- Projít další stránky (hledání, zapomenuté heslo, konzultace) a zbylá čtvercová černobílá tlačítka převést stejně.
- Cookie lištu a steppery nechat.

## Závěr
- Snímky do store `media/shoptet-arrow-buttons/`.
- `VERSIONS.md`: doplnit změněné soubory, čísla `v=` neměnit.
- Nahrát: `styles/style.css`, `scripts/nav.js`.
