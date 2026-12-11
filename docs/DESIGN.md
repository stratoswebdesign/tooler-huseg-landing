# Design döntések – „Precíziós” vonal

## Hero 95% + zöld hero-gombok (2026-12-09)

A hero minden eszközön a nyitóképernyő 95%-át tölti ki (`min-height: 95svh`, tartalék 95vh), a tartalom függőlegesen középen van; a CTA 1920×1080-tól 375×553-ig mindenhol a hajtás felett. A hero fő gombja és a „Hogyan működik?” aláhúzása GranTOOL-zöld (#6BD425, hover #5CBF1C); a többi CTA világoskék maradt.

## Valódi fotók (2026-12-09)

A grantool.hu szerszám- és megmunkálásfotói, valamint a régi hűségoldal csapatfotója került be: hero és záró háttér (sötét átmenettel, a szöveg kontrasztja megmarad), fotós jutalom-csempék, satu-fotósáv a „Hogyan működik” alatt, csapatfotó a „Rólunk” szekcióban. A kifutó „2%” háttérszámok kikerültek. Források: `assets/img/photos/FORRASOK.md`.

## Letisztított hero (2026-12-09, késő este)

Artúr kérésére: kikerült a fejléc „Csatlakozom” gombja, a H1 fölötti „Nyitva a jelentkezés / Határidő” sor, az adatlap-kártya (HP-27, v1, visszaszámláló), a függőleges margócímkék, és mindenhonnan a „0 Ft belépési díj” (magától értetődő). A ferde zöld futószalag teljesen kikerült. Új hero-rend desktopon: cím balra, bevezető jobbra fent, a két gomb jobbra lent (a heróban, nem a fejlécben). Mobilon: cím → bevezető → gomb.

## Visszafogott címek + tooler.com/grantool.hu hangnem (2026-12-09)

Visszajelzés: „ne legyenek ilyen óriási címek, kivéve a hero sectionben, de a hero sectionben is a CTA feltétlen már megnyitáskor látszódjon”, a szövegek hangneme pedig a grantool.hu és a tooler.com legyen.

- **Szekciócímek** (`.poster`): `--fs-section` (30–48 px), mondatszerű, nem csupa nagybetű, 1.12 sorköz. Az óriás, nagybetűs lépték csak a hero h1-ben maradt.
- **Óriáselemek visszavéve**: „Kinek szól” szerepek, lépésszámok, feltétel-értékek, idővonal, számok, középső CTA-sáv (már nem plakátszó, hanem „Csatlakozom a programhoz” normál címméretben), GYIK („Gyakori kérdések” h2 a „GYIK” óriásszó helyett), záró cím egy sorban. A „2006” kifutó háttérszám kikerült.
- **Hero**: nincs 100svh magasság. Sorrend: kicker → h1 → lead → CTA, mellette (desktop) / alatta (mobil) az adatlap. A h1 mérete `min(clamp(...), 8.4vh)`, így alacsony laptopkijelzőn is kisebb lesz. Ellenőrizve: 1440×900, 1366×768, 1280×720, 820×1180, 390×760, 375×667, 360×640, 375×553 (iPhone SE böngészősávval) – a CTA mindenhol görgetés nélkül látszik. A lead és a CTA nem animálódik be, azonnal látszik.
- **Hangnem**: tegező, tárgyszerű, konkrét (tooler.com: „Csökkentsd a keresésre és beszerzésre fordított időt…”; grantool.hu: független forgalmazó, mérnöki tanácsadás, egyedi szerszámgyártás). Szlogenek („Mi egész évben jutalmazunk”, „Ne maradj ki ebből az évből”, „Lépj be”) helyett előny + feltétel kijelentő mondatokban. A „Kinek szól” kitalált idézetei helyett kulcsmondatok.
- **Nyitott**: a grantool.hu szerint a cég 2004-ben alakult (egy 2026-os hír 20 éves jubileumot ír), az oldalon „2006 óta” szerepel → data-todo, a Megrendelő erősítse meg.

## Gombok és formák: a tooler.com arculatából (2026-12-09)

A tooler.com gombjai (`.btn-tooler-primary`): világoskék (#58D2ED) kitöltés, 7 px sarok, Open Sans, kisbetűs felirat, árnyék nélkül; hoverre sötétebb kék (#35C9E9). Kártyák 15 px sarokkal, a kedvezménycímkék „szalag” formájúak (egy lekerekített sarok).

- Minden gomb és az egész sávos „Lépj be” CTA világoskék lett (korábban lime, kemény eltolt árnyékkal).
- Felirat: sötét ink-900 a fehér helyett, mert a fehér a világoskéken 1,8:1 – nem akadálymentes; a sötét 10:1.
- Hover: #35C9E9 + enyhe emelés és kék fény.
- Sarkok: gomb 7 px, bento/adatlap 15 px, új `.tag` szalagcímke (`border-radius: 0 0 15px 0`).
- A lime zöld szerepe: jutalom és cél (2% fődíj, idővonal célja, futószalag, határidő-sáv hajszálvonala).

## Tipográfia: a TOOLER arculatából (2026-12-09)

A tooler.com egyetlen betűcsaládot használ: **Open Sans** (400 folyószöveg, 600 menü/gomb/címke, 800 kiemelés), a fejlécben és a menüben nagybetűs, ritkított SemiBold címkékkel („SZERSZÁMOK & AKCIÓK”), a kategóriacímek cyan színnel. Ezt hoztuk át, a v2 merész kompozícióját megtartva:

| Szerep | Előtte | Most (Open Sans) |
|---|---|---|
| Óriásszámok, plakátszavak | Big Shoulders Display 900 | ExtraBold 800, **kondenzált** (font-stretch 75%) |
| Plakátcímek, dőlt kiemelés | Montserrat 900 | ExtraBold 800 / dőlt 800 |
| Címkék, adatok | JetBrains Mono | SemiBold 600, nagybetűs, ritkított (mint a tooler.com) |
| Folyószöveg | Hanken Grotesk | Regular 400 / SemiBold 600 |

Egy változó betűfájl (4 woff2, ~290 KB az eddigi ~790 KB helyett). A plakátsorköz .94 lett, hogy a nagybetűs ékezetek (Á, É, Ő) ne ütközzenek.

## v2 (2026-12-09): merészebb, szerkesztőségi kompozíció

Visszajelzés az első verzióra: „túl biztonságos, AI-elrendezés”. A v1 a szokásos sémát követte (középre zárt cím + egyforma kártyák rácsa minden szekcióban). A v2 ezt szerkezetileg töri meg:

| Szekció | v1 | v2 |
|---|---|---|
| Hero | bal szöveg + jobb kártya | plakátcím 3 eltolt sorban, kifutó körvonalas „2%”, függőleges margócímke, úszó adatlap |
| Számok | 6 egyforma statcella | egy óriás 250+ balra, a többi hajszálvonalas listában jobbra |
| Kinek szól | 3 kártya | indexsorok óriás szerepnévvel, lépcsőzetes eltolással, hoverre invertál |
| Jutalmak | 4 egyforma kártya | aszimmetrikus bento: lime fődíj csempe (2%) 7 hasábon, szellemszámok, „SZAKÉRTŐ” kifutó szó |
| Hogyan működik | 3 kártya | ragadós plakátcím balra, lépcsőző körvonalas számok jobbra |
| Idővonal | pontok egy vonalon | teljes szélességű sáv óriás szavakkal, a cél (2%) lime oszlop |
| Vélemények | 3 kártya | egy óriás idézet + kifutó idézőjel, két kisebb alatta |
| CTA sáv | doboz gombbal | az egész lime sáv egy link: „LÉPJ BE →” plakátméretben |
| Feltételek | 3 középre zárt doboz | három óriás kijelentés lépcsőzetesen + tipográfiai határidő-sáv a szekció tetején |
| GYIK | középre zárt kártyák | ragadós óriás „GYIK” balra, számozott vonalas lista jobbra |

Új eszközök: Big Shoulders Display (ipari kondenzált óriásbetű), `--fs-mega`/`--fs-ultra` lépték, körvonalas (`-webkit-text-stroke`) display, 0 px sarkok, kemény eltolt árnyék a gombokon, ferde futószalag.
A tartalom, a CTA-stratégia, a követés és a feltételezések nem változtak.

---

## v1 – kiinduló döntések

## Kiindulás

Az ajánlat (GT-2026-11) helyzetértékelése szerint a régi oldal **tartalmilag erős** (konkrét számok, jól átgondolt jutalmak, részletes GYIK), de a megvalósítás visszafogja a csatlakozást:

| Probléma a régi oldalon | Megoldás az új vonalban |
|---|---|
| ~9 azonos CTA, zajos | 3 tartalmi CTA (hero, vélemények utáni sáv, záró) + fejléc + mobil sticky sáv. A zöld szín **csak** a CTA-é, így kevesebb gomb is jobban látszik. |
| Ismétlődő bekezdések | Minden üzenet egy szekcióban él, a GYIK csak rövid megerősítés. |
| Elírások | Teljes újraszövegezés, egységes tegező, motiváló hangnem. |
| Ellentmondásos bónusz/ajándék szabály | Egyetlen kanonikus megfogalmazás (jutalom kártya + GYIK ugyanazt mondja), `data-todo`-val jelölve, amíg a Megrendelő meg nem erősíti. |
| Hiányzó alt, noindex, maradványelemek | Szemantikus HTML, aria-címkék, `index, follow`, OG, JSON-LD, nincs page builder maradvány. |
| Évente újraírandó tartalom | Évszám-függő elemek `data-todo` jelöléssel + `CONFIG` a JS-ben → jövőre gyorsan frissíthető. |

## Koncepció

**„Precíziós”** – a CNC-megmunkálás és a műszaki rajz vizuális nyelve: blueprint rácsminta a sötét szekciókban, illesztési sarokjelek a kártyákon, mono betűs „adatlap” címkék. A célcsoport (beszerző, cégvezető, CNC-szakember) ezt a nyelvet ismeri – a program így nem marketing-ígéretnek, hanem **specifikációnak** hat: pontos, mérhető, megbízható.

Az arculat az élő oldalról és a TOOLER logóból jön: `#173036` mélytürkiz, `#53D1ED` világoskék, `#6BD425` zöld, Montserrat.

## Szekciósorrend és szerepük

1. **Hero** – ígéret egy mondatban („Egész éves kedvezmények, 2% bónusz havi egy vásárlásért.”) + adatlap-kártya a 2%-kal és élő visszaszámlálóval a határidőig (sürgetés, de nem tolakodó). **CTA #1**
2. **Statisztika sáv** – 6 animált szám, a hero alá „becsúszva” → azonnali hitelesség.
3. **Kinek szól** – 3 célcsoport-blokk (ajánlat 02. tétel), mindegyik egy fájdalompontra válaszol.
4. **Jutalmak** – 4 kártya, a 2% bónusz kiemelve (`reward--featured`).
5. **Hogyan működik** – 3 lépés + a két legfontosabb szabály (mi számít bele, mi van ha kimarad egy hónap).
6. **Idővonal** – a program éve 4 pontban, a végén a 2% (zöld = cél).
7. **Vélemények** – társas bizonyíték (helyőrzők, valós idézetek kellenek).
8. **CTA sáv** – „Magadra ismertél?” – a régi oldal jól működő mondatát megtartottuk. **CTA #2**
9. **Rólunk** – 2006 óta, szakértői csapat → bizalom.
10. **Feltételek** – „Ingyenes. Egyetlen feltétellel.” + határidő sáv.
11. **GYIK** – 9 kérdés, natív `<details>`, egyszerre egy nyitva.
12. **Záró CTA** – sürgetés + kockázatcsökkentés. **CTA #3**
13. **Mobil sticky CTA** – a hero után jelenik meg, a záró CTA-nál eltűnik.

## Hangnem (szöveg)

- Tegező, közvetlen, rövid mondatok, aktív igék.
- Előbb az előny, aztán a feltétel („Mi egész évben jutalmazunk” → „egyetlen feltétel: havonta egy vásárlás”).
- Számok mindig számjeggyel (2%, 3, 20+).
- Nincs „kattints ide”, a gomb mindig azt mondja, ami történik: „Csatlakozom”.

## Konverziókövetés

- Minden CTA `data-cta` attribútummal azonosítva (`header`, `hero`, `mid`, `final`, `sticky`).
- Kattintáskor: `dataLayer.push({event: 'join_click', cta_position})`, `gtag('event','join_click')`, `fbq('track','Lead')`.
- A link UTM-et kap: `utm_source=huseg.tooler.com&utm_medium=landing&utm_campaign=husegprogram-2027&utm_content=<pozíció>`; a landingre érkező UTM-eket (pl. Ads/Meta kampány) továbbadja.
- GYIK megnyitás: `faq_open` esemény – megmutatja, mi a valódi kérdés a csatlakozás előtt.

## Akadálymentesség és teljesítmény

- Kontraszt: minden szövegszín WCAG AA felett (részletek a `design-system.html`-ben).
- `prefers-reduced-motion`: minden animáció kikapcsol.
- Billentyűzet: skip link, látható fókusz, a rejtett sticky CTA nem fókuszálható.
- JS nélkül is teljes tartalom (progresszív javítás).
- Nincs külső JS könyvtár; CSS ~20 KB, JS ~5 KB tömörítés nélkül.

## Határidő-sáv (2026-12-09)
A fogaskerekes/kör alakú határidő-bélyegzőt Artúr elvetette. Helyette a Feltételek szekció tetején teljes szélességű, dísz és forgatás nélküli sor: balra „Jelentkezési határidő” címke, jobbra Open Sans 800 dátum, alatta zöld hajszálvonal, amelynek hossza a hátralévő idő aránya (kezdet: `data-deadline-start`, vége: `data-deadline`; mindkettő `data-todo`, a Megrendelőtől kell). Alatta „Már csak X nap” szöveg (JS).

## Ünnepi logó (2026-12-09)
Fejlécben és footerben a `tooler-logo-karacsony.svg` (hósapka a betűkön + mikulássapka a T-n). Visszaállítás ünnepek után: index.html két `<img class="brand__logo brand__logo--xmas">` elemében `src` vissza `tooler-logo.svg`-re, `width="132" height="15"`, a `--xmas` osztály törölhető.

## Kedvezmény-fókusz (2026-12-11, Artúr)
Az oldal lényege a tagsággal járó összes kedvezmény. Hero: „Ennyi jár egy tagsággal” sáv (~24 tagi ajánlat és kupon/év [data-todo], 3 ajándék, 2% bónusz, 12 hó szakértői segítség) lime „+” jelekkel összeadva; mobilon 2×2, és a hero bevezetője rejtve, hogy a CTA görgetés nélkül látsszon. Ugyanez a sáv a záró kártyán; a Jutalmak és a Feltételek szekció bevezető mondata ugyanerre a négy kedvezményre utal vissza.
