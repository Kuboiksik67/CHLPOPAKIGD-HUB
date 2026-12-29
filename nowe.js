// Ostatnie przejścia, profile, porównywarka i ruletka
const staraMenu = menu;
menu = () => {
  const h = DANE.HISTORIA.slice(0, 6);
  return staraMenu() + (h.length ? `<h2>Ostatnie przejścia</h2>${h.map(w => `<div class="card row"><div class="num">${numer(w.level)}</div>
    <div class="grow"><h3>${esc(w.level)}</h3><div class="dim">${osoba(w.nick)} · ${date(w.data)}</div></div></div>`).join('')}` : '');
};

const profilZeZdjeciem = profil;
profil = nick => {
  const g = gracze().find(x => x.nick === nick);
  if (!g) return profilZeZdjeciem(nick);
  const w = przejscia(nick);
  const kotwica = PROGRES.some(p => p.gracz === nick) ? '<h2>Progresy</h2>' : /<p><a class="back" href="#wybierz[^]*?<h2>Przejścia<\/h2>|<h2>Przejścia<\/h2>/;
  const karta = (t, v) => v ? `<div class="card stat"><div class="dim">${t}</div><h3>${esc(v)}</h3></div>` : '';
  return `<div style="border-top:4px solid ${/^#[0-9a-f]{6}$/i.test(g.kolor) ? g.kolor : 'var(--a)'};padding-top:16px">${profilZeZdjeciem(nick).replace(kotwica, m =>
    `${g.opis ? `<p class="text">${esc(g.opis)}</p>` : ''}<div class="grid">${karta('Hardest', w[0] && `${w[0].nazwa} (${miejsceAredl(w[0])})`)}${karta('Extremy', String(w.length))}${karta('Ulubiony level', g.ulubiony)}${karta('Sprzęt', g.sprzet)}${karta('Discord', g.discord)}</div>
    ${token() ? '<p><a class="back" href="#edytuj/GRACZE">✏️ Edytuj profil</a></p>' : ''}${m}`)}</div>`;
};

const wybor = (id, ktory) => `<select id="${id}" aria-label="Osoba">${gracze().map((g, i) => `<option${i === ktory ? ' selected' : ''}>${esc(g.nick)}</option>`).join('')}</select>`;
function porownanie() {
  const box = app.querySelector('#porownanie');
  if (!box) return;
  const [a, b] = ['#os1', '#os2'].map(s => app.querySelector(s).value);
  const A = przejscia(a), B = przejscia(b);
  const kolumna = (tytul, lista) => `<div class="card"><h3>${tytul} (${lista.length})</h3>${lista.map(l => `<div>${miejsceAredl(l)} ${esc(l.nazwa)}</div>`).join('') || '<span class="dim">Nic</span>'}</div>`;
  box.innerHTML = `<div class="grid">${[[a, A], [b, B]].map(([n, l]) => `<div class="card stat"><h3>${esc(n)}</h3><div class="num">${l.length}</div><div class="dim">hardest: ${l[0] ? esc(l[0].nazwa) + ' (' + miejsceAredl(l[0]) + ')' : 'brak'}</div></div>`).join('')}</div>
    <div class="grid" style="margin-top:16px">${kolumna('Obaj', A.filter(l => l.gracze.includes(b)))}${kolumna('Tylko ' + esc(a), A.filter(l => !l.gracze.includes(b)))}${kolumna('Tylko ' + esc(b), B.filter(l => !l.gracze.includes(a)))}</div>`;
}

pages.porownaj = ['Porównaj', () => head('Porównywarka', 'Wybierz dwie osoby.') + `<div class="strony">${wybor('os1', 0)}${wybor('os2', 1)}</div><div id="porownanie"></div>`];
pages.ruletka = ['Ruletka AREDL', () => head('Ruletka AREDL', 'Losuje level, którego nikt z nas jeszcze nie przeszedł.') +
  `<div class="card" style="text-align:center"><label>Od topki<input type="number" id="od" value="1000" min="1"></label><label>Do topki<input type="number" id="do" value="${AREDL_PELNA.length}" min="1"></label>
  <button id="losujAredl">LOSUJ</button><h2 id="wylosowany" aria-live="polite">???</h2></div>`];
LISTY.push('porownaj', 'ruletka');
ikony.porownaj = ['⚔️', 'Kto ma więcej'];
ikony.ruletka = ['🎰', 'Losuj z AREDL'];

app.addEventListener('change', e => { if (e.target.id === 'os1' || e.target.id === 'os2') porownanie(); });
app.addEventListener('click', e => {
  if (e.target.id !== 'losujAredl') return;
  const [x, y] = ['#od', '#do'].map(s => Number(app.querySelector(s).value));
  const pula = AREDL_PELNA.filter((n, i) => i + 1 >= Math.min(x, y) && i + 1 <= Math.max(x, y) && !mapa.has(klucz(n)));
  const n = pula[Math.floor(Math.random() * pula.length)];
  app.querySelector('#wylosowany').textContent = n ? `${numer(n)} ${n}` : 'Brak leveli w tym zakresie';
});

const pokazZEdycja = show;
removeEventListener('hashchange', show);
show = () => { pokazZEdycja(); porownanie(); };
addEventListener('hashchange', show);
show();
