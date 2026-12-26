# Sjednocení barev na paletu z Figmy: plán

Cíl: každá barva ve stylech e-shopu pochází z palety Figmy v `styles/base.css`
(`--white`, `--black`, `--dark-grey-text`, `--maly-text`, `--rtenka`, `--horcice`,
`--hneda`, `--green`, `--light-green`). Blok „funkčních barev“ (`--bg`, `--dark`,
`--gray`, `--red`) zmizí.

Soubory: `styles/base.css`, `styles/style.css`, `styles/navigation.css`, `styles/home.css`, `VERSIONS.md`.
`scripts/nav.js` barvy nenastavuje. `index.js` je nepoužívaný Tailwind config (nenahrává se) — beze změny.

Pravidla:
- Průhledné barvy se píšou jako `rgba()` s RGB barvy palety (`--maly-text` = 91,91,91; `--dark-grey-text` = 72,72,72), ne `color-mix()` — kvůli starším prohlížečům.
- Každý úkol = jeden commit `palette: Tn …` + odškrtnutí zde.
- Náhrada = nejbližší barva palety; když by nejbližší barva rozbila význam nebo kontrast, úkol se zastaví a hlásí.
- Kontrola: živé HTML Shoptetu s lokálním CSS (headless), kategorie, košík s produktem, formulář.
- Verze `?v=` ve `VERSIONS.md` se zvedají na konci jen u změněných souborů.
- `base.css` (smazání bloku) nahrát až spolu s ostatními soubory, jinak by staré soubory ztratily proměnné.

## Mapování

| Dnes | Kontrast na bílé | Náhrada | Kontrast | Proč |
|------|------------------|---------|----------|------|
| `--bg` `#ffffff`, `#fff` | – | `--white` | – | totožná barva |
| `--dark` `#111111` | 18,9 | `--black` `#000000` | 21 | nejbližší (vzdálenost 29 vs. 95 k dark grey) |
| `--gray` `#767676` | 4,54 | `--maly-text` `#5b5b5b` | 6,79 | nejbližší šedá, kontrast se zlepší |
| `--red` `#e74b3b` (chyby, odebrání) | 3,84 | `--rtenka` `#c45c63` | 4,15 | jediná červená v paletě, kontrast se mírně zlepší; zůstává odlišná od zelené |
| `--green` | – | už je Figma Green `#9AA839` (Julie) | 2,61 | beze změny; pozn.: zelený text má nízký kontrast |
| stín `rgba(149,157,165,.2)` | – | `rgba(91,91,91,.12)` = `--maly-text` na 12 % | – | neutrální šedá místo modrošedé; 12 % drží stejnou sílu stínu (nejbližší RGB by byla světle zelená — nedává smysl) |
| linky `rgba(72,72,72,.12)` | – | beze změny = `--dark-grey-text` na 12 % | – | už je barva palety |
| `home.css` `#828282` (text splitu) | 3,84 | `--maly-text` | 6,79 | nejbližší šedá |
| `home.css` `#1a1a1a` (věrnostní program + odznak) | – | **výjimka: zůstává `#1a1a1a`** | – | export `mobile-final-2` má text ≈ `#1e1e1e`; černá je o ~30 úrovní tmavší, `#484848` o ~42 → žádná barva palety není v toleranci shody |
| `home.css` `rgba(40,31,24,.37)` (ztmavení hero pod 600 px) | – | `rgba(0,0,0,.25)` = `--black` na 25 % | – | černá na 37 % byla vůči exportu o 6–9 úrovní tmavší; na 25 % sedí průměr ±0,5 úrovně (třetiny −2,7…+3,5) |

## Úkoly

- [x] **T0 — plán**
  Hotovo když: tento soubor je v repu.

- [x] **T1 — snímky „před“**
  Rozsah: kategorie `/vlasova-kosmetika/`, košík s produktem `/kosik/`, formulář `/registrace/`; 1440 a 390 px; živý web.
  Hotovo když: snímky jsou v `media/shoptet-palette/before/` v Agent Store.

- [x] **T2 — bílá: `--bg` a `#fff` → `--white`**
  Rozsah: `style.css`.
  Hotovo když: v `style.css` není `--bg` ani `#fff`.

- [x] **T3 — tmavá: `--dark` → `--black`**
  Rozsah: `style.css` (tlačítka, formuláře, košík, hvězdičky).
  Hotovo když: v `style.css` není `--dark`.

- [x] **T4 — šedá: `--gray` → `--maly-text`**
  Rozsah: `style.css`, `navigation.css` (linka drobečkové navigace).
  Hotovo když: v repu není `--gray`.

- [x] **T5 — chybové stavy: `--red` → `--rtenka`**
  Rozsah: `style.css` (nevybraná varianta, `.red`, odebrání z košíku).
  Hotovo když: v repu není `--red`; chybový stav je čitelný a odlišný od zelené.

- [x] **T6 — stíny a linky přes paletu**
  Rozsah: `style.css`, `navigation.css`.
  Hotovo když: v nich není `rgba(…)` s barvou mimo paletu.

- [x] **T7 — titulka**
  Rozsah: `home.css` (`--bg`, `#828282`, `#1a1a1a` + filtr odznaku, ztmavení hero).
  Hotovo když: v `home.css` není barva mimo paletu.

- [x] **T8 — smazat funkční blok v `base.css`**
  Rozsah: `--bg`, `--dark`, `--gray`, `--red`, zakomentovaná stará zelená; `body` pozadí → `--white`.
  Hotovo když: grep na `--bg|--dark\b|--gray|--red` v `styles/` nic nenajde.

- [x] **T9 — snímky „po“, kontrola barev Shoptetu, VERSIONS**
  Rozsah: stejné stránky jako T1 s lokálním CSS; výpis barev, které na stránkách zůstávají ze šablony Shoptetu (CDN, mimo repo) — jen hlášení; `VERSIONS.md`.
  Hotovo když: snímky jsou v `media/shoptet-palette/after/` a seznam k nahrání má nové `?v=`.

## Zjištění z T9 — barvy ze šablony Shoptetu (mimo repo, nepřebito)

Na kategorii, produktu (chyba varianty), košíku a `/registrace/` zůstávají barvy z CSS šablony Shoptetu (CDN).
Nejsou v repu; přebití by bylo nové rozhodnutí. Návrh, kdyby se mělo pokračovat:

| Barva šablony | Kde | Nejbližší paleta | Problém |
|---|---|---|---|
| `#767676` | text podkategorií, drobné texty | `--maly-text` | bez problému |
| `#4d4d4d` | počet položek, e-mail v hlavičce košíku | `--dark-grey-text` | bez problému |
| `#1f1f1f` | nadpisy (název kategorie, filtry) | `--black` | bez problému |
| `#111111` | 1 prvek v košíku (lišta doprava zdarma) | `--black` | bez problému |
| `#dadada` | rámečky filtrů, oddělovače | žádná světle šedá — nejbližší `--white` | **rámečky by zmizely** |
| `#f6f6f6` | pozadí hlavičky kategorie, filtrů, záložek | `--white` | **panely by splynuly s pozadím** |
| `#d33a36` | lišta chyby („Zvolte variantu“), texty validace formuláře | `--rtenka` | **bílý text na rtěnce 4,15 : 1 (pod 4,5)**; text rtěnkou na bílé 4,15 |
| `#c42b41` | rámeček lišty chyby | `--rtenka` | spolu s lištou výše |
