---
name: haaro-typography
description: Kontroluje, zda stránky Haaro dodržují typografii z Figmy. Použij při auditu nadpisů, perexu, textu, navigace, odkazů, patičky a mobilní sazby proti návrhovým PNG Haaro.
---

# Typografie Haaro

Při kontrole ber tabulku "Základ z grafického návrhu ve figmě." jako základ. Odchylku stránky zapiš vedle základu a uveď soubor.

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

## Škála mobil

Vše z `mobile-final-2.png`, základ 393 px.

| Role                 | Řez a velikost                             | Řádkování            | Barva     | Zdroj                |
| -------------------- | ------------------------------------------ | -------------------- | --------- | -------------------- |
| Úvod pod hero        | Fabrikat Medium 19 px                      | —                    | `#ffffff` | `mobile-final-2.png` |
| Sekční H2            | Fabrikat Regular 35 px, prostrkání −0,2 px | —                    | `#484848` | `mobile-final-2.png` |
| Věta sekce           | Inter Medium 17 px                         | —                    | `#484848` | `mobile-final-2.png` |
| Text                 | Inter Medium 17 px                         | —                    | `#828282` | `mobile-final-2.png` |
| Odkaz s šipkou       | Fabrikat Medium 20 px                      | —                    | `#c45c63` | `mobile-final-2.png` |
| Nadpis na kartě      | Fabrikat Bold 35 px                        | —                    | `#ffffff` | `mobile-final-2.png` |
| Větší nadpis stránky | Fabrikat Regular 31 px                     | rozteč řádků 34,3 px | `#484848` | `mobile-final-2.png` |

## Checklist auditu stránky

1. Urči stránku a šířku: desktop 1440 px, nebo mobil podle `mobile-final-2.png`.
2. Porovnej každý textový styl s tabulkou desktop nebo mobil.
3. Zkontroluj rodinu, řez, velikost, řádkování, barvu a psaní. Prostrkání kontroluj jen u stylů, kde je uvedené.
4. Když nějaký text na strnánce neodpovídá žádnému řádku v tabulce s řezy , o jaký text jde a jaké jsou jeho hodnoty řezu/fontu atd., název souboru a jaká možnost z tabulky je tomu nejblíž.
5. Výsledek vrať jako seznam stylů: sedí, liší se, nebo nelze ověřit.
