# TOOLER Hűségprogram landing – „Precíziós” design vonal (v2: szerkesztőségi, merész kompozíció)

A **huseg.tooler.com** hűségprogram landing oldal teljes újratervezése a GT-2026-11 számú árajánlat alapján (Megrendelő: GranTOOL Kft. / TOOLER, elfogadva: 2026. 12. 01.).
Készítette: Stratos Webdesign.

## Mi van a repóban?

| Fájl | Tartalom |
|---|---|
| `index.html` | A landing oldal – teljes struktúra, átdolgozott szöveg, SEO, OG, strukturált adat |
| `design-system.html` | Élő styleguide: színek, tipográfia, térköz, komponensek, szabályok |
| `assets/css/tokens.css` | **Design tokenek** – minden szín, méret, betű, árnyék itt él |
| `assets/css/fonts.css` + `assets/fonts/` | A tooler.com arculati betűje, az Open Sans, változó betűként (súly 300–800, szélesség 75–100%), önkiszolgálva |
| `assets/css/main.css` | Alap, komponensek, szekciók (csak tokeneket használ) |
| `assets/js/main.js` | CTA URL + UTM, GA4/Meta események, számlálók, visszaszámláló, GYIK, mobil sticky CTA |
| `assets/img/` | Favicon; ide kerül a logó, OG-kép és a fotók |
| `docs/DESIGN.md` | Design döntések, szekciósorrend, CTA-stratégia, feltételezések listája |

Keretrendszer és build nélküli, sima HTML/CSS/JS (ajánlat 04. tétel: egyedi kódolás). Megnyitás: `index.html` böngészőben, vagy helyi szerver:

```bash
npx serve .        # vagy: python3 -m http.server 8080
```

## Előnézet (GitHub Pages)

Élő előnézet: https://stratoswebdesign.github.io/tooler-huseg-landing/ · design rendszer: https://stratoswebdesign.github.io/tooler-huseg-landing/design-system.html
Beállítás: Settings → Pages → Source: *Deploy from a branch*, `main` / `(root)`. Minden push a `main`-re automatikusan frissíti. A `.nojekyll` fájl kikapcsolja a Jekyll-feldolgozást.
Az éles huseg.tooler.com-ra kötés (CNAME) csak a Megrendelő jóváhagyása és a végleges tartalom után.

## Szerkesztés gyorsan

- **Arculat / színek / betűk:** csak `assets/css/tokens.css`.
- **Regisztrációs URL, UTM, eseménynevek:** `assets/js/main.js` tetején a `CONFIG` objektum. A HTML-ben lévő `href` csak JS nélküli tartalék.
- **Jelentkezési határidő (visszaszámláló):** `index.html` → `data-countdown="2027-01-31T23:59:59+01:00"`.
- **Statisztikák:** `data-count="250"` (animált érték) + a látható szám ugyanaz legyen (JS nélkül az látszik).
- **Véglegesítendő tartalom:** minden `data-todo` jelölésű elem feltételezés. Nyisd meg `index.html?review=1` címmel: sárga szaggatott kerettel kiemelődnek.

## ⚠️ Feltételezések – a Megrendelővel egyeztetendő

Az ajánlat szerint a jövő évi feltételeket és friss számokat a Megrendelő adja. Addig az alábbiakat **feltételeztük** (mind `data-todo`):

1. **A program éve 2027**, csatlakozás 2026. decembertől **2027. január 31-ig** (a 2026-os minta alapján).
2. **Regisztrációs URL:** `https://tooler.com/landing/husegprogram-2027` (a mostani `…-2026` mintájára).
3. **2% bónusz elszámolása 2028. január**, beváltás: levonás a következő vásárlásból vagy online kupon. Az élő oldalon ez több helyen eltérően szerepel – az ajánlat ezt egységesítendőnek jelölte, **egyetlen változat kell a Megrendelőtől**.
4. **Ajándékok:** 3 db, ebből 2 webshopos rendeléshez kötött (2026-os szabály).
5. **Statisztikák:** a 250+ partner / 1 000+ kupon / 25 M Ft+ a **2025-ös** adat, „2025-ben” címkével. Frissítendő a 2026-os számokra.
6. **Ügyfélvélemények:** helyőrzők. Kitalált véleményt nem teszünk élesbe – valós, hozzájárulással közölhető idézetek kellenek.
7. **Kupon beváltás módja** (GYIK) – a pontos folyamatot a Megrendelő erősíti meg.
8. **Logó:** a hivatalos `tooler_vil_kek_logo.svg` még nincs a repóban; addig szöveges „TOOLER” wordmark áll a helyén.

## Élesítés előtti teendők (ajánlat 05–07. tétel)

- [ ] Logó (`assets/img/tooler-logo.svg`) és OG-kép (`assets/img/og-image.jpg`, 1200×630) feltöltése
- [ ] Fotók WebP-ben, max. 1600 px, beszédes `alt` szöveggel
- [ ] GA4 (`gtag.js`) és Meta Pixel snippet a `<head>`-be a meglévő fiókazonosítókkal, a tooler.com sütikezelőjéhez igazítva
- [ ] GA4-ben a `join_click` esemény kulcseseménnyé (konverzió) jelölése
- [ ] `robots`: index, follow – a régi noindex NE kerüljön át
- [ ] Böngésző- és eszközteszt (Chrome, Safari iOS, Firefox, Edge; 360/768/1280/1920 px)
- [ ] Lighthouse: cél 95+ Performance / 100 Accessibility / 100 SEO
- [ ] Kiszolgálás a huseg.tooler.com aldomainen (DNS vagy jelenlegi kezelőfelület – projektindításkor egyeztetve)
