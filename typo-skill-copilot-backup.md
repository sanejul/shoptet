---
name: haaro-typography
description: Kontroluje, zda stránky Haaro dodržují typografii z Figmy. Použij při auditu nadpisů, perexu, textu, navigace, odkazů, patičky a mobilní sazby proti návrhovým PNG Haaro.
---

# Typografie Haaro

Zdroj pravdy jsou PNG v `/Users/juliesanetrnikova/WebstormProjects/haaro-zadani/`. Při rozdílu platí PNG před Figmou. Figma soubor `HAARO-START-01` se při přípravě tohoto skillu nepodařilo načíst (limit Figma MCP), takže žádná hodnota nepochází z Figmy.

Hodnoty jsou měřené z rastru. Velikost je v CSS px po přepočtu měřítka PNG. Řádkování je naměřená rozteč začátků sousedních řádků, ne hodnota z Figmy. Prostrkání je uvedené jen tam, kde ho shoda s řezem oddělila od nuly. Kde shoda nestačila, je to výslovně napsané.

Měřítko: `typography-guide.png` je 4× (základ 1440 px), `Home page - finalni texty.png` je 2× (základ 1440 px), `mobile-final-2.png` je 3× (základ 393 px), `Vyroba.png`, `o-nas.png`, `Kontakty.png` a `Kadernictvi.png` jsou 1× (šířka 1440 px).

Řezy: Fabrikat Regular / Medium / Bold / Black a Inter Regular / Medium / SemiBold / Bold. Názvy řezů jsou nejbližší shoda s těmito soubory, ne popisek z Figmy.

Při kontrole ber `typography-guide.png` jako základ. Odchylku stránky zapiš vedle základu a uveď soubor.

## Škála desktop

Základ z `typography-guide.png`, pokud není uvedeno jinak.

| Role | Řez a velikost | Řádkování | Barva | Psaní | Zdroj |
| --- | --- | --- | --- | --- | --- |
| H1 | Fabrikat Bold 56 px, prostrkání −0,8 px. Těsně vedle je Bold 57 px / −1,2 px. | na jednom řádku, rozteč nelze změřit | `#000000` | věta | `typography-guide.png` |
| H2, 1. řádek | Fabrikat Medium 46 px, prostrkání −1,0 px | 58 px | `#000000` | věta | `typography-guide.png` |
| H2, 2. řádek | shoda nejednoznačná: Medium 45 px / −0,2 px i Bold 45 px / −0,4 px | 58 px | `#000000` | malá písmena | `typography-guide.png` |
| Perex | nejbližší shoda Fabrikat Medium 29 px, prostrkání −0,2 px; shoda jen střední | 36,5 px v jednom výřezu | `#000000` | věta | `typography-guide.png` |
| Text | Inter Regular 17 px | kolem 27 px | `#000000` | věta | `typography-guide.png` |
| Tučný odstavec a mezititulek | Inter Bold 17 px | 27 px | `#000000` | věta | `typography-guide.png` |
| Odkaz v textu | podtržený, stejná velikost jako okolní text; řez odkazu `ZDE` nelze oddělit | — | `#000000` | verzálky u `ZDE` | `typography-guide.png` |
| Seznam | Inter 17 px, rozteč 27 px; slova `LESKLÉ` a `MATNÉ` jsou tučně a verzálkami, zbytek řádku běžný | 27 px | `#000000` | smíšené | `typography-guide.png` |
| Navigace | barva změřená; řez a velikost se spolehlivě neurčily | — | `#484848` | věta | `typography-guide.png` |
| Telefon a e-mail v hlavičce | barva změřená; řez a velikost se spolehlivě neurčily | — | `#484848` | — | `typography-guide.png` |
| Poděkování `DĚKUJEME :)` | Inter, 16–17 px; Regular i Medium vyšly těsně | — | `#000000` | verzálky | `typography-guide.png` |
| Nadpis hodnocení | Fabrikat Regular 19 px | — | `#010101` až `#030303` | věta | `typography-guide.png` |
| Název produktu v hodnocení | nejbližší Inter SemiBold 13 px, shoda slabá | — | `#222222` | část názvu verzálkami | `typography-guide.png` |
| Text hodnocení | barva `#5b5b5b`, rozteč 17 px; velikost a řez se spolehlivě neurčily | 17 px | `#5b5b5b` | věta | `typography-guide.png` |
| Jméno a datum u hodnocení | světle šedé; velikost se spolehlivě neurčila | — | jméno kolem `#707070` až `#080808` v různých výřezech, datum kolem `#757575` | — | `typography-guide.png` |
| Nadpis sloupce patičky | `KONTAKT`, `INSTAGRAM`; nejbližší Fabrikat 14–15 px, Medium i Regular těsně, verzálky | — | `#060606` | verzálky | `typography-guide.png` |
| Odkaz v patičce | nejbližší Inter 13 px, shoda slabá | — | kolem `#272727` až `#2c2c2c` | — | `typography-guide.png` |
| Copyright | `#000000`; řez a velikost se spolehlivě neurčily | — | `#000000` | — | `typography-guide.png` |
| Newsletter | nadpis `ODEBÍRAT NEWSLETTER` je verzálkami, barva `#111111`; velikost se spolehlivě neurčila | — | `#111111` | verzálky | `typography-guide.png` |

Doplňky z homepage, které v průvodci nejsou:

| Role | Řez a velikost | Řádkování | Barva | Zdroj |
| --- | --- | --- | --- | --- |
| Hero, 1. řádek | Fabrikat Bold 56–57 px, prostrkání záporné; šířka se od renderu liší asi o 8 px | 56 px | `#ffffff` | `Home page - finalni texty.png` |
| Hero, 2. řádek | stejný bílý tučný řez jako 1. řádek; samostatná shoda velikosti selhala | 56 px | `#ffffff` | `Home page - finalni texty.png` |
| Úvod pod hero | Fabrikat Regular 35 px | — | `#ffffff` | `Home page - finalni texty.png` |
| Sekční H2 | Fabrikat Regular 45–46 px, prostrkání −0,2 až −0,6 px | — | `#484848` | `Home page - finalni texty.png` |
| H3 sekce | Fabrikat Medium 35 px | — | `#484848` | `Home page - finalni texty.png` |
| Text sekce | Inter Medium 17 px | kolem 27 px | `#828282` nebo `#5b5b5b` podle bloku | `Home page - finalni texty.png` |
| Textový odkaz s šipkou | Fabrikat Medium 20 px | — | `#c45c63` | `Home page - finalni texty.png` |
| Nadpis na fotce, 2. řádek | Fabrikat Medium 35 px | — | `#ffffff` | `Home page - finalni texty.png` |
| Velký nadpis na fotce | bílý; velikost se spolehlivě neurčila | — | `#ffffff` | `Home page - finalni texty.png` |
| Popisek na fotce | Inter Medium 17 px | — | `#ffffff` | `Home page - finalni texty.png` |
| Logo `haaro` v hero | nejbližší Fabrikat Black kolem 154 px, prostrkání −4 px; shoda výšky slabší | — | `#ffffff` | `Home page - finalni texty.png` |

## Škála mobil

Vše z `mobile-final-2.png`, základ 393 px.

| Role | Řez a velikost | Řádkování | Barva | Zdroj |
| --- | --- | --- | --- | --- |
| Hero H1 | Fabrikat Bold 38 px, prostrkání −0,4 px | 44 px | `#ffffff` | `mobile-final-2.png` |
| Úvod pod hero | Fabrikat Medium 19 px | — | `#ffffff` | `mobile-final-2.png` |
| Sekční H2 | Fabrikat Regular 35 px, prostrkání −0,2 px | — | `#484848` | `mobile-final-2.png` |
| Věta sekce | Inter Medium 17 px | — | `#484848` | `mobile-final-2.png` |
| Text | Inter Medium 17 px | — | `#828282` | `mobile-final-2.png` |
| Odkaz s šipkou | Fabrikat Medium 20 px | — | `#c45c63` | `mobile-final-2.png` |
| Nadpis na kartě | Fabrikat Bold 35 px | — | `#ffffff` | `mobile-final-2.png` |
| Nadpis hodnocení | Fabrikat Medium 22 px | — | `#484848` | `mobile-final-2.png` |
| Text hodnocení | barva `#484848`, rozteč kolem 21 px; velikost se spolehlivě neurčila | kolem 21 px | `#484848` | `mobile-final-2.png` |
| Větší nadpis stránky | Fabrikat Regular 31 px | rozteč řádků 34,3 px | `#484848` | `mobile-final-2.png` |
| Logo `haaro` | nejbližší Fabrikat Black kolem 87 px, prostrkání −3 px | — | `#ffffff` | `mobile-final-2.png` |

## Barvy textu

| Barva | Kde je vidět | Zdroj |
| --- | --- | --- |
| `#000000` | H1, H2, perex, text a tučné odstavce v průvodci; H1 na O nás; ceny v ceníku | `typography-guide.png`, `o-nas.png`, `Kadernictvi.png` |
| `#484848` | navigace a kontakty v hlavičce průvodce; nadpisy a perex na podstránkách; mobilní H2 | `typography-guide.png`, `Vyroba.png`, `Kontakty.png`, `Kadernictvi.png`, `Home page - finalni texty.png`, `mobile-final-2.png` |
| `#5b5b5b` | text hodnocení v průvodci; běžný text Výroby a O nás; část textu homepage | `typography-guide.png`, `Vyroba.png`, `o-nas.png`, `Home page - finalni texty.png` |
| `#828282` | drobný text kadeřnictví; text sekce homepage; mobilní text; IČO a rejstřík | `Kadernictvi.png`, `Home page - finalni texty.png`, `mobile-final-2.png`, `Kontakty.png` |
| `#c45c63` | telefon a e-mail na Kontaktech; textové odkazy s šipkou | `Kontakty.png`, `Home page - finalni texty.png`, `mobile-final-2.png` |
| `#bba747` | letopočty na časové ose | `o-nas.png` |
| `#ffffff` | text na fotkách a v hero | `Vyroba.png`, `o-nas.png`, `Kadernictvi.png`, `Home page - finalni texty.png`, `mobile-final-2.png` |
| `#111111` | citace na Výrobě; nadpis newsletteru | `Vyroba.png`, `typography-guide.png` |
| `#010101` | nadpis Poslední hodnocení | `typography-guide.png` |
| `#222222` | název produktu v hodnocení | `typography-guide.png` |

Barvy z fotek jsou medián jádra tahu. U světlého textu na fotce může okolní obraz barvu posunout.

## Pravidla podle stránek

Kde se stránka liší od `typography-guide.png`, platí obojí: základ z průvodce a odchylka stránky.

### Výroba — `Vyroba.png`

- H1 `Naše výroba`: Fabrikat Regular 55–56 px, prostrkání −0,4 až −0,6 px, `#484848`. Průvodce má H1 Fabrikat Bold 56 px, `#000000`.
- Perex: nejbližší Fabrikat Regular 29 px, `#484848`, rozteč 38 px. Shoda řezu je slabá. Průvodce má perex `#000000` a nejbližší Medium 29 px.
- H2 `První byl tuhý šampon`: nejbližší Fabrikat Medium 35 px, `#484848`. Shoda šířky je slabá.
- Text: `#5b5b5b`, rozteč 27 px, výška tahu odpovídá 17 px. Přesný řez Regular/Medium se spolehlivě neurčil. Průvodce má text `#000000`.
- Citace: Fabrikat Regular 35 px, `#111111`.
- `Suroviny` na fotce: Fabrikat Bold 46 px, `#ffffff`.
- `Bio a lokální`: Fabrikat Regular 36 px, `#484848`.

### O nás — `o-nas.png`

- H1 `Jak to všechno začalo?`: Fabrikat Regular 55 px, prostrkání −0,4 px, `#000000`. Průvodce má Bold 56 px.
- Perex: Inter 29 px, Regular i Medium těsně, `#484848`, rozteč 41–45 px. Průvodce má perex ve Fabrikatu.
- Text: Inter 17 px, Regular i Medium těsně, `#5b5b5b`, rozteč 27 px.
- Letopočet `2010`: Fabrikat Bold 45–46 px, `#bba747`.
- `Pokračování příště...`: Fabrikat Bold 35 px, `#ffffff`.
- `Novinky se budete průběžně dozvídat`: bílý, těžší než Regular; přesný řez a velikost se spolehlivě neurčily.
- `Zita & tým`: bílý; řez a velikost se spolehlivě neurčily.

### Kontakty — `Kontakty.png`

- H1 `Kontakty`: Fabrikat Regular 55 px, prostrkání −0,4 px, `#484848`.
- Popisky `telefon` a `e-mail`: Fabrikat Regular 29 px, `#484848`.
- Číslo `+420 775 374 065`: Fabrikat Regular 29 px, `#c45c63`.
- E-mail `salon@haaro-naturo.cz`: `#c45c63`, podtržený; řez a velikost se spolehlivě neurčily.
- `Objednávky do kadeřnictví prosíme`: nejbližší Inter Bold 23 px, `#484848`, shoda střední.
- `pouze telefonicky`: nejbližší Inter SemiBold 24 px, `#484848`.
- H2 `Kde nás najdete`, `Koho u nás najdete`, `E-shop`: Fabrikat Medium 35 px, `#484848`.
- Adresa `Chelčického 293/5`: Fabrikat Regular 29 px, `#484848`.
- Věta `vedle ZŠ Husova…`: `#484848`, výška tahu 27 px; velikost se spolehlivě neurčila.
- Řádky `busem`, `tramvají`, `autem`: popisek je tučně, zbytek běžně, `#5b5b5b`. Přesný řez se spolehlivě neurčil.
- `pravidelná otvírací doba:` a `po domluvě:`: `#484848`, výška tahu 27 px. Dny mají výšku tahu 16–17 px, časy 13 px. Rozteč od popisku ke dni je 36 px, od dne k času 27 px. Řez se spolehlivě neurčil.
- Upozornění `Koukněte do levého spodního rohu`: `#c45c63`; nejbližší Inter Medium 29 px, shoda slabá.
- Jméno `Zita Sanetrníková`: `#484848`; řez se spolehlivě neurčil.
- IČO a rejstřík: `#828282`; velikost se spolehlivě neurčila.
- `tel:` u osoby: Inter Regular 17 px, `#484848`, rozteč 26 px.
- Druhý e-mail v bloku E-shop: Inter Regular 17 px, `#c45c63`.

### Kadeřnictví — `Kadernictvi.png`

- H1 `Přírodní kadeřnictví`: Fabrikat Regular 56 px, prostrkání −0,6 px, `#484848`.
- Perex: Inter Regular 25 px, `#484848`, rozteč 38 px.
- H2 `Jak to u nás probíhá`: Fabrikat Regular 45 px, prostrkání −0,2 px, `#484848`.
- Druhý perex: nejbližší Inter Regular 24 px, `#484848`, shoda slabá.
- H3 `Výběr barvy` a `Střih`: Fabrikat Medium 35 px, `#484848`. U `Výběr barvy` je Regular 35 px těsně druhý.
- Drobný text pod H3: `#828282`, výška tahu 17 px; velikost se spolehlivě neurčila.
- `Ceník kadeřnictví`: nejbližší Fabrikat Medium 44 px, `#484848`.
- Záhlaví sloupce: `#000000`; řez se spolehlivě neurčil.
- Položka `Foukaná`: nejbližší Inter Medium 16 px, `#000000`.
- Cena: `#000000`, tučně; velikost se spolehlivě neurčila.
- `Zrušení termínu` na fotce: Fabrikat Medium 35 px, `#ffffff`.
- Text v kartě služby: `#484848`; velikost se spolehlivě neurčila.

### Homepage — `Home page - finalni texty.png`

- Hero je bílý Fabrikat Bold, na rozdíl od černého H1 v průvodci. Rozteč řádků hero je 56 px.
- Sekční nadpisy jsou `#484848`, průvodce má nadpisy `#000000`.
- Text sekcí je šedý (`#828282` nebo `#5b5b5b`), průvodce má text `#000000`.
- Odkazy `získat objem` a `najít termín`: Fabrikat Medium 20 px, `#c45c63`.
- `Pořádáme`: Fabrikat Bold 46 px, `#ffffff`.
- `workshopy a školení`: Fabrikat Bold 35 px, `#ffffff`.
- `Kurz přírodního barvení vlasů` a `Barvení doma`: Fabrikat Medium 35 px, `#484848`.
- `Vstupte do světa přírodního barvení vlasů`: nejbližší Fabrikat Medium 45 px, prostrkání −0,4 px, `#484848`.
- `věrnostní`: nejbližší Fabrikat Medium 27 px, `#1d1d1d`.
- `Tisíce let staré barvy` a `Věříme bylinám, co rostou kolem`: bílé; velikost se spolehlivě neurčila.
- `Vybíráme byliny…`: světlý text na fotce; velikost se spolehlivě neurčila.

### Mobil — `mobile-final-2.png`

- Hero je menší než desktop: Bold 38 px, rozteč 44 px, bílá. Desktop homepage má hero 56–57 px a rozteč 56 px.
- Úvod pod hero je Fabrikat Medium 19 px, bílá. Desktop úvod je Fabrikat Regular 35 px, bílá.
- Sekční H2 zůstává kolem 35 px, `#484848`.
- Odkaz s šipkou zůstává Fabrikat Medium 20 px, `#c45c63`.
- Nadpis hodnocení je Fabrikat Medium 22 px, `#484848`. V průvodci je desktopový nadpis hodnocení Fabrikat Regular 19 px.

## Co se nepodařilo přečíst

- Figma styly: limit Figma MCP.
- Řádkování H1 v `typography-guide.png`: nadpis je na jednom řádku.
- Přesný řez 2. řádku H2 v `typography-guide.png`.
- Řez a velikost navigace, telefonu a e-mailu v hlavičce `typography-guide.png`.
- Velikost textu souhlasu u newsletteru, placeholderu e-mailu, `Sledovat na Instagramu` a řádku `Vytvořil`.
- Přesná velikost jména a data u hodnocení v `typography-guide.png`.
- Řez e-mailu v horní části `Kontakty.png`.
- Řez dnů a časů otevírací doby v `Kontakty.png`.
- Velikost řádku `Novinky se budete průběžně dozvídat` a podpisu `Zita & tým` v `o-nas.png`.
- Velikost bílých nadpisů `Věříme bylinám…`, `Tisíce let staré barvy` a `Vybíráme byliny…` v `Home page - finalni texty.png`.
- Velikost textu hodnocení na `mobile-final-2.png`.
- Samostatná velikost 2. řádku hero na `Home page - finalni texty.png`.

## Checklist auditu stránky

1. Urči stránku a šířku: desktop 1440 px, nebo mobil podle `mobile-final-2.png`.
2. Porovnej každý textový styl s tabulkou desktop nebo mobil. U podstránky porovnej i sekci Pravidla podle stránek.
3. Zkontroluj rodinu, řez, velikost, řádkování, barvu a psaní. Prostrkání kontroluj jen u stylů, kde je uvedené.
4. Když se stránka liší od `typography-guide.png`, zapiš obě hodnoty a název souboru.
5. Hodnotu, která v tabulkách chybí nebo je označená jako nepřečtená, neber jako pravidlo a nedomýšlej ji.
6. Výsledek vrať jako seznam stylů: sedí, liší se, nebo nelze ověřit.
