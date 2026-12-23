/**
 * Kortedala MK Enduro – anmälningar för träningsvärdar
 *
 * Google Apps Script Web App kopplat till ett Google Sheet med bladet "Anmalningar".
 * Kolumnordning: id | namn | datum | starttid | sluttid | kod_hash | skapad | uppdaterad
 *
 * Setup: se README.md. Sätt gärna Script Property KOD_SALT till en lång slumpmässig sträng.
 */

const BLAD_NAMN = 'Anmalningar';
const KOLUMNER = ['id', 'namn', 'datum', 'starttid', 'sluttid', 'kod_hash', 'skapad', 'uppdaterad'];

function salt() {
  const props = PropertiesService.getScriptProperties();
  let s = props.getProperty('KOD_SALT');
  if (!s) {
    s = Utilities.getUuid() + Utilities.getUuid();
    props.setProperty('KOD_SALT', s);
  }
  return s;
}

function hashKod(kod) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt() + ':' + kod)
    .map((b) => ('0' + (b & 0xff).toString(16)).slice(-2))
    .join('');
}

function nyKod() {
  const tecken = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const uuid = Utilities.getUuid().replace(/-/g, '');
  let kod = '';
  for (let i = 0; i < 24; i++) kod += tecken[parseInt(uuid.substr(i * 2, 2), 16) % tecken.length];
  return kod;
}

function svar(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function sheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(BLAD_NAMN);
  if (!sh) {
    sh = ss.insertSheet(BLAD_NAMN);
    sh.appendRow(KOLUMNER);
    sh.setFrozenRows(1);
  }
  return sh;
}

function cell(k, v) {
  if (v === null || v === undefined || v === '') return '';
  if (Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v)) {
    if (k === 'datum') return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
    if (k === 'starttid' || k === 'sluttid') return Utilities.formatDate(v, Session.getScriptTimeZone(), 'HH:mm');
    return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');
  }
  return String(v).trim();
}

function rader(sh) {
  const sista = sh.getLastRow();
  if (sista < 2) return [];
  return sh.getRange(2, 1, sista - 1, KOLUMNER.length).getValues().map((v) => {
    const o = {};
    KOLUMNER.forEach((k, i) => { o[k] = cell(k, v[i]); });
    return o;
  });
}

function publika(rader) {
  return rader.map(({ kod_hash, skapad, uppdaterad, ...rest }) => rest);
}

function fel(meddelande) {
  return svar({ ok: false, error: meddelande });
}

function validera(f) {
  const namn = String(f.namn || '').trim();
  if (namn.length < 2 || namn.length > 80) return 'Ange ett namn på 2–80 tecken.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.datum || '')) return 'Ange ett giltigt datum.';
  const [y, m, d] = f.datum.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return 'Datumet finns inte i kalendern.';
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(f.starttid || '') || !/^([01]\d|2[0-3]):[0-5]\d$/.test(f.sluttid || '')) return 'Ange giltiga start- och sluttider.';
  const min = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  if (min(f.sluttid) <= min(f.starttid)) return 'Sluttiden måste vara senare än starttiden.';
  if (min(f.sluttid) - min(f.starttid) > 12 * 60) return 'Ett pass kan vara högst 12 timmar.';
  return null;
}

/** GET: hämta alla publika anmälningar, eller en specifik post med rätt kod (för förifyllnad). */
function doGet(e) {
  try {
    const p = (e && e.parameter) || {};
    const sh = sheet();
    if (p.action === 'get') {
      const id = String(p.id || '').trim();
      const kod = String(p.kod || '').trim();
      if (!id || !kod) return fel('Ange ID och redigeringskod.');
      const post = rader(sh).find((r) => r.id === id);
      if (!post || post.kod_hash !== hashKod(kod)) return fel('Felaktigt ID eller redigeringskod.');
      return svar({
        ok: true,
        anmalan: { id: post.id, namn: post.namn, datum: post.datum, starttid: post.starttid, sluttid: post.sluttid }
      });
    }
    return svar({ ok: true, events: publika(rader(sh)) });
  } catch (err) {
    return fel('Kunde inte läsa anmälningar: ' + err.message);
  }
}

/** POST: create | update | delete. Body är JSON (skickas som text/plain från statisk sida). */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) return fel('Tom begäran.');
    const f = JSON.parse(e.postData.contents);
    if (f.honey) return svar({ ok: true, ignored: true }); // honeypot: tyst ignorera
    if (f.action === 'get') {
      const id = String(f.id || '').trim();
      const kod = String(f.kod || '').trim();
      if (!id || !kod) return fel('Ange ID och redigeringskod.');
      const post = rader(sheet()).find((r) => r.id === id);
      if (!post || post.kod_hash !== hashKod(kod)) return fel('Felaktigt ID eller redigeringskod.');
      return svar({ ok: true, anmalan: { id: post.id, namn: post.namn, datum: post.datum, starttid: post.starttid, sluttid: post.sluttid } });
    }
    const sh = sheet();
    const nu = new Date().toISOString();

    if (f.action === 'create') {
      const v = validera(f);
      if (v) return fel(v);
      const kod = nyKod();
      const rad = [Utilities.getUuid(), String(f.namn).trim(), f.datum, f.starttid, f.sluttid, hashKod(kod), nu, nu];
      sh.appendRow(rad);
      SpreadsheetApp.flush();
      return svar({ ok: true, id: rad[0], kod: kod });
    }

    const id = String(f.id || '').trim();
    const kod = String(f.kod || '').trim();
    if (!id || !kod) return fel('Ange ID och redigeringskod.');
    const alla = rader(sh);
    const index = alla.findIndex((r) => r.id === id);
    if (index < 0) return fel('Felaktigt ID eller redigeringskod.');
    const radNummer = index + 2;
    const post = alla[index];
    if (post.kod_hash !== hashKod(kod)) return fel('Felaktigt ID eller redigeringskod.');

    if (f.action === 'update') {
      const v = validera(f);
      if (v) return fel(v);
      sh.getRange(radNummer, 2, 1, 4).setValues([[String(f.namn).trim(), f.datum, f.starttid, f.sluttid]]);
      sh.getRange(radNummer, 8).setValue(nu);
      return svar({ ok: true });
    }

    if (f.action === 'delete') {
      sh.deleteRow(radNummer);
      return svar({ ok: true });
    }

    return fel('Okänd åtgärd.');
  } catch (err) {
    return fel('Kunde inte behandla anmälan: ' + err.message);
  }
}
