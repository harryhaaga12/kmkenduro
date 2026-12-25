/* Kortedala MK Enduro – kalender, anmälan och redigering */
(() => {
  'use strict';

  const DEMO_KEY = 'kmkenduro_anmalningar_v1';
  const DEMO_SALT = 'kmkenduro-lokal-demo';
  const VECKODAGAR = ['Söndag', 'Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag'];
  const VECKOKORT = ['Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör', 'Sön'];
  const MANADER = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'];

  const STANDARD_TAVLINGAR = [
    {
      titel: 'Annandagsenduron 2026',
      datum: '2026-12-26',
      tid: 'Anmälan på plats 09:30–10:00 • Förarmöte 10:15 • Start ca 10:45',
      plats: 'Bulyckebanan, Torslanda',
      beskrivning: 'Traditionsenlig lättsam skojtävling (tidsträning) i decembermörkret. Föranmälan i Facebook-tråden, officiell anmälan på plats. Burgare i depån och den kungliga kasslern till vinnaren.',
      lank: 'https://harryhaaga12.github.io/kmk_annandagsenduron_2026/',
      lankText: 'Läs inbjudan och PM',
      etikett: 'Närmaste tävling'
    },
    {
      titel: 'KMK Väggen Enduro 2027',
      datum: '2027-06-06',
      tid: 'Tid meddelas senare',
      plats: 'Bulyckebanan, Torslanda',
      beskrivning: 'Planerad tävling på nationaldagen 2027 (preliminärt datum 6 juni). Mer info kommer.',
      lank: 'https://harryhaaga12.github.io/kmkvaggen2027/',
      lankText: 'Till tävlingssidan',
      etikett: 'Planerad 2027'
    }
  ];

  const state = {
    innehall: { oppettider: [], rodaDagar: [], tillfalligtOppet: [], tavlingar: [], nyheter: [] },
    apiUrl: '',
    hosts: [],
    ar: new Date().getFullYear(),
    manad: new Date().getMonth(),
    aktiv: null
  };

  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, '0');
  const datumStr = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
  const idagStr = () => datumStr(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

  function el(tagg, klass, text) {
    const n = document.createElement(tagg);
    if (klass) n.className = klass;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function visaFel(id, meddelande) {
    const n = $(id);
    if (!n) return;
    n.hidden = !meddelande;
    n.textContent = meddelande || '';
  }

  async function hashKod(kod, salt) {
    const data = new TextEncoder().encode(`${salt}:${kod}`);
    if (globalThis.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', data);
      return [...new Uint8Array(buf)].map((b) => pad(b.toString(16))).join('');
    }
    // Fallback endast för lokal demovy utan HTTPS
    let h = 2166136261;
    for (const b of data) { h ^= b; h = Math.imul(h, 16777619); }
    return 'demo-' + (h >>> 0).toString(16);
  }

  function slumpkod() {
    const tecken = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const arr = new Uint8Array(24);
    if (globalThis.crypto && crypto.getRandomValues) crypto.getRandomValues(arr);
    else for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    return [...arr].map((v) => tecken[v % tecken.length]).join('');
  }

  function validera(f) {
    const namn = String(f.namn || '').trim();
    if (namn.length < 2 || namn.length > 80) return 'Ange ett namn på 2–80 tecken.';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f.datum || '')) return 'Ange ett giltigt datum.';
    const [y, m, d] = f.datum.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return 'Datumet finns inte i kalendern.';
    if (!/^\d{2}:\d{2}$/.test(f.starttid || '') || !/^\d{2}:\d{2}$/.test(f.sluttid || '')) return 'Ange start- och sluttid.';
    const minuter = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
    const start = minuter(f.starttid), slut = minuter(f.sluttid);
    if (slut <= start) return 'Sluttiden måste vara senare än starttiden.';
    if (slut - start > 12 * 60) return 'Ett pass kan vara högst 12 timmar.';
    return null;
  }

  function ordinarieForDatum(datum) {
    const [y, m, d] = datum.split('-').map(Number);
    const veckodag = new Date(y, m - 1, d).getDay();
    return state.innehall.oppettider.find((p) => p.dagar.includes(veckodag)) || null;
  }

  function arRodDag(datum) {
    return (state.innehall.rodaDagar || []).includes(datum);
  }

  function tillfalligtOppet(datum) {
    return (state.innehall.tillfalligtOppet || []).find((x) => x.datum === datum) || null;
  }

  function tavlingForDatum(datum) {
    return (state.innehall.tavlingar || []).find((x) => x.datum === datum) || null;
  }

  function hostarForDatum(datum) {
    return state.hosts.filter((h) => h.datum === datum).sort((a, b) => a.starttid.localeCompare(b.starttid));
  }

  function dagStatus(datum) {
    const hostar = hostarForDatum(datum);
    const temp = tillfalligtOppet(datum);
    const ord = ordinarieForDatum(datum);
    const rod = arRodDag(datum);
    const tavling = tavlingForDatum(datum);
    let etikett, klass;
    if (hostar.length) { etikett = 'Öppen'; klass = 'etikett-oppen'; }
    else if (temp) { etikett = 'Tillfälligt öppen'; klass = 'etikett-oppen'; }
    else if (rod) { etikett = 'Röd dag · stängt'; klass = 'etikett-stangd'; }
    else { etikett = 'Stängd'; klass = 'etikett-stangd'; }
    return { hostar, temp, ord, rod, tavling, etikett, klass, gast: Boolean(ord && ord.dagar.includes(6)) };
  }

  /* ---------- DATA: extern tjänst eller lokal demovy ---------- */

  function demoLasta() {
    try { return JSON.parse(localStorage.getItem(DEMO_KEY) || '[]'); }
    catch { return []; }
  }
  function demoSpara(lista) {
    localStorage.setItem(DEMO_KEY, JSON.stringify(lista));
  }

  async function apiAnrop(body) {
    const res = await fetch(state.apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error(`Tjänsten svarade med HTTP ${res.status}.`);
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Åtgärden kunde inte genomföras.');
    return data;
  }

  function normaliseraDatum(v) {
    if (!v) return v;
    const s = String(v).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const d = new Date(s);
    if (!isNaN(d)) return datumStr(d.getFullYear(), d.getMonth(), d.getDate());
    const m = s.match(/(\d{4})-(\d{2})-(\d{2})/);
    return m ? m[0] : s;
  }

  function normaliseraHost(h) {
    return { ...h, datum: normaliseraDatum(h.datum), starttid: String(h.starttid || '').trim(), sluttid: String(h.sluttid || '').trim(), namn: String(h.namn || '').trim() };
  }

  async function hamtaHostar() {
    if (!state.apiUrl) {
      state.hosts = demoLasta().map(({ kod_hash, ...rest }) => normaliseraHost(rest));
      return;
    }
    const res = await fetch(state.apiUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error('Kunde inte hämta kalendern.');
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Kunde inte hämta kalendern.');
    state.hosts = (data.events || []).map(normaliseraHost);
  }

  async function skapaAnmalan(falt) {
    if (state.apiUrl) return apiAnrop({ action: 'create', ...falt });
    const kod = slumpkod();
    const id = crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2);
    const post = {
      id, namn: falt.namn.trim(), datum: falt.datum, starttid: falt.starttid, sluttid: falt.sluttid,
      kod_hash: await hashKod(kod, DEMO_SALT), skapad: new Date().toISOString(), uppdaterad: new Date().toISOString()
    };
    const lista = demoLasta(); lista.push(post); demoSpara(lista);
    return { ok: true, id, kod };
  }

  async function hamtaEnAnmalan(id, kod) {
    if (state.apiUrl) return apiAnrop({ action: 'get', id, kod });
    const post = demoLasta().find((p) => p.id === id);
    if (!post || post.kod_hash !== await hashKod(kod, DEMO_SALT)) throw new Error('Felaktigt ID eller redigeringskod.');
    return { ok: true, anmalan: { id: post.id, namn: post.namn, datum: post.datum, starttid: post.starttid, sluttid: post.sluttid } };
  }

  async function uppdateraAnmalan(id, kod, falt) {
    if (state.apiUrl) return apiAnrop({ action: 'update', id, kod, ...falt });
    const lista = demoLasta();
    const post = lista.find((p) => p.id === id);
    if (!post || post.kod_hash !== await hashKod(kod, DEMO_SALT)) throw new Error('Felaktigt ID eller redigeringskod.');
    Object.assign(post, { namn: falt.namn.trim(), datum: falt.datum, starttid: falt.starttid, sluttid: falt.sluttid, uppdaterad: new Date().toISOString() });
    demoSpara(lista);
    return { ok: true };
  }

  async function taBortAnmalan(id, kod) {
    if (state.apiUrl) return apiAnrop({ action: 'delete', id, kod });
    const lista = demoLasta();
    const idx = lista.findIndex((p) => p.id === id);
    if (idx < 0 || lista[idx].kod_hash !== await hashKod(kod, DEMO_SALT)) throw new Error('Felaktigt ID eller redigeringskod.');
    lista.splice(idx, 1); demoSpara(lista);
    return { ok: true };
  }

  function redigeringsLank(id, kod) {
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = 'anmal-vard';
    url.searchParams.set('anmalan', id);
    url.searchParams.set('kod', kod);
    return url.toString();
  }

  /* ---------- RENDERING ---------- */

  function renderTavlingar() {
    const box = $('tavlingar');
    box.textContent = '';
    const idag = idagStr();
    const lista = (state.innehall.tavlingar || []).filter((t) => t.datum >= idag);
    if (!lista.length) {
      const p = el('p', 'muted', 'Inga kommande tävlingar är inlagda just nu. Se Facebook-gruppen för aktuell information.');
      box.appendChild(p);
    }
    lista.forEach((t) => {
      const kort = el('article', 'tavlingskort');
      if (t.etikett) kort.appendChild(el('span', 'tag', t.etikett));
      kort.appendChild(el('h3', '', t.titel));
      kort.appendChild(el('p', 'tavlings-datum', `${t.datum}${t.tid ? ' · ' + t.tid : ''}${t.plats ? ' · ' + t.plats : ''}`));
      if (t.beskrivning) kort.appendChild(el('p', '', t.beskrivning));
      if (t.lank) {
        const a = el('a', 'btn btn-primary btn-sm', `${t.lankText || 'Läs mer'} ↗`);
        a.href = t.lank; a.target = '_blank'; a.rel = 'noopener';
        kort.appendChild(a);
      }
      box.appendChild(kort);
    });
    const nyheter = $('nyheter');
    nyheter.textContent = '';
    if ((state.innehall.nyheter || []).length) {
      const wrap = el('div', 'nyhetslista');
      wrap.appendChild(el('h3', '', 'Senaste nytt'));
      const ul = el('ul', 'punktlista');
      state.innehall.nyheter.forEach((n) => {
        const li = el('li');
        li.appendChild(el('strong', '', `${n.datum}: `));
        li.appendChild(document.createTextNode(n.text));
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
      nyheter.appendChild(wrap);
    }
  }

  function renderKalender() {
    const y = state.ar, m = state.manad;
    $('kalender-mnad').textContent = `${MANADER[m]} ${y}`;
    const grid = $('kalender-grid');
    grid.textContent = '';
    VECKOKORT.forEach((d) => grid.appendChild(el('div', 'kalender-veckodag', d)));

    const forsta = new Date(y, m, 1);
    const offset = (forsta.getDay() + 6) % 7;
    const dagar = new Date(y, m + 1, 0).getDate();
    for (let i = 0; i < offset; i++) grid.appendChild(el('div', 'dag dag-tom'));

    const idag = idagStr();
    for (let d = 1; d <= dagar; d++) {
      const ds = datumStr(y, m, d);
      const s = dagStatus(ds);
      const cell = el('div', 'dag' + (ds === idag ? ' dag-idag' : ''));
      const num = el('div', 'dag-nummer');
      num.appendChild(el('span', '', String(d)));
      if (ds === idag) num.appendChild(el('span', 'etikett-tavling', 'Idag'));
      cell.appendChild(num);
      cell.appendChild(el('span', `dag-etikett ${s.klass}`, s.etikett));
      if (s.gast) cell.appendChild(el('span', 'dag-etikett etikett-gast', 'Gäster'));
      s.hostar.forEach((h) => {
        cell.appendChild(el('div', 'dag-vard', h.namn));
        cell.appendChild(el('div', 'dag-tid', `${h.starttid}–${h.sluttid}`));
      });
      if (s.temp && s.temp.text) cell.appendChild(el('div', 'dag-tid', s.temp.text));
      if (s.tavling) cell.appendChild(el('div', 'dag-vard', '🏁 ' + s.tavling.titel));
      grid.appendChild(cell);
    }

    renderStatusIdag();
    renderKommande();
  }

  function renderStatusIdag() {
    const ds = idagStr();
    const s = dagStatus(ds);
    const titel = $('status-idag-titel'), meta = $('status-idag-meta');
    if (s.hostar.length) {
      titel.textContent = 'Öppen idag';
      meta.textContent = `Träningsvärd: ${s.hostar.map((h) => `${h.namn} (${h.starttid}–${h.sluttid})`).join(', ')}${s.gast ? ' · Även gäster' : ''}`;
    } else if (s.temp) {
      titel.textContent = 'Tillfälligt öppen';
      meta.textContent = s.temp.text || 'Öppen efter sektionsbeslut.';
    } else {
      titel.textContent = 'Stängd idag';
      meta.textContent = s.rod ? 'Röd dag – normalt stängt.' : 'Ingen träningsvärd uppsatt. Anmäl dig gärna!';
    }
  }

  function renderKommande() {
    const box = $('kommande');
    box.textContent = '';
    box.appendChild(el('h3', '', 'Kommande 14 dagar'));
    const ul = el('ul', 'kommande-lista');
    const idag = new Date();
    for (let i = 0; i < 14; i++) {
      const dt = new Date(idag.getFullYear(), idag.getMonth(), idag.getDate() + i);
      const ds = datumStr(dt.getFullYear(), dt.getMonth(), dt.getDate());
      const s = dagStatus(ds);
      const li = el('li');
      li.appendChild(el('span', 'kommande-datum', `${VECKODAGAR[dt.getDay()]} ${dt.getDate()} ${MANADER[dt.getMonth()]}`));
      let text = s.etikett;
      if (s.hostar.length) text += `: ${s.hostar.map((h) => `${h.namn} ${h.starttid}–${h.sluttid}`).join(', ')}`;
      else if (s.ord) text += ` (ordinarie ${s.ord.start}–${s.ord.slut})`;
      if (s.gast) text += ' · Gästförare välkomna';
      if (s.tavling) text += ` · 🏁 ${s.tavling.titel}`;
      li.appendChild(el('span', '', text));
      ul.appendChild(li);
    }
    box.appendChild(ul);
  }

  /* ---------- FORMULÄR ---------- */

  function uppdateraTidsInfo() {
    const datum = $('anmal-datum').value;
    const info = $('anmal-tid-info');
    if (!datum) { info.hidden = true; return; }
    const ord = ordinarieForDatum(datum);
    const ordinarieTider = ord ? `${ord.start}–${ord.slut}` : null;
    if (!state.aktiv) {
      if (!$('anmal-start').value && ord) $('anmal-start').value = ord.start;
      if (!$('anmal-slut').value && ord) $('anmal-slut').value = ord.slut;
    }
    const avviker = !ord || $('anmal-start').value !== ord.start || $('anmal-slut').value !== ord.slut;
    if (arRodDag(datum) || avviker) {
      info.textContent = ordinarieTider
        ? `Ordinarie tid för denna dag är ${ordinarieTider}. Avvikande öppettider och röda dagar gäller efter sektionsbeslut – ange rätt tider för passet.`
        : 'Denna dag har ingen ordinarie träningstid. Tillfälligt öppet gäller efter sektionsbeslut.';
      info.hidden = false;
    } else info.hidden = true;
  }

  function visaSkapadKod(id, kod) {
    const box = $('anmal-resultat');
    box.textContent = '';
    box.appendChild(el('strong', '', 'Anmälan är upplagd i kalendern!'));
    const p = el('p', '', 'Spara denna hemliga redigeringskod. Med den kan du ändra eller ta bort din anmälan. Koden visas bara en gång:');
    p.appendChild(el('code', '', kod));
    box.appendChild(p);
    const p2 = el('p', '', 'Anmälnings-ID (för "Ändra/ta bort min anmälan" i formuläret):');
    p2.appendChild(el('code', '', id));
    box.appendChild(p2);
    const rad = el('div', 'knapp-rad');
    const kopiera = el('button', 'btn btn-outline', 'Kopiera redigeringslänk');
    kopiera.type = 'button';
    kopiera.addEventListener('click', async () => {
      const lank = redigeringsLank(id, kod);
      try { await navigator.clipboard.writeText(lank); kopiera.textContent = 'Länk kopierad!'; }
      catch { window.prompt('Kopiera redigeringslänken:', lank); }
    });
    rad.appendChild(kopiera);
    const visa = el('button', 'btn btn-ghost', 'Visa formulär för ändring/ta bort');
    visa.type = 'button';
    visa.addEventListener('click', () => fyllRedigering(id, kod));
    rad.appendChild(visa);
    box.appendChild(rad);
    box.hidden = false;
  }

  async function fyllRedigering(id, kod) {
    visaFel('redigera-fel', '');
    $('redigera-id').value = id;
    $('redigera-kod').value = kod;
    try {
      const data = await hamtaEnAnmalan(id, kod);
      const a = data.anmalan;
      state.aktiv = { id, kod };
      $('upp-namn').value = a.namn;
      $('upp-datum').value = a.datum;
      $('upp-start').value = a.starttid;
      $('upp-slut').value = a.sluttid;
      $('uppdatera-form').hidden = false;
      $('redigera-resultat').hidden = true;
      $('uppdatera-form').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (err) { visaFel('redigera-fel', err.message); }
  }

  function bindFormular() {
    $('anmal-datum').addEventListener('change', uppdateraTidsInfo);
    $('anmal-start').addEventListener('change', uppdateraTidsInfo);
    $('anmal-slut').addEventListener('change', uppdateraTidsInfo);

    $('anmal-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      visaFel('anmal-fel', '');
      $('anmal-resultat').hidden = true;
      if ($('anmal-honey').value) return;
      const falt = {
        namn: $('anmal-namn').value,
        datum: $('anmal-datum').value,
        starttid: $('anmal-start').value,
        sluttid: $('anmal-slut').value,
        epost: $('anmal-epost').value.trim()
      };
      const fel = validera(falt);
      if (fel) { visaFel('anmal-fel', fel); return; }
      const knapp = e.target.querySelector('button[type="submit"]');
      knapp.disabled = true;
      try {
        const res = await skapaAnmalan(falt);
        await hamtaHostar();
        renderKalender();
        visaSkapadKod(res.id, res.kod);
        $('anmal-form').reset();
        uppdateraTidsInfo();
      } catch (err) { visaFel('anmal-fel', err.message); }
      finally { knapp.disabled = false; }
    });

    $('hamta-anmalan').addEventListener('click', () => {
      const id = $('redigera-id').value.trim();
      const kod = $('redigera-kod').value.trim();
      if (!id || !kod) { visaFel('redigera-fel', 'Ange både anmälnings-ID och redigeringskod.'); return; }
      fyllRedigering(id, kod);
    });

    $('uppdatera-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      visaFel('upp-fel', '');
      if (!state.aktiv) return;
      const falt = {
        namn: $('upp-namn').value, datum: $('upp-datum').value,
        starttid: $('upp-start').value, sluttid: $('upp-slut').value
      };
      const fel = validera(falt);
      if (fel) { visaFel('upp-fel', fel); return; }
      try {
        await uppdateraAnmalan(state.aktiv.id, state.aktiv.kod, falt);
        await hamtaHostar();
        renderKalender();
        const r = $('redigera-resultat');
        r.textContent = 'Anmälan är uppdaterad och kalendern har uppdaterats.';
        r.hidden = false;
      } catch (err) { visaFel('upp-fel', err.message); }
    });

    $('ta-bort-knapp').addEventListener('click', async () => {
      if (!state.aktiv) return;
      if (!window.confirm('Vill du ta bort denna anmälan? Den försvinner ur kalendern.')) return;
      try {
        await taBortAnmalan(state.aktiv.id, state.aktiv.kod);
        state.aktiv = null;
        $('uppdatera-form').hidden = true;
        $('redigera-id').value = '';
        $('redigera-kod').value = '';
        const url = new URL(window.location.href);
        url.searchParams.delete('anmalan'); url.searchParams.delete('kod');
        history.replaceState(null, '', url.toString());
        await hamtaHostar();
        renderKalender();
        const r = $('redigera-resultat');
        r.textContent = 'Anmälan är borttagen ur kalendern.';
        r.hidden = false;
      } catch (err) { visaFel('redigera-fel', err.message); }
    });
  }

  function bindMeny() {
    const knapp = $('menyknapp'), meny = $('meny');
    knapp.addEventListener('click', () => {
      const oppna = meny.classList.toggle('oppna');
      knapp.setAttribute('aria-expanded', String(oppna));
      knapp.setAttribute('aria-label', oppna ? 'Stäng meny' : 'Öppna meny');
    });
    meny.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        meny.classList.remove('oppna');
        knapp.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && meny.classList.contains('oppna')) {
        meny.classList.remove('oppna');
        knapp.setAttribute('aria-expanded', 'false');
      }
    });
  }

  async function init() {
    $('ar').textContent = String(new Date().getFullYear());
    bindMeny();
    bindFormular();

    try {
      const conf = await fetch('assets/data/konfiguration.json', { cache: 'no-store' }).then((r) => r.json());
      state.apiUrl = (conf.apiUrl || '').trim();
    } catch { state.apiUrl = ''; }
    try {
      state.innehall = await fetch('assets/data/innehall.json', { cache: 'no-store' }).then((r) => r.json());
    } catch { /* behåll standardvärden */ }
    if (!state.innehall.tavlingar || !state.innehall.tavlingar.length) {
      state.innehall.tavlingar = STANDARD_TAVLINGAR;
    }

    $('lages-meddelande').textContent = state.apiUrl
      ? 'Anmälningar sparas i klubbens kalender via den externa tjänsten.'
      : 'Demoläge: anmälningar sparas bara i den här webbläsaren tills klubben kopplar på den externa datatjänsten (se README.md).';
    $('kalender-lage').textContent = state.apiUrl
      ? 'Live från klubbens anmälningsdatabas'
      : 'Demoläge – uppsatta träningsvärdar visas när de anmäls här';

    $('forra').addEventListener('click', () => {
      state.manad--; if (state.manad < 0) { state.manad = 11; state.ar--; }
      renderKalender();
    });
    $('nasta').addEventListener('click', () => {
      state.manad++; if (state.manad > 11) { state.manad = 0; state.ar++; }
      renderKalender();
    });
    $('idag-knapp').addEventListener('click', () => {
      const nu = new Date(); state.ar = nu.getFullYear(); state.manad = nu.getMonth(); renderKalender();
    });

    renderTavlingar();
    try { await hamtaHostar(); }
    catch (err) {
      $('kalender-lage').textContent = 'Kalendern kunde inte uppdateras just nu. Se Facebook-gruppen.';
      console.warn(err);
    }
    renderKalender();
    uppdateraTidsInfo();

    const params = new URLSearchParams(window.location.search);
    const id = params.get('anmalan'), kod = params.get('kod');
    if (id && kod) fyllRedigering(id, kod);
  }

  init();
})();
