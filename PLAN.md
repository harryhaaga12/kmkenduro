# PLAN.md – KMK Endurosektionen (ny responsiv sida)

## 1. Syfte och omfattning
- Fräscha upp och samla all information om **Kortedala MK:s endurosektion** på en modern, mobilvänlig sida.
- Målgrupp: nuvarande och blivande medlemmar, ungdomar/föräldrar samt gästförare från andra klubbar (främst på lördagar).
- Språk: **svenska** (`lang="sv"`).
- Arbetskatalog / repo: `/Users/harryhaaga/git/kmkenduro` (`origin: https://github.com/harryhaaga12/kmkenduro.git`, gren `main`).
- Publicering: **GitHub Pages** på `https://harryhaaga12.github.io/kmkenduro/`.
- **Omfattning:** Endurosektionens sida + nödvändig länk/omdirigering från `https://www.kortedalamotorklubb.com/sektioner/enduro/index.php`. Övriga sidor på huvudsajten lämnas oförändrade.
- **Avgränsning:** Allt för detta projekt hör till `kmkenduro`-repot. Repot `kmk_annandagsenduron_2026` (Annandagsendurons tävlingssida, tidigare `kmk2027`) är ett helt separat projekt och berörs inte; tävlingen länkas bara som information under "På gång" enligt beställningen.

## 2. Beslutade val
| Beslut | Val | Konsekvens |
| --- | --- | --- |
| Design | Ny, responsiv sida i modern stil | Fristående sida i `kmkenduro`, länkas från nuvarande meny; klubbens färger/logo återanvänds |
| Lagring av träningsvärdar | **Extern tjänst** (Google Sheets + Apps Script rekommenderas; Supabase som alternativ) | GitHub Pages kan inte köra serverkod → skrivning/ändring/radering sker mot extern endpoint |
| Ändra / ta bort anmälan | **Hemlig redigeringskod per anmälan** | Ingen inloggning; koden visas en gång vid anmälan och verifieras på serversidan |
| Banskiss & kontaktperson | **Klubben tillhandahåller** | Planen reserverar plats och alt-text; publiceras när underlag finns |
| Infografik / logo | **Valfri, från klubben** | Befintlig bild (720×372 PNG) med logo och kördagar kan användas som stödgrafik, men all info finns även som redigerbar HTML-text |
| Publicering | GitHub Pages / annan deploy | Statiska filer + `.nojekyll`, ev. `CNAME` vid egen domän |

## 3. Nuläge och faktakällor (kontrollerat 2026-12-23)
Källa: uppgifter från klubben (detaljerade regler nedan) samt `kortedalamotorklubb.com` (startsida, `sektioner/enduro/index.php`, `kontakt/index.php`, `medlemskap/index.php`, `kalender/index.php`) och `harryhaaga12.github.io/kmk_annandagsenduron_2026/`.

### 3.1 Bekräftade regler och uppgifter från klubben (gäller)
**Plats och hitta hit**
- **Bulyckebanan**, Bulyckevägen 20, **418 78 Göteborg** (Torslanda). Kartlänk: `https://maps.app.goo.gl/2PUj1GHTc1LSrGPQ8?g_st=ic`
- Varvtid ca 10 min. Banskiss och övrig vägbeskrivning levereras av klubben.
- **Bifogad infografik (720×372 PNG):** innehåller KMK-logga, "Välkomna till Kortedala MK Enduro", kördagarna tis/tor 16–20 (medlemmar) och lör 10–15 ("öppet för alla"), samt regeln om träningsvärd och hänvisning till inlägg under *Utvalt*. Ordagrant textinnehåll på sidan enligt avsnitt 3.1 gäller; bilden används endast som kompletterande grafik (se avsnitt 6.1 och 8).

**Ordinarie träningstider**
- **Tisdag och torsdag 16–20** (medlemmar)
- **Lördag 10–15** (även gäster från andra klubbar)
- **Röd dag:** normalt stängt
- **Banan är endast öppen om en träningsvärd finns uppsatt** – annars är den **stängd** (kalendern skall visa detta tydligt). Se separat inlägg under *Utvalt* i Facebook-gruppen för aktuell status.
- **Minst 2 personer på banan**, varav den ena är ansvarig träningsvärd.
- **Övrigt tillfälligt öppet efter sektionsbeslut** (kalendern skall kunna visa sådana tillfällen separat från ordinarie tider).

**Krav för att köra och säkerhet**
- Medlemskap i **någon klubb** samt **licens hos Svemo** krävs. Utan klubb/licens finns **ProvaPÅlicens** att köpa på Svemo: `https://www.provapasvemo.se/`
Alla utövare behöver också köpa licens i **GoBraap** – se Svemo-info: `https://svemo.se/nyheter/Allt-du-som-utovare-behover-veta-om-att-kopa-licens-i-gobraap`
- Ljuddämpare: **endurodämpare i gott skick eller väl ombyggd mx-dämpare**. Gränser: **max 112 dB vid 2 m** och **95 dB vid 10 m förbifart**. Läs inlägg under *Utvalt* i Facebook-gruppen.
- **Oreggad mc tillåten.**

**Träningsavgifter och betalning**
- **Gäst:** 150 kr/tillfälle
- **Medlem:** 100 kr/tillfälle, eller **årsträningskort 600 kr**
- **Inskrivning och betalning innan körning i anmälningsstugan.**

**Medlemskap i Kortedala MK**
- Medlemsavgift 2026: enskild 500 kr, ungdom 115 kr, familj 750 kr.
- Betalning: Plusgiro `62 84 52-5` eller Swish `1235087218`.
- Medlemskort i appen Cardskipper (e-post och telefonnummer krävs för aktivering).
- Ny medlem: maila personnummer, e-post och telefonnummer till `sekreterare@kortedalamotorklubb.com` för registrering i IdrottOnline/Cardskipper; därefter betala avgiften. Nuvarande/tidigare medlem betalar bara avgiften.

### 3.2 Kompletterande fakta från huvudsajten
- **Kontakter:** `info@kortedalamotorklubb.com`, `sekreterare@kortedalamotorklubb.com`; ordförande Fredrik Broden 0739 028303, kassör Jens Risberg 0705 176494, sekreterare Patrik Kerttu 0730 750636.
- **Facebookgrupp:** "Kortedala MK Enduro" – `https://www.facebook.com/groups/164188667013955` (banstatus, träningsvärd, inlägg under *Utvalt*).
- **Sektionsinfo:** Enduro 1 / Enduro 2, klasser (elit, bredd, motion, junior, ungdom, knatte), klubbmästerskap 4–5 deltävlingar/år, knatte- och ungdomsverksamhet, förväntan om slingvård någon gång per år. Kan stängas vid extrem väta och arrangemang.
- **Närmaste tävling:** Annandagsenduron, `https://harryhaaga12.github.io/kmk_annandagsenduron_2026/` – enligt sidan **26 december 2026**, Bulyckebanan, anmälan på plats 09:30–10:00, förarmöte 10:15, start ca 10:45–11:00, föranmälan via Facebook, `info@kortedalamotorklubb.com`.

### 3.3 Kvarvarande att verifiera
1. Tävlingens årtal: URL:en `kmk_annandagsenduron_2026` visar innehåll för **Annandagsenduron 2026** (26/12). Stämmer datumet, eller avses 2027?
2. Huvudsajtens kontaktsida anger fortfarande `415 02 Göteborg`; det korrekta postnumret är **418 78** (nämns i avsnitt 8 om vi även vill rätta huvudsajten).
3. Gamla endurosidan anger 94 dB och 17–20 för tis/tor; nya regler i avsnitt 3.1 ersätter detta helt.

## 4. Sidstruktur och innehåll
En **enhetlig, responsiv ensidssida** (`index.html`) med tydliga ankare i navigationen passar en sektionssida bäst och ger delbara länkar:

| Ankare | Innehåll |
| --- | --- |
| `#start` | Hero med KMK-logga (utskuren/separat logofil), "Välkomna till Kortedala MK Enduro", nästa öppettid / nästa tävling, snabbknappar till Kalender och Anmäl träningsvärd. Den bifogade infografiken kan visas som valfri stödgrafik t.ex. i `#oppettider` eller `#paga-gang`, men aldrig som enda källa för reglerna |
| `#om-sektionen` | Om sektionen: bakgrund, träning (körteknik, gemenskap, nybörjare–elit, organiserad träning), Enduro 1/2 och klasser, knatte/ungdom, slingvård, länk till Facebook-gruppen |
| `#medlemskap` | Medlemskap i KMK, träningsavgifter, licenskrav och inträde – se detaljlista nedan |
| `#banan` | Bulyckebanan, Bulyckevägen 20, 418 78 Göteborg: **banskiss** (klubbens fil, med beskrivande alt-text och klickbar förstorning), **vägbeskrivning** + Google Maps-länk `https://maps.app.goo.gl/2PUj1GHTc1LSrGPQ8?g_st=ic`, parkering, varvtid ca 10 min, dämparregler (112 dB/2 m, 95 dB/10 m förbifart), oreggad mc tillåten, stängning vid extrem väta/arrangemang |
| `#oppettider` | Ordinarie tider: tis/tor 16–20 (medlemmar), lör 10–15 (även gäster), röd dag normalt stängt. Tydlig markering: **banan öppen endast när träningsvärd finns uppsatt, annars stängd**; minst 2 personer på banan varav en ansvarig träningsvärd; tillfälligt öppet efter sektionsbeslut; länk till kalendern och inlägg under *Utvalt* i Facebook-gruppen |
| `#paga-gang` | "Vad som är på gång": framlyft kort för **Annandagsenduron 26/12 2026** med länk `https://harryhaaga12.github.io/kmk_annandagsenduron_2026/`, föranmälan på Facebook, PM/anmälan på plats; samt lista över kommande tävlingar/KM (lätt att uppdatera) |
| `#kalender` | Dynamisk kalender: dagar med uppsatt träningsvärd visas som **Öppen (namn, tider)**, dagar utan värd som **Stängd – ingen träningsvärd**, röda dagar som stängda, tillfälligt öppna dagar efter sektionsbeslut, samt tävlingar och klubbhändelser. Månadsvy + kommande-händelser-lista, mobilanpassad |
| `#anmal-vard` | Formulär för träningsvärd + "Ändra/ta bort min anmälan" |
| `#kontakt` | Endurosektionens kontaktperson (från klubben), `info@kortedalamotorklubb.com`, sekreterare (medlemskap), länk till styrelse/kontakt på huvudsidan, Facebook-gruppen |

### 4.1 Sektionen Medlemskap, priser och licenser (konkret innehåll)
- **Medlemsavgift 2026 (Kortedala MK):** enskild 500 kr / ungdom 115 kr / familj 750 kr. Betalning: PG 62 84 52-5 eller Swish 1235087218.
- **Steg-för-steg för ny medlem i KMK:** 1) Maila personnummer, e-post och telefonnummer till `sekreterare@kortedalamotorklubb.com` → registrering i IdrottOnline och Cardskipper. 2) Betala medlemsavgift. 3) Aktivera medlemskort i Cardskipper med e-post/telefonnummer. **Befintlig / tidigare medlem:** betala bara avgiften.
- **Träningsavgifter:** medlem 100 kr/tillfälle eller årsträningskort 600 kr; gäst 150 kr/tillfälle. **Inskrivning och betalning innan körning i anmälningsstugan.**
- **Krav för att träna:** medlemskap i någon klubb + Svemo-licens. Utan klubb/licens: **ProvaPÅlicens** på Svemo (`https://www.provapasvemo.se/`).
Alla utövare behöver också köpa licens i **GoBraap** – se Svemo-info: `https://svemo.se/nyheter/Allt-du-som-utovare-behover-veta-om-att-kopa-licens-i-gobraap`.
- **Gästförare från annan klubb:** välkomna på lördagar 10–15 mot träningsavgift 150 kr/tillfälle (gäller även övriga öppna pass enligt sektionsbeslut).
- **Dämpare:** endurodämpare i gott skick eller väl ombyggd mx-dämpare, max 112 dB vid 2 m och 95 dB vid 10 m förbifart; oreggad mc tillåten. Hänvisning till inlägg under *Utvalt* i Facebook-gruppen.
- Årsmärkning ("Avgifter för 2026") och priser lätta att ändra i en separat datafil.

## 5. Funktionsspecifikation: kalender & anmälan som träningsvärd

### 5.1 Anmälan (skapa)
Fält (enligt krav):
- **Namn** (obligatoriskt, 2–80 tecken; visas offentligt i kalendern)
- **Datum** (obligatoriskt, `YYYY-MM-DD`, datumväljare)
- **Starttid** och **Sluttid** (obligatoriska, `HH:MM`, slut > start)
- Valfritt: **E-post** för att kunna få redigeringskoden tillskickad (sparas inte offentligt; frivilligt och ej obligatoriskt för att anmäla)

Beteende:
- Klientvalidering + servervalidering (datum, tidsordning, rimliga tider, längd max 12 h, flera värdar per dag tillåts).
- Om valt datum/tid avviker från ordinarie tider (tis/tor 16–20, lör 10–15) eller är röd dag: visa en tydlig upplysning att tillfälligt öppet gäller efter sektionsbeslut, men tillåt anmälan (blockera inte).
- Vid formuläret visas kort regeltext: banan öppen endast med uppsatt träningsvärd, minst 2 personer på banan varav en ansvarig, medlemskap i klubb + Svemo-licens (eller ProvaPÅlicens), inskrivning/betalning i anmälningsstugan före körning.
- Enkel spamspärr (dolt honeypot-fält + minimitid för ifyllnad).
- Vid lyckad anmälan: unik slumpmässig **redigeringskod** (minst 16 tecken, t.ex. 24 tecken base32/hex) visas **en gång** på sidan med knapp "Kopiera länk för att ändra/ta bort" (`?anmalan=<id>&kod=<kod>`) samt tydlig uppmaning att spara koden. Om e-post angivits: skicka koden/länken via tjänstens e-postfunktion (valfritt steg, dokumenteras).
- Anmälan uppdateras direkt i kalendern (ingen manuell publicering).

### 5.2 Ändra eller ta bort anmälan
- På sidan finns "Ändra/ta bort min anmälan": ange **anmälnings-ID + redigeringskod**, eller öppna den sparade redigeringslänken som fyller i fälten automatiskt.
- Servern verifierar `SHA-256(kod + salt)` mot hash i databasen innan **GET (förifyllnad)**, **PUT/PATCH (ändra namn/datum/tider)** eller **DELETE (ta bort)** tillåts.
- Bekräftelsedialog före radering; efter ändring/radering uppdateras kalendern direkt.
- Felaktig kod ger generiskt felmeddelande (ingen information om huruvida ID:t finns).
- Ingen offentlig listing av koder, e-postadresser eller telefonnummer.

### 5.3 Kalenderns regler
- Ordinarie träningstider (tis 16–20, tor 16–20, lör 10–15) visas som ram; lördag märks **"Även gäster"** och tis/tor **"Medlemmar"**.
- **Dagar med anmäld träningsvärd:** **"Öppen – träningsvärd: [Namn], HH:MM–HH:MM"** (flera värdar lists alla).
- **Dagar utan anmäld träningsvärd:** tydligt märkt **"Stängd – ingen träningsvärd uppsatt"** (även om dagen är en ordinarie träningsdag).
- **Röda dagar:** märks **"Stängt (röd dag)"** om inte sektionen beslutat om tillfälligt öppet.
- **Tillfälligt öppet efter sektionsbeslut:** kan läggas in som en separat händelse i `assets/data/innehall.json` (datum, tid, kort motivering) och visas då som öppen även utanför ordinarie tider.
- Tävlingar (t.ex. Annandagsenduron) och klubbhändelser visas i samma kalender, hämtade från `assets/data/innehall.json`.
- Vid fel på extern datatjänst: visa senast sparade lokala mellanlager (`localStorage`) + tydligt "Kalendern kunde inte uppdateras just nu" och länk till Facebook-gruppen (inlägg under *Utvalt*).

## 6. Teknisk lösning

### 6.1 Frontend (GitHub Pages)
- **Statisk HTML + CSS + vanilla JavaScript**, inget byggsteg, inga externa ramverk eller spårningscookies.
- `assets/data/innehall.json` innehåller redaktionellt innehåll (priser, öppettider, kontakt, vägbeskrivning, tävlingar/länkar) så att klubben kan uppdatera texter utan att ändra HTML.
- Progressiv förbättring: all statisk information är läsbar även utan JS; kalender och formulär kräver JS.
- Design: mobilförst, CSS-variabler för klubbens blå/grå palette + tydlig accent, stora tryckytor, responsiva tabeller, semantiska landmärken, WCAG AA-kontrast, synliga fokusmarkeringar, beskrivande alt-text, `lang="sv"`.
- Banskiss i `assets/images/` (SVG eller optimerad PNG/WebP) med zoom/förstorning vid klick; vägbeskrivning + extern kartlänk (ingen tung inbäddad karta som blockerar innehållet).
- **Logo och infografik:** använd klubbens logga (helst som separat SVG/PNG i hög upplösning) i sidhuvud/sidfot. Den bifogade bilden (720×372) kan läggas in som valfritt stöd med beskrivande `alt`-text, men **alla tider, avgifter och regler skall finnas som vanlig HTML-text** i `assets/data/innehall.json` – då förblir de sökbara, tillgängliga och lätta att uppdatera utan att en bild behöver göras om. Bilden bör inte heller innehålla uppgifter som motstrider texten.

### 6.2 Extern datatjänst (val: Google Sheets + Google Apps Script, rekommenderas)
Varför detta passar: kostnadsfritt, inga API-nycklar i frontend, klubben kan se/exportera anmälningarna i ett Sheet, och **kodhashning samt ändra/radera-skontroll sker på serversidan**. Supabase är ett fungerande alternativ men kräver RLS-policyer/Edge Function för att inte exponera hashar i klienten.

- Ett Google Sheet med bladet `Anmalningar`:

| Kolumn | Typ | Beskrivning |
| --- | --- | --- |
| `id` | text | UUID för anmälan |
| `namn` | text | Träningsvärdens namn (offentligt) |
| `datum` | text | `YYYY-MM-DD` |
| `starttid` | text | `HH:MM` |
| `sluttid` | text | `HH:MM` |
| `kod_hash` | text | `SHA-256(kod + server_salt)` – aldrig klartext |
| `skapad` | text | ISO-timestamp |
| `uppdaterad` | text | ISO-timestamp |

- `scripts/gas/Code.gs` (Apps Script Web App, deploy "Anyone"):
  - `doGet()` → `{ events: [...] }` (utan `kod_hash`), ev. `?action=get&id=...&kod=...` för förifyllnad.
  - `doPost()` → JSON i body med `action`: `create` | `update` | `delete`; validerar indata, hashar/kontrollerar kod, returnerar `{ ok, id, kod }` (endast vid `create`).
  - `Content-Type: text/plain;charset=utf-8` på fetch för att undvika CORS-preflight; verifiera CORS-beteendet tidigt i ett litet tekniskt test (Phase 1).
  - `MailApp` för valfritt utskick av redigeringskod; kontoägare och kvoter dokumenteras.
- **Säkerhet & GDPR:** endast namn + tider publiceras; redigeringskod hashad; ingen e-post/telefon i öppen vy; validering både i klient och server; radering av gamla anmälningar efter säsong (dokumenterad rutin); kort integritetstext vid formuläret ("Namn och tider visas offentligt i kalendern").
- **Konfiguration:** endpoint-URL och ev. salt lagras i `assets/data/konfiguration.json` (salt *inte* i frontend; saltet finns endast i Apps Script Script Properties).

### 6.3 Föreslagen filstruktur i `/Users/harryhaaga/git/kmkenduro`
```text
kmkenduro/
├── PLAN.md                       (denna plan, kopieras hit vid implementationstillfället)
├── README.md                     (drift, innehållsuppdatering, publicering, Apps Script-setup)
├── index.html                    (hela endurosidan med ankarsektioner)
├── .nojekyll
├── assets/
│   ├── css/styles.css
│   ├── js/app.js                 (mobilmeny, kalender, formulär, API-anrop)
│   ├── data/
│   │   ├── innehall.json         (priser, öppettider, kontakt, tävlingar, länkar)
│   │   └── konfiguration.json    (extern endpoint-URL)
│   └── images/
│       ├── logo/                 (KMK-logga, separat fil)
│       ├── infografik-kordagar.png (valfri, från klubben)
│       ├── banskiss.*            (från klubben)
│       └── hero.*                (valfritt)
└── scripts/
    └── gas/
        ├── Code.gs               (Apps Script backend)
        └── appsscript.json
```

## 7. Publicering och länkning
1. Aktivera **GitHub Pages** för `harryhaaga12/kmkenduro` (gren `main`, rot), tillgängligt på `https://harryhaaga12.github.io/kmkenduro/`. Valfritt: egen domän/deln domän via `CNAME`.
2. Lägg till `.nojekyll` och relativa sökvägar så att allt fungerar under subvägen `/kmkenduro/`.
3. På `kortedalamotorklubb.com`: uppdatera `sektioner/enduro/index.php` till en länk/omdirigering till nya sidan (och gärna länk från sektionsmenyn). Detta kräver åtkomst till huvudsajtens hosting – klargör vem som gör det (se öppna frågor).
4. Granska på mobil och desktop innan lansering; verifiera att gamla länkar till endurosidan fortfarande hittar rätt.

## 8. Indata och öppna frågor (från klubben)
**Redan bekräftat och inarbetat i planen:** postnummer 418 78, kartlänk, öppettider (tis/tor 16–20 medlemmar, lör 10–15 även gäster, röd dag normalt stängt), "stängd om ingen träningsvärd", minst 2 personer varav en ansvarig, tillfälligt öppet efter sektionsbeslut, licenskrav (ProvaPÅlicens och GoBraap), dämpargränser, oreggad mc tillåten samt träningsavgifter 100/150 kr och årskort 600 kr med inskrivning i anmälningsstugan.

**Kvar att lämna / besluta:**
- [ ] **Banskiss** (fil: SVG/PNG/PDF) samt kompletterande **vägbeskrivning** till Bulyckebanan (utöver kartlänken).
- [ ] **Kontaktperson för endurosektionen**: namn, roll, e-post och telefon (samt ev. knatte/ungdomsansvarig).
- [ ] **Annandagsenduron:** bekräfta datum/årtal (26/12 2026 på `kmk_annandagsenduron_2026`-sidan) och om fler tävlingar/länkar skall listas under "På gång".
- [ ] **Extern tjänst:** bekräfta Google Sheets + Apps Script (rekommenderas) eller Supabase, samt vem som äger Google-kontot/har tillgång till sheetet och kan göra Web App-deploy.
- [ ] **E-post om redigeringskod:** ska formuläret ha ett valfritt e-postfält som skickar koden? (Annars måste användaren spara koden/länken själv.)
- [ ] **Åtkomst till huvudsajten:** vem kan ändra `sektioner/enduro/index.php` för att länka till nya sidan, och vill ni samtidigt rätta det felaktiga postnumret `415 02` på kontaktsidan till `418 78`?
- [ ] **Logga/färgkoder** som separat fil i hög upplösning (samt ev. hero-bild från banan).
- [ ] **Bifogad infografik:** ska den användas på sidan? I så fall: stämmer formuleringen "Lördag 10–15 (öppet för alla)" eller ska den ändras till "även gäster från andra klubbar" för att matcha textreglerna? (Bilden innehåller även "träningsvärd uppsatt (frivilligt)" och hänvisning till *Utvalt*.)

## 9. Faser och leveranser
| Fas | Innehåll | Leverans |
| --- | --- | --- |
| **0 – Underlag & tekniskt test** | Samla in indata i avsnitt 8; sätt upp Google Sheet + Apps Script och verifiera CORS, hashning och skrivning från en statisk sida | Bekräftad datamodell och fungerande testendpoint |
| **1 – Statisk grundsida** | Hela innehållet (om sektionen, priser, bana med banskiss, vägbeskrivning, öppettider, kontakt, på gång), modern responsiv design, mobilmeny, `innehall.json` | `index.html` + CSS + JSON publicerade på GitHub Pages |
| **2 – Kalender & träningsvärd** | Dynamisk kalender, formulär (namn, datum, start-/sluttid), redigeringskod, ändra/ta bort, fallback och felhantering | Fullt fungerande anmälningsflöde med live-kalender |
| **3 – Länkning, QA & överlämning** | Länk/omdirigering från huvudsidan, test på mobil/desktop, tillgänglighets- och sekretesskontroll, driftdokumentation i `README.md` | Publicerad sida + dokumentation för framtida uppdateringar |

## 10. Definition of done / testplan
- [ ] Alla efterfrågade avsnitt finns och innehåller verifierade uppgifter; inga kvarvarande platshållare.
- [ ] Priser och betalning stämmer: medlemsavgift 500/115/750 kr, träning 100 kr/tillfälle eller årskort 600 kr, gäst 150 kr/tillfälle, inskrivning i anmälningsstugan; "så blir du medlem" stämmer.
- [ ] Licenskrav (klubb + Svemo, ProvaPÅlicens-länk, GoBraap-länk), dämparregler (112 dB/2 m, 95 dB/10 m), oreggad mc tillåten samt "minst 2 personer, varav en ansvarig träningsvärd" finns med.
- [ ] Adress Bulyckevägen 20, 418 78 Göteborg och kartlänk `https://maps.app.goo.gl/2PUj1GHTc1LSrGPQ8?g_st=ic` fungerar; banskiss och vägbeskrivning visas korrekt även på mobil.
- [ ] Öppettider (tis/tor 16–20 medlemmar, lör 10–15 även gäster, röd dag normalt stängt) tydligt markerade.
- [ ] **Kalendern visar "Stängd – ingen träningsvärd uppsatt"** för dagar utan anmälan, och stödjer tillfälligt öppet efter sektionsbeslut.
- [ ] Annandagsenduron-kort med korrekt datum och fungerande länk till `https://harryhaaga12.github.io/kmk_annandagsenduron_2026/`.
- [ ] **Anmälan:** skapa post → syns direkt i kalendern med namn/datum/tider; kod visas en gång; dubbelanmälan/ogiltig tid stoppas.
- [ ] **Ändra:** med rätt kod går det att ändra namn, datum och tider och kalendern uppdateras.
- [ ] **Ta bort:** med rätt kod tas posten bort och försvinner ur kalendern; fel kod ger felmeddelande och ändrar inget.
- [ ] Ingen redigeringskod, e-post eller telefonnummer läcks i kalender eller nätverkssvar för andra än den som skapade posten.
- [ ] Sidan fungerar utan JS för all läsbar information; kalendern har fallback vid API-fel.
- [ ] God kontrast, tangentbordsnavigering, korrekta rubriknivåer och alt-texter (inkl. ev. infografik/banskiss).
- [ ] Om infografiken används: inga uppgifter i bilden motstrider texten på sidan, och alla regler finns även som redigerbar text.
- [ ] Publicerad via GitHub Pages och länkad från `kortedalamotorklubb.com/sektioner/enduro/index.php`.

## 11. Omedelbara nästa steg
1. Klubben lämnar indata enligt avsnitt 8 (i första hand banskiss, vägbeskrivning, kontaktperson och beslut om extern tjänst/konto).
2. Gör det lilla tekniska testet med Google Sheet + Apps Script (CORS och kodhashning) innan formuläret byggs.
3. Kopiera denna `PLAN.md` till `/Users/harryhaaga/git/kmkenduro/PLAN.md` och bygg Fas 1 (statisk grundsida) i repot.
4. Publicera på GitHub Pages, länka från huvudsidan och därefter bygga Fas 2 (kalender + formulär).
