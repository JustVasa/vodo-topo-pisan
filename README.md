# VODO–TOPO Milan Pišan – moderní web instalatéra a topenáře

Nová podoba webu **VODO – TOPO Milana Pišana** – instalatérské a topenářské práce v Brně a okolí. Původní web běžel na platformě Webnode (zastaralá šablona, drobné šikmé písmo, nekvalitní stockové fotky v hlavičkách, galerie bez popisků a strukturálních dat, žádné informace o provozovateli). Nová verze je **čistě statický web psaný ručně** – HTML5, moderní CSS a vanilkový JavaScript, bez frameworku, bez builderu a **bez jediného externího požadavku** (všechny fonty, obrázky, ikony i mapa jsou lokální).

> **Živý web (GitHub Pages):** https://kovorojek.cz/vodo-topo-pisan/ · **Repozitář:** https://github.com/JustVasa/vodo-topo-pisan · **Nastavení Pages:** https://github.com/JustVasa/vodo-topo-pisan/settings/pages
>
> **Doména v metadatech:** `https://kovorojek.cz/vodo-topo-pisan/` – přesně odpovídá živému webu. Adresa `justvasa.github.io/vodo-topo-pisan/` na ni přesměrovává (301), protože uživatelský web `justvasa.github.io` má vlastní doménu `kovorojek.cz`. Web používá **relativní odkazy**, takže funguje v podadresáři i v kořeni libovolné domény; při změně domény stačí hromadně nahradit absolutní adresu v metadatech (viz [tahák](#6-doména)).
>
> **Lokální náhled:** `npm run dev` → http://127.0.0.1:4200
>
> **Rozsah:** 8 stránek + 404. Původní adresy `/`, `/sluzby/`, `/pujcovna/`, `/moje-prace/` a `/kontaktujte-me/` zůstaly zachované 1:1, přibyla stránka `/o-mne/`, `/reference/` a `/ochrana-osobnich-udaju/`.

---

## Co je nového oproti původnímu webu

| Původní web (Webnode) | Nový web |
|---|---|
| Zastaralá šablona, šikmé tučné písmo, rozházené obrázky a prázdné alt texty | Klidný řemeslný design: hluboká naftová (voda), měděná (teplo) a teplý papír, titulky **Archivo**, text **IBM Plex Sans**, technické popisky **IBM Plex Mono** |
| Domovská stránka = výčet služeb, stocková fotka s tabletem a nesouvisející grafika | Ucelený příběh: hero s reálnou fotkou koupelny → čísla → služby → jak pracuji → ukázky práce → půjčovna → reference → časté otázky → výzva k poptávce |
| Žádná stránka o provozovateli, jen „Brno 625 00“ | **O mně** s příběhem, živnostenskými údaji (IČO, adresa, živnost od roku 2019), hodnotami a zmínkou o DJ službách |
| Reference jen jako 4 nerozlišitelné screenshoty na konci úvodní stránky | **Reference** s hodnocením 5,0 na Firmy.cz (4 hodnocení) a 4,9 na NejŘemeslníci.cz (26 hodnocení) a osmi skutečnými citacemi |
| Půjčovna = dlouhý seznam nadpisů s jednou větou „kontaktujte mě e-mailem“ | **Půjčovna** s 11 kartami nářadí (skutečné produktové fotky), kategoriemi, popisky a postupem půjčení |
| Galerie bez kategorií, popisků a zvětšení | **Moje práce**: 48 fotek ve filtrovatelné mozaice podle 5 kategorií, s popisky, lightboxem, klávesnicí, swipem a líným načítáním |
| Kontakt jen jako tři řádky a formulář bez validace | **Kontakt**: kontaktní karty, přehled dostupnosti telefonu se zvýrazněným dneškem, živý stav „Teď se dovoláte“, poptávkový formulář s validací a předvyplněním, lokální mapa s pinem a odkazy na navigaci |
| Bez metadat, bez strukturovaných dat, špatné sdílení | Unikátní title/description, canonical, Open Graph + Twitter Card, JSON-LD (`Plumber`, `WebSite`, `FAQPage`, `ImageGallery`, `CollectionPage`, `AboutPage`, `ContactPage`, `BreadcrumbList`), sitemap, robots, manifest, vlastní OG obrázek |
| Webnode lišta, GTM a externí skripty bez souhlasu | Žádné sledovací skripty, žádné cookies, **žádné externí requesty** (mapa je lokální obrázek z dlaždic OpenStreetMap), přísná CSP bez `unsafe-inline`, vlastní zásady ochrany osobních údajů |
| Nefunkční na mobilu | Plně responzivní od 320 px, mobilní menu v nativním `<dialog>`, spodní lišta Zavolat / Napsat poptávku, ovládání klávesnicí, viditelné fokusy, `prefers-reduced-motion`, skip link, náhradní navigace bez JavaScriptu |

### Zachovaný a ověřený obsah

Z původního webu vycházejí veškeré věcné informace:

- **Provozovatel:** Milan Pišan, IČO **07852517**, Mikuláškovo náměstí 576/15, Starý Lískovec, 625 00 Brno (ověřeno v ARES k 28. 12. 2026; živnost „Vodoinstalatérství, topenářství“ od 30. 1. 2019)
- **Telefon:** +420 702 539 986 · **E-mail:** vodo-topo-pisan@seznam.cz
- **Dostupnost telefonu:** pracovní dny 8:00–18:00 (původní web: „Telefonní hovory vyřizuji v pracovní dny 8:00–18:00“)
- **Působnost:** Brno a okolí
- **Služby (převzaté 1:1):**
  - Instalatérské a topenářské práce: montáž toalet, sprchových koutů, van a umyvadel; rozvody vody, odpadů, topení a vzduchu; výměna a montáž ohřívačů a radiátorů; kompletování kuchyní (baterie, dřez, myčka…); proplach topení; montáž kotle (bez připojení plynu); výměna a montáž vodoměrů; montáž filtrů na vodu; podlahové topení a další (původní web v úvodním textu zmiňuje i rekuperaci)
  - Údržba a opravy: WC; sprchy a vany; baterie (dřezová, umyvadlová, sprchová, vanová); čištění odpadů a další
  - Stavební práce: „Můžu zařídit.“
  - Elektrické instalace: „Můžu zařídit.“
- **Půjčovna (11 položek):** termokamera, úpravna vody pro topné systémy, proplachovač topných systémů (REMS Solar Push), lisovací kleště, lisovací kroužky SV 15, 18, 22, 28, lisovací kroužky TH 16, 20, 26, 32, lisovací čelisti SV 15, 18, 22, 28, 35, lisovací čelisti TH 16, 18, 20, 26, 32, 40, 50, mezičelisti pro lisovací kroužky SV a TH (Standart), Merabell lis pákový, Merabell lisovací adaptér. Původní věta „V případě zájmu o půjčení mě prosím kontaktujte e-mailem.“ je na stránce zachovaná.
- **Moje práce (48 fotek v 5 kategoriích):** Kompletace a topení (21), Filtrační sestava (1), Bojlery (5), Voda, odpady, vodoměry a ostatní (17), Před x po (4) – všechny fotky jsou skutečné z původního webu, jen převedené do WebP a s doplněnými popisky a alt texty.
- **Hodnocení (snapshot prosinec 2026):** Firmy.cz **5,0** (4 hodnocení) · NejŘemeslníci.cz **4,9** (26 hodnocení, 100 % kladných, 28 referencí). Osm citací pochází z těchto profilů a z původního webu (screenshoty hodnocení).
- **DJ služby:** zmínka na stránce Kontakt, v patičce a karta na stránce O mně, odkaz na původní `https://djmilan.webnode.cz`.

Texty byly redakčně upraveny (krátké věty, přirozená čeština, jednotné první osoba – web mluví hlasem Milana Pišana). Nikde nejsou vymyšlené certifikace, ocenění, počty zákazníků, záruční podmínky ani fiktivní recenze.

---

## Důležité: co před spuštěním potvrdit a případně upravit

### 1. Dostupnost telefonu (a rozpor s Firmy.cz)

Původní web uvádí **„Telefonní hovory vyřizuji v pracovní dny 8:00–18:00“** – z toho vychází celý nový web (topbar, kontakt, patička, FAQ, JSON-LD, živý stav). Na Firmy.cz má profil uvedenou provozní dobu **Po–Čt 7:00–19:00, Pá 7:00–17:00**. Před spuštěním prosím potvrďte, který údaj je správný. Pokud platí doba z Firmy.cz, upravte ji podle [taháku](#2-dostupnost-telefonu-a-živý-stav).

### 2. Nejsem plátce DPH

V ARES (28. 12. 2026) není Milan Pišan uvedený mezi plátci DPH, proto je v patičce, na stránce O mně a v zásadách uvedeno „Nejsem plátce DPH“. Pokud se situace změnila, text hromadně odstraňte/upravte.

### 3. Hodnocení a reference

Čísla (5,0 / 4 hodnocení na Firmy.cz, 4,9 / 26 hodnocení / 100 % kladných / 28 referencí na NejŘemeslníci.cz) jsou snapshot k prosinci 2026. Počet hodnocení se může měnit – aktualizujte je na těchto místech: hero karta na domovské stránce, pás čísel, sekce Reference na domovské stránce, stránka `/reference/`, patička a `aggregateRating` v JSON-LD na `index.html`. Citace jsou převzaté věrně; upravena byla pouze interpunkce a pravopisné překlepy (na stránce Reference je to uvedeno).

### 4. Fotografie

- **Všechny fotky v galerii, hero, půjčovně i na stránce O mně jsou skutečné fotografie z původního webu.** Některé mají nižší rozlišení (část fotek „Voda, odpady…“ je jen 338×450 px) – časem je vhodné je nahradit novými v plném rozlišení, ideálně jednotného světla. Nahrazení je snadné: přepište soubor se stejným názvem v `assets/img/gallery/` (zachovejte poměr stran, případně upravte `width`/`height` v HTML).
- **Půjčovna:** produktové fotky jsou převzaté z původního webu; popisky typu „Rothenberger“, „REMS Solar Push“, „AVDOX AVDK 500“, „Merabell“ vycházejí z fotografií a původních názvů. Před spuštěním zkontrolujte, zda modely a názvy odpovídají skutečnosti.
- **Mapa:** statický výřez z dlaždic OpenStreetMap (zoom 17) je uložený lokálně (`assets/img/map-brno-stary-liskovec-*.webp`) a pin je na souřadnicích z Firmy.cz (49.170657, 16.565101). Pokud se adresa nebo poloha upřesní, vyměňte obrázek a upravte odkazy na Google/Mapy.cz.

### 5. Ceny a podmínky půjčovny

Původní web **neměl ceník** ani podmínky půjčovny (ceny, kauce, délka půjčení). Nový web si je nevymýšlí – v FAQ je vysvětleno, že cenu a rozsah si Milan sjednává předem, a u půjčovny je uvedeno pouze to, co bylo na původním webu (kontakt e-mailem, domluva termínu a podmínek). Pokud ceník nebo podmínky vzniknou, doplňte je (např. sekce na stránce Služby / Půjčovna) a upravte FAQ.

### 6. Doména

Web je aktuálně živý na **`https://kovorojek.cz/vodo-topo-pisan/`** (GitHub Pages projekt `JustVasa/vodo-topo-pisan`; adresa `justvasa.github.io/vodo-topo-pisan/` na ni přesměrovává 301, protože uživatelský web `justvasa.github.io` má vlastní doménu `kovorojek.cz`).

Všechny canonical URL, Open Graph, JSON-LD, `sitemap.xml` a `robots.txt` používají absolutní adresu **`https://kovorojek.cz/vodo-topo-pisan`** (bez koncového lomítka). Pokud web přesunete na jinou adresu nebo připojíte vlastní doménu (např. `https://vodotopo-pisan.cz`), proveďte hromadnou náhradu:

```bash
grep -rl "kovorojek.cz/vodo-topo-pisan" . --include="*.html" --include="*.xml" --include="*.txt" --include="*.md"
# poté hromadně nahraďte za finální doménu (bez koncového lomítka)
```

Odkazy na stránky, obrázky, fonty, ikony ani skripta měnit nemusíte – jsou **relativní**, takže fungují v podadresáři i v kořeni domény. Zkontrolujte jen `og:image` a `canonical` (musí být absolutní URL na finální doméně) a spusťte `npm run validate`. Původní Webnode web (`vodo-topo-pisan.webnode.cz`) můžete po ověření překlopení domény zrušit; staré adresy `/<stránka>/` jsou zachované, takže se neztratí pozice ve vyhledávačích.

### 7. Zásady ochrany osobních údajů

Text v `ochrana-osobnich-udaju/index.html` odpovídá tomu, jak web technicky funguje (žádné cookies, žádné externí requesty, formulář jen připraví e-mail, lokální mapa). Před spuštěním ho nechte zkontrolovat (právníkem/GDPR konzultantem) a doplňte skutečného poskytovatele hostingu (nyní obecně „poskytovatel hostingu a správce webové prezentace“). Doba uchování 3 roky od poslední komunikace je běžný, nikoli jediný možný výklad.

### 8. Externí odkaz na DJ web

V patičce, na Kontaktu a na stránce O mně je odkaz na `https://djmilan.webnode.cz` (původní web). Pokud DJ web přesunete jinam, upravte `DJ_URL` na čtyřech místech (patička je na všech stránkách, dále `o-mne/index.html` a `kontaktujte-me/index.html`). Validátor `npm run validate` povoluje `webnode` výhradně v této doméně.

---

## Rychlý start

```bash
npm run dev
# → http://127.0.0.1:4200
```

Port lze změnit: `node scripts/serve.mjs 5000`. Web není potřeba sestavovat ani instalovat žádné závislosti – stačí soubory otevřít přes libovolný statický server (Node 18+ je potřeba jen pro lokální server a validační skript). Lokální server přebírá CSP z produkčních hlaviček `_headers`, takže případné porušení pravidel je vidět už při vývoji.

```bash
npm run validate
# zkontroluje odkazy, assety, kotvy, alt texty, labely, metadata, JSON-LD,
# sitemap, manifest, CSP, přesměrování, inline skripty/styly, galerii (48 fotek,
# počty ve filtrech), půjčovnu (11 položek) a využití všech assetů a ikon
```

Volitelně lze použít `html-validate` (`.htmlvalidate.json` s presetem `recommended` je součástí projektu):

```bash
npx html-validate "index.html" "sluzby/index.html" "pujcovna/index.html" "moje-prace/index.html" \
  "o-mne/index.html" "reference/index.html" "kontaktujte-me/index.html" \
  "ochrana-osobnich-udaju/index.html" "404.html"
```

---

## Struktura projektu

```
vodo-topo-pisan/
├── index.html                          # Domovská stránka
├── sluzby/index.html                   # Služby – 4 okruhy, kotvová navigace, postup
├── pujcovna/index.html                 # Půjčovna – 11 položek s fotkami a lightboxem
├── moje-prace/index.html               # Galerie – 48 fotek, filtr, lightbox
├── o-mne/index.html                    # O mně – příběh, hodnoty, údaje, DJ
├── reference/index.html                # Reference – hodnocení Firmy.cz a NejŘemeslníci.cz
├── kontaktujte-me/index.html           # Kontakt, dostupnost telefonu, formulář, mapa
├── ochrana-osobnich-udaju/index.html   # Zásady ochrany osobních údajů
├── 404.html                            # Stránka nenalezena
├── robots.txt, sitemap.xml, site.webmanifest
├── .nojekyll                           # Vypne Jekyll na GitHub Pages (servíruje vše včetně _headers)
├── _headers                            # Bezpečnostní hlavičky, CSP, cache (Netlify / Cloudflare Pages)
├── _redirects                          # Přesměrování starých a alternativních cest (Netlify)
├── .htmlvalidate.json                  # Konfigurace html-validate (recommended)
├── favicon.svg, favicon.ico, favicon-32.png, apple-touch-icon.png
├── icon-192.png, icon-512.png, icon-maskable-512.png
├── og-image.jpg                        # Sdílený náhled 1200×630
├── assets/
│   ├── css/styles.css                  # Kompletní design systém a responzivita
│   ├── js/main.js                      # Menu, živý stav, kotvy, galerie + lightbox, formulář
│   ├── fonts/                          # Archivo, IBM Plex Sans, IBM Plex Mono (WOFF2)
│   └── img/
│       ├── icons.svg                   # SVG sprite ikon
│       ├── map-brno-stary-liskovec-*.webp   # Lokální mapa (800w, 1600w)
│       ├── gallery/                    # 48 fotek × varianty 480/900/1280 px (WebP)
│       └── pujcovna/                   # 11 fotek nářadí × varianty 420/900/1280 px (WebP)
└── scripts/
    ├── serve.mjs                       # Lokální statický server bez závislostí
    └── validate.mjs                    # Kontrola webu bez závislostí
```

---

## Design a použitý jazyk

- **Paleta:** hluboká naftová `#0a3346` / `#0c3b4f` / `#0f5d7c` (voda, důvěra), měděná `#a9531d` / `#c26a2e` / `#e08a46` (teplo, řemeslo), teplý papír `#f6f4ee` a `#fcfbf8`, text `#0b1f2a`. Zelená/amber jen pro živý stav telefonu.
- **Typografie:** nadpisy **Archivo** (variabilní 100–900, česká diakritika), text **IBM Plex Sans** (variabilní), technické popisky, čísla a eyebrow **IBM Plex Mono** (500/600). Vše lokálně jako WOFF2 s `font-display: swap` a `unicode-range` pro latin + latin-ext (8 souborů).
- **Logo:** vlastní vektorová značka – kapka (voda) s měděným plamínkem (topení) v naftovém zaobleném čtverci. Stejný motiv je ve `favicon.svg`, PNG ikonách, OG obrázku, lightboxu, 404 i mapovém pinu.
- **Ikony:** vlastní SVG sprite `assets/img/icons.svg` (35 symbolů, tah 1.8, zaoblené konce) – telefon, obálka, pin, hodiny, kapka, plamen, klíč, vana, teploměr, kladivo, blesk, tlakoměr, vlny, filtr, kalendář, štít, hvězda, šipky, lupa, kopírování, odeslání, citace ad.
- **Tvarosloví:** vzdušné světlé sekce střídané tmavými naftovými pásy (hero podstránek, půjčovna, CTA, patička), jemné „výkresové“ mřížky a měděné trubky v pozadí, karty s 14–22px zaoblením, žádné přeplácané stíny ani dekorace přes text. Hero na domovské stránce staví na skutečné fotce koupelny s plovoucí kartou hodnocení.
- **Fotografie:** veškeré fotky jsou skutečné z původního webu (viz [Zdroje](#zdroje)); mapa je statický výřez OpenStreetMap.

---

## Stránky a obsah

1. **Domů** – hero *„Voda i topení pod kontrolou.“* s fotkou koupelny, plovoucí kartou hodnocení (5,0 Firmy.cz / 4,9 NejŘemeslníci.cz) a dvěma CTA; pás čísel (2019, Brno a okolí, 5,0/5, 11 položek půjčovny); přehled služeb (2 velké karty + 2 „Můžu zařídit“); Jak pracuji (4 hodnoty + citát); výběr 6 fotek z galerie s lightboxem; tmavý teaser půjčovny; reference (2 hodnoticí karty + 3 citace); časté otázky (7× nativní `<details>`, FAQPage JSON-LD); CTA pás; patička.
2. **Služby** – lepivá kotvová navigace se scrollspy (Instalatérské a topenářské práce / Údržba a opravy / Stavební práce / Elektrické instalace); 9 + 4 služeb s popisky a ikonami, boční karty s fotkou a CTA, které předvyplní formulář; dvě karty „Můžu zařídit“; postup spolupráce ve 4 krocích; CTA.
3. **Půjčovna** – vysvětlení půjčení ve 3 krocích, 11 karet nářadí s produktovými fotkami a lightboxem, výzva „Máte zájem o půjčení?“ s e-mailem, telefonem a formulářem.
4. **Moje práce** – 48 fotek v 5 kategoriích; filtr s živými počty a `aria-live` statusem; mozaika (4 sloupce na desktopu, 2 na mobilu); lightbox s klávesnicí (←/→/Esc), swipem, počítadlem, popiskem a přednačítáním sousedů.
5. **O mně** – příběh, fotky řemesla, 4 hodnoty, tabulka údajů o provozovateli (IČO, adresa, živnost, kontakt, DPH), karta DJ služeb.
6. **Reference** – hodnocení Firmy.cz 5,0 (4 hodnocení) a NejŘemeslníci.cz 4,9 (26 hodnocení, 100 % kladných, 28 referencí), 8 citací s uvedením zdroje, vysvětlující poznámka.
7. **Kontaktujte mě** – kontaktní karty (telefon s živým stavem, e-mail, adresa), tabulka dostupnosti telefonu se zvýrazněným dneškem, poptávkový formulář s validací (včetně mailto fallbacku), lokální mapa s pinem, tlačítka Navigovat (Google) / Mapy.cz, DJ poznámka.
8. **Ochrana osobních údajů** – srozumitelné zásady s obsahem: správce, jaké údaje, účely a právní základy, formulář, doba uchování, příjemci, cookies a mapa, práva, zabezpečení, změny.
9. **404** – tmavá stránka *„Tudy voda neteče.“* s velkou značkou a odkazy na Úvod a Kontakt (s `noindex, follow`).

### Navigace a staré URL

Původní adresy jsou zachované 1:1:

| Původní Webnode | Nový web |
|---|---|
| `/` | `/` |
| `/sluzby/` | `/sluzby/` |
| `/pujcovna/` | `/pujcovna/` |
| `/moje-prace/` | `/moje-prace/` |
| `/kontaktujte-me/` | `/kontaktujte-me/` |

Nové stránky: `/o-mne/`, `/reference/`, `/ochrana-osobnich-udaju/`. Soubor `_redirects` přesměrovává varianty bez lomítka, `.html` koncovky a aliasy (`/kontakt`, `/kontakt/`, `/naradi`, `/o-mne`, …).

### Navigace

Hlavní menu má 7 položek: Úvod, Služby, Půjčovna, Moje práce, O mně, Reference, Kontakt. Na desktopu se zobrazuje od šířky **1120 px**, telefon v hlavičce od **1340 px**; pod 1120 px se zobrazí tlačítko menu (nativní `<dialog>` s focus trapem, Esc, návratem fokusu a zamčením scrollu) a pod 760 px spodní lišta **Zavolat / Napsat poptávku**.

---

## Úpravy obsahu – tahák

### 1. Telefon, e-mail, adresa, provozovatel

Hledejte a nahraďte hromadně napříč soubory (HTML, JS, JSON-LD, README):

- `+420702539986` (odkazy `tel:`), `+420&nbsp;702&nbsp;539&nbsp;986` (zobrazený text), `+420 702 539 986` (meta popisy, JSON-LD, texty)
- `vodo-topo-pisan@seznam.cz`
- `Mikuláškovo náměstí 576/15`, `625 00 Brno – Starý Lískovec`, `Starý Lískovec`
- `Milan Pišan`, `07852517`
- `Nejsme plátci DPH` / `Nejsem plátce DPH`

Telefon v zobrazeném textu používá `&nbsp;`, aby se číslo zalomilo jako celek. Po změně zkontrolujte JSON-LD na `index.html` (`telephone`, `email`, `address`, `openingHoursSpecification`), text zásad ochrany osobních údajů a patičku.

### 2. Dostupnost telefonu a živý stav

Pravidelná dostupnost je **Po–Pá 8:00–18:00** (proměnné `PHONE_OPEN = 8 * 60` a `PHONE_CLOSE = 18 * 60` v `assets/js/main.js`, časová zóna `Europe/Prague`):

| Kdy | Stav | Text v liště |
|---|---|---|
| Po–Pá 8:00–18:00 | `open` (zelená, pulzující tečka) | `Teď se dovoláte · do 18:00` |
| Po–Pá před 8:00 | `soon` (jantarová) | `Dnes volám od 8:00` |
| Po–Pá po 18:00 | `note` | `Mimo hovory · napište e-mail` |
| So–Ne | `note` | `Víkend · napište e-mail` |

Při změně doby upravte:

1. konstanty `PHONE_OPEN` / `PHONE_CLOSE` a texty v `getPhoneStatus()` v `assets/js/main.js` (formát `HH:MM` a texty),
2. statický fallback v topbaru (`data-phone-status-text`) na všech stránkách – výchozí text `Telefonní hovory Po–Pá 8:00–18:00`,
3. tabulku `[data-hours]` na `kontaktujte-me/index.html` (řádky `data-day="1"` až `"7"`; JS podle dneška přidá `.is-today` a „· dnes“),
4. texty v patičce (`.footer__hours`), FAQ „Kdy se vám dovolám?“, page-hero na Kontaktu, CTA pásu, mobilním menu a `openingHoursSpecification` v JSON-LD na `index.html`.

Státní svátky živý stav nerozlišuje – pokud je potřeba, doplňte do `getPhoneStatus()` pole svátků.

### 3. Fotky a galerie

- Všechny varianty jsou v `assets/img/gallery/` jako WebP (šířky 480, 900, případně 1280 px; malé zdroje mají jen jednu variantu). HTML je načítá přes `srcset`/`sizes`.
- **Přidání fotky do galerie:**
  1. Připravte WebP varianty (např. 480w, 900w, 1280w) a uložte je do `assets/img/gallery/`.
  2. V `moje-prace/index.html` zkopírujte existující `<button class="gallery-item" …>` a upravte `src`, `srcset`, `sizes`, `width`/`height`, `alt`, `data-full`, `data-full-w`, `data-full-h`, `data-caption`, `data-tag`, `data-category` a `aria-label` (`Zvětšit fotku: POPISEK – KATEGORIE`).
  3. Zvyšte počty u příslušného filtru (`<span class="filter-btn__count">`) i u filtru „Vše“, celkový počet v textu `Z … fotek` a počty v `scripts/validate.mjs` (kontrola 48 fotek) a v textech na domovské stránce („Celkem 48 fotek“).
  4. Pokud chcete fotku i v ukázce na domovské stránce (`#ukazky`), vložte `<button class="gallery-item">` do `.featured-grid` (velké dlaždice mají třídu `gallery-item--big`).
- **Odebrání/změna kategorie:** upravte `data-category` a počty ve filtrech; validátor hlídá, aby každá kategorie měla tlačítko filtru a počty seděly.
- **Lightbox:** je jeden `<dialog id="lightbox">` na stránkách `/`, `/moje-prace/` a `/pujcovna/`. JS při otevření sesbírá jen **viditelné** `[data-lightbox]` prvky v nejbližším `[data-gallery-scope]`, takže funguje i s aktivním filtrem. Obrázek se mění přes `src` (velikost `data-full-w`/`data-full-h` se přepisuje do atributů).
- **O mně / Služby / hero:** používají stejné soubory z `assets/img/gallery/`. Hero fotka na `index.html` a hlavní fotka na `/o-mne/` se přednačítají v `<head>` pomocí `<link rel="preload" as="image" …>` a v `<img>` mají `fetchpriority="high"`.

### 4. Půjčovna

Karty nářadí jsou v `pujcovna/index.html` v `.tools-grid`. Každá karta:

```html
<article class="tool-card reveal">
  <button class="tool-card__media" type="button" data-lightbox data-full="/assets/img/pujcovna/…-900.webp"
          data-full-w="900" data-full-h="900" data-caption="Název – popis" data-tag="Půjčovna · Kategorie"
          aria-label="Zvětšit fotku: Název">…</button>
  <div class="tool-card__body">
    <p class="tool-card__tag">Kategorie</p>
    <h3 class="tool-card__title">Název</h3>
    <p class="tool-card__desc">Popis</p>
  </div>
</article>
```

Pokud přidáte/uberete položku, upravte počet v `scripts/validate.mjs` (`toolButtons.length !== 11`), v textu na domovské stránce („11 položek v půjčovně nářadí“), v `ItemList.numberOfItems` v JSON-LD na `/pujcovna/` a `srcset`/`sizes` podle skutečných variant. Teaser na domovské stránce používá `termokamera-420.webp` a `proplachovac-420.webp`.

### 5. Reference a hodnocení

- **Domovská stránka** – karta hodnocení v hero (`5,0`, `4,9`, počty), pás čísel (`5,0 / 5`), sekce `#reference` (2 ratingové karty + 3 citace), `aggregateRating` v JSON-LD.
- **Stránka `/reference/`** – 2 ratingové karty, 8 citačních karet (`review_card`), poznámka pod nimi.
- **Patička** – dva štítky `.footer__rating` na všech stránkách.
- Odkazy na profily (`FIRMY_URL`, `NR_URL`, `MAPY_URL`) jsou v HTML na domovské stránce, na `/reference/`, v patičce (nepřímo) a v JSON-LD (`sameAs`). Při změně URL je nahraďte hromadně.

### 6. Kontaktní formulář a předvyplnění

Formulář je statický, bez backendu. **Výchozí chování (mailto režim):**

1. JavaScript ověří jméno, telefon (9–15 číslic), e-mail (pokud je vyplněn), službu, zprávu (min. 10 znaků) a souhlas GDPR.
2. Při chybě zobrazí konkrétní hlášky u polí, nastaví `aria-invalid="true"` a přesune fokus na první nevalidní pole.
3. Při úspěchu sestaví přehlednou zprávu, otevře výchozího e-mailového klienta (`mailto:vodo-topo-pisan@seznam.cz`) a zobrazí potvrzení s tlačítky **Otevřít e-mail znovu** a **Zkopírovat zprávu**.
4. Žádná data se neukládají na server.

**Předvyplnění služby z odkazu:** `/kontaktujte-me/?sluzba=instalaterske#formular`, `?sluzba=udrzba`, `?sluzba=stavba`, `?sluzba=elektro`, `?sluzba=pujcovna`, `?sluzba=jine`; fungují i aliasy (`voda`, `topeni`, `koupelna`, `bojler`, `radiator`, `oprava`, `servis`, `baterie`, `wc`, `elektrika`, `naradi`, `stroj`, …). Tlačítka na stránkách Služby, Půjčovna a v CTA už předvyplnění používají.

**Napojení na skutečný endpoint (volitelné):** na `<form data-contact-form>` v `kontaktujte-me/index.html` nastavte `data-endpoint="https://…"` (Formspree, Web3Forms, vlastní funkce apod.). JavaScript pak pole odešle jako JSON (`name`, `phone`, `email`, `service`, `message`, `subject`), očekává odpověď 2xx; při chybě nabídne mailto fallback. Pro externí endpoint upravte CSP v `_headers` a v `scripts/serve.mjs` (`connect-src`, případně `form-action`).

### 7. Ikony, logo, favicony a OG obrázek

- Ikony se přidávají jako `<symbol id="i-nazev" viewBox="0 0 24 24">` do `assets/img/icons.svg` a v HTML se používají přes `<svg class="icon" aria-hidden="true" focusable="false"><use href="/assets/img/icons.svg#i-nazev"></use></svg>`. Validátor hlídá, že každá použitá ikona existuje a žádná nepoužitá nezbývá.
- Logo je inline SVG na třech místech (hlavička, mobilní menu, patička) – zdrojové tvary jsou `DROP_PATH` a `FLAME_PATH` v `<svg class="brand__mark" viewBox="0 0 48 48">`. Stejné tvary jsou ve `favicon.svg`, PNG ikonách a `og-image.jpg`.
- Při změně značky nebo hlavního sdělení vygenerujte nové PNG ikony (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png` s plnou plochou, `apple-touch-icon.png` 180×180 bez zaoblení, `favicon-32.png`, `favicon.ico`) a `og-image.jpg` (1200×630).

### 8. Nová stránka

Zkopírujte `o-mne/index.html`, upravte `<title>`, meta popis, canonical, Open Graph, JSON-LD (`WebPage`/`AboutPage` + `BreadcrumbList`), aktivní stav navigace (`aria-current="page"`) v desktopovém i mobilním menu, obsah a patičku. Přidejte stránku do `sitemap.xml`, `_redirects` (varianty) a spusťte `npm run validate`.

---

## Poznámky k souborům

- **Relativní odkazy:** veškeré interní odkazy, obrázky, ikony, fonty, skripta i `data-full` v lightboxu jsou relativní (`assets/…` z kořene, `../assets/…` z podstránek). Web proto funguje v podadresáři (GitHub Pages) i v kořeni libovolné domény bez zásahu do odkazů. Absolutní adresy jsou jen v metadatech (canonical, Open Graph, JSON-LD, sitemap, robots) – při změně domény se mění jen tam.
- **CSP a hlavičky:** `_headers` obsahuje přísnou CSP bez `unsafe-inline` a `unsafe-eval`, `frame-src 'none'`, HSTS a další bezpečnostní hlavičky. Uplatní se na Netlify / Cloudflare Pages (lokální server je také posílá); **GitHub Pages vlastní HTTP hlavičky nenastavuje**, tam se `_headers` ignoruje. Stránky samy jsou ale stále bez inline skriptů a stylů, bez iframů a bez externích requestů.
- **Žádné externí requesty:** fonty jsou lokální WOFF2, obrázky lokální WebP, mapa lokální výřez OSM. Web při načtení nekomunikuje s žádnou cizí doménou (ověřeno testem na lokálu i na produkci).
- **`_headers` a `_redirects`** jsou připravené pro Netlify / Cloudflare Pages. GitHub Pages je ignoruje – přesměrování `/sluzby` → `/sluzby/` (301), vlastní `404.html` a přesměrování `justvasa.github.io/vodo-topo-pisan/` → `kovorojek.cz/vodo-topo-pisan/` řeší sám. Aliasy a `.html` varianty z `_redirects` fungují jen na Netlify.
- **`robots.txt`** a **`sitemap.xml`** používají doménu `kovorojek.cz/vodo-topo-pisan`; po změně domény je aktualizujte společně s canonical URL.
- **`site.webmanifest`** používá relativní `start_url`/`scope` (`./`) a relativní cesty ikon, takže funguje v podadresáři; obsahuje ikony 192, 512 a maskable 512, barvu motivu `#0a3346`.
- **Lightbox a menu** jsou nativní `<dialog>` – fungují s focus trapem prohlížeče, Esc i návratem fokusu na spouštěcí prvek.
- **Formulář bez JS** má `action="mailto:…"` – po odeslání otevře e-mailového klienta; s JS se použije bohatší validace a potvrzení.
- **Tisk:** `@media print` skryje navigaci, formulář, mapu, CTA, lightbox a patičku a nechá obsah a ceník (texty).

---

## Přístupnost, výkon a standardy

- Sémantické HTML5, jeden `<h1>` na stránce, landmarky (`header`, `nav`, `main`, `footer`), skip link s `tabindex="-1"` na `<main>`, `lang="cs"`.
- Mobilní menu i lightbox jsou nativní `<dialog>` (focus trap, Esc, návrat fokusu, `aria-expanded`, zamčení scrollu, kliknutí na pozadí).
- Nativní `<details name="faq">` pro FAQ – funguje i bez JavaScriptu.
- Formulář: správné `<label for>`, `aria-describedby`, `aria-invalid`, chybové hlášky, `role="status"` pro výsledek, srozumitelné chyby, fokus na první nevalidní pole.
- Bez JavaScriptu: obsah je vždy viditelný (žádné reveal skrývání), FAQ funguje nativně, v hlavičce se zobrazí náhradní navigace `<noscript>`.
- `prefers-reduced-motion`: vypnuté animace, přechody, pulzování mapového pinu i plynulé scrollování.
- Barevné kontrasty splňují WCAG 2.1 AA (ověřeno axe-core, včetně tmavých sekcí, tlačítek, výsledku formuláře a lightboxu).
- Obrázky ve WebP, `width`/`height` proti CLS, `loading="lazy"` mimo první obrazovku, `fetchpriority="high"` a preload pro hero (home) a hlavní fotku (O mně); `srcset`/`sizes` pro hero, galerii, půjčovnu i mapu. Prvky viditelné při načtení se zobrazí bez reveal animace (rychlejší LCP).
- Vlastní fonty (žádné externí požadavky na Google Fonts); **žádné iframy ani externí rámce**.
- SEO: unikátní title/description, canonical, Open Graph + Twitter Card, JSON-LD (`Plumber` s `hasOfferCatalog`, `aggregateRating`, `openingHoursSpecification` a `sameAs`; `WebSite`, `FAQPage`, `ImageGallery`, `CollectionPage`, `ItemList`, `AboutPage`, `Person`, `ContactPage`, `BreadcrumbList`), sitemap.xml, robots.txt, site.webmanifest.
- Bezpečnost: přísná CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` a `Cross-Origin-Opener-Policy` jsou připravené v `_headers` (uplatní se na Netlify / Cloudflare Pages; GitHub Pages vlastní hlavičky neumožňuje). Web neobsahuje inline skripty ani styly, iframy, externí requesty ani sledovací kódy.
- Tisk: `@media print` skryje navigaci, formulář, mapu, CTA a patičku a nechá obsah.

### Ověřeno při vývoji (28. 12. 2026)

- `npm run validate` – **0 chyb, 0 varování** (9 HTML stránek, CSS, JS, JSON-LD, odkazy, kotvy, assety, CSP, sitemap, manifest, galerie 48 fotek s kontrolou počtů filtrů, půjčovna 11 položek, využití všech assetů a ikon).
- `html-validate` (recommended) – **0 chyb** na všech 9 stránkách.
- `axe-core` (WCAG 2.0/2.1/2.2 A/AA + best-practice) – **0 porušení** na všech 9 stránkách v desktopu (1440 px) i mobilu (390 px), včetně otevřeného mobilního menu, lightboxu, chybového stavu formuláře a stavu „e-mail připraven“.
- Funkční testy (Puppeteer, **83 scénářů**) – mobilní menu (fokus, Esc, návrat fokusu, navigace), filtr galerie (počty, status, `aria-pressed`), lightbox (klávesnice, wrap, Esc, fokus, klik na pozadí, lightbox jen z viditelných fotek, home 6 / galerie 48 / půjčovna 11), validace a mailto výstup formuláře, předvyplnění z URL (6 případů), kotvová navigace se scrollspy, živý stav telefonu pro 7 různých časů včetně dneška v tabulce, chování bez JavaScriptu, `prefers-reduced-motion`, lokální mapa bez externích requestů, odkazy.
- Přetečení: 9 stránek × 15 šířek (320, 360, 390, 414, 480, 600, 768, 900, 1024, 1119, 1120, 1180, 1280, 1440, 1920 px) – **bez horizontálního scrollu**; konzole bez chyb a varování.
- **Lighthouse (28. 12. 2026, lokální server):**

| Stránka | Prostředí | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|---|
| Domů | mobil | 99 | 100 | 100 | 100 |
| Domů | desktop | 100 | 100 | 100 | 100 |
| Služby | mobil | 100 | 100 | 100 | 100 |
| Půjčovna | mobil | 100 | 100 | 100 | 100 |
| Moje práce | mobil | 100 | 100 | 100 | 100 |
| O mně | mobil | 93 | 100 | 100 | 100 |
| Reference | mobil | 100 | 100 | 100 | 100 |
| Kontaktujte mě | mobil / desktop | 99 / 100 | 100 | 100 | 100 |
| Ochrana osobních údajů | mobil | 100 | 100 | 100 | 100 |

  (U stránky O mně je LCP na simulovaném pomalém 4G pomalejší kvůli detailní fotce rozvodů – v reálném provozu je načtení okamžité; případně lze fotku zmenšit nebo vyměnit za méně detailní.)

- **Produkční kontrola (GitHub Pages, 28. 12. 2026):**
  - všech 8 stránek ze `sitemap.xml` vrací 200 na `https://kovorojek.cz/vodo-topo-pisan/`, neexistující cesta vrací 404 s vlastní stránkou, `/sluzby` (bez lomítka) → 301 `/sluzby/`, `justvasa.github.io/vodo-topo-pisan/` → 301 `kovorojek.cz/vodo-topo-pisan/`.
  - na produkci znovu ověřeno: **83/83 funkčních testů**, **axe-core 0 porušení** (desktop + mobil + stavy menu/lightbox/formulář), **9 stránek × 15 šířek bez přetečení**, konzole bez chyb, žádné externí requesty.
  - Lighthouse na produkci (domů): mobil **99 / 100 / 100 / 100** (LCP 1,4 s, CLS 0), desktop **100 / 100 / 100 / 100** (LCP 0,3 s).

---

## Nasazení

Web je čistě statický – na hosting se nahrává **obsah složky** `vodo-topo-pisan/`.

### GitHub Pages (aktuální nasazení)

- **URL:** https://kovorojek.cz/vodo-topo-pisan/ (adresa `justvasa.github.io/vodo-topo-pisan/` na ni přesměrovává 301, protože uživatelský web `justvasa.github.io` má vlastní doménu `kovorojek.cz`)
- **Repozitář:** https://github.com/JustVasa/vodo-topo-pisan (větev `main`) · **Nastavení:** https://github.com/JustVasa/vodo-topo-pisan/settings/pages
- **Publikace:** Pages → *Deploy from a branch* → `main` / `/ (root)`. Soubor `.nojekyll` vypíná Jekyll, takže GitHub Pages servírují všechny soubory tak, jak jsou (včetně `_headers` a `_redirects`, které jsou pro Pages neškodné).
- **Další úprava:** upravte soubory, commitněte a pošlete na GitHub – Pages se přestaví automaticky (~30–60 s):
  ```bash
  git add -A && git commit -m "Aktualizace webu" && git push
  ```
- **Vlastní doména:** v *Settings → Pages → Custom domain* zadejte doménu, nastavte DNS (A záznamy na GitHub Pages, případně `CNAME` pro subdoménu) a poté hromadně nahraďte `kovorojek.cz/vodo-topo-pisan` novou adresou podle [taháku](#6-doména). Relativní odkazy měnit nemusíte.
- **Poznámka k bezpečnostním hlavičkám:** GitHub Pages neumožňuje nastavit vlastní HTTP hlavičky, takže CSP a ostatní hlavičky z `_headers` se na produkci neuplatní. Kdybyste chtěli přísnou CSP a dlouhou cache i na produkci, přesuňte web na Netlify / Cloudflare Pages (metadata by se jen přepsala na novou adresu).
- **Přesměrování:** GitHub Pages automaticky přesměrovávají cesty bez koncového lomítka (`/sluzby` → `/sluzby/`, 301) a pro neexistující adresy používají vlastní `404.html`. Aliasy a `.html` varianty z `_redirects` fungují jen na Netlify.

> **Poznámka z historie nasazení:** při prvním pokusu (28. 12. 2026) jsem web zkoušel nahrát i na Netlify, ale účet `vasamariarich` měl vyčerpaný limit na nové deploye („Account credit usage exceeded – new deploys are blocked until credits are added“). Založený prázdný netlify projekt jsem proto smazal a web nasadil na GitHub Pages. Soubory `_headers` a `_redirects` v projektu zůstávají připravené, kdybyste se na Netlify nebo Cloudflare Pages později přesunuli.

### Jiný hosting

- **Netlify / Cloudflare Pages:** build command prázdný, publish directory `.`; `_headers` zajistí bezpečnostní hlavičky, CSP a cache, `_redirects` přesměruje varianty cest, `404.html` se použije automaticky. Po nasazení přepište adresu v metadatech (viz [Doména](#6-doména)).
- **Klasický FTP / Apache hosting:** nahrajte celý obsah včetně podsložek `sluzby/`, `pujcovna/`, `moje-prace/`, `o-mne/`, `reference/`, `kontaktujte-me/`, `ochrana-osobnich-udaju/` s jejich `index.html`; nastavte `ErrorDocument 404 /404.html` a HTTPS. `_headers` a `_redirects` Apache ignoruje – hlavičky lze nastavit v `.htaccess`, přesměrování pravidly `Redirect 301`. Díky relativním odkazům funguje web i v podadresáři.

### Po nasazení

1. Zkontrolujte, že všechny adresy v `sitemap.xml` a `canonical` odpovídají finální doméně.
2. Odešlete sitemapu do Google Search Console (a případně Seznam Webmaster).
3. Zkontrolujte náhled při sdílení (Open Graph) – např. Facebook Sharing Debugger / LinkedIn Post Inspector.
4. Projděte texty, hodnocení, dostupnost telefonu a aktuálnost fotek.
5. Projděte zásady ochrany osobních údajů a doplňte skutečného poskytovatele hostingu.

---

## Zdroje

### Původní web VODO – TOPO Milan Pišan (Webnode)

- `https://vodo-topo-pisan.webnode.cz/` – texty, seznam služeb, půjčovna, kontaktní údaje, DJ poznámka, `/sluzby/`, `/pujcovna/`, `/moje-prace/`, `/kontaktujte-me/`
- Skutečné fotografie z původního webu (převedené do WebP, doplněné popisky a alt texty):
  - 48 fotek galerie `assets/img/gallery/` (kategorie Kompletace a topení, Filtrační sestava, Bojlery, Voda, odpady, vodoměry a ostatní, Před x po)
  - 11 produktových fotek nářadí `assets/img/pujcovna/` (termokamera Rothenberger, úpravna vody AVDOX AVDK 500, proplachovač REMS Solar Push, lisovací kleště a příslušenství Rothenberger, Merabell lis pákový a adaptér)
  - screenshoty hodnocení ze původního webu (4 recenze na NejŘemeslníci.cz) – přepsané do textu na `/reference/` a domovské stránce

### Ostatní zdroje

- **ARES** (ares.gov.cz), IČO 07852517, ověřeno 28. 12. 2026: Milan Pišan, Mikuláškovo náměstí 576/15, Starý Lískovec, 625 00 Brno; živnost „Vodoinstalatérství, topenářství“ od 30. 1. 2019; žádná registrace k DPH.
- **Firmy.cz** – profil „VODO - TOPO Milan Pišan Instalatérství Topenářství“ (id 13429637): hodnocení 5,0 / 4 hodnocení, adresa, souřadnice 49.170657, 16.565101, dvě veřejné recenze přepsané na `/reference/` (stav prosinec 2026).
- **NejŘemeslníci.cz** – profil Milana Pišana (id 432388): 4,9 / 26 hodnocení, 100 % kladných, 28 referencí (stav prosinec 2026).
- **Mapy.com** – profil firmy (id 13429637) pro odkaz „Mapy.cz“.
- **Mapový podklad:** © přispěvatelé OpenStreetMap, data dostupná pod licencí ODbL (statický výřez z dlaždic `tile.openstreetmap.org`, zoom 17, střed 49.170657, 16.565101; atribuce je uvedena přímo na mapě v Kontaktu).
- **Fonty:** Archivo (Omnibus-Type), IBM Plex Sans a IBM Plex Mono (IBM) – SIL Open Font License 1.1, staženo z Google Fonts, lokálně jako WOFF2 (latin + latin-ext).
- **Ikony a logo:** vlastní inline SVG a SVG sprite `assets/img/icons.svg`.

---

## Co na webu záměrně není

- **Žádné vymyšlené recenze, certifikace, záruky ani počty zákazníků** – jediná hodnocení jsou skutečná z Firmy.cz a NejŘemeslníci.cz (včetně data snapshotu) a citace z původního webu.
- **Žádné vymyšlené ceny ani podmínky půjčovny** – původní web ceník neměl; web to říká otevřeně (FAQ) a u půjčovny odkazuje na e-mailovou domluvu.
- **Žádné sledovací cookies, GTM, Google Analytics, reklamní pixely ani externí CDN** – web je zcela bez externích požadavků.
- **Žádný e-shop, košík, online platby ani rezervační kalendář** – poptávka funguje telefonicky, e-mailem nebo formulářem (který jen připraví e-mail).
- **Žádné plynařské práce** – montáž kotle je výslovně „bez připojení plynu“, stejně jako na původním webu.
- **Žádné fotografie z Unsplash/Pexels** – všechny fotky jsou skutečné z původního webu (na rozdíl od některých jiných webů v této sadě).

---

## Možná vylepšení do budoucna

- Nahradit několik málo fotek s nízkým rozlišením (338×450 px) novými v plném rozlišení a případně doplnit nové realizace z Instagramu.
- Potvrdit a sjednotit dostupnost telefonu s profilem na Firmy.cz (viz [Dostupnost telefonu](#1-dostupnost-telefonu-a-rozpor-s-firmycz)).
- Doplnit živý stav o české státní svátky a případné dovolené (rozšíření `getPhoneStatus()` v `main.js`).
- Pokud bude chtít provozovatel měřit návštěvnost, nasadit např. Plausible/Fathom nebo GA4 **s cookie lištou a souhlasem** – současná verze je záměrně bez sledování.
- Zvážit vlastní doménu (např. `vodotopo-pisan.cz`) a přesměrování původní Webnode adresy.
- Napojit formulář na skutečný backend / e-mailovou službu (Formspree, Web3Forms, Netlify Forms) – formulář je na to připravený.
- Zvážit přidání odkazu na Instagram (profil „Vodo-topo Milan Pišan“) a správu hodnocení na Google profilu, pokud existuje.
