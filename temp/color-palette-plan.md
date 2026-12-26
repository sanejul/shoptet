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
| `home.css` `#1a1a1a` (věrnostní program + odznak, mobil) | – | `--black` | – | rozhodla Julie: černá z palety (export má ≈ `#1e1e1e`); odznak filtrem `brightness(0)` do černé |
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

## Druhá fáze — přebití barev šablony Shoptetu (rozhodla Julie: vše na paletu, doladí se později)

Šablona (CDN `main-11.less…css`) bere barvy z vlastních tokenů v `:root` (`--colors-foregrounds-*`, `--colors-forms-*`,
`--colors-state-*`, `--colors-surface-*`, `--colors-tags-*`, `--express-checkout-color-*`) a `.sidebar`.
Přebíjíme je v `style.css` stejným selektorem (načítá se po šabloně, takže vyhrává), plus pár pravidel s pevnou barvou.

Mapování (šedé → `--maly-text` / `--dark-grey-text`, tmavé → `--black`, chyby → `--rtenka`):

| Token šablony | Hodnota | Paleta |
|---|---|---|
| content-primary, headlines-primary, content-primary-dark, surface-black | `#1f1f1f` / `#000` | `--black` |
| content-secondary | `#4d4d4d` | `--dark-grey-text` |
| content-tertiary, content-quaternary, icons-primary, borders-primary, borders-tertiary, surface-quaternary, forms-border | `#767676` / `#707070` / `#666` / `#919191` | `--maly-text` |
| **světle šedé**: borders-secondary `#dadada`, surface-secondary `#f6f6f6`, surface-subtle `#e6e6e6`, surface-tertiary `#ccc`, surface-disabled `#d1d1d1`, forms-disabled `#ebebeb`, express gray-light `#cfcfcf` | | `--white` (nejbližší k `#dadada` i `#f6f6f6`; jedna barva pro všechny světle šedé — rámečky a panely splynou s pozadím) |
| content-inverted, surface-primary/white, forms-background, focus-secondary | `#fff` | `--white` |
| state-danger, forms-critical, tags red/pink, express red | `#d33a36` / `#d00000` / `#d34343` / `#e60000` | `--rtenka` |
| state-success, forms-positive, tags green, express green | `#3a800e` / `#2a5c0a` / `#2a861d` | `--green` |
| state-warning, forms-warning, tags yellow | `#c75300` / `#ffc702` | `--horcice` (varování zůstává odlišné od chyby) |
| surface-rating (hvězdičky) | `#b87800` | `--horcice` (nejbližší) |
| state/forms-informative, forms-activated, tags turquoise/blue | modré / tyrkysová | `--maly-text` (modrá v paletě není) |
| focus-primary | `#09367e` | `--dark-grey-text` (nejbližší) |
| overlay / overlay-light / overlay-dark | `#ffffffa6` / `#000000a6` | bílá / černá se stejnou průhledností |

- [x] **T10 — tokeny šablony → paleta** (`style.css`)
- [x] **T11 — pevné barvy šablony** (lišta chyby `.msg-error` pozadí + rámeček → `--rtenka`; dále `.msg-success/notice` → `--green`, `.msg-warning` → `--horcice`, `.msg-info` → `--maly-text`, stejně texty validátoru)
- [x] **T12 — křížek „odebrat“ v košíku vždy `--rtenka`**
- [x] **T13 — zbytky z nového auditu** — barvy vzhledu z administrace (`--color-secondary`, `--color-tertiary` a všechny `-hover` = `#111111`, např. lišta „doprava zdarma“ v košíku) → `--black` (+ složky `-l` na 0 %). Audit 1440 i 390 poté bez barev mimo paletu, žádná pravidla šablony s pevnou barvou.
- [x] **T14 — snímky `media/shoptet-palette/template/`, VERSIONS** (style.css zůstává v čekajícím `?v=54`)
