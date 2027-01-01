{
/* ================= utiliti ================= */
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
// Fon tajuk (Bebas Neue) tiada huruf kecil; .hk memaparkan 'e' dan 'u' kecil dalam SeKATA-Qu
const sk = v => esc(v).replace(/SeKATA(-Qu)?/g, (_, q) => 'S<i class="hk">e</i>KATA' + (q ? '-Q<i class="hk">u</i>' : ''));
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const BULAN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
const HARI = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
const tarikh = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const hariIni = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const beza = (a, b) => Math.round((b - a) / 864e5);
const fmt = d => `${d.getDate()} ${BULAN[d.getMonth()]}`;

const I = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.1"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  l: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
  r: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
};

/* ================= data rata ================= */
const PENDEK = { pentadbiran: 'Pentadbiran', kurikulum: 'Kurikulum', hem: 'HEM', kokurikulum: 'Kokurikulum' };
const ITEMS = [];
UNIT.forEach(u => u.baris.forEach(b => b.item.forEach(([t, src, p = 0, full = '']) => {
  ITEMS.push({
    id: norm(u.id + '-' + t).replace(/[^a-z0-9]+/g, '-'), t, full, p,
    url: src.startsWith('http') ? src : D(src),
    unit: u.nama, uid: u.id, us: PENDEK[u.id], baris: b.tajuk, c1: u.warna[0], c2: u.warna[1],
  });
})));
const BY = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const staf = n => STAF[n - 1];

let fav = store.get('sk-fav', []).filter(id => BY[id]);
let baru = store.get('sk-baru', []).filter(id => BY[id]);

/* ================= komponen ================= */
function kad(it) {
  const s = it.p ? staf(it.p) : null, on = fav.includes(it.id);
  return `<div class="c${s ? ' ph' : ''}" style="--c1:${it.c1};--c2:${it.c2}">
  <a href="${esc(it.url)}" target="_blank" rel="noopener" data-open="${it.id}" aria-label="${esc(it.t)}, ${esc(it.us)}. Buka folder Google Drive dalam tab baharu">
    <img class="bd" src="assets/logo.png" alt=""><span class="k">${esc(it.us)}</span>
    ${s ? `<img class="po" src="${s.foto}" alt="" loading="lazy">` : ''}
    <span class="t">${sk(it.t)}</span></a>
  <div class="ac">
    <button type="button" data-fav="${it.id}" aria-pressed="${on}" aria-label="${on ? 'Buang' : 'Tambah'} ${esc(it.t)} ${on ? 'daripada' : 'ke'} Senarai Saya">${on ? I.tick : I.plus}</button>
    <button type="button" data-info="${it.id}" aria-label="Maklumat lanjut: ${esc(it.t)}">${I.down}</button>
  </div></div>`;
}
const kadStaf = s => `<button type="button" class="st" data-staf="${s.n}" aria-label="${esc(s.nama)}, ${esc(s.jawatan)}">
  <img src="${s.foto}" alt="" loading="lazy" width="150" height="150"><b>${esc(s.nama)}</b><small>${esc(s.jawatan)}</small></button>`;

function baris(tajuk, isi, sub = '') {
  return `<div class="row"><h3>${sk(tajuk)}${sub ? ` <small>${esc(sub)}</small>` : ''}</h3>
    <button type="button" class="arr l" aria-label="Tatal ke kiri: ${esc(tajuk)}" hidden>${I.l}</button>
    <div class="trk">${isi}</div>
    <button type="button" class="arr r" aria-label="Tatal ke kanan: ${esc(tajuk)}">${I.r}</button></div>`;
}

/* ================= render seksyen ================= */
function renderTop() {
  const isi = TOP10.map(t => ITEMS.find(i => i.t === t)).filter(Boolean)
    .map((it, n) => `<div class="t10"><span class="no" aria-hidden="true">${n + 1}</span>${kad(it)}</div>`).join('');
  $('#top').innerHTML = baris('10 teratas di SeKATA', isi, 'Folder paling kerap dirujuk');
}
function renderPantas() {
  const isi = PANTAS.map(([t, u, d]) => `<a class="pq" href="${esc(u)}" target="_blank" rel="noopener">${I.out}<span><b>${sk(t)}</b><br><small>${esc(d)}</small></span></a>`).join('');
  $('#pantas').innerHTML = baris('Aplikasi & pautan pantas', isi);
  $('#sosial').innerHTML = PANTAS.slice(3).map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('');
}
function renderUnits() {
  $('#units').innerHTML = UNIT.map(u => {
    const k = staf(u.ketua), n = ITEMS.filter(i => i.uid === u.id).length;
    return `<section class="sek" id="${u.id}" aria-labelledby="h-${u.id}">
      <div class="unit-hd"><span class="bar" style="background:${u.warna[0]}"></span>
        <h2 id="h-${u.id}">${esc(u.nama)}</h2>
        <div><p>${esc(u.intro)}</p>
        <div class="ld"><img src="${k.foto}" alt="" loading="lazy"><span>Peneraju: <b>${esc(k.nama)}</b>, ${esc(k.jawatan)} · ${n} folder</span></div></div>
      </div>
      ${u.baris.map(b => baris(b.tajuk, ITEMS.filter(i => i.uid === u.id && i.baris === b.tajuk).map(kad).join(''), `${b.item.length} folder`)).join('')}
    </section>`;
  }).join('');
}
function renderWarga() {
  const guru = STAF.filter(s => s.sidang.startsWith('Guru')).sort((a, b) => a.nama.localeCompare(b.nama, 'ms'));
  $('#warga').innerHTML = `<div class="unit-hd"><span class="bar" style="background:var(--gold)"></span><h2>${sk('Warga SeKATA 2027')}</h2>
    <div><p>${STAT.guru} guru, ${STAT.akp} anggota kumpulan pelaksana — satu hati, satu tekad, satu tanggungjawab. Pilih wajah untuk melihat tugas dan folder yang diterajui.</p></div></div>
    ${baris('Barisan pentadbir', STAF.slice(0, 5).map(kadStaf).join(''))}
    ${baris('Guru', guru.map(kadStaf).join(''), `${guru.length} orang`)}
    ${baris('Anggota kumpulan pelaksana', STAF.filter(s => s.sidang === 'AKP').map(kadStaf).join(''))}`;
}
function renderPeribadi() {
  const t = $('#terkini'), s = $('#senarai');
  t.hidden = !baru.length;
  t.innerHTML = baru.length ? baris('Teruskan dari tempat anda berhenti', baru.map(id => kad(BY[id])).join(''), 'Dibuka baru-baru ini') : '';
  s.hidden = !fav.length;
  s.innerHTML = fav.length ? baris('Senarai Saya', fav.map(id => kad(BY[id])).join(''), `${fav.length} folder`) : '';
  initArr();
}
function renderKenali() {
  const C = [['C', 'Cepat', 'Bertindak segera dan proaktif dalam setiap tugasan.', '#e3262f', '#5c0b10'],
    ['E', 'Efektif', 'Melaksanakan tugas dengan amanah dan menggunakan sumber secara optimum.', '#2563eb', '#0b1a3f'],
    ['K', 'Kreatif', 'Berinovasi dan berfikiran kritis untuk mencari penyelesaian terbaik.', '#ea7a12', '#4a2405'],
    ['A', 'Akauntabiliti', 'Bertanggungjawab dan amanah dalam setiap tindakan dan keputusan.', '#0ea5b7', '#06303a'],
    ['P', 'Peduli', 'Mengambil berat, prihatin dan bekerjasama demi kebaikan bersama.', '#b98a0e', '#3a2b04']];
  $('#cekap').innerHTML = C.map(([h, n, d, a, b]) => `<div style="--c1:${a};--c2:${b}"><b>${h}</b><strong>${n.toUpperCase()}</strong><span>${d}</span></div>`).join('');
  const S = [[STAT.murid, `Murid (L ${STAT.lelaki} · P ${STAT.perempuan})`], [STAT.guru, 'Guru'], [STAT.akp, 'Anggota kumpulan pelaksana'],
    [STAT.pentadbir, 'Pentadbir'], [STAT.kelas, 'Kelas'], [`${STAT.guruPagi}/${STAT.guruPetang}`, 'Guru sesi pagi / petang']];
  $('#stat').innerHTML = S.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('');
}

/* ================= buku pengurusan digital ================= */
const ADA_BUKU = typeof BUKU !== 'undefined';
const halK = n => `assets/buku/t/${String(n).padStart(3, '0')}.webp`;
const kadBab = ([no, t, a, b]) => `<a class="bkb" href="buku.html#m=${a}" aria-label="${no ? 'Bab ' + no + ': ' : ''}${esc(t)}, muka surat ${a} hingga ${b}. Baca dalam buku digital">
  <span class="im"><img src="${halK(a)}" alt="" loading="lazy" width="220" height="311"></span>
  <span class="tx"><span class="n">${no ? 'BAB ' + no : 'BUKU'}</span><b>${esc(t)}</b><small>m/s ${a}${b > a ? '–' + b : ''}</small></span></a>`;
function renderBuku() {
  if (!ADA_BUKU) return;
  const s = store.get('sk-buku-ms', 1), bab = BUKU.bab.filter(b => b[0]).length;
  $('#buku').innerHTML = `<div class="bkh">
    <a class="kulit" href="buku.html#m=1" aria-label="Buka Buku Pengurusan SeKATA 2027 dari kulit"><img src="assets/buku/001.webp" alt="Kulit Buku Pengurusan SeKATA 2027" loading="lazy" width="1240" height="1754"></a>
    <div class="tx"><span class="tag"><img src="assets/logo.png" alt=""> <em>EDISI</em> DIGITAL 2027</span>
      <h2 id="h-buku">${sk('Buku Pengurusan SeKATA 2027')}</h2>
      <div class="meta"><span class="hl">Baharu</span><span>${BUKU.hal.length} halaman</span><span>${bab} bab</span><span class="bx">MySG</span></div>
      <p>Rujukan rasmi pengurusan sekolah dalam bentuk digital: profil dan hala tuju, direktori staf, carta organisasi, jawatankuasa dan bidang tugas setiap unit, ketetapan pelaksanaan serta Indeks Siapa Buat Apa. Baca seperti buku sebenar, cari mana-mana nama atau tugas, dan zum setiap halaman.</p>
      <div class="btns"><a class="bt w" href="buku.html#m=1">${I.play}Baca sekarang</a>
        ${s > 1 ? `<a class="bt g" href="buku.html#m=${s}">Sambung m/s ${s}</a>` : `<a class="bt g" href="buku.html#m=127">Indeks Siapa Buat Apa</a>`}</div></div></div>
    ${baris('Bab dalam buku', BUKU.bab.map(kadBab).join(''), 'Pilih bab untuk terus membaca')}`;
}

/* ================= carta organisasi ================= */
const kadCarta = ([id, t, d, sb]) => `<button type="button" class="ct" data-carta="${id}" aria-label="${esc(t)}. ${esc(d)}. Buka carta">
  <span class="im"><img src="assets/carta/${id}-k.webp?v=4" alt="" loading="lazy"></span>
  <span class="tx"><span class="sb">${esc(sb)}</span><b>${esc(t)}</b><small>${esc(d)}</small></span></button>`;
function renderCarta() {
  const rasmi = CARTA.filter(c => c[3].startsWith('Rasmi')), lain = CARTA.filter(c => !c[3].startsWith('Rasmi'));
  $('#carta').innerHTML = `<div class="unit-hd"><span class="bar" style="background:#7c3aed"></span><h2 id="h-carta">Carta organisasi</h2>
    <div><p>Struktur organisasi SeKATA sesi 2027: siapa menerajui setiap unit dan jawatankuasa. Pilih carta untuk melihat saiz penuh dan zum.</p></div></div>
    ${baris('Carta organisasi rasmi 2027', rasmi.map(kadCarta).join(''), `${rasmi.length} carta`)}
    ${baris('Carta fungsi & MySG', lain.map(kadCarta).join(''), 'Daripada Buku Pengurusan SeKATA 2027')}`;
}
function modalCarta(id) {
  const k = CARTA.findIndex(c => c[0] === id); if (k < 0) return;
  const [, t, d, sb] = CARTA[k], src = `assets/carta/${id}.webp?v=4`;
  const pv = CARTA[(k + CARTA.length - 1) % CARTA.length], nx = CARTA[(k + 1) % CARTA.length];
  bukaModal(`<div class="cv-hd"><div><span class="sb">${esc(sb)}</span><h2>${esc(t)}</h2><p>${esc(d)}</p></div>
    <div class="btns"><button type="button" class="ib o" data-carta="${pv[0]}" aria-label="Carta sebelumnya: ${esc(pv[1])}">${I.l}</button>
      <button type="button" class="ib o" data-carta="${nx[0]}" aria-label="Carta seterusnya: ${esc(nx[1])}">${I.r}</button>
      <a class="bt g" href="${src}" target="_blank" rel="noopener">${I.out}Saiz penuh</a></div></div>
    <div class="cv" id="cv"><img src="${src}" alt="${esc(t)}" data-zum></div>
    <p class="note" style="padding:0 clamp(16px,3vw,28px) 18px">Klik pada carta untuk zum masuk atau keluar. Gunakan butang ‹ › untuk carta lain.</p>`, t);
  M.classList.add('lebar');
}
/* ================= kalendar ================= */
const SEG = KALENDAR.map(([n, a, b, j, h]) => ({ n, a: tarikh(a), b: tarikh(b), j, h }));
function statusSesi() {
  const t = hariIni(), mula = SEG[0].a, akhir = SEG[SEG.length - 1].b;
  if (t < mula) return { big: beza(t, mula), txt: `hari lagi ke hari pertama persekolahan 2027 — ${HARI[mula.getDay()]}, ${mula.getDate()} Januari`, pendek: 'hari lagi · sesi 2027 bermula' };
  const s = SEG.find(x => t >= x.a && t <= x.b);
  if (s && t <= akhir) {
    const lagi = beza(t, s.b);
    return { big: lagi, txt: `hari lagi hingga ${s.n} tamat (${fmt(s.b)})`, pendek: `hari lagi · ${s.n}`, kini: s };
  }
  return { big: '✓', txt: 'Sesi persekolahan 2027 telah tamat.', pendek: 'Sesi 2027 tamat' };
}
/* ---- takwim harian (takwim.js) ---- */
const JENIS = { s: 'Persekolahan', p: 'Peristiwa penting', h: 'Hujung minggu', sp: 'Sabtu program', cu: 'Cuti umum', cg: 'Cuti ganti', ct: 'Cuti tambahan KPM', cp: 'Cuti penggal' };
const KU = UNIT.map(u => ({ n: PENDEK[u.id], w: u.warna[0] }));
const BULAN_P = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
const HP = ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'];
const TK = [];
{ let mg = 0;
  (typeof TAKWIM === 'undefined' ? [] : TAKWIM).forEach(([d, j, m, l, u, t]) => {
    const dt = tarikh(d); if (m) mg = m;
    if (j === 'cp' && !m) mg = 0;
    TK.push({ d, dt, j, l, u, t, mg: (j === 's' || j === 'p' || j === 'sp') ? mg : 0 });
  });
}
const TKD = Object.fromEntries(TK.map(h => [h.d, h]));
const kunci = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
let kBulan = 0, kUnit = -1;
const evHari = h => h.u.flatMap((a, k) => (kUnit < 0 || kUnit === k) ? a.map(x => ({ x, k })) : []);
const adaEv = h => evHari(h).length > 0;
const li = e => `<li style="--uc:${KU[e.k].w}"><i></i><span>${esc(e.x)}</span></li>`;
const namaHari = h => `${HARI[h.dt.getDay()]}, ${h.dt.getDate()} ${BULAN_P[h.dt.getMonth()]} ${h.dt.getFullYear()}`;

function kadHari(h, kini) {
  const ev = evHari(h);
  return `<button type="button" class="kc j-${h.j}${kini ? ' today' : ''}" data-hari="${h.d}" aria-label="${esc(namaHari(h))}: ${ev.length} aktiviti">
    <span class="dt"><b>${h.dt.getDate()}</b><span>${HARI[h.dt.getDay()]}<br>${BULAN_P[h.dt.getMonth()]}${kini ? ' · hari ini' : ''}</span></span>
    <span class="tg">${esc(JENIS[h.j])}${h.mg ? ' · M' + h.mg : ''}</span>
    <ul>${ev.slice(0, 3).map(li).join('')}</ul>${ev.length > 3 ? `<small>+${ev.length - 3} lagi</small>` : ''}</button>`;
}
function renderUp() {
  const t = hariIni(), mula = TK.length ? (t < TK[0].dt ? TK[0].dt : t) : t;
  const up = TK.filter(h => h.dt >= mula && (adaEv(h) || h.d === kunci(t))).slice(0, 12);
  $('#k-up').innerHTML = up.length ? up.map(h => kadHari(h, h.d === kunci(t))).join('') : '<p class="note">Tiada aktiviti akan datang dalam takwim.</p>';
}
function renderBulan() {
  const y = 2027, m = kBulan, first = new Date(y, m, 1), n = new Date(y, m + 1, 0).getDate(), today = kunci(hariIni());
  $('#k-bln').textContent = `${BULAN_P[m]} ${y}`;
  $('#k-prev').disabled = m === 0; $('#k-next').disabled = m === 11;
  let g = ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'].map(x => `<div class="hd" aria-hidden="true">${x}</div>`).join('');
  g += '<span></span>'.repeat((first.getDay() + 6) % 7);
  const hari = [];
  for (let d = 1; d <= n; d++) {
    const h = TKD[kunci(new Date(y, m, d))]; if (!h) { g += '<span></span>'; continue; }
    hari.push(h);
    const ev = evHari(h), us = [...new Set(ev.map(e => e.k))];
    g += `<button type="button" class="dc j-${h.j}${h.d === today ? ' today' : ''}" data-hari="${h.d}" aria-label="${esc(namaHari(h))}, ${esc(JENIS[h.j])}, ${ev.length} aktiviti">
      <span class="dn">${d}${h.mg && h.dt.getDay() === 1 ? `<em>M${h.mg}</em>` : ''}</span>
      <span class="ev">${esc(ev[0]?.x || (h.j.startsWith('c') ? JENIS[h.j] : ''))}</span>
      <span class="dots">${us.map(k => `<i style="--uc:${KU[k].w}"></i>`).join('')}</span></button>`;
  }
  $('#k-grid').innerHTML = g;
  const ag = hari.filter(adaEv);
  $('#k-agh').textContent = `Aktiviti ${BULAN_P[m]}${kUnit >= 0 ? ' · ' + KU[kUnit].n : ''} (${ag.length} hari)`;
  $('#k-ag').innerHTML = ag.length ? ag.map(h => `<button type="button" class="j-${h.j}" data-hari="${h.d}">
      <span class="d"><b>${h.dt.getDate()}</b><span>${HARI[h.dt.getDay()]}${h.mg ? ' · M' + h.mg : ''}</span></span>
      <ul>${evHari(h).map(li).join('')}</ul></button>`).join('') : '<div class="kos">Tiada aktiviti untuk tapisan ini.</div>';
}
function modalHari(d) {
  const h = TKD[d]; if (!h) return;
  const sec = h.u.map((a, k) => a.length ? `<h4 style="--uc:${KU[k].w}"><i></i>${esc(KU[k].n)}</h4><ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '').join('');
  bukaModal(`<div class="mb j-${h.j}" style="--c1:var(--jc);--c2:#0b0b0e;aspect-ratio:auto;min-height:190px"><h2>${esc(namaHari(h))}</h2></div>
    <div class="mc"><div class="meta"><span class="hl">${esc(JENIS[h.j])}</span>${h.mg ? `<span>Minggu ${h.mg}</span>` : ''}${h.l ? `<span class="bx">${esc(h.l)}</span>` : ''}</div>
    <div class="ku">${sec || '<p class="note">Tiada aktiviti direkodkan untuk hari ini.</p>'}
    ${h.t.length ? `<h4>Tindakan / catatan</h4><ul>${h.t.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div></div>`, namaHari(h));
}
function renderKalendar() {
  const st = statusSesi();
  $('#mati').innerHTML = `<b>${st.big}</b>${esc(st.pendek)}`;
  $('#k-sheet').href = TAKWIM_SHEET;
  if (typeof TAKWIM_KEMASKINI !== 'undefined') $('#k-lead').textContent += ` Data takwim dikemas kini ${TAKWIM_KEMASKINI}.`;
  const t = hariIni(); kBulan = t.getFullYear() === 2027 ? t.getMonth() : 0;
  $('#k-prev').innerHTML = I.l; $('#k-next').innerHTML = I.r;
  $('#k-prev').onclick = () => { kBulan = Math.max(0, kBulan - 1); renderBulan(); };
  $('#k-next').onclick = () => { kBulan = Math.min(11, kBulan + 1); renderBulan(); };
  $('#k-unit').innerHTML = `<button type="button" data-ku="-1" aria-pressed="true">Semua unit</button>` +
    KU.map((u, k) => `<button type="button" data-ku="${k}" aria-pressed="false" style="--uc:${u.w}"><i></i>${esc(u.n)}</button>`).join('');
  $('#k-unit').onclick = e => {
    const b = e.target.closest('[data-ku]'); if (!b) return;
    kUnit = +b.dataset.ku;
    $('#k-unit').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    renderBulan(); renderUp();
  };
  $('#k-leg').innerHTML = Object.entries(JENIS).map(([k, v]) => `<span class="j-${k}">${v}</span>`).join('');
  renderUp(); renderBulan();
}

/* ================= guru bertugas ================= */
const ADA_BT = typeof BERTUGAS !== 'undefined';
const BTI = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/><path d="M16.5 3.5v3M15 5h3" stroke-linecap="round"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>',
  food: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 3v7a2 2 0 0 0 4 0V3M8 10v11M17 21V3c-2 1.5-3 4-3 7v3h3"/></svg>',
  clip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4M8.5 12.5l2.3 2.3 4.7-4.7"/></svg>',
  cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10.5h1.5a2.5 2.5 0 0 1 0 5H17M8 2.8v3M12 2.8v3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  palm: '<svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="48" cy="14" r="7" fill="#f7c843" stroke="none"/><path d="M28 58c0-14 2-26 6-36"/><path d="M34 22c-6-6-16-6-22 0 7-1 13 0 18 4M34 22c2-8 10-12 18-10-6 2-10 6-12 11M34 22c8-2 16 2 18 10-5-4-11-5-16-4M34 22c-4 4-6 11-4 18 2-6 4-10 8-14"/><path d="M6 58h52"/></svg>',
};
const BT_PAGI = ['#e3262f', '#f7c843', '#3b82f6', '#14b8a6', '#ec4899', '#f97316'];
const BT_PETANG = ['#a78bfa', '#4ade80', '#fb7185', '#38bdf8'];
const BT_PEM = { 'GB': [1, 'Guru Besar'], 'PK 1': [2, 'PK Pentadbiran & Kurikulum'], 'PK HEM': [3, 'PK Hal Ehwal Murid'], 'PK KOKO': [4, 'PK Kokurikulum'], 'PK PETANG': [5, 'PK Petang'] };
const BT_IKON = [BTI.star, BTI.food, BTI.clip, BTI.cup];
/* tajuk ringkas setiap tugas; n = bilangan ahli kumpulan */
const btPeranan = (ses, k, n) => ses === 'pagi'
  ? ['Ketua mingguan', 'RMT & kesejahteraan', 'Kehadiran & disiplin'][k]
  : ['Ketua mingguan', n === 3 ? 'RMT & kantin' : 'Laporan RMT', 'Kehadiran & kebersihan', 'Laporan kantin'][k];
const btHurai = (ses, k, n) => {
  if (ses === 'petang' && k === 1) return n === 3 ? 'Laporan RMT · Laporan kantin' : 'Laporan RMT';
  if (ses === 'petang' && k === 3) return 'Laporan kantin';
  return (BERTUGAS.tugas[ses][k] || '').replace(/\s*\(.*?\)\s*/g, ' ').trim().split(/\s*\/\s*/).join(' · ');
};
const BTW = ADA_BT ? BERTUGAS.minggu.map(r => r[0]
  ? { no: r[0], a: tarikh(r[1]), b: tarikh(r[2]), pagi: { k: r[3][0], g: r[3][1], p: r[3][2], ahli: r[3][3] }, petang: { k: r[4][0], g: r[4][1], p: r[4][2], ahli: r[4][3] }, bm: r[5], nilai: r[6], hari: r[7] ?? 5, sabtu: r[8] ? tarikh(r[8]) : null, catat: r[9] || [] }
  : { no: 0, tm: r[4] || 0, a: r[1] ? tarikh(r[1]) : null, b: r[2] ? tarikh(r[2]) : null, cuti: r[3] }).filter(w => w.a) : [];
const BT_AKHIR = ADA_BT ? (BERTUGAS.minggu.find(r => !r[0] && !r[1]) || [])[3] : '';
const btOrang = x => typeof x === 'number' ? staf(x) : { nama: x, foto: '' };
const btAv = (o, cls = '') => o.foto ? `<img src="${o.foto}" alt="" loading="lazy" width="62" height="62"${cls}>` : `<span class="av"${cls}>${esc(o.nama[0])}</span>`;
const fmtP = d => `${d.getDate()} ${BULAN_P[d.getMonth()]}`;
const julat = w => `${HARI[1]} ${fmtP(w.a)} – ${HARI[5]} ${fmtP(w.b)} ${w.b.getFullYear()}`;
function btKini() {
  const t = hariIni();
  const i = BTW.findIndex(w => w.b >= t);
  return i < 0 ? BTW.length : i;   // BTW.length = tahun persekolahan sudah tamat
}
const btIni = btKini();
let btSel = Math.min(btIni, BTW.length - 1);
let btSaya = store.get('sk-bertugas', '');

function btSesi(w, ses) {
  const s = w[ses], n = s.ahli.length, warna = (ses === 'pagi' ? BT_PAGI : BT_PETANG)[(s.k - 1) % 6];
  const [pn, pj] = BT_PEM[s.p] || [0, s.p], po = pn ? staf(pn) : null;
  const ahli = s.ahli.map((x, k) => {
    const o = btOrang(x), r = btPeranan(ses, k, n);
    return `<li class="r${k + 1}${k === 0 ? ' k1' : ''}"><button type="button"${typeof x === 'number' ? ` data-staf="${x}"` : ''} aria-label="${esc(r)}: ${esc(o.nama)}">
      ${btAv(o)}<span><span class="rl">${BT_IKON[k]}${esc(r)}</span><b>${esc(o.nama)}</b><small>${esc(btHurai(ses, k, n))}</small></span></button></li>`;
  }).join('');
  return `<article class="bsc" style="--kc:${warna}" aria-label="Sesi ${ses}, kumpulan ${s.k}">
    <div class="bhd"><span class="ico">${ses === 'pagi' ? BTI.sun : BTI.moon}</span><span><small>SESI ${ses.toUpperCase()}</small><b>Kumpulan ${s.k}</b></span><em>Giliran ke-${s.g}</em></div>
    <ol class="bahli">${ahli}</ol>
    <div class="bft">${po ? `<button type="button" class="bpm" data-staf="${pn}"><img src="${po.foto}" alt="" loading="lazy"><span>Pemantau<b>${esc(pj)} · ${esc(po.nama)}</b></span></button>` : `<span>Pemantau: ${esc(s.p)}</span>`}
      ${ses === 'petang' ? `<span class="wk">${BTI.clock}Isn–Kha 12.00–5.20 · Jum 12.30–5.20 ptg</span>` : ''}</div>
  </article>`;
}
function btSeterusnya(i) { for (let j = i + 1; j < BTW.length; j++) if (BTW[j].no) return j; return -1; }
function renderBtMinggu() {
  const w = BTW[btSel], t = hariIni();
  let st, kls = '';
  if (btIni >= BTW.length) st = 'Tahun persekolahan 2027 telah tamat';
  else if (btSel === btIni) {
    const h = beza(t, w.a);
    st = h > 0 ? (h === 1 ? 'Minggu depan · bermula esok' : `Akan datang · bermula ${h} hari lagi`) : 'Minggu ini';
    kls = ' ini';
  } else st = btSel < btIni ? 'Minggu lepas' : `${Math.round(beza(t, w.a) / 7)} minggu lagi`;
  $('#bt-w').innerHTML = `<button type="button" class="ib" id="bt-p" aria-label="Minggu sebelum"${btSel === 0 ? ' disabled' : ''}>${I.l}</button>
    <div class="bwt"><span class="bst${kls}">${esc(st)}</span><b>${w.no ? `Minggu ${w.no}` : w.tm ? `Minggu ${w.tm} · Cuti` : 'Cuti sekolah'}</b><span>${esc(julat(w))}</span></div>
    <button type="button" class="ib" id="bt-n" aria-label="Minggu berikut"${btSel === BTW.length - 1 ? ' disabled' : ''}>${I.r}</button>
    ${btSel !== Math.min(btIni, BTW.length - 1) ? '<button type="button" class="bini" id="bt-i">Kembali ke minggu ini</button>' : ''}
    ${w.no ? `<div class="bchip"><span class="hs${w.hari < 5 ? ' kur' : ''}"><small>Hari sekolah</small><b>${w.hari} hari</b></span>
      <span class="${w.sabtu ? 'sp' : 'tsp'}"><small>Sabtu Program</small>${w.sabtu ? `Sabtu, ${fmtP(w.sabtu)}` : 'Tiada'}</span>
      ${w.nilai ? `<span class="nl"><small>Nilai bulan ini</small><b>${esc(w.nilai)}</b></span>` : ''}
      ${w.bm ? `<span><small>MBMMBI</small>${w.bm === 'BM' ? 'Bahasa Melayu' : 'Bahasa Inggeris'}</span>` : ''}<span><small>PPDa</small>5 minit anti dadah</span></div>
      ${w.catat.length ? `<div class="bcat"><b>Cuti dalam minggu ini</b><ul>${w.catat.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}` : ''}`;
  if (w.no) $('#bt-s').innerHTML = btSesi(w, 'pagi') + btSesi(w, 'petang');
  else {
    const j = btSeterusnya(btSel), n = BTW[j];
    $('#bt-s').innerHTML = `<div class="bcuti">${BTI.palm}<div><b>${esc(w.cuti.replace(/\s*\(.*$/, ''))}</b>
      <p>${esc((w.cuti.match(/\((.*)\)/) || [, ''])[1])} · Tiada giliran bertugas minggu ini.</p>
      ${n ? `<p>Giliran seterusnya: <b style="font:inherit;display:inline;color:#fff;font-weight:800">Minggu ${n.no}</b> (${fmtP(n.a)}) · Kumpulan ${n.pagi.k} pagi, Kumpulan ${n.petang.k} petang.</p>
      <button type="button" data-btw="${j}">Lihat minggu ${n.no}</button>` : ''}</div></div>`;
  }
  $('#bt-p').onclick = () => btPilih(btSel - 1);
  $('#bt-n').onclick = () => btPilih(btSel + 1);
  if ($('#bt-i')) $('#bt-i').onclick = () => btPilih(Math.min(btIni, BTW.length - 1));
  $('#bt-yr').querySelectorAll('.by').forEach((b, k) => b.setAttribute('aria-pressed', k === btSel));
}
function btPilih(i, skrol) {
  if (i < 0 || i >= BTW.length) return;
  btSel = i; renderBtMinggu();
  if (skrol) $('#bt-w').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
}
/* semua giliran seorang guru: [{i, ses, k(peranan)}] */
function btGiliran(id) {
  const out = [];
  BTW.forEach((w, i) => { if (w.no) ['pagi', 'petang'].forEach(ses => { const k = w[ses].ahli.findIndex(x => String(x) === id); if (k >= 0) out.push({ i, ses, k, n: w[ses].ahli.length }); }); });
  return out;
}
function renderBtSaya() {
  const gr = btSaya ? btGiliran(btSaya) : [];
  const set = new Set(gr.map(g => g.i));
  $('#bt-yr').querySelectorAll('.by').forEach((b, k) => {
    b.classList.toggle('saya', set.has(k));
    const s = b.querySelector('.sy'); if (s) s.remove();
    if (set.has(k)) b.insertAdjacentHTML('beforeend', `<span class="sy">${BTI.star}</span>`);
  });
  if (!gr.length) { $('#bt-gr').innerHTML = ''; return; }
  const o = btOrang(isNaN(btSaya) ? btSaya : +btSaya), g0 = gr[0], w0 = BTW[g0.i];
  const nx = gr.find(g => g.i >= btIni);
  const ketua = gr.filter(g => g.k === 0).length, jh = gr.reduce((t, g) => t + BTW[g.i].hari, 0), js = gr.filter(g => BTW[g.i].sabtu).length;
  $('#bt-gr').innerHTML = `<div class="bgr">${btAv(o)}<div><h4>${esc(o.nama)}</h4>
    <p>Sesi ${g0.ses} · Kumpulan ${w0[g0.ses].k} · ${gr.length} minggu bertugas pada 2027: ${jh} hari sekolah + ${js} Sabtu Program (${ketua} kali sebagai ketua mingguan)</p>
    ${nx ? `<span class="nx">Giliran seterusnya: <b>Minggu ${BTW[nx.i].no}</b> ${esc(fmtP(BTW[nx.i].a))} – ${esc(fmtP(BTW[nx.i].b))} · ${esc(btPeranan(nx.ses, nx.k, nx.n))}${nx.i === btIni ? ' · <b>minggu ini</b>' : ` · ${beza(hariIni(), BTW[nx.i].a)} hari lagi`}</span>` : '<span class="nx">Semua giliran 2027 telah selesai. Terima kasih!</span>'}</div>
    <div class="bgl">${gr.map(g => `<button type="button" class="r${g.k + 1}${g.i < btIni ? ' lalu' : ''}" data-btw="${g.i}" data-skrol><b>M${BTW[g.i].no}</b>${esc(fmtP(BTW[g.i].a))}<span>${esc(btPeranan(g.ses, g.k, g.n))}</span></button>`).join('')}</div></div>`;
}
function renderBertugas() {
  if (!ADA_BT || !BTW.length) { $('#bertugas').hidden = true; return; }
  $('#bt-sheet').href = BERTUGAS_SHEET;
  $('#bt-lead').textContent += ` Data dikemas kini ${BERTUGAS_KEMASKINI}.`;
  $('#bt-yr').innerHTML = BTW.map((w, i) => w.no
    ? `<button type="button" class="by${w.hari < 5 ? ' sep' : ''}${i < btIni ? ' lalu' : ''}${i === btIni ? ' ini' : ''}" data-btw="${i}" aria-label="Minggu ${w.no}, ${fmtP(w.a)}${w.hari < 5 ? `, ${w.hari} hari sekolah` : ''}: kumpulan ${w.pagi.k} pagi, kumpulan ${w.petang.k} petang">
        <b>M${w.no}</b><span>${fmt(w.a)}</span><i style="--c:${BT_PAGI[w.pagi.k - 1]}">Pg ${w.pagi.k}</i><i style="--c:${BT_PETANG[w.petang.k - 1]}">Pt ${w.petang.k}</i></button>`
    : `<button type="button" class="by cuti${i < btIni ? ' lalu' : ''}${i === btIni ? ' ini' : ''}" data-btw="${i}" aria-label="Cuti sekolah, ${fmtP(w.a)}"><b>${w.tm ? `M${w.tm}` : 'Cuti'}</b><span>${fmt(w.a)}</span><i>Tiada</i></button>`).join('')
    + (BT_AKHIR ? `<div class="by cuti" style="grid-column:span 2;cursor:default"><b>Cuti akhir</b><span>${esc((BT_AKHIR.match(/\((.*)\)/) || [, ''])[1])}</span></div>` : '');
  $('#bt-leg').innerHTML = BT_PAGI.map((c, k) => `<span style="--c:${c}">Pg ${k + 1}</span>`).join('') + BT_PETANG.map((c, k) => `<span style="--c:${c}">Pt ${k + 1}</span>`).join('')
    + '<span style="--c:#0ea5b7">Cuti (tiada giliran)</span><span style="--c:#f97316">Garis jingga: minggu ada hari cuti</span><span style="--c:transparent">Pg = sesi pagi · Pt = sesi petang · nombor = kumpulan</span>';
  // senarai nama: ikut kumpulan, sesi pagi dulu
  const kump = { pagi: {}, petang: {} };
  BTW.forEach(w => { if (w.no) ['pagi', 'petang'].forEach(s => { kump[s][w[s].k] ??= w[s].ahli; }); });
  $('#bt-g').innerHTML = '<option value="">Pilih nama guru…</option>' + ['pagi', 'petang'].map(s => `<optgroup label="Sesi ${s}">${Object.keys(kump[s]).sort((a, b) => a - b).flatMap(k =>
    [...kump[s][k]].sort((a, b) => btOrang(a).nama.localeCompare(btOrang(b).nama)).map(x => `<option value="${esc(x)}">${esc(btOrang(x).nama)} · K${k}</option>`)).join('')}</optgroup>`).join('');
  if (btSaya && !btGiliran(btSaya).length) btSaya = '';
  $('#bt-g').value = btSaya;
  $('#bt-g').onchange = e => { btSaya = e.target.value; store.set('sk-bertugas', btSaya); renderBtSaya(); };
  const kl = e => { const b = e.target.closest('[data-btw]'); if (b) btPilih(+b.dataset.btw, b.hasAttribute('data-skrol') || b.closest('#bt-yr')); };
  $('#bt-yr').onclick = kl; $('#bt-gr').onclick = kl; $('#bt-s').onclick = kl;
  const tg = BERTUGAS.tugas, nota = BERTUGAS.nota;
  $('#bt-nota').innerHTML = `<div><h4>Tugas setiap ahli</h4><ul>
      <li><b>Ketua mingguan (Tugas 1):</b> ${esc(tg.pagi[0].split(/\s*\/\s*/).join(', '))}. Menyelaras kumpulan.</li>
      <li><b>Pagi Tugas 2:</b> ${esc(tg.pagi[1].split(/\s*\/\s*/).join(', '))}</li><li><b>Pagi Tugas 3:</b> ${esc(tg.pagi[2].split(/\s*\/\s*/).join(', '))}</li>
      <li><b>Petang Tugas 2:</b> ${esc(tg.petang[1])}</li><li><b>Petang Tugas 3:</b> ${esc(tg.petang[2].split(/\s*\/\s*/).join(', '))}</li>
      <li><b>Petang Tugas 4:</b> ${esc(tg.petang[3] || '')}</li></ul></div>
    <div><h4>Peraturan</h4><ul>${nota.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>`;
  renderBtMinggu(); renderBtSaya();
}

/* ================= hero karusel ================= */
const HERO = [
  { tag: 'SIRI SeKATA · EDISI 2027', h: 'SeKATA-Qu', bg: 'url(assets/warga2027.jpg)',
    meta: ['Portal sehenti', '2027', 'C.E.K.A.P', `${STAT.guru} guru · ${STAT.akp} AKP`],
    p: 'Sekolah Kebangsaan Kem Kabota melangkah gagah berteraskan moto SeKATA C.E.K.A.P: Pandang ke Hadapan, Cipta Kejayaan — membina generasi berilmu, berdisiplin dan berakhlak mulia.',
    b1: ['Teroka', '#top'], b2: ['Kenali SeKATA', '#kenali'] },
  ...UNIT.map(u => ({ tag: 'UNIT · SeKATA 2027', h: u.nama, unit: u,
    bg: `radial-gradient(circle at 78% 40%, ${u.warna[0]}cc, transparent 55%), linear-gradient(120deg, #0b0b0e 30%, ${u.warna[1]})`,
    pp: staf(u.ketua).foto, meta: [`${ITEMS.filter(i => i.uid === u.id).length} folder`, `${u.baris.length} kategori`, PENDEK[u.id], `Peneraju: ${staf(u.ketua).nama}`],
    p: u.intro, b1: ['Buka unit', '#' + u.id], b2: ['Peneraju', 'staf:' + u.ketua] })),
  { tag: 'KALENDAR AKADEMIK', h: 'Kalendar 2027', bg: 'radial-gradient(circle at 75% 45%, #f7c84399, transparent 55%), linear-gradient(120deg,#0b0b0e 30%,#3a2b04)',
    meta: ['203 hari', '2 penggal', 'Kumpulan B', 'Sabah'], p: 'Persekolahan bermula Isnin, 4 Januari 2027 dan berakhir Jumaat, 3 Disember 2027. Lihat takwim terkini sekolah di sini.',
    b1: ['Lihat kalendar', '#kalendar'], b2: ['Takwim sekolah', 'item:' + (ITEMS.find(i => i.t === 'Takwim Sekolah') || {}).id] },
];
let hi = 0, htimer = null, hpause = false;
function heroBtn([label, to], primer) {
  const ic = primer ? I.play : I.info, cls = primer ? 'bt w' : 'bt g';
  if (to.startsWith('staf:')) return `<button type="button" class="${cls}" data-staf="${to.slice(5)}">${ic}${esc(label)}</button>`;
  if (to.startsWith('item:')) return `<button type="button" class="${cls}" data-info="${to.slice(5)}">${ic}${esc(label)}</button>`;
  return `<a class="${cls}" href="${to}">${ic}${esc(label)}</a>`;
}
function hero(i) {
  hi = (i + HERO.length) % HERO.length;
  const h = HERO[hi], pp = $('#h-pp');
  $('#h-bg').style.backgroundImage = h.bg;
  if (h.pp) { pp.src = h.pp; pp.hidden = false; } else pp.hidden = true;
  $('#h-tx').innerHTML = `<span class="tag"><img src="assets/logo.png" alt=""> <em>${esc(h.tag.split(' ')[0])}</em> ${esc(h.tag.split(' ').slice(1).join(' '))}</span>
    <h1>${sk(h.h)}</h1>
    <div class="meta">${h.meta.map((m, k) => `<span class="${k === 0 ? 'hl' : k === 2 ? 'bx' : ''}">${esc(m)}</span>`).join('')}</div>
    <p>${esc(h.p)}</p><div class="btns">${heroBtn(h.b1, 1)}${heroBtn(h.b2, 0)}</div>`;
  [...$('#dots').children].forEach((d, k) => d.setAttribute('aria-current', k === hi));
}
function heroAuto() {
  clearInterval(htimer);
  if (!RM) htimer = setInterval(() => { if (!hpause && !document.hidden) hero(hi + 1); }, 9000);
}

/* ================= modal ================= */
const M = $('#modal');
function bukaModal(html, label) {
  M.innerHTML = `<button type="button" class="mx" data-tutup aria-label="Tutup">${I.x}</button>` + html;
  M.setAttribute('aria-label', label);
  if (!M.open) M.showModal();
  M.scrollTop = 0;
  initArr();
}
M.addEventListener('close', () => M.classList.remove('lebar'));
M.addEventListener('click', e => {
  const im = e.target.closest('[data-zum]'); if (!im) return;
  const cv = im.parentElement, r = im.getBoundingClientRect();
  const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
  cv.classList.toggle('z');
  if (cv.classList.contains('z')) { cv.scrollLeft = fx * cv.scrollWidth - cv.clientWidth / 2; cv.scrollTop = fy * cv.scrollHeight - cv.clientHeight / 2; }
});

function modalItem(id) {
  const it = BY[id]; if (!it) return;
  const s = it.p ? staf(it.p) : null, on = fav.includes(id);
  const lain = ITEMS.filter(i => i.baris === it.baris && i.uid === it.uid && i.id !== id);
  bukaModal(`<div class="mb" style="--c1:${it.c1};--c2:${it.c2}">${s ? `<img class="po" src="${s.foto}" alt="">` : ''}<h2>${sk(it.t)}</h2></div>
  <div class="mc">
    <div class="btns"><a class="bt w" href="${esc(it.url)}" target="_blank" rel="noopener" data-open="${id}">${I.play}Buka folder Drive</a>
      <button type="button" class="ib o" data-fav="${id}" aria-pressed="${on}" aria-label="${on ? 'Buang daripada' : 'Tambah ke'} Senarai Saya">${on ? I.tick : I.plus}</button>
      <button type="button" class="ib o" data-salin="${esc(it.url)}" aria-label="Salin pautan folder">${I.link}</button></div>
    <div class="mg"><div>
      <div class="meta"><span class="hl">Google Drive</span><span>2027</span><span class="bx">${esc(it.us)}</span></div>
      <p>Folder ${esc(it.full || it.t)} bagi kategori ${esc(it.baris)}, Unit ${esc(it.unit)}. Folder dibuka dalam tab baharu; anda mungkin perlu log masuk dengan akaun DELIMa (moe-dl) sekolah.</p></div>
      <div class="sm"><p><b>Unit:</b> ${esc(it.unit)}</p><p><b>Kategori:</b> ${esc(it.baris)}</p>
      ${s ? `<b>Peneraju</b><button type="button" class="pj" data-staf="${s.n}"><img src="${s.foto}" alt=""><span><b>${esc(s.nama)}</b><span>${esc(s.jawatan)}</span></span></button>` : ''}</div></div>
    ${lain.length ? `<h3>Lagi dalam ${esc(it.baris)}</h3><div class="lg">${lain.map(kad).join('')}</div>` : ''}
  </div>`, it.t);
}
function modalStaf(n) {
  const s = staf(+n); if (!s) return;
  const pimpin = ITEMS.filter(i => i.p === s.n), unit = UNIT.filter(u => u.ketua === s.n), tugas = TUGAS[s.n] || [];
  bukaModal(`<div class="sp"><img src="${s.foto}" alt="${esc(s.nama)}"><div>
    <span class="tag"><img src="assets/logo.png" alt=""> <em>WARGA</em> ${esc(s.sidang.toUpperCase())}</span>
    <h2>${esc(s.nama)}</h2><p style="font-size:18px;margin:0 0 6px">${esc(s.jawatan)}</p>
    ${unit.length ? `<p class="note">Peneraju unit: ${unit.map(u => esc(u.nama)).join(', ')}</p>` : ''}</div></div>
    <div class="mc">${tugas.length ? `<h3 style="margin-top:0">Tugas 2027</h3><ul class="tgs">${tugas.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      ${pimpin.length ? `<h3>Folder diterajui</h3><div class="lg">${pimpin.map(kad).join('')}</div>` : ''}
      <p class="note">Sumber: SeKATA AgihTugas dan Carta Organisasi 2027.</p></div>`, s.nama);
}

/* ================= carian ================= */
const CR = $('#cari'), Q = $('#q');
const KATA = ['Panitia', 'Kelab', 'Tahun', 'Carta', 'Jawatankuasa', 'Sumatif', 'Disiplin', 'PIBG'];
function bukaCari(q = '') {
  CR.classList.add('on'); document.body.style.overflow = 'hidden';
  Q.value = q; cari(); Q.focus();
}
function tutupCari() { CR.classList.remove('on'); document.body.style.overflow = ''; $('#b-cari').focus(); }
function cari() {
  const q = norm(Q.value.trim());
  if (!q) { $('#cr').innerHTML = '<p class="ckos">Cuba cari nama folder, panitia, kelab, tahun atau nama guru.</p>'; return; }
  const w = q.split(/\s+/);
  const ok = s => w.every(x => s.includes(x));
  const it = ITEMS.filter(i => ok(norm(`${i.t} ${i.full} ${i.unit} ${i.us} ${i.baris} ${i.p ? staf(i.p).nama : ''}`)));
  const st = STAF.filter(s => ok(norm(`${s.nama} ${s.jawatan} ${s.sidang} ${(TUGAS[s.n] || []).join(' ')}`)));
  const ca = CARTA.filter(c => ok(norm(`carta organisasi ${c[1]} ${c[2]}`)));
  const bk = ADA_BUKU ? BUKU.hal.map((h, i) => [i + 1, h[0]]).filter((h, i) => ok(norm(BUKU.hal[i][0] + ' ' + BUKU.hal[i][1]))) : [];
  const tk = TK.filter(h => ok(norm(`${h.u.flat().join(' ')} ${h.t.join(' ')} ${h.l} ${BULAN_P[h.dt.getMonth()]}`))).slice(0, 24);
  $('#cr').innerHTML = (it.length || st.length || tk.length || ca.length || bk.length)
    ? `${it.length ? `<h3 style="font:700 18px 'Plus Jakarta Sans';margin:6px 0 0">${it.length} folder</h3><div class="cres">${it.map(kad).join('')}</div>` : ''}
       ${st.length ? `<h3 style="font:700 18px 'Plus Jakarta Sans';margin:34px 0 0">${st.length} warga</h3><div class="cres">${st.map(kadStaf).join('')}</div>` : ''}
       ${ca.length ? `<h3 style="font:700 18px 'Plus Jakarta Sans';margin:34px 0 0">${ca.length} carta</h3><div class="cres ccr">${ca.map(kadCarta).join('')}</div>` : ''}
       ${bk.length ? `<h3 style="font:700 18px 'Plus Jakarta Sans';margin:34px 0 0">${bk.length} halaman dalam Buku Pengurusan</h3><div class="bkr">${bk.slice(0, 18).map(([n, t]) => `<a href="buku.html#m=${n}"><img src="${halK(n)}" alt="" loading="lazy"><span><small>m/s ${n}</small>${esc(t)}</span></a>`).join('')}${bk.length > 18 ? `<a class="lagi" href="buku.html#m=${bk[18][0]}">+${bk.length - 18} lagi dalam buku</a>` : ''}</div>` : ''}
       ${tk.length ? `<h3 style="font:700 18px 'Plus Jakarta Sans';margin:34px 0 0">${tk.length} tarikh dalam takwim</h3><div class="kup" style="flex-wrap:wrap">${tk.map(h => kadHari(h, false)).join('')}</div>` : ''}`
    : `<p class="ckos">Tiada padanan untuk “${esc(Q.value)}”.</p>`;
}

/* ================= dashboard guru ================= */
function renderDashboard() {
  const url = typeof DASHBOARD_URL === 'string' ? DASHBOARD_URL.trim() : '';
  const ada = /^https:\/\/script\.google\.com\/.+\/exec$/.test(url);
  $('#dashboard').hidden = $('#nav-dg').hidden = !ada;
  if (!ada) return;
  $('#dg-b').href = url;
  $('#dg-g').innerHTML = STAF.filter(s => s.sidang !== 'AKP').map(s => `<a href="${esc(url)}?g=${s.n}" target="_blank" rel="noopener"><img src="${s.foto}" alt="" loading="lazy">${esc(s.nama)}</a>`).join('');
}

/* ================= profil ================= */
const PROF = [
  { id: 'guru', av: 'G', nama: 'Guru & staf', d: 'Folder Drive unit dahulu', w: '#e3262f' },
  { id: 'ibubapa', av: 'IB', nama: 'Ibu bapa', d: 'Kalendar, pendaftaran, hubungi', w: '#2563eb' },
  { id: 'murid', av: 'M', nama: 'Murid', d: 'Kalendar, kelab, sukan', w: '#ea7a12' },
  { id: 'pelawat', av: 'P', nama: 'Pelawat', d: 'Kenali SeKATA', w: '#0ea5b7' },
];
const SUSUN = {
  guru: ['terkini', 'senarai', 'dashboard', 'top', 'pantas', 'bertugas', 'pentadbiran', 'kurikulum', 'hem', 'kokurikulum', 'warga', 'carta', 'buku', 'kenali', 'kalendar'],
  ibubapa: ['terkini', 'senarai', 'kalendar', 'pantas', 'hem', 'kenali', 'buku', 'warga', 'bertugas', 'carta', 'kokurikulum', 'kurikulum', 'top', 'pentadbiran', 'dashboard'],
  murid: ['terkini', 'senarai', 'kalendar', 'kokurikulum', 'pantas', 'kenali', 'warga', 'bertugas', 'carta', 'buku', 'hem', 'kurikulum', 'top', 'pentadbiran', 'dashboard'],
  pelawat: ['terkini', 'senarai', 'kenali', 'pantas', 'kalendar', 'warga', 'carta', 'buku', 'kokurikulum', 'hem', 'kurikulum', 'bertugas', 'top', 'pentadbiran', 'dashboard'],
};
function pakaiProfil(id) {
  const p = PROF.find(x => x.id === id) || PROF[0];
  const av = $('#me-av'); av.textContent = p.av; av.style.background = p.w;
  $('#b-me').setAttribute('aria-label', `Profil: ${p.nama}. Tukar profil`);
  SUSUN[p.id].forEach((s, k) => { const el = document.getElementById(s); if (el) el.style.order = k; });
}
function tunjukProfil() {
  $('#profs').innerHTML = PROF.map(p => `<button type="button" class="prof" data-prof="${p.id}"><span class="av" style="background:${p.w}">${p.av}</span>${esc(p.nama)}<small>${esc(p.d)}</small></button>`).join('');
  $('#profil').classList.add('on'); document.body.style.overflow = 'hidden';
  $('#profs button').focus();
}
function pilihProfil(id) {
  store.set('sk-profil', id); pakaiProfil(id);
  $('#profil').classList.remove('on'); document.body.style.overflow = '';
  scrollTo({ top: 0 });
}

/* ================= interaksi ================= */
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2200); }
function semuaFav(id) {
  const on = fav.includes(id);
  fav = on ? fav.filter(x => x !== id) : [id, ...fav];
  store.set('sk-fav', fav);
  document.querySelectorAll(`[data-fav="${id}"]`).forEach(b => {
    b.setAttribute('aria-pressed', !on); b.innerHTML = !on ? I.tick : I.plus;
    b.setAttribute('aria-label', `${!on ? 'Buang' : 'Tambah'} ${BY[id].t} ${!on ? 'daripada' : 'ke'} Senarai Saya`);
  });
  renderPeribadi();
  toast(on ? 'Dibuang daripada Senarai Saya' : 'Ditambah ke Senarai Saya');
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-open],[data-fav],[data-info],[data-staf],[data-salin],[data-tutup],[data-prof],[data-hari],[data-carta]');
  if (!el) { if (e.target === M) M.close(); return; }
  const d = el.dataset;
  if (d.open) { baru = [d.open, ...baru.filter(x => x !== d.open)].slice(0, 12); store.set('sk-baru', baru); setTimeout(renderPeribadi, 400); return; }
  if (d.fav) return semuaFav(d.fav);
  if (d.info) { if (CR.classList.contains('on')) tutupCari(); return modalItem(d.info); }
  if (d.staf) { if (CR.classList.contains('on')) tutupCari(); return modalStaf(d.staf); }
  if (d.carta) { if (CR.classList.contains('on')) tutupCari(); return modalCarta(d.carta); }
  if (d.hari) { if (CR.classList.contains('on')) tutupCari(); return modalHari(d.hari); }
  if (d.salin) { navigator.clipboard?.writeText(d.salin).then(() => toast('Pautan disalin'), () => toast('Tidak dapat menyalin')); return; }
  if ('tutup' in d) return M.close();
  if (d.prof) return pilihProfil(d.prof);
});
$('#b-cari').onclick = () => bukaCari();
$('#c-x').onclick = tutupCari;
$('#b-me').onclick = tunjukProfil;
$('#lewat').onclick = () => pilihProfil(store.get('sk-profil', 'guru'));
Q.addEventListener('input', cari);
$('#chips').innerHTML = KATA.map(k => `<button type="button" data-kata="${k}">${k}</button>`).join('');
$('#chips').onclick = e => { const b = e.target.closest('[data-kata]'); if (b) { Q.value = b.dataset.kata; cari(); Q.focus(); } };
document.addEventListener('keydown', e => {
  const taip = /INPUT|TEXTAREA/.test(document.activeElement?.tagName);
  if (e.key === '/' && !taip && !M.open) { e.preventDefault(); bukaCari(); }
  if (e.key === 'Escape' && CR.classList.contains('on')) tutupCari();
  if (e.key === 'Escape' && $('#profil').classList.contains('on')) pilihProfil(store.get('sk-profil', 'guru'));
});

/* anak panah baris */
function initArr() {
  document.querySelectorAll('.row').forEach(r => {
    if (r.dataset.ok) return; r.dataset.ok = 1;
    const t = r.querySelector('.trk'), l = r.querySelector('.arr.l'), rr = r.querySelector('.arr.r');
    const kemas = () => { l.hidden = t.scrollLeft < 8; rr.hidden = t.scrollLeft + t.clientWidth >= t.scrollWidth - 8; };
    l.onclick = () => t.scrollBy({ left: -t.clientWidth * .85, behavior: RM ? 'auto' : 'smooth' });
    rr.onclick = () => t.scrollBy({ left: t.clientWidth * .85, behavior: RM ? 'auto' : 'smooth' });
    t.addEventListener('scroll', kemas, { passive: true }); kemas();
  });
}

/* header & menu aktif */
const HD = $('#hd');
addEventListener('scroll', () => HD.classList.toggle('solid', scrollY > 40), { passive: true });
const navObs = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  document.querySelectorAll('nav.menu a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });

/* ================= mula ================= */
renderTop(); renderPantas(); renderUnits(); renderWarga(); renderCarta(); renderBuku(); renderKenali(); renderBertugas(); renderDashboard(); renderKalendar(); renderPeribadi();
$('#dots').innerHTML = HERO.map((h, k) => `<button type="button" aria-label="Sorotan ${k + 1}: ${esc(h.h)}"></button>`).join('');
$('#dots').onclick = e => { const b = e.target.closest('button'); if (b) { hero([...$('#dots').children].indexOf(b)); heroAuto(); } };
const HR = $('#utama');
HR.addEventListener('mouseenter', () => hpause = true); HR.addEventListener('mouseleave', () => hpause = false);
HR.addEventListener('focusin', () => hpause = true); HR.addEventListener('focusout', () => hpause = false);
hero(0); heroAuto(); initArr();
['utama', 'pentadbiran', 'kurikulum', 'hem', 'kokurikulum', 'warga', 'carta', 'buku', 'dashboard', 'bertugas', 'kalendar', 'senarai'].forEach(id => { const el = document.getElementById(id); if (el) navObs.observe(el); });
pakaiProfil(store.get('sk-profil', 'guru'));

const intro = $('#intro');
const lepasIntro = () => { intro.classList.add('out'); setTimeout(() => intro.remove(), 500); if (!store.get('sk-profil', null)) tunjukProfil(); };
if (RM || sessionStorage.getItem('sk-intro')) { intro.remove(); if (!store.get('sk-profil', null)) tunjukProfil(); }
else { sessionStorage.setItem('sk-intro', 1); intro.onclick = lepasIntro; setTimeout(lepasIntro, 1800); }
}
