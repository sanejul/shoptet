# Opravy: bílé texty, lupa na košíku, mobilní košík

Plán v `temp/` před implementací. Každý úkol = vlastní commit na `main`.
Čísla `?v=` ve `VERSIONS.md` se nemění, dokud Julie nenahlásí nahrání.

Kontrola: živý web `https://www.haaro-naturo.cz/` i náhled `https://759082.myshoptet.com/`.
Úpravy jdou do CSS/JS tohoto repa (náhled 759082). Produkční doména se ověří zvlášť.

Paleta: `styles/base.css` — výchozí text `--dark-grey-text` (`#484848`).
Bílé texty, které mají zůstat bílé: text na fotce, hero, `.hn-btn--light`, tlačítka s bílým popiskem na tmavém pozadí.

## Úkol 0 — tento plán
Hotovo když: soubor je v `temp/`.

## Úkol 1 — bílé a na hover zbělající texty
Hotovo: náhled 759082 má `--color-primary: #ffffff`, proto odkazy a hover mizely. Text přebarven na `--dark-grey-text`. Produkce haaro-naturo.cz tento CSS nenačítá.
1. Projít CSS v repu (`style.css`, `navigation.css`, `home.css`, `base.css`) i vypočtené barvy na náhledu a živém webu.
2. Najít prvky, jejichž text je bílý a na světlém pozadí není vidět, a prvky, které zbělají až na hover.
3. Nastavit jim výchozí barvu z palety; na hover nesmí text zbělá.
4. Bílé texty, které mají být bílé, nechat.
5. Commit.

## Úkol 2 — ikona lupy na stránce košíku
Hotovo: Shoptet na `.ordering-process` dává lupě `visibility:hidden`. Na desktopu košíku chyběla; mobil už ji držel.
1. Ověřit `/kosik/` na desktopu i mobilu: HTML má `data-target="search"`, ale ikona se nemusí vykreslit (Shoptet na ordering-process).
2. Opravit zobrazení lupy. Commit zvlášť.

## Úkol 3 — mobilní náhled košíku
Hotovo: Shoptet na touch vždy otevře overlay. Pod 1024 `nav.js` přesměruje na `/kosik/`. Desktop hover zůstal.
1. Pod 1024 px klik na ikonu košíku otevírá overlay; stránka pod ním zůstane a jde scrollovat (snímky IMG_5810, IMG_5811).
2. Pokud to půjde, na mobilu náhled přeskočit a ikonu přesměrovat na `/kosik/`. Desktop hover náhled nechat.
3. Když přesměrování nepůjde, napsat proč a nehádat náhradní řešení.
4. Commit.

## Ověření
Desktop i mobil, stránky, které změna zasáhla. Po každém commitu poznámka ve `VERSIONS.md` bez změny `v=`.
