# Titulka — mobil pod 1024 px: plán

Zdroj pravdy: `haaro-zadani/mobile-final-2.png` (rám 393 px, export 3×, 1179×31927).
Soubory: `banner.html`, `styles/home.css`, `VERSIONS.md`, `assets/home/optimized/`.

Pravidla:
- Desktop od 1024 px se nemění (všechny úpravy jen v `@media (max-width: 1023px)`).
- Patička, recenze a navigace nejsou součástí.
- Byliny a barvy mají text zapečený v mobilním obrázku, bez HTML textu.
- Každý úkol = jeden commit `home mobile: Tn …` + odškrtnutí zde.
- Kontrola: lokální náhled na 393 px (živé HTML Shoptetu + lokální CSS) vedle výřezu exportu.
- Verze `home.css` ve `VERSIONS.md` se zvedá až na konci.

Souřadnice v exportu jsou v bodech 393 px rámu (export ÷ 3). Hero začíná na y 63.

## Úkoly

- [x] **T0 — společný mobilní základ**
  Rozsah: šířka obsahu 361 px a boční odsazení 16 px, mezery mezi sekcemi (56 px), základní typografie
  (nadpis sekce 32/36, text 17/1.6, nadpis splitu 24/32), chování 394–1023 px.
  Hotovo když: na 393 px sedí odsazení 16 px a mezery mezi sekcemi s exportem; na 394–1023 px
  zůstává jeden sloupec přes celou šířku s odsazením 16 px, typografie jako na 393 a fotky mají strop výšky.

- [x] **T1 — hero**
  Rozsah: fotka 361×480, jas, poloha nadpisu, wordmarku „haaro naturo“ a claimu.
  Hotovo když: výřez y 63–544 odpovídá exportu v poloze textů (±2 px) a jas fotky je srovnatelný.

- [x] **T2 — karty (hydratace / objem / uhlazení / čistota)**
  Rozsah: nadpis sekce, výšky fotek (506 / 429 / 514 / 466), zalomení popisků (3 / 2 / 3 / 2 řádky),
  mezery popisek → šipka → další karta.
  Hotovo když: začátky fotek sedí s exportem (675 / 1347 / 1917 / 2599) ±2 px.

- [x] **T3 — banner byliny**
  Rozsah: mobilní obrázek s textem, výška 175 px, ořez, mezery nad a pod.
  Hotovo když: banner je na y 3216–3390 a ořez odpovídá exportu.

- [x] **T4 — splity typy vlasů (jemné / silné / lupy)**
  Rozsah: nadpis, fotka 361×221, text, odkaz, linka mezi položkami; ořez fotek Jemné a Lupy.
  Hotovo když: polohy nadpisů a fotek sedí s exportem a ořezy Jemné/Lupy odpovídají.

- [x] **T5 — barvy (nadpis „Vstupte do světa…“ + banner)**
  Rozsah: nadpis na 2 řádky, banner s textem v obrázku 175 px.
  Hotovo když: nadpis a banner sedí s exportem (banner y 5290–5464).

- [x] **T6 — splity barvení (doma / v salonu / konzultace)**
  Rozsah: fotky 361×241, ořez „Barvení v salonu“, zalomení textů.
  Hotovo když: polohy a ořezy sedí s exportem.

- [x] **T7 — Pořádáme / workshopy**
  Rozsah: čtverec 361×362, zalomení textu, poloha botanické kresby (ořez fotky).
  Hotovo když: zalomení řádků a poloha kresby odpovídají exportu (y 7463–7824).

- [x] **T8 — splity kurz / školení**
  Rozsah: fotky 361×241, ořez a zalomení textu „Školení pro kadeřnice“.
  Hotovo když: ořez a počet řádků odpovídají exportu.

- [x] **T9 — věrnostní program**
  Rozsah: řádek „věrnostní – odznak 110 – program“, linka nad ním, mezery.
  Hotovo když: blok je na y 9141–9250.

- [x] **T10 — spodní CTA**
  Rozsah: fotka 361×361, jas a ořez, poloha textu a odkazu.
  Hotovo když: výřez y 9298–9658 odpovídá exportu v poloze textu a ořezu.

## Otevřené body

- T0 (rozhodnuto Julií): 394–1023 px = obsah přes celou šířku s bočním odsazením 16 px, typografie jako na 393.
  Fotky drží poměr z 393, ale mají strop výšky 1,5× výšky z exportu (karty 759/643/770/698, splity 330/360,
  Pořádáme 542, CTA 540); nad stropem se ořezávají (cover). Bannery byliny/barvy mají text v obrázku,
  takže se neořezávají a drží přirozený poměr.
- T1 (rozhodnuto Julií): hero pod 600 px = `hero-mobile.png` se ztmavením (overlay jen pod 600 px);
  od 600 px = široká desktopová `hero.jpg` bez ztmavení, stejně jako desktop od 1024 px.
- T4: ořezy fotek splitů nešly trefit přes CSS — export ukazuje širší záběr, než obsahují naše zdrojové fotky.
  Figma MCP je na Starter plánu vyčerpaný (limit volání), proto jsou mobilní fotky vyříznuté přímo
  z exportu `mobile-final-2.png` (3×, 1083×660): `jemne-vlasy-mobile.jpg`, `silne-vlasy-mobile.jpg`,
  `mastne-vlasy-mobile.jpg`. V `banner.html` přes `<picture>` pod 1024 px; desktop beze změny.
- T6: stejný postup jako T4 — `barveni-doma-mobile.jpg`, `barveni-v-salonu-mobile.jpg`, `konzultace-mobile.jpg`
  (1083×720, vyříznuté z exportu), pod 1024 px přes `<picture>`.
- T7 OTEVŘENÉ: pozadí Pořádáme v exportu je **jiný obrázek** než náš `workshopy.jpg` (jiný poměr velikosti
  kreseb vůči textu „Tilia.“ / „Lindenb…“), takže žádný ořez/zoom naší fotky ho netrefí. Z exportu ho
  vyříznout nejde (je přes něj text). Potřeba: z Figmy exportovat pozadí mobilního bloku Pořádáme
  bez textu (361×361 @3×), uložit jako `assets/home/optimized/workshopy-mobile.jpg` — pak jen `<picture>`
  v `banner.html`. Pozice bloku a všech řádků textu už sedí (±1 px).
- T8: `kurz-barveni-mobile.jpg`, `skoleni-mobile.jpg` (1083×720, z exportu), pod 1024 px přes `<picture>`.
- T10: drobnost — tmavé zelené v exportu mají o něco vyšší kontrast než naše fotka se `brightness(0.73)`;
  světla a střední tóny sedí. Neřešeno dál.
