// Edycja strony z tokenem GitHub. Token siedzi tylko w przeglądarce.
const token = () => { try { return localStorage.getItem(KLUCZ_TOKENA) || ''; } catch { return ''; } };
const DANE = {USTAWIENIA, PRZEJSCIA, SZCZEGOLY, PROGRES, PLANY, DEATHLINK, MEETUPY, FILMY, GRACZE,
  DODANE: typeof DODANE === 'undefined' ? [] : DODANE,
  HISTORIA: typeof HISTORIA === 'undefined' ? [] : HISTORIA};
const BAZA = AREDL_PELNA.filter(n => !DANE.DODANE.some(d => d.nazwa === n));

function odswiez(d) {
  for (const k in DANE) {
    const cel = DANE[k];
    if (Array.isArray(cel)) cel.splice(0, cel.length, ...d[k]);
    else { Object.keys(cel).forEach(x => delete cel[x]); Object.assign(cel, d[k]); }
  }
  AREDL_PELNA.splice(0, AREDL_PELNA.length, ...BAZA);
  DANE.DODANE.forEach(l => AREDL_PELNA.splice(l.miejsce - 1, 0, l.nazwa));
  miejsca.clear();
  AREDL_PELNA.forEach((n, i) => miejsca.set(klucz(n), i + 1));
  przelicz();
}

function doPliku(d) {
  const J = JSON.stringify;
  return '// Dane strony. Zapisuje je zakładka Edycja, można też poprawiać ręcznie.\n' + Object.keys(DANE).map(k => {
    const v = d[k];
    const tresc = Array.isArray(v) ? '[\n' + v.map(x => `  ${J(x)},\n`).join('') + ']'
      : '{\n' + Object.entries(v).map(([n, x]) => `  ${J(n)}: ${J(x)},\n`).join('') + '}';
    return `const ${k} = ${tresc};\n`;
  }).join('\n');
}

async function github(opcje = {}) {
  const r = await fetch(API + (opcje.method ? '' : '?ref=main'), {...opcje, cache: 'no-store',
    headers: {Authorization: 'Bearer ' + token(), Accept: 'application/vnd.github+json'}});
  if (r.ok) return r.json();
  throw new Error({401: 'Zły lub wygasły token.', 403: 'Token nie ma prawa zapisu.', 404: 'Token nie ma dostępu do repo.',
    409: 'Plik się właśnie zmienił, spróbuj jeszcze raz.'}[r.status] || 'GitHub: błąd ' + r.status);
}

async function pobierz() {
  const plik = await github();
  const kod = new TextDecoder().decode(Uint8Array.from(atob(plik.content.replace(/\n/g, '')), c => c.charCodeAt(0)));
  const dane = new Function(kod + `;return {${Object.keys(DANE).map(k => `${k}: typeof ${k} === 'undefined' ? [] : ${k}`)}}`)();
  return {dane, sha: plik.sha};
}

// zawsze zmieniamy najświeższą wersję pliku, żeby niczego nie nadpisać
async function zmien(opis, funkcja) {
  const {dane, sha} = await pobierz();
  const przed = JSON.parse(JSON.stringify(dane.PRZEJSCIA));
  funkcja(dane);
  // nowo zaznaczone levele trafiają do "Ostatnich przejść" (zmiana nicku się nie liczy)
  const dzis = new Date().toLocaleDateString('sv-SE');
  for (const [nick, levele] of Object.entries(dane.PRZEJSCIA)) {
    if (!przed[nick]) continue;
    const nowe = levele.filter(n => !przed[nick].includes(n));
    dane.HISTORIA.unshift(...nowe.map(level => ({nick, level, data: dzis})));
  }
  dane.HISTORIA.splice(100);
  const content = btoa(Array.from(new TextEncoder().encode(doPliku(dane)), b => String.fromCharCode(b)).join(''));
  await github({method: 'PUT', body: JSON.stringify({message: opis, content, sha, branch: 'main'})});
  odswiez(dane);
}

// wybierak przejść używa tego samego logowania
zapisz = async function (przycisk) {
  const nick = app.querySelector('.panel').dataset.nick, status = app.querySelector('#status');
  if (!token()) { location.hash = 'edycja'; return; }
  const levele = widok.wszystkie.filter(n => wybrane.has(klucz(n)));
  przycisk.disabled = true; status.textContent = 'Zapisuję...';
  try { await zmien('Przejścia: ' + nick, d => d.PRZEJSCIA[nick] = levele); status.textContent = 'Zapisane ✅'; }
  catch (e) { status.textContent = '❌ ' + e.message; }
  przycisk.disabled = false;
};

const POLA = {
  MEETUPY: ['Meetupy', 'data:date tytul miejsce opis:area'],
  FILMY: ['Filmiki', 'tytul autor:osoba link'],
  PROGRES: ['Progresy', 'gracz:osoba level:level runy:runy info'],
  PLANY: ['Do przejścia', 'level:level trudnosc chetni:lista info'],
  DEATHLINK: ['Deathlink', 'level:level trudnosc ekipa:lista przeszli:checkbox best:number proby:number kat:osoba video'],
  GRACZE: ['Osoby', 'nick opis:area ulubiony sprzet discord kolor youtube aredl avatar:file'],
};
const ETYKIETY = {runy: 'runy, np. 0-39, 45-76', opis: 'o mnie', ulubiony: 'ulubiony level', sprzet: 'sprzęt (np. PC 240 Hz)', kolor: 'kolor profilu (np. #ff3fa4)', tytul: 'tytuł', trudnosc: 'trudność', chetni: 'chętni', ekipa: 'osoby',
  przeszli: 'przeszliśmy', proby: 'próby', kat: 'kto najczęściej ginie', avatar: 'zdjęcie profilowe', aredl: 'link do profilu AREDL', tworca: 'twórca'};

const wierszRunu = (a = '', b = '') => `<div class="run">od <input type="number" min="0" max="100" step="any" value="${a}" aria-label="od"> do <input type="number" min="0" max="100" step="any" value="${b}" aria-label="do"> % <button type="button" data-usunrun aria-label="Usuń run">✕</button></div>`;
const poleRunow = v => `<div class="pola-runow">runy${(runy({runy: v}).length ? runy({runy: v}) : [['', '']]).map(r => wierszRunu(...r)).join('')}<button type="button" data-dodajrun>+ Dodaj run</button></div>`;
function zbierzRuny(f) {
  return [...f.querySelectorAll('.run')].map(w => [...w.querySelectorAll('input')].map(i => i.value)).filter(([a, b]) => a !== '' || b !== '').map(([a, b]) => {
    if (a === '' || b === '' || !(+a >= 0 && +b <= 100 && +a < +b)) throw new Error('Popraw run: "od" musi być mniejsze niż "do" (0-100).');
    return `${+a}-${+b}`;
  }).join(', ');
}

const pole = (opis, v) => {
  const [n, typ = 'text'] = opis.split(':'), e = ETYKIETY[n] || n;
  if (typ === 'runy') return poleRunow(v);
  const nicki = [...new Set([...gracze().map(g => g.nick), ...[v].flat().filter(Boolean)])];
  if (typ === 'osoba') return `<label>${e}<select name="${n}"${n === 'gracz' ? ' required' : ''}><option value="">Wybierz osobę</option>${nicki.map(x => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></label>`;
  if (typ === 'lista') return `<div class="osoby">${e}: ${nicki.map(x => `<label><input type="checkbox" data-lista-osob="${n}" value="${esc(x)}"${[v].flat().includes(x) ? ' checked' : ''}> ${esc(x)}</label>`).join('')}</div>`;
  if (typ === 'level') return `<label>${e}<input name="${n}" list="levele" value="${esc(v)}" placeholder="Wybierz z AREDL" autocomplete="off" required></label>`;
  const input = typ === 'area' ? `<textarea name="${n}" rows="3">${esc(v)}</textarea>`
    : typ === 'checkbox' ? `<input type="checkbox" name="${n}"${v ? ' checked' : ''}>`
    : typ === 'file' ? `<input type="file" accept="image/*" name="${n}">`
    : `<input type="${typ}" name="${n}" value="${esc(v)}">`;
  return `<label>${e}${input}</label>`;
};
const formularz = (lista, x, i) => `<form class="card" data-lista="${lista}" data-i="${i}">
  <h3>${i < 0 ? '➕ Nowy wpis' : esc(x.nick || x.tytul || x.level)}</h3>
  ${POLA[lista][1].split(' ').map(p => pole(p, p === 'runy:runy' && !x.runy && x.procent ? `0-${x.procent}` : x[p.split(':')[0]])).join('')}
  <button>Zapisz</button>${i < 0 ? '' : ' <button name="usun" value="1">Usuń</button>'}</form>`;

pages.edycja = ['Edycja', () => token()
  ? head('Edycja', 'Jesteś zalogowany.') + `<div class="menu">${Object.entries(POLA).map(([k, p]) =>
      `<a class="opt" href="#edytuj/${k}"><b>${p[0]}</b></a>`).join('')}<a class="opt" href="#edytuj/level"><b>Nowy level AREDL</b></a></div>
    <form class="card" data-lista="haslo">${pole('haslo', USTAWIENIA.haslo)}<button>Zmień hasło na stronie głównej</button></form>
    <p><button id="wyloguj">Wyloguj</button></p>`
  : head('Edycja', 'Wklej token GitHub. Zostanie tylko w tej przeglądarce.') +
    `<form class="card" data-lista="login"><input type="password" name="t" autocomplete="off" aria-label="Token"><button>Zaloguj</button></form>`];

function edytuj(co) {
  if (!token()) return pages.edycja[1]();
  if (co === 'level') return head('Nowy level AREDL', 'Niżej leżące levele przesuną się o jedno miejsce.') +
    `<form class="card" data-lista="level">${pole('nazwa', '')}${pole('miejsce:number', 1)}${pole('tworca', '')}${pole('video', '')}<button>Dodaj</button></form>`;
  if (!POLA[co]) return head('Nie ma takiej strony', '');
  return head('Edycja: ' + POLA[co][0], '') + formularz(co, {}, -1) + DANE[co].map((x, i) => formularz(co, x, i)).join('');
}

const zmniejsz = plik => new Promise((ok, blad) => {
  const img = new Image(), url = URL.createObjectURL(plik);
  img.onload = () => {
    const c = document.createElement('canvas'), s = Math.min(img.width, img.height);
    c.width = c.height = 160;
    c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 160, 160);
    URL.revokeObjectURL(url);
    ok(c.toDataURL('image/jpeg', .8));
  };
  img.onerror = () => blad(new Error('To nie jest obrazek.'));
  img.src = url;
});

app.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, lista = f.dataset.lista, i = Number(f.dataset.i), usun = e.submitter?.name === 'usun';
  if (lista === 'login') {
    try { localStorage.setItem(KLUCZ_TOKENA, f.t.value.trim()); odswiez((await pobierz()).dane); }
    catch (err) { localStorage.removeItem(KLUCZ_TOKENA); alert(err.message); }
    return show();
  }
  if (usun && !confirm('Na pewno usunąć?')) return;
  const guzik = e.submitter; guzik.disabled = true;
  try {
    if (lista === 'haslo') await zmien('Hasło', d => d.USTAWIENIA.haslo = f.elements.haslo.value);
    else if (lista === 'level') {
      const nazwa = f.elements.nazwa.value.trim(), miejsce = Math.floor(Number(f.elements.miejsce.value));
      if (!nazwa || miejsca.has(klucz(nazwa))) throw new Error('Wpisz nazwę, której nie ma jeszcze na liście.');
      if (!(miejsce >= 1 && miejsce <= AREDL_PELNA.length + 1)) throw new Error('Złe miejsce.');
      await zmien('Nowy level: ' + nazwa, d => {
        d.DODANE.push({nazwa, miejsce});
        d.SZCZEGOLY[nazwa] = {tworca: f.elements.tworca.value, video: f.elements.video.value};
      });
    } else {
      const stary = i < 0 ? null : DANE[lista][i], nowy = {...stary};
      for (const p of POLA[lista][1].split(' ')) {
        const [n, typ] = p.split(':'), el = f.elements[n];
        if (typ === 'lista') { nowy[n] = [...f.querySelectorAll(`[data-lista-osob="${n}"]:checked`)].map(c => c.value); continue; }
        if (typ === 'level' && !usun) {
          const nr = miejsca.get(klucz(el.value));
          if (!nr) throw new Error('Wybierz level z listy AREDL.');
          nowy[n] = AREDL_PELNA[nr - 1]; continue;
        }
        if (typ === 'runy') { nowy[n] = zbierzRuny(f); delete nowy.procent; }
        else if (typ === 'file') { if (el.files[0]) nowy[n] = await zmniejsz(el.files[0]); }
        else nowy[n] = typ === 'checkbox' ? el.checked : typ === 'number' ? Number(el.value)
          : el.value.trim();
      }
      if (!usun && lista === 'GRACZE' && (!nowy.nick || DANE.GRACZE.some(g => g !== stary && g.nick === nowy.nick)))
        throw new Error('Nick jest pusty albo zajęty.');
      if (!usun && lista === 'MEETUPY' && !nowy.data) throw new Error('Wybierz datę.');
      await zmien('Edycja: ' + POLA[lista][0], d => {
        const j = stary ? d[lista].findIndex(x => JSON.stringify(x) === JSON.stringify(stary)) : -1;
        if (stary && j < 0) throw new Error('Wpis się zmienił, odśwież stronę.');
        const ten = lista === 'PROGRES' && !stary && d.PROGRES.find(x => x.gracz === nowy.gracz && klucz(x.level) === klucz(nowy.level));
        if (ten) { ten.runy = [ten.runy || (ten.procent ? `0-${ten.procent}` : ''), nowy.runy].filter(Boolean).join(', '); delete ten.procent; ten.info = nowy.info || ten.info; }
        else if (usun) d[lista].splice(j, 1);
        else if (stary) d[lista][j] = nowy;
        else d[lista].unshift(nowy);
        if (lista === 'GRACZE') {
          const levele = stary ? d.PRZEJSCIA[stary.nick] || [] : [];
          if (stary) delete d.PRZEJSCIA[stary.nick];
          if (stary && !usun) d.PROGRES.forEach(p => { if (p.gracz === stary.nick) p.gracz = nowy.nick; });
          if (!usun) d.PRZEJSCIA[nowy.nick] = levele;
        }
      });
    }
    alert('Zapisane ✅ Inni zobaczą to za 1-2 minuty.');
    show();
  } catch (err) { alert(err.message); guzik.disabled = false; }
});
app.addEventListener('click', e => {
  if ('dodajrun' in e.target.dataset) e.target.insertAdjacentHTML('beforebegin', wierszRunu());
  if ('usunrun' in e.target.dataset) e.target.closest('.run').remove();
  if (e.target.id === 'wyloguj') { localStorage.removeItem(KLUCZ_TOKENA); show(); }
});

const foto = g => g.avatar ? `<img class="foto" src="${esc(g.avatar)}" alt="">` : '<i>👤</i>';
pages.osoby[1] = () => head('Osoby', 'Kliknij osobę, żeby zobaczyć profil.') + `<div class="menu">${gracze().map(g => {
  const w = przejscia(g.nick);
  return `<a class="opt" href="#gracz/${encodeURIComponent(g.nick)}">${foto(g)}<b>${esc(g.nick)}</b><span>extremy: ${w.length}${w[0] ? ' · ' + esc(w[0].nazwa) + ' (' + miejsceAredl(w[0]) + ')' : ''}</span></a>`;
}).join('')}</div>`;
const staryProfil = profil;
profil = nick => {
  const g = gracze().find(x => x.nick === nick);
  return (g?.avatar ? foto(g) : '') + staryProfil(nick);
};

MENU.push('edycja');
ikony.edycja = ['🔑', 'Logowanie tokenem'];
const staryShow = show;
removeEventListener('hashchange', show);
show = () => {
  staryShow();
  const h = location.hash.slice(1);
  if (h.startsWith('edytuj/')) app.innerHTML = '<a class="back" href="#edycja">← Edycja</a>' + edytuj(h.slice(7)) +
    `<datalist id="levele">${AREDL_PELNA.map((n, i) => `<option value="${esc(n)}">#${i + 1}</option>`).join('')}</datalist>`;
};
addEventListener('hashchange', show);
if (token()) pobierz().then(x => { odswiez(x.dane); show(); }).catch(() => {});
show();
