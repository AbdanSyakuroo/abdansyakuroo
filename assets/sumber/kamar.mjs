// Rak dan radio di kamar Kuro: bahasa, bulan tersibuk, proyek utama, dan jam ngoding.
import { Kisi, bungkus, campur, lebarTeks } from './piksel.mjs';
import { namaBulan } from './kota.mjs';
import { dinding, tepiKayu } from './ruang.mjs';
import { GAYA_KUCING, dialogKucing, tinggiKucing } from './dialog.mjs';

const BUKU = {
  PHP: ['#7c83c9', '#ffffff'],
  TypeScript: ['#3178c6', '#ffffff'],
  JavaScript: ['#f0cf3a', '#2b2410'],
  HTML: ['#e2623b', '#ffffff'],
  CSS: ['#6a45b0', '#ffffff'],
  Blade: ['#c93a3a', '#ffffff'],
  Python: ['#3d8a5f', '#ffffff'],
  Shell: ['#8fd05f', '#17300f'],
};
const CADANGAN = [
  ['#2f9c95', '#ffffff'],
  ['#b8557f', '#ffffff'],
  ['#d98a3a', '#2b1a08'],
];
const papanRak = (k, x, y, w, tinggi) =>
  k
    .kotak(x, y, w, 2, '#a86a6a')
    .kotak(x, y + 2, w, tinggi, '#6d414f')
    .kotak(x, y + 2 + tinggi, w, 2, '#4c2b3b')
    .kotak(x + 6, y + 4 + tinggi, 4, 4, '#33203a')
    .kotak(x + w - 10, y + 4 + tinggi, 4, 4, '#33203a');

function rakBahasa(k, x, y, w, bahasa) {
  const dasar = y + 88,
    jarak = 1;
  k.teks('Bahasa', x, y, '#ff9db0').teks('per jumlah repo', x + lebarTeks('Bahasa') + 6, y, '#b9b5e0');
  papanRak(k, x, dasar, w, 10);
  const ruang = w - 6 - jarak * bahasa.length,
    minimum = 11,
    jumlah = bahasa.reduce((s, b) => s + b.repo, 0);
  const sisa = Math.max(0, ruang - minimum * bahasa.length);
  let bx = x + 3;
  bahasa.forEach((b, i) => {
    const t = minimum + Math.floor((sisa * b.repo) / jumlah),
      [c, huruf] = BUKU[b.nama] ?? CADANGAN[i % CADANGAN.length];
    const h = Math.max(lebarTeks(b.nama) + 17, 52) - ((i * 5) % 7) + 3,
      by = dasar - h;
    k.kotak(bx, by, t, h, c)
      .kotak(bx, by, 1, h, campur(c, '#ffffff', 0.4))
      .kotak(bx + t - 1, by, 1, h, campur(c, '#000000', 0.35))
      .kotak(bx, by, t, 1, campur(c, '#ffffff', 0.4));
    k.kotak(bx + 1, by + 3, t - 2, 1, huruf, 0.55).kotak(bx + 1, dasar - 5, t - 2, 1, huruf, 0.55);
    k.teksTegak(b.nama, bx + Math.floor((t - 7) / 2), by + 6, huruf);
    k.teksTengah(String(b.repo), bx + t / 2, dasar + 3, '#ffe19a');
    bx += t + jarak;
  });
}

function rakBenda(k, x, y, w, data) {
  const dasar = y + 42,
    lebar = w / 3;
  papanRak(k, x, dasar, w, 20);
  const pusat = [0, 1, 2].map((i) => Math.round(x + lebar * (i + 0.5)));
  const label = (i, a, b) => k.teksTengah(a, pusat[i], dasar + 3, '#e8d2d2').teksTengah(b, pusat[i], dasar + 12, '#ffe19a');

  // disket
  const [dx, dy] = [pusat[0] - 16, dasar - 33];
  k.papan(dx, dy, 32, 33, '#2f62b8')
    .kotak(dx, dy + 1, 1, 31, '#6ea0f0')
    .kotak(dx + 8, dy, 17, 10, '#c5cce4')
    .kotak(dx + 18, dy + 2, 4, 6, '#2f62b8')
    .kotak(dx + 4, dy + 13, 24, 18, '#fff7e6')
    .kotak(dx + 4, dy + 13, 24, 1, '#e2574c');
  k.teksTengah(String(data.repo), dx + 16, dy + (data.repo > 99 ? 19 : 16), '#1d2f5c', data.repo > 99 ? 1 : 2);
  label(0, 'repo', 'publik');

  // kalender sobek
  const [kx, ky] = [pusat[1] - 26, dasar - 41],
    [bln, thn] = namaBulan(data.tersibuk.bulan, true).split(' ');
  k.kotak(kx + 1, ky + 2, 52, 39, '#8a7f9c')
    .papan(kx, ky, 52, 39, '#fff7e6')
    .kotak(kx, ky + 1, 52, 11, '#e2574c')
    .kotak(kx + 1, ky, 50, 1, '#e2574c');
  for (const c of [10, 40]) k.kotak(kx + c, ky - 2, 2, 5, '#cfcbea');
  k.teksTengah(`${bln} ${thn}`, kx + 26, ky + 3, '#ffffff')
    .teksTengah(String(data.tersibuk.n), kx + 26, ky + 14, '#2a2140', 2)
    .teksTengah('commit', kx + 26, ky + 30, '#8a3a4a');
  label(1, 'bulan', 'tersibuk');

  // piala
  const px = pusat[2],
    py = dasar - 34,
    e = '#ffcf6b',
    t = '#c98a2c',
    s = '#fff0b8';
  k.kotak(px - 16, py + 3, 6, 2, e)
    .kotak(px - 16, py + 3, 2, 9, e)
    .kotak(px - 15, py + 11, 6, 2, t)
    .kotak(px + 11, py + 3, 6, 2, e)
    .kotak(px + 15, py + 3, 2, 9, t)
    .kotak(px + 10, py + 11, 6, 2, t);
  k.bidang(
    [
      [px - 11, py],
      [px + 12, py],
      [px + 11, py + 12],
      [px + 6, py + 19],
      [px - 5, py + 19],
      [px - 10, py + 12],
    ],
    e,
  )
    .kotak(px - 11, py, 23, 2, s)
    .kotak(px - 9, py + 3, 2, 8, s);
  k.bidang(
    [
      [px + 8, py + 2],
      [px + 12, py + 2],
      [px + 11, py + 12],
      [px + 6, py + 19],
      [px + 4, py + 19],
    ],
    t,
  );
  k.kotak(px - 2, py + 19, 5, 5, t)
    .kotak(px - 7, py + 24, 15, 3, e)
    .kotak(px - 10, py + 27, 21, 7, '#4c2b3b')
    .kotak(px - 10, py + 27, 21, 1, '#8d5560');
  k.teksTengah(String(data.utama.n), px + 0.5, py + 6, '#5b3510');
  let nama = data.utama.nama;
  while (lebarTeks(nama) > lebar) nama = nama.slice(0, -1);
  label(2, 'commit', nama);
}

function radio(k, x, y, w, data) {
  const h = 78,
    dasar = y + h,
    terang = '#ff8f7a',
    bodi = '#d9503f',
    gelap = '#9c3236';
  // pegangan dan antena
  k.kotak(x + 18, y - 7, w - 36, 3, '#cfcbea')
    .kotak(x + 18, y - 7, 3, 9, '#cfcbea')
    .kotak(x + w - 21, y - 7, 3, 9, '#8a86bd');
  k.papan(x, y, w, h, bodi)
    .kotak(x + 1, y, w - 2, 2, terang)
    .kotak(x, y + 1, 1, h - 2, terang)
    .kotak(x + 1, dasar - 3, w - 2, 2, gelap)
    .kotak(x + w - 1, y + 1, 1, h - 2, gelap);
  // layar ekualiser: satu batang per jam
  const lx = x + 6,
    ly = y + 6,
    lw = w - 12,
    lh = 40,
    puncak = Math.max(...data.jam, 1),
    jam = data.jam.indexOf(puncak);
  k.papan(lx - 1, ly - 1, lw + 2, lh + 2, '#5d1f2b').kotak(lx, ly, lw, lh, '#0f2430');
  const langkah = Math.floor((lw - 6) / 24),
    awal = lx + Math.floor((lw - langkah * 24 + 1) / 2);
  data.jam.forEach((n, i) => {
    const t = Math.round((n / puncak) * 20),
      c = i === jam ? '#ffcf6b' : '#4fd6b0',
      bx = awal + i * langkah;
    k.kotak(bx, ly + 30, langkah - 1, 1, '#24505a');
    for (let v = 0; v < t; v += 2) k.kotak(bx, ly + 29 - v - 1, langkah - 1, 1, c);
    if (i === jam) k.teksTengah(`${String(i).padStart(2, '0')}.00`, Math.min(Math.max(bx + 1, lx + 16), lx + lw - 16), ly + 1, '#ffcf6b');
  });
  for (const i of [0, 6, 12, 18]) k.teks(String(i), awal + i * langkah, ly + 32, '#8fc7c0');
  // pengeras suara dan kaset
  const cy = y + 62,
    k1 = x + 19,
    k2 = x + w - 20;
  for (const cx of [k1, k2])
    k.oval(cx, cy, 13, 13, gelap)
      .oval(cx, cy, 12, 12, '#2a1a2c')
      .oval(cx, cy, 9, 9, '#4a3350')
      .oval(cx, cy, 5, 5, '#2a1a2c')
      .oval(cx - 1, cy - 1, 2, 2, '#8a6f95');
  const mx = x + Math.floor(w / 2) - 22;
  k.papan(mx, y + 51, 44, 22, '#5d1f2b')
    .papan(mx + 2, y + 53, 40, 18, '#e9e3f5')
    .kotak(mx + 5, y + 55, 34, 4, '#ff9db0')
    .kotak(mx + 9, y + 60, 26, 7, '#2a1a2c');
  return {
    rol: [
      [mx + 13, y + 63],
      [mx + 30, y + 63],
    ],
    dasar,
    k1,
    k2,
    cy,
  };
}

const TIDUR = [
  '......R.....R...............',
  '.....RKR...RKR....RRRRRR....',
  '.....KKKRRRKKK..RRKKKKKKRR..',
  '.....KKKKKKKKKRRKKKKKKKKKKR.',
  '.....KKyyKKyyCKKKKKKKKKKKKKR',
  '.....KKKKPKKKCKKKKKKKKKKKKKR',
  '.KKKKKKKKKKKCCKKKKKKKKKKKKKK',
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKK',
  '.KKKK.......KKKKKKKKKKKKKKK.',
];
const PALET = { K: '#0c0a16', R: '#7378ba', y: '#ffd34d', P: '#ef8076', C: '#e2574c' };

/** Jam dinding kucing: jarumnya menunjuk jam ngoding tersibuk, matanya melirik, ekornya jadi bandul. */
function jamKucing(k, x, y, jam) {
  const c = '#0f0c20',
    t = '#7a83d2';
  const badan = 'M-14 26 Q-14 13 0 13 Q14 13 14 26 Q14 40 0 40 Q-14 40 -14 26 Z',
    kepala = 'M-10 8 L-10.4 -3 L-4.6 1 L4.6 1 L10.4 -3 L10 8 Q10 15 0 15 Q-10 15 -10 8 Z';
  for (const d of [badan, kepala]) {
    const g = new Kisi(k.w, k.h).isiAlur(d, c, 1, x, y);
    g.isi.forEach((w, i) => w && k.px(i % k.w, Math.floor(i / k.w), g.isi[i - 1] && g.isi[i + 1] && g.isi[i - k.w] && g.isi[i + k.w] ? c : t));
  }
  k.kotak(x - 8, y - 1, 2, 2, '#d9688a').kotak(x + 7, y - 1, 2, 2, '#d9688a');
  for (const q of [-7, 2]) k.papan(x + q, y + 4, 6, 5, '#fff1d6');
  k.kotak(x, y + 9, 1, 1, '#ff8fa3')
    .kotak(x - 4, y + 11, 9, 1, '#fff1d6')
    .px(x - 5, y + 10, '#fff1d6')
    .px(x + 5, y + 10, '#fff1d6');
  k.isiAlur('M-6 13 L0 16 L6 13 L6 19 L0 16 L-6 19 Z', '#e2574c', 1, x, y).kotak(x - 1, y + 15, 2, 2, '#ffcf6b');
  // muka jam
  const my = y + 28;
  k.oval(x, my, 10, 10, '#fff1d6').oval(x, my, 9, 9, '#fffaf0');
  for (let i = 0; i < 12; i++) k.px(x + Math.sin((i * Math.PI) / 6) * 8, my - Math.cos((i * Math.PI) / 6) * 8, i % 3 ? '#cdb08c' : '#2a2140');
  const jarum = (a, p, w) => k.garis(`M${x + 0.5} ${my + 0.5} L${x + 0.5 + Math.sin(a) * p} ${my + 0.5 - Math.cos(a) * p}`, w);
  jarum(0, 6.4, '#2a2140');
  jarum(((jam % 12) * Math.PI) / 6, 4.6, '#e2574c');
  k.kotak(x, my, 1, 1, '#2a2140');
  const lapis = (isi, i, kelas) => `<g class="${kelas}${i}"${i ? ' opacity="0"' : ''}>${isi}</g>`;
  const ekor = ['M0 39 Q1 45 -3 48 Q-6 51 -4 53', 'M0 39 Q0 46 0 49 Q0 52 3 53', 'M0 39 Q-1 45 3 48 Q7 51 8 52'].map((d, i) =>
      lapis(new Kisi(k.w, k.h).garis(d, t, 5, 1, x, y).garis(d, c, 3, 1, x, y).svg(), i, 'j'),
    ),
    mata = [0, 1, 2].map((i) =>
      lapis(
        new Kisi(k.w, k.h)
          .kotak(x - 6 + i, y + 5, 2, 4, '#17142c')
          .kotak(x + 3 + i, y + 5, 2, 4, '#17142c')
          .svg(),
        i,
        'v',
      ),
    );
  const tahap = (n) =>
    `.${n}0{animation:${n}0 2s steps(1) infinite}@keyframes ${n}0{0%{opacity:1}25%{opacity:0}}.${n}1{animation:${n}1 2s steps(1) infinite}@keyframes ${n}1{0%{opacity:0}25%{opacity:1}50%{opacity:0}75%{opacity:1}}.${n}2{animation:${n}2 2s steps(1) infinite}@keyframes ${n}2{0%{opacity:0}50%{opacity:1}75%{opacity:0}}`;
  return { isi: ekor.join('') + mata.join(''), gaya: tahap('j') + tahap('v') };
}

/** Kucing tidur dengan huruf z yang melayang. */
export function kucingTidur(x, y, naik = 20) {
  const z = new Kisi(8, 8).teks('z', 0, 0, '#cfe0ff').svg();
  return {
    isi:
      `<g transform="translate(${x} ${y})"><g class="n">${new Kisi(28, 9).cap(TIDUR, 0, 0, PALET).svg()}</g></g>` +
      [0, 1.6, 3.2]
        .map((s) => `<g transform="translate(${x + 14} ${y - Math.min(10, naik)})"><g class="z" style="animation-delay:-${s}s">${z}</g></g>`)
        .join(''),
    gaya:
      '.n{animation:n 3.2s steps(1) infinite}@keyframes n{50%{transform:translate(0,1px)}}' +
      '.z{opacity:0;animation:z 4.8s linear infinite}@keyframes z{0%{opacity:0;transform:translate(0,0)}15%{opacity:1}70%{opacity:.9}100%{opacity:0;transform:translate(9px,-NAIKpx)}}'.replace(
        'NAIK',
        naik,
      ),
  };
}

export function gambarKamar(data, { hp = false } = {}) {
  const W = hp ? 200 : 320,
    LANTAI = hp ? 340 : 188,
    ajakan = `Ini karya yang <sudah jadi>. ${hp ? 'Ketuk' : 'Klik'} layarnya, semuanya bisa langsung dicoba.`,
    DIALOG = LANTAI + 6 + 7,
    H = DIALOG + tinggiKucing(ajakan, W - 12) + 7 + 6,
    k = dinding(W, H);
  const rx = 9,
    rw = hp ? 182 : 170;
  rakBahasa(k, rx, 8, rw, data.bahasa);
  rakBenda(k, rx, hp ? 118 : 116, rw, data);

  const qx = hp ? 18 : 192,
    qw = hp ? 164 : 120,
    qy = hp ? 252 : 98,
    meja = qy + 78;
  k.kotak(hp ? 0 : 186, meja, hp ? W : W - 186, 2, '#a86a6a').kotak(hp ? 0 : 186, meja + 2, hp ? W : W - 186, LANTAI - meja - 2, '#6d414f');
  tepiKayu(k, LANTAI);
  tepiKayu(k, H - 6);
  const kedip = dialogKucing(k, ajakan, 6, DIALOG, W - 12);
  const kepala = hp ? 200 : 8;
  k.teks('Jam ngoding', qx, kepala, '#ff9db0');
  if (hp) k.teks('waktu Bogor', qx + lebarTeks('Jam ngoding') + 6, kepala, '#b9b5e0');
  else {
    k.teks('waktu Bogor', qx, kepala + 10, '#b9b5e0');
    // poster bulan di dinding
    k.papan(272, 8, 38, 50, '#0f0d22')
      .kotak(274, 10, 34, 46, '#2b3b78')
      .oval(291, 26, 9, 9, '#fff0c9')
      .oval(295, 23, 8, 8, '#2b3b78')
      .bidang(
        [
          [274, 47],
          [285, 38],
          [294, 45],
          [301, 40],
          [308, 46],
          [308, 56],
          [274, 56],
        ],
        '#191737',
      );
    for (const [x, y] of [
      [279, 15],
      [303, 14],
      [304, 33],
      [278, 32],
    ])
      k.kotak(x, y, 1, 1, '#ffffff');
  }
  const jamSibuk = data.jam.indexOf(Math.max(...data.jam)),
    jamDinding = hp ? { isi: '', gaya: '' } : jamKucing(k, 211, 34, jamSibuk);
  const b = radio(k, qx, qy, qw, data);

  const cx = qx + Math.floor(qw / 2) - (hp ? -20 : 14),
    cy = qy - 16;
  const roda = [0, 1].map((f) => {
    const g = new Kisi(W, H);
    for (const [x, y] of b.rol) g.oval(x, y, 3, 3, '#e9e3f5').kotak(f ? x - 3 : x - 1, f ? y - 1 : y - 3, f ? 7 : 2, f ? 2 : 7, '#8a7fa8');
    return g.svg();
  });
  const dentum = new Kisi(W, H);
  for (const x of [b.k1, b.k2]) dentum.oval(x, b.cy, 6, 6, '#2a1a2c').oval(x - 1, b.cy - 1, 3, 3, '#a98bb5');
  const tidur = kucingTidur(cx, cy);

  const gaya =
    '.a,.b{animation:k .8s steps(1) infinite}.b{opacity:0;animation-delay:-.4s}@keyframes k{0%{opacity:1}50%{opacity:0}}' +
    '.t{opacity:0;animation:t .8s steps(1) infinite}@keyframes t{0%{opacity:1}30%{opacity:0}}' +
    tidur.gaya +
    jamDinding.gaya +
    GAYA_KUCING;
  const isi = k.svg() + `<g class="a">${roda[0]}</g><g class="b">${roda[1]}</g><g class="t">${dentum.svg()}</g>` + tidur.isi + jamDinding.isi + kedip;

  const judul =
    `Bahasa per jumlah repo: ${data.bahasa.map((x) => `${x.nama} ${x.repo}`).join(', ')}. ${data.repo} repo publik. ` +
    `Bulan tersibuk ${namaBulan(data.tersibuk.bulan)} dengan ${data.tersibuk.n} commit. Commit terbanyak untuk ${data.utama.nama}: ${data.utama.n}. Paling sering ngoding sekitar pukul ${String(jamSibuk).padStart(2, '0')}.00 WIB.`;
  return bungkus(W, H, judul, gaya, isi);
}
