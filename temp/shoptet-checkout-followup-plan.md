# Košík a objednávka: navazující úpravy

Stránky `/kosik/`, `/objednavka/krok-1/`, `/objednavka/krok-2/` na produkci `https://www.haaro-naturo.cz/`.
Ověření: lokální CSS/JS vložené do živých stránek v headless Chrome, 1440 a 390 px.
`banner.html` a `styles/base.css` se nemění. Každá sekce má vlastní commit na `main`.

## 1. Boční padding karet
- `.cart-content` má teď vlevo a vpravo 20 px → 0 px.
- Okolní odsazení řádku a mezeru mezi sloupci ponechat, aby karty zůstaly použitelné.

## 2. Stepper jako H3
- Všechny kroky Fabrikat Medium 35 px (skill `haaro-typography`, H3 sekce).
- Barvy zůstávají: aktivní `--horcice`, neaktivní `--dark-grey-text`.
- Posunout souhrn košíku pod vyšší stepper.

## 3. Tlačítka jako odkazy se šipkou
- Znovu použít markup `.hn-btn` / `.hn-btn__label` / `.hn-btn__line` a CSS z `styles/home.css`.
- Markup doplní `scripts/nav.js`; původní tlačítko a jeho chování zůstanou.
- Pokračovat: šipka doprava, `--rtenka`.
- Zpět: šipka doleva, `--dark-grey-text`, kratší než Pokračovat.
- Přidat: šipka doprava, `--dark-grey-text`.
- Hover natahuje šipku ve směru, kam ukazuje.

## 4. Celkem za zboží
- Částka v Kč na stejném řádku jako popisek „Celkem za zboží:“ a zarovnaná s ním.

## 5. Cena bez DPH
- Popisek i částka stejným písmem a velikostí.

## 6. Položky v rekapitulaci
- Název produktu, popisek obsahu a jeho hodnota stejným písmem a velikostí jako v košíku.
- Cena položky tučně.
- Graficky sladit s položkami v košíku.

## Závěr
- Snímky do store `media/shoptet-checkout-followup/`.
- `VERSIONS.md`: doplnit změněné soubory, čísla `v=` neměnit.
