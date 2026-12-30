// Silnik strony. Na co dzień nie musisz tu nic zmieniać, edytuj dane.js
const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// nick osoby z EKIPY jest klikalny i prowadzi do profilu
const osoba = g => gracze().some(x => x.nick === g) ? `<a href="#gracz/${encodeURIComponent(g)}">${esc(g)}</a>` : esc(g);
const tags = list => (list || []).map(g => `<span class="tag">${osoba(g)}</span>`).join('');
const link = (url, label) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${label}</a>` : '';
const head = (t, s) => `<h1>${t}</h1><p class="sub">${s}</p>`;
const empty = '<p class="sub">Jeszcze nic tu nie ma.</p>';
const date = d => new Date(d + 'T12:00').toLocaleDateString('pl-PL', {day:'numeric', month:'long', year:'numeric'});

// z PRZEJSCIA w dane.js budujemy listę naszych extremów (level -> kto przeszedł)
const klucz = s => String(s).trim().toLowerCase();
const mapa = new Map();
const AREDL = [];
function przelicz() {
  mapa.clear();
  for (const [nick, levele] of Object.entries(PRZEJSCIA)) for (const n of levele) {
    const k = klucz(n);
    if (!mapa.has(k)) {
      const s = Object.entries(SZCZEGOLY).find(([x]) => klucz(x) === k)?.[1] || {};
      mapa.set(k, {nazwa: n, tworca: s.tworca || '', video: s.video || '', gracze: []});
    }
    if (!mapa.get(k).gracze.includes(nick)) mapa.get(k).gracze.push(nick);
  }
  // miejsca z pełnej listy AREDL i sortowanie naszych extremów
  AREDL.length = 0;
  AREDL.push(...mapa.values());
  AREDL.forEach(l => {
    const i = AREDL_PELNA.findIndex(x => klucz(x) === klucz(l.nazwa));
    l.aredl = i < 0 ? null : i + 1;
  });
  AREDL.sort((a, b) => (a.aredl ?? 1e9) - (b.aredl ?? 1e9));
}
if (typeof DODANE !== 'undefined') DODANE.forEach(l => AREDL_PELNA.splice(l.miejsce - 1, 0, l.nazwa));
przelicz();

// punkty: #1 = 100 pkt, każde kolejne miejsce trochę mniej
const points = i => Math.max(10, Math.round(100 * Math.pow(0.95, i)));

function ranking() {
  const r = {};
  AREDL.forEach((l, i) => l.gracze.forEach(g => {
    r[g] ??= {nick: g, pts: 0, ile: 0, hardest: l.nazwa, miejsce: miejsceAredl(l)};
    r[g].pts += points(i); r[g].ile++;
  }));
  return Object.values(r).sort((a, b) => b.pts - a.pts);
}

const miejsceAredl = l => l.aredl ? `#${l.aredl}` : '?';

const gracze = () => typeof GRACZE === 'undefined' ? [] : GRACZE;
const przejscia = nick => AREDL.map((l, i) => ({...l, i})).filter(l => l.gracze.includes(nick));

function profil(nick) {
  const g = gracze().find(x => x.nick === nick);
  if (!g) return head('Nie ma takiej osoby', '');
  const wbite = przejscia(nick), progresy = PROGRES.filter(p => p.gracz === nick), filmy = FILMY.filter(f => f.autor === nick);
  const miejsce = ranking().findIndex(r => r.nick === nick) + 1;
  return head(esc(nick), `Extremy: ${wbite.length}${miejsce ? ` · #${miejsce} w rankingu` : ''}${wbite[0] ? ` · hardest: ${esc(wbite[0].nazwa)} (${miejsceAredl(wbite[0])})` : ''} ${link(g.youtube, '· ▶ YouTube')} ${link(g.aredl, '· AREDL')}`) + (progresy.length ? `<h2>Progresy</h2>${progresy.map(p => `<div class="card"><h3>${esc(p.level)}</h3>${pasek(p)}</div>`).join('')}` : '') +
    `<p><a class="back" href="#wybierz/${encodeURIComponent(nick)}">✏️ Wybierz przejścia</a></p><h2>Przejścia</h2>${wbite.map(l => `<div class="card row"><div class="num">${miejsceAredl(l)}</div><div class="grow"><h3>${esc(l.nazwa)}</h3>
      <div class="dim">${l.tworca ? 'by ' + esc(l.tworca) : ''} ${link(l.video, '· ▶ completion')}</div></div><div class="pts">${points(l.i)} pkt</div></div>`).join('') || empty}` +
    (filmy.length ? `<h2>Filmiki</h2>${filmy.map(f => `<p>${link(f.link, '▶ ' + esc(f.tytul))}</p>`).join('')}` : '');
}

// listy po 50 leveli; szukajka przeszukuje całość
const NA_STRONE = 50;
let widok = null, strona = 0, fraza = '', wybrane = new Set();
const miejsca = new Map(AREDL_PELNA.map((n, i) => [klucz(n), i + 1]));
const numer = n => miejsca.has(klucz(n)) ? '#' + miejsca.get(klucz(n)) : '?';
const szukajka = () => `<input id="s" placeholder="Szukaj na całej liście..." aria-label="Szukaj"><div id="wyniki"></div>`;

function wyniki() {
  const box = app.querySelector('#wyniki');
  if (!box) return;
  const pasuje = widok.wszystkie.filter(n => widok.tekst(n).toLowerCase().includes(fraza));
  const ile = Math.max(1, Math.ceil(pasuje.length / NA_STRONE));
  strona = Math.min(Math.max(strona, 0), ile - 1);
  const nawigacja = `<div class="strony"><button data-idz="-1"${strona ? '' : ' disabled'}>←</button>
    <select aria-label="Strona">${Array.from({length: ile}, (_, i) => `<option value="${i}"${i === strona ? ' selected' : ''}>Strona ${i + 1} z ${ile}</option>`).join('')}</select>
    <button data-idz="1"${strona < ile - 1 ? '' : ' disabled'}>→</button></div>`;
  box.innerHTML = nawigacja + (pasuje.slice(strona * NA_STRONE, (strona + 1) * NA_STRONE).map(widok.rysuj).join('') || empty) + nawigacja;
}

// wybierak: zaznaczasz levele i zapisujesz do dane.js
function wybierz(nick) {
  if (!gracze().some(x => x.nick === nick)) return head('Nie ma takiej osoby', '');
  const ma = PRZEJSCIA[nick] || [];
  wybrane = new Set(ma.map(klucz));
  const wszystkie = [...ma.filter(n => !miejsca.has(klucz(n))), ...AREDL_PELNA];
  widok = {wszystkie, tekst: n => n, rysuj: n =>
    `<label class="card pick"><input type="checkbox" value="${esc(n)}"${wybrane.has(klucz(n)) ? ' checked' : ''}> <b>${numer(n)}</b> ${esc(n)}</label>`};
  return head('Przejścia: ' + esc(nick), 'Zaznacz levele i kliknij Zapisz.') +
    `<div class="card panel" data-nick="${esc(nick)}">
      <p>Zaznaczone: <b id="licznik">${wybrane.size}</b></p>
      <button id="zapisz">💾 Zapisz</button> <button id="zapomnij">Wyloguj klucz</button>
      <div id="logowanie" hidden><p class="dim">Wklej swój token GitHub. Zostanie tylko w tej przeglądarce.</p>
        <input id="token" type="password" autocomplete="off" aria-label="Token GitHub"></div>
      <p id="status" aria-live="polite"></p></div>` + szukajka();
}

// zapis: pobiera dane.js z GitHuba, podmienia linijkę tej osoby i robi commit
const API = 'https://api.github.com/repos/Kuboiksik67/CHLPOPAKIGD-HUB/contents/dane.js';
const KLUCZ_TOKENA = 'gdhub_token';

function podmien(kod, nick, levele) {
  const start = kod.indexOf('const PRZEJSCIA = {'), koniec = kod.indexOf('\n};', start);
  if (start < 0 || koniec < 0) throw new Error('Nie znalazłem PRZEJSCIA w dane.js');
  const linia = `${JSON.stringify(nick)}: [${levele.map(n => JSON.stringify(n)).join(', ')}],`;
  const n = nick.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const wzor = new RegExp(`["']${n}["']\\s*:\\s*\\[(?:\\s|,|"(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'|//[^\\n]*)*\\],?`);
  let blok = kod.slice(start, koniec);
  blok = wzor.test(blok) ? blok.replace(wzor, () => linia) : blok.replace('{', () => '{\n  ' + linia);
  return kod.slice(0, start) + blok + kod.slice(koniec);
}

async function zapisz(przycisk) {
  const nick = app.querySelector('.panel').dataset.nick;
  const status = app.querySelector('#status'), pole = app.querySelector('#token');
  let token = pole.value.trim();
  try { token ||= localStorage.getItem(KLUCZ_TOKENA) || ''; } catch {}
  if (!token) {
    app.querySelector('#logowanie').hidden = false;
    status.textContent = 'Wklej token i kliknij Zapisz jeszcze raz.';
    return;
  }
  const levele = widok.wszystkie.filter(n => wybrane.has(klucz(n)));
  const naglowki = {Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json'};
  przycisk.disabled = true;
  status.textContent = 'Zapisuję...';
  try {
    const sprawdz = r => {
      if (r.ok) return r.json();
      if (r.status === 401) { try { localStorage.removeItem(KLUCZ_TOKENA); } catch {} app.querySelector('#logowanie').hidden = false; pole.value = ''; throw new Error('Zły lub wygasły token.'); }
      if (r.status === 403 || r.status === 404) throw new Error('Ten token nie ma prawa zapisu do repo.');
      if (r.status === 409) throw new Error('Ktoś właśnie zmienił plik, kliknij Zapisz jeszcze raz.');
      throw new Error('GitHub: błąd ' + r.status);
    };
    const plik = await fetch(API + '?ref=main', {headers: naglowki, cache: 'no-store'}).then(sprawdz);
    const stary = new TextDecoder().decode(Uint8Array.from(atob(plik.content.replace(/\n/g, '')), c => c.charCodeAt(0)));
    const nowy = podmien(stary, nick, levele);
    const content = btoa(Array.from(new TextEncoder().encode(nowy), b => String.fromCharCode(b)).join(''));
    await fetch(API, {method: 'PUT', headers: naglowki,
      body: JSON.stringify({message: 'Przejścia: ' + nick, content, sha: plik.sha, branch: 'main'})}).then(sprawdz);
    try { localStorage.setItem(KLUCZ_TOKENA, token); } catch {}
    pole.value = '';
    app.querySelector('#logowanie').hidden = true;
    PRZEJSCIA[nick] = levele;
    przelicz();
    status.textContent = 'Zapisane ✅ Inni zobaczą to za 1-2 minuty.';
  } catch (e) {
    status.textContent = '❌ ' + e.message;
  } finally {
    przycisk.disabled = false;
  }
}

// runy z progresu: "0-39, 45-76" -> [[0,39],[45,76]]; stare wpisy mają samo "procent"
const KOLORY = ['#4dff9d', '#27e0ff', '#ffd23f', '#ff3fa4', '#b08bff', '#ff8a3f'];
function runy(p) {
  const r = [...String(p.runy || '').matchAll(/(\d+(?:[.,]\d+)?)\s*%?\s*[-–]\s*(\d+(?:[.,]\d+)?)/g)]
    .map(m => [m[1], m[2]].map(x => Math.min(100, Number(x.replace(',', '.')))))
    .filter(([a, b]) => b > a).sort((a, b) => a[0] - b[0]);
  return r.length || !Number(p.procent) ? r : [[0, Math.min(100, Number(p.procent))]];
}
// jeden pasek: nakładający się run to kreska w miejscu startu i dalszy ciąg swoim kolorem
function pasek(p) {
  const r = runy(p), kolor = i => KOLORY[i % KOLORY.length];
  const kawalek = (a, szer, i, klasa = '') => `<span class="${klasa}" style="left:${a}%;width:${szer};background:${kolor(i)}"></span>`;
  let koniec = 0, pola = '', kreski = '';
  r.forEach(([a, b], i) => {
    if (a < koniec) {
      kreski += kawalek(a, '4px', i, 'kreska');
      if (b < koniec) kreski += kawalek(b, '4px', i, 'kreska');
    }
    if (b > koniec) { const od = Math.max(a, koniec); pola += kawalek(od, `${b - od}%`, i); koniec = b; }
  });
  return `<div class="bar runy">${pola}${kreski}</div>
    <div>${r.map(([a, b], i) => `<span class="tag" style="color:${kolor(i)}">${a}-${b}%</span>`).join('') || '<span class="dim">Brak runów</span>'}</div>`;
}

const pages = {
  osoby: ['Osoby', () => head('Osoby', 'Kliknij osobę, żeby zobaczyć profil.') + `<div class="menu">${gracze().map(g => {
    const w = przejscia(g.nick);
    return `<a class="opt" href="#gracz/${encodeURIComponent(g.nick)}"><i>👤</i><b>${esc(g.nick)}</b><span>extremy: ${w.length}${w[0] ? ' · ' + esc(w[0].nazwa) + ' (' + miejsceAredl(w[0]) + ')' : ''}</span></a>`;
  }).join('')}</div>`],
  listy: ['Listy', () => head('Listy', 'Wszystkie nasze listy.') + kafelki(LISTY)],
  aredl: ['Extremy', () => head('Nasza lista extremów', 'Od najtrudniejszego. Tylko to, co przeszliśmy.') +
    `<input id="q" placeholder="Szukaj levelu albo nicku..." aria-label="Szukaj">` +
    (AREDL.map((l, i) => `<div class="card row item"><div class="num">${miejsceAredl(l)}</div>
      <div class="grow"><h3>${esc(l.nazwa)}</h3><div class="dim">${l.tworca ? 'by ' + esc(l.tworca) + ' · ' : ''}${l.aredl ? '' : '⚠️ nie ma na AREDL, sprawdź nazwę'} ${link(l.video, '· ▶ completion')}</div>${tags(l.gracze)}</div>
      <div class="pts">${points(i)} pkt</div></div>`).join('') || empty)],

  pelna: ['AREDL', () => {
    widok = {wszystkie: AREDL_PELNA, rysuj: n => {
      const l = mapa.get(klucz(n));
      return `<details class="card${l ? ' done' : ''}"><summary><b class="num">${numer(n)}</b> ${esc(n)}${l ? ' ✅' : ''}</summary>
        <div class="kto">${l ? 'Przeszli: ' + tags(l.gracze) + ' ' + link(l.video, '▶ completion') : 'Nikt od nas jeszcze nie przeszedł.'}</div></details>`;
    }, tekst: n => n + ' ' + (mapa.get(klucz(n))?.gracze.join(' ') || '')};
    return head('AREDL', `Zrobione: ${AREDL.filter(l => l.aredl).length} / ${AREDL_PELNA.length}. Zielone ktoś od nas przeszedł. Kliknij level.`) + szukajka();
  }],

  ranking: ['Ranking', () => head('Ranking graczy', 'Liczy się sam z listy extremów.') +
    (ranking().map((g, i) => `<div class="card row"><div class="num">#${i + 1}</div>
      <div class="grow"><h3>${osoba(g.nick)}</h3><div class="dim">extremy: ${g.ile} · hardest: ${esc(g.hardest)} (${g.miejsce})</div></div>
      <div class="pts">${g.pts} pkt</div></div>`).join('') || empty)],

  progres: ['Progresy', () => head('Aktualne progresy', 'Kto co teraz grinduje.') +
    `<div class="grid">${PROGRES.map(p => `<div class="card"><h3>${esc(p.level)}</h3><div class="dim">${esc(p.gracz)}</div>
      ${pasek(p)}<span class="dim">${esc(p.info)}</span></div>`).join('')}</div>` + (PROGRES.length ? '' : empty)],

  deathlink: ['Deathlink', () => head('Deathlink', 'Gramy razem. Jeden ginie, giną wszyscy.') +
    `<div class="grid">${DEATHLINK.map(d => `<div class="card"><p class="dim">${d.przeszli ? '✅ PRZESZLIŚMY' : '⏳ W TRAKCIE'}</p>
      <h3>${esc(d.level)}</h3><div class="dim">${esc(d.trudnosc)}</div>${tags(d.ekipa)}
      <div class="bar"><span style="width:${d.przeszli ? 100 : Math.min(100, Number(d.best) || 0)}%"></span></div>
      <div>Najlepszy run: <b>${d.przeszli ? 100 : esc(d.best)}%</b>${d.proby ? ` · próby: ${esc(d.proby)}` : ''}</div>
      ${d.kat ? `<div class="dim">💀 Najczęściej zabija nas: ${esc(d.kat)}</div>` : ''}
      ${link(d.video, '▶ filmik')}</div>`).join('')}</div>` + (DEATHLINK.length ? '' : empty)],

  plany: ['Do przejścia', () => head('Do przejścia i ruletka', 'Nie wiecie, w co grać? Wylosujcie.') +
    `<div class="card" style="text-align:center;margin-bottom:16px"><h2 id="wynik" style="margin:0 0 14px" aria-live="polite">???</h2><button id="los">LOSUJ LEVEL</button></div>
    <div class="grid">${PLANY.map(p => `<div class="card"><h3>${esc(p.level)}</h3><div class="dim">${esc(p.trudnosc)}</div>
      <div class="text">${esc(p.info)}</div>${tags(p.chetni)}</div>`).join('')}</div>` + (PLANY.length ? '' : empty)],

  meetupy: ['Meetupy', () => {
    const card = m => `<div class="card"><p class="dim">📅 ${date(m.data)}${m.miejsce ? ' · 📍 ' + esc(m.miejsce) : ''}</p>
      <h3>${esc(m.tytul)}</h3><div class="text">${esc(m.opis)}</div></div>`;
    const past = MEETUPY.filter(m => !upcoming().includes(m)).sort((a, b) => b.data.localeCompare(a.data));
    return head('Meetupy', 'Spotkania, plany i wspominki.') +
      `<h2>Nadchodzące</h2><div class="grid">${upcoming().map(card).join('')}</div>${upcoming().length ? '' : empty}
       <h2>Były</h2><div class="grid">${past.map(card).join('')}</div>${past.length ? '' : empty}`;
  }],

  gdtube: ['GDTube', () => head('GDTube', 'Nasze filmiki z GD. Najnowsze na górze.') +
    `<input id="q" placeholder="Szukaj filmiku albo autora..." aria-label="Szukaj">
    <div class="grid">${FILMY.map(f => {
      const id = String(f.link).match(/(?:youtu\.be\/|v=|shorts\/|live\/)([\w-]{11})/)?.[1];
      const player = id
        ? `<button class="thumb" data-id="${id}" style="background-image:url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)" aria-label="Odtwórz">▶</button>`
        : `<a class="thumb" href="${esc(f.link)}" target="_blank" rel="noopener">▶</a>`;
      return `<div class="card video item">${player}<div><h3>${esc(f.tytul)}</h3><span class="dim">${esc(f.autor)}</span></div></div>`;
    }).join('')}</div>` + (FILMY.length ? '' : empty)],
};

function upcoming() {
  const t = new Date().toLocaleDateString('sv-SE'); // RRRR-MM-DD
  return MEETUPY.filter(m => m.data >= t).sort((a, b) => a.data.localeCompare(b.data));
}

const MENU = ['listy', 'osoby', 'meetupy', 'gdtube'];
const LISTY = ['pelna', 'aredl', 'deathlink', 'progres', 'plany', 'ranking'];

const kafelki = klucze => `<div class="menu">${klucze.map(k =>
  `<a class="opt" href="#${k}"><i>${ikony[k][0]}</i><b>${pages[k][0]}</b><span>${ikony[k][1]}</span></a>`).join('')}</div>`;

const ikony = {osoby:['👥','Profile wszystkich osób'], listy:['📋','Wszystkie nasze listy'], 
  pelna:['📜','Cała lista AREDL'], aredl:['🔥','Extremy, które przeszliśmy'], ranking:['🏆','Kto ma najwięcej punktów'], progres:['📈','Kto co grinduje'],
  deathlink:['💀','Jeden ginie, giną wszyscy'], plany:['🎲','Wylosuj, w co grać'], meetupy:['📅','Spotkania i ogłoszenia'], gdtube:['🎬','Nasze filmiki']};

function menu() {
  return `<div class="home"><h1 class="title">CHŁOPAKI<br>GD HUB</h1><p class="sub">${esc(USTAWIENIA.haslo)}</p>
    ${kafelki(MENU)}</div>`;
}

function show() {
  const key = location.hash.slice(1);
  app.innerHTML = key.startsWith('wybierz/')
    ? `<a class="back" href="#gracz/${key.slice(8)}">← Profil</a>` + wybierz(decodeURIComponent(key.slice(8)))
    : key.startsWith('gracz/')
    ? '<a class="back" href="#osoby">← Osoby</a>' + profil(decodeURIComponent(key.slice(6)))
    : Object.hasOwn(pages, key) ? (LISTY.includes(key) ? '<a class="back" href="#listy">← Listy</a>' : '<a class="back" href="#">← Menu</a>') + pages[key][1]() : menu();
  strona = 0; fraza = '';
  wyniki();
  scrollTo(0, 0);
}

app.addEventListener('input', e => {
  if (e.target.id !== 'q') return;
  const q = e.target.value.toLowerCase();
  app.querySelectorAll('.item').forEach(el => el.style.display = el.textContent.toLowerCase().includes(q) ? '' : 'none');
});
app.addEventListener('input', e => {
  if (e.target.id !== 's') return;
  fraza = e.target.value.trim().toLowerCase(); strona = 0; wyniki();
});
app.addEventListener('change', e => {
  if (e.target.tagName === 'SELECT') { strona = Number(e.target.value); wyniki(); }
  if (e.target.closest('.pick')) {
    wybrane[e.target.checked ? 'add' : 'delete'](klucz(e.target.value));
    app.querySelector('#licznik').textContent = wybrane.size;
    app.querySelector('#status').textContent = 'Niezapisane zmiany.';
  }
});
app.addEventListener('click', e => {
  if (e.target.dataset.idz) { strona += Number(e.target.dataset.idz); wyniki(); }
  if (e.target.id === 'zapisz') zapisz(e.target);
  if (e.target.id === 'zapomnij') {
    try { localStorage.removeItem(KLUCZ_TOKENA); } catch {}
    app.querySelector('#status').textContent = 'Token usunięty z tej przeglądarki.';
  }
  if (e.target.id === 'los') {
    const p = PLANY[Math.floor(Math.random() * PLANY.length)];
    document.getElementById('wynik').textContent = p ? p.level : 'Lista jest pusta';
  }
  const t = e.target.closest('button.thumb');
  if (t) t.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${t.dataset.id}?autoplay=1" allow="autoplay; fullscreen; encrypted-media" allowfullscreen title="Filmik"></iframe>`;
});
addEventListener('hashchange', show);
show();
