# Kortedala MK Enduro

Modern, responsiv hemsida för **Kortedala Motorklubbs endurosektion**. Statisk HTML/CSS/JS som publiceras med GitHub Pages. Se [PLAN.md](PLAN.md) för hela planen och besluten bakom sidan.

## Förhandsgranska lokalt

```bash
cd /Users/harryhaaga/git/kmkenduro
python3 -m http.server 8000
```
Öppna `http://localhost:8000/`. (Använd lokal server – `file://` kan inte läsa `assets/data/*.json`.)

Utan extern datatjänst körs sidan i **demoläge**: anmälningar som träningsvärd sparas bara i den egna webbläsaren (`localStorage`), så att kalender, formulär, ändring och borttagning kan testas direkt.

## Publicera (GitHub Pages)

1. Repot ligger på `https://github.com/harryhaaga12/kmkenduro`, gren `main`.
2. I GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
3. Sidan blir tillgänglig på `https://harryhaaga12.github.io/kmkenduro/`. `.nojekyll` finns redan i repot.
4. På `kortedalamotorklubb.com` ersätts den befintliga PHP-sidan `sektioner/enduro/index.php` av en länk/omdirigering till adressen ovan.

## Koppla på kalendern med extern datatjänst (Google Sheet + Apps Script)

1. Skapa ett **Google Sheet** med bladet `Anmalningar` och rubrikraden:
   `id | namn | datum | starttid | sluttid | kod_hash | skapad | uppdaterad`
   (bladet skapas automatiskt av skriptet om det saknas).
2. Öppna **Apps Script** från Sheetet (Extensions → Apps Script), ersätt standardkoden och klistra in [`scripts/gas/Code.gs`](scripts/gas/Code.gs). Lägg även [`scripts/gas/appsscript.json`](scripts/gas/appsscript.json) som manifestfil.
3. Under **Project Settings → Script Properties** lägg till `KOD_SALT` med en lång slumpmässig sträng (om den sätts inte skapar skriptet en själv vid första anropet). **Dela aldrig saltet.**
4. **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Kopiera webbappens URL (slutar på `/exec`).
5. Klistra in URL:en i `assets/data/konfiguration.json`:
   ```json
   { "apiUrl": "https://script.google.com/macros/s/…/exec" }
   ```
6. Committa och pusha. Sidan läser nu och skriver anmälningar i Sheetet i realtid; demoläget stängs av automatiskt.

**Säkerhet:** redigeringskoden visas bara en gång för den som anmäler sig och lagras endast som SHA-256-hash i Sheetet. Ändring och borttagning verifieras server-side med ID + kod. Endast namn, datum och tider är publika. Vid deploy kan Google begära auktorisering – godkänn med det konto som äger Sheetet. E-postfältet är valfritt och lagras inte i Sheetet i denna version; om koden ska kunna mailas behöver `MailApp` läggas till i `Code.gs`.

## Uppdatera innehåll

| Vad | Var |
| --- | --- |
| Priser, öppettider, kontakt, regler | `index.html` (statisk, läsbar utan JS) |
| Tävlingar, nyheter, röda dagar, tillfälligt öppet | `assets/data/innehall.json` |
| Extern API-URL | `assets/data/konfiguration.json` |
| Banskiss | `assets/images/banskiss.svg` (genererad från KML) och källfilen `assets/data/banskiss.kml` |
| Logga | `assets/images/logo/kmk-logo.png` (utskuren från klubbens infografik; byt ut mot högupplöst original när det finns) |
| Infografik | `assets/images/infografik-kordagar.png` (visas i `<details>` under Öppettider; texten på sidan gäller alltid) |

**Att komplettera när klubben lämnar underlaget:** sektionsledarens kontaktuppgifter i `#kontakt`, detaljerad vägbeskrivning och banskiss i `#banan`, samt eventuell justering av formuleringen "öppet för alla" i infografiken.

## Teknik

- Ingen build, inga beroenden, inga cookies eller spårning.
- Progressiv förbättring: all statisk information är läsbar även utan JavaScript.
- Kalender: månadsvy med tydlig markering **"Stängd – ingen träningsvärd uppsatt"** när ingen värd är anmäld, röda dagar, tillfälligt öppet efter sektionsbeslut och kommande tävlingar.

## Import av gamla veckoscheman (valfritt)

En bestående konvertering från det gamla Google Sheets:et finns i
`assets/data/import-traningsvard.csv` (kolumner: `datum`, `namn`, `starttid`, `sluttid`).

Rader som saknade tider (t.ex. `Per Skygebjerg`, `Pierre Brage`, `Daniel Aronsson`)
tolkas som träningsvärd under hela den dagens öppettider. Rader med flera personer i
samma cell har delats upp (t.ex. "Harry Haaga 10-12 Tobbe 12-14" blir två poster).
Granska och redigera innan du lägger dem i det nya
Google Sheets. Startdatum för veckorna antas vara måndagen i vecka 1 (2026-01-05).

## Skapa det nya Google Sheets

1. Öppna <https://docs.google.com/spreadsheets> och välj **Blank**.
2. Byta namnet av första fliken till **`Anmalningar`**.
3. Rad 1 ska vara: `id | namn | datum | starttid | sluttid | kod_hash | skapad | uppdaterad`
4. Klistra in innehållet i [`assets/data/import-traningsvard_full.csv`](assets/data/import-traningsvard_full.csv) (raderna med importerade träningsvärd; `id`, `kod_hash`, `skapad` och `uppdaterad` är tomma för dessa rader).
5. Sedan koppla Apps Script enligt avsnittet "Koppla på kalendern" (skapa rader med id/kod via formuläret).

Notera: jag kan inte skapa Google Sheets från den här miljön (ingen inloggning till Google), så skapandet görs i webbläsaren. Allt övrigt är på plats.
