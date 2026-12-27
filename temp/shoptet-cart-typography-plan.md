# Košík: typografie a grafika podle Figmy / PNG

Krátký plán před úpravou. Jen `/kosik/` (prázdný i vyplněný). Ostatní stránky z auditu a `#ShowMore#` se teď neřeší.

Zdroje: skill `haaro-typography`, audit `docs/shoptet-typography-audit.md`, PNG v `/Users/juliesanetrnikova/WebstormProjects/haaro-zadani/`. Paleta zůstává z `styles/base.css`. Nové velikosti se neházejí.

## Mapování rolí

- Nadpis stránky (prázdný košík, viditelný H1) → velikost H1 z podstránek PNG / skill (Fabrikat Regular ~55–56 px desktop, mobil větší nadpis 31 px).
- Sekční nadpisy košíku (`Dárky a slevy`, `Potřebujete pomoc?`, prázdný košík `Podívejte se…` / `Zkuste vyhledávání`) → H2 / H3 z podstránek (desktop Fabrikat Medium 46 px z průvodce, nebo nejbližší sekční H2/H3 z podstránek; mobil sekční H2 35 px).
- Běžný text, nápověda, dostupnost → Text (desktop Inter Regular 17 / ~27 px; mobil Inter Medium 17).
- Tučný text nápovědy → Tučný odstavec 17 px.
- Cena, množství, kroky košíku: skill nemá přímou roli. Použít nejbližší roli ze skillu, v reportu uvést zdroj. Nehádat novou velikost.
- Barvy z `base.css` (`--dark-grey-text`, `--maly-text`, `--black`, `--white`, `--rtenka`, `--green`). Čitelný text nesmí zůstat bílý na bílém.

## Kroky

1. Stáhnout živý `/kosik/`, přesměrovat custom CSS na lokální soubory, změřit computed styly prázdného i vyplněného košíku (1440 a 390).
2. Upravit jen styly košíku v `styles/style.css` (a případně tokeny jen pokud by to jinak nešlo; `base.css` paletu neměnit).
3. Ověřit v headless Chrome, snímky do store `media/shoptet-cart-typography/`.
4. `VERSIONS.md`: jen seznam změněných souborů, čísla `v=` neměnit.
5. Commit na `main`. Push jen pokud SSH projde; admin a upload se nedělá.
