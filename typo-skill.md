---
name: haaro-typography
description: Kontroluje a sjednocuje typografii Haaro na salonu i Shoptetu. Použij při auditu nadpisů, perexu, textu, navigace, odkazů, tabulek a mobilní sazby. Stejná role má stejnou velikost na všech šířkách uvnitř jednoho pásma a na obou površích.
---

# Typografie Haaro

Zdroj pravdy jsou tabulky níže. Platí stejně pro salon (`salon.haaro-naturo.cz`, repo `haaro-web`) i e-shop (`www.haaro-naturo.cz`, repo `shoptet`).

Při kontrole ber tyto tabulky jako základ. Odchylku stránky zapiš vedle základu a uveď soubor, selektor a šířku displeje.

## Pásma šířky

Velikost písma se nemění plynule s šířkou. Jsou jen dvě pásma, stejná na salonu i na Shoptetu:

| Pásmo | Šířka displeje | Která velikost platí |
| --- | --- | --- |
| Desktop | 1024 px a víc | škála desktop |
| Mobil | 1023 px a míň, včetně tabletu na výšku | škála mobil u rolí v mobilní tabulce; ostatní role zůstávají na hodnotách ze škály desktop |

Uvnitř jednoho pásma má stejná role stejnou velikost na 320, 393, 768 i 1023 px, a stejně tak na 1024, 1280 i 1440 px. Skok je jen na hranici 1024 px.

Kontrolní šířky: 1440, 1024, 1023, 768, 393 a 320 px.

## Jak se škála mobil odvozuje

Běžný text zůstává 17 px. Telefon se čte zblízka a 17 px je čitelné; zmenšení textu by čtení zhoršilo.

Nadpisy a perex se zmenší. Na šířce obsahu asi 361 px (displej 393 px, okraje 16 px) by desktopových 46–56 px zabralo příliš mnoho řádků a nadpis by přestal působit jako nadpis stránky.

Poměry mezi sousedními nadpisy zůstanou co nejblíž desktopu, aby hierarchie působila stejně:

| Krok | Desktop | Mobil |
| --- | --- | --- |
| H1 → H2 | 56 / 46 = 1,22 | 40 / 34 = 1,18 |
| H2 → H3 | 46 / 36 = 1,28 | 34 / 28 = 1,21 |
| H3 → Perex | 36 / 30 = 1,20 | 28 / 24 = 1,17 |
| Perex → H4 | 30 / 25 = 1,20 | 24 / 22 = 1,09 |
| H4 → Text | 25 / 17 = 1,47 | 22 / 17 = 1,29 |

Poměr nadpisu k běžnému textu se mírně zmenší, protože text zůstává 17 px. Pořadí rolí zůstává: H1, H2, H3, Perex, H4, tabulka a odkaz 20 px, navigace, text.

H4 se zmenší jen na 22 px. Kdyby klesl stejně jako H1, splynul by s textem 17 px. Tabulka, odkaz s šipkou, navigace a hodnocení zůstávají, protože už jsou blízko velikosti textu a na mobilu se dobře čtou.

Řez, barva a psaní se na mobilu nemění. Barvu ber 1:1 z řádku desktopové tabulky.

Řádkování drž ve stejném poměru k velikosti jako na desktopu. Procenta zůstanou stejná. U H1 a H2 přepočti pixely.

Prostrkání u rolí, které ho mají v desktopové tabulce jako −1,0 px, ber v CSS jako `letter-spacing: -0.01em`. Stejná relativní hodnota platí na desktopu i na mobilu, takže se prostrkání zmenší spolu s písmem.

## Škála desktop

Typografická knihovna Haaro Naturo.

| Role                                       | Řez a velikost                              | Řádkování | Barva (default řezu)                    | Psaní | Zdroj                  |
| ------------------------------------------ | ------------------------------------------- | --------- | --------------------------------------- | ----- | ---------------------- |
| H1 (Bold)                                  | Fabrikat Bold 56 px, prostrkání −1,0 px.    | 56 px     | `--black`, `--white`                    | věta  | `typography-guide.png` |
| H2 (Regular)                               | Fabrikat Regular 46 px, prostrkání −1,0 px  | 44 px     | `--black`, `--white`                    | věta  | `typography-guide.png` |
| H2 (Black)                                 | Fabrikat Black 46 px, prostrkání −1,0 px    | 56 px     | `--white`                               |       |                        |
| H3 (Medium)                                | Fabrikat Medium 36 px, prostrkání −1,0 px   | 125%      | `--dark-grey-text`, `--white`           |       |                        |
| H3 (Bold)                                  | Fabrikat Medium 36 px, prostrkání −1,0 px   | 125%      | `--horcice`                             |       |                        |
| H4 (Bold)                                  | Fabrikat Bold 25 px                         | 160%      | `--maly-text`, `--white`                |       |                        |
| Perex (Regular)                            | Fabrikat Regular 30 px, prostrkání −1,0 px  | 125%      | `--black`, `--dark-grey-text`           | věta  | `typography-guide.png` |
| Perex (Bold)                               | Fabrikat Bold 30 px, prostrkání −1,0 px     | 125%      | `--black`, `--dark-grey-text`           |       |                        |
| Text (P)                                   | Inter Regular 17 px                         | 160%      | `--black`,`--light-grey`, `--maly-text` | věta  | `typography-guide.png` |
| Text (P Bold)                              | Inter Bold 17 px                            | 160%      | `--black`,`--light-grey`, `--maly-text` |       |                        |
| Text (tabulka)                             | Fabrikat Regular 20 px                      | 233%      | `--black`                               |       |                        |
| Text (tabulka, bold)                       | Fabrikat Bold 20 px                         | 233%      | `--black`                               |       |                        |
| Odkaz v textu                              | podtržený, stejná velikost jako okolní text | 160%      | `--black`                               | věta  | `typography-guide.png` |
| Textový odkaz s šipkou                     | Fabrikat Medium 20 px                       | 33,6 px   | `--rtenka`,`--dark-grey-text`           |       |                        |
| Hlavní navigace                            | Fabrikat Regular 19 px                      | 150%      | `--dark-grey-text`, hover `--rtenka`    | věta  | `typography-guide.png` |
| Telefon a e-mail v hlavičce                | Fabrikat Regular 18 px                      | 150%      | `--dark-grey-text`, hover `--rtenka`    | —     | `typography-guide.png` |
| Název produktu nebo užitvetele v hodnocení | Fabrikat Medium 18 px                       | 150%      | `--dark-grey-text`                      |       | `typography-guide.png` |
| Jméno a datum u hodnocení produktu         | Inter Regular 17 px                         | 160%      | `--light-grey`                          | —     | `typography-guide.png` |

Role, které v mobilní tabulce nejsou, mají na mobilu stejnou velikost, řez, řádkování, barvu a psaní jako ve škále desktop.

## Škála mobil

Jen role, u kterých se mění velikost. Ostatní sloupce jsou stejné jako na desktopu. Velikosti platí od 320 px do 1023 px.

| Role | Řez a velikost | Řádkování | Barva (default řezu) | Psaní | Zdroj |
| --- | --- | --- | --- | --- | --- |
| H1 (Bold) | Fabrikat Bold 40 px, prostrkání −0,01 em | 40 px | `--black`, `--white` | věta | škála desktop |
| H2 (Regular) | Fabrikat Regular 34 px, prostrkání −0,01 em | 33 px | `--black`, `--white` | věta | škála desktop |
| H2 (Black) | Fabrikat Black 34 px, prostrkání −0,01 em | 41 px | `--white` | | škála desktop |
| H3 (Medium) | Fabrikat Medium 28 px, prostrkání −0,01 em | 125% | `--dark-grey-text`, `--white` | | škála desktop |
| H3 (Bold) | Fabrikat Medium 28 px, prostrkání −0,01 em | 125% | `--horcice` | | škála desktop |
| H4 (Bold) | Fabrikat Bold 22 px | 160% | `--maly-text`, `--white` | | škála desktop |
| Perex (Regular) | Fabrikat Regular 24 px, prostrkání −0,01 em | 125% | `--black`, `--dark-grey-text` | věta | škála desktop |
| Perex (Bold) | Fabrikat Bold 24 px, prostrkání −0,01 em | 125% | `--black`, `--dark-grey-text` | | škála desktop |

Na displeji 393 px se krátký H1 vejde na jeden řádek. Dlouhý nadpis titulky se vejde do tří řádků. H2 sekce „Co vaše vlasy milují...“ se na 393 px vejde na jeden řádek.

## Přiřazení role

Text přiřaď podle role, ne podle názvu bloku na stránce.

- H1 je hlavní nadpis stránky nebo hero. Na Shoptetu je H1 titulky Fabrikat Bold. Nadpis stránky salonu, který je v návrhu Fabrikat Regular ve velikosti H1, má stejnou velikost jako H1 a řez Regular. Na mobilu je to 40 px.
- H2 je nadpis sekce.
- H3 je nadpis karty, bloku nebo podsekce. Úvodní věta v hero, která má na desktopu 36 px, je H3 a na mobilu má 28 px.
- Perex je úvodní odstavec pod nadpisem, na desktopu 30 px.
- H4 je menší nadpis, na desktopu 25 px.
- Text v tabulce, odkaz s šipkou, navigace, kontakty v hlavičce a hodnocení zůstávají na desktopových velikostech.

Když text neodpovídá žádnému řádku, nevymýšlej mobilní velikost. Zapiš naměřené hodnoty a nejbližší roli.

## Výjimka tabulky

Text tabulky zůstává 20 px i na mobilu. Cena `2 000—2 900 Kč` má ve Fabrikat Bold 20 px šířku asi 130 px. Na displeji 320 px se do cenového sloupce nevejde.

Jen pod 360 px smí cena v tabulce klesnout, a jen tolik, aby zůstala na jednom řádku. Nejmenší povolená velikost je 16 px. Popisek řádku zůstává 20 px, pokud se vejde. Stejná výjimka platí na salonu i na Shoptetu.

## Co nepatří do škály

Systémové prvky Shoptetu, cookie lišta, přihlašovací okno a výchozí cena ve výpisu 14 px nejsou role z této knihovny. Zapiš je zvlášť. Nesjednocuj je na velikost nadpisu ani je neber jako vzor pro obsah stránky.

Vstupní pole formuláře měj aspoň 16 px. Text Haaro 17 px tuto hranici splňuje.

## Checklist auditu a sjednocení

1. Urči stránku a povrch: salon, nebo Shoptet. Pravidla velikostí jsou stejná.
2. Změř computed styl každého viditelného textu na šířkách 1440, 1024, 1023, 768, 393 a 320 px. Ber `font-family`, řez, `font-size`, `line-height`, `letter-spacing`, barvu a psaní.
3. Od 1024 px porovnej s tabulkou desktop. Do 1023 px porovnej role z mobilní tabulky s tabulkou mobil a ostatní role s tabulkou desktop.
4. Ověř, že stejná role má stejnou velikost na všech kontrolních šířkách uvnitř pásma a na salonu i na Shoptetu.
5. Zkontroluj rodinu, řez, velikost, řádkování, barvu a psaní. Prostrkání kontroluj u stylů, kde je uvedené. V CSS očekávej `-0.01em`.
6. Barvu porovnej s tokenem z desktopového řádku. Mobil barvu nemění.
7. Když text neodpovídá žádnému řádku, zapiš o jaký text jde, naměřené hodnoty, soubor nebo selektor, šířku a nejbližší roli.
8. Při sjednocení oprav velikost, řez, řádkování, barvu a prostrkání na hodnotu z tabulky pro dané pásmo. Neměň text, který už sedí.
9. Výsledek vrať jako seznam: sedí, liší se, nebo nelze ověřit. U rozdílu uveď očekávanou a naměřenou hodnotu.
