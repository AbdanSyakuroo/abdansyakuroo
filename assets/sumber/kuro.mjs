// Gambar pembuka: Kuro bicara lewat kotak dialog, seperti di game.
// Jalankan: node assets/sumber/kuro.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Kisi, acak, bungkus, campur, lebarTeks } from './piksel.mjs';
import { ATAS, KIRI, jari, kepala, kuro, lampu, tanganJauh } from './tokoh.mjs';
import { LATAR, beda, bungkusTeks, kotakDialog, kucing, papanNama, polos, taruh, warnai } from './dialog.mjs';
import { dinding, meja, tepiKayu } from './ruang.mjs';

const LANGIT = ['#141a44', '#192150', '#1f295e', '#28346e', '#35407e', '#474a8c', '#5f5697', '#7d629e', '#9c6d9f', '#b77a9c'];

/** Pemandangan di balik jendela: bulan besar, Gunung Salak, dan kota. */
function pemandangan(W, H, { x, y, w, h, bulan }) {
  const k = new Kisi(W, H),
    r = acak(23);
  const kiri = x,
    kanan = x + w,
    dasar = y + h;
  for (let j = 0; j < h; j++) {
    const f = (j / h) * (LANGIT.length - 1),
      i = Math.floor(f),
      sisa = f - i;
    for (let q = 0; q < w; q += 2) {
      const naik = sisa > 0.82 || (sisa > 0.6 && ((q >> 1) + j) % 2 === 0);
      k.kotak(x + q, y + j, Math.min(2, w - q), 1, LANGIT[Math.min(LANGIT.length - 1, i + (naik ? 1 : 0))]);
    }
  }
  const dalam = (a, b) => a >= kiri && a < kanan && b >= y && b < dasar;
  const bulat = (cx, cy, j, c, a) => {
    for (let b = -j; b <= j; b++) for (let q = -j; q <= j; q++) if (q * q + b * b <= j * j + j * 0.6 && dalam(cx + q, cy + b)) k.px(cx + q, cy + b, c, a);
  };
  // bintang
  for (let i = 0; i < w / 7; i++) {
    const a = kiri + Math.floor(r() * w),
      b = y + Math.floor(r() * h * 0.45);
    k.px(a, b, r() < 0.4 ? '#cfd8ff' : '#7f8ccf');
  }
  // bulan
  const [bx, by, br] = bulan;
  bulat(bx, by, br + 9, '#fff0c9', 0.09);
  bulat(bx, by, br + 4, '#fff0c9', 0.13);
  bulat(bx, by, br, '#ffeec4');
  for (let b = -br; b <= br; b++)
    for (let q = -br; q <= br; q++)
      if (q * q + b * b <= br * br && (q + br * 0.24) ** 2 + (b + br * 0.2) ** 2 > (br * 1.04) ** 2) dalam(bx + q, by + b) && k.px(bx + q, by + b, '#f2d9a8');
  for (const [q, b, j] of [
    [0.45, -0.5, 0.17],
    [0.72, -0.02, 0.12],
    [0.3, -0.78, 0.08],
    [-0.4, -0.6, 0.12],
    [0.62, 0.42, 0.16],
    [-0.68, 0.06, 0.13],
    [0.1, -0.2, 0.1],
  ]) {
    bulat(Math.round(bx + q * br), Math.round(by + b * br), Math.max(1, Math.round(j * br)), '#ecd3a4');
    bulat(Math.round(bx + q * br) + 1, Math.round(by + b * br) + 1, Math.max(1, Math.round(j * br) - 1), '#f8e3b6');
  }
  // awan tipis
  const awan = (cx, cy, p, c, a) => {
    for (const [q, b, l, t] of [
      [-0.5, 0, 0.62, 3],
      [-0.28, -3, 0.4, 3],
      [0.1, -5, 0.34, 3],
      [0.05, 0, 0.6, 4],
      [0.42, -2, 0.3, 3],
    ])
      for (let i = 0; i < l * p; i++) for (let j = 0; j < t; j++) dalam(cx + q * p + i, cy + b + j) && k.px(cx + q * p + i, cy + b + j, c, a);
  };
  awan(kiri + w * 0.16, y + h * 0.27, 40, '#4b5296', 0.8);
  awan(bx + br * 0.75, by + br * 0.62, 46, '#6d659f', 0.92);
  awan(kiri + w * 0.9, y + h * 0.2, 34, '#444c90', 0.8);
  // Gunung Salak
  const g = dasar - h * 0.52;
  k.bidang(
    [
      [0, 0.86],
      [0.08, 0.66],
      [0.16, 0.5],
      [0.22, 0.28],
      [0.26, 0.34],
      [0.31, 0.12],
      [0.36, 0.3],
      [0.4, 0.24],
      [0.5, 0.58],
      [0.62, 0.5],
      [0.74, 0.66],
      [0.85, 0.44],
      [0.93, 0.6],
      [1, 0.52],
      [1, 2],
      [0, 2],
    ].map(([a, b]) => [kiri + a * w, Math.min(dasar, g + b * h * 0.4)]),
    '#38366f',
  );
  k.bidang(
    [
      [0.16, 0.5],
      [0.22, 0.28],
      [0.26, 0.34],
      [0.31, 0.12],
      [0.36, 0.3],
      [0.33, 0.4],
      [0.29, 0.36],
      [0.25, 0.58],
      [0.21, 0.5],
      [0.15, 0.7],
    ].map(([a, b]) => [kiri + a * w, g + b * h * 0.4]),
    '#4d4988',
  );
  // kota: baris jauh lalu baris dekat
  for (let a = kiri; a < kanan;) {
    const l = 5 + Math.floor(r() * 8),
      t = 12 + Math.floor(r() * 14);
    k.kotak(a, dasar - t, Math.min(l, kanan - a), t, '#2a2858');
    for (let i = 0; i < 4; i++) {
      const u = a + 1 + Math.floor(r() * (l - 2)),
        v = dasar - t + 2 + Math.floor(r() * (t - 4));
      if (u < kanan) k.px(u, v, '#a98a86');
    }
    a += l;
  }
  const kedip = new Kisi(W, H);
  for (let a = kiri; a < kanan;) {
    const l = 9 + Math.floor(r() * 10),
      t = 9 + Math.floor(r() * 17),
      lebar = Math.min(l, kanan - a);
    k.kotak(a, dasar - t, lebar, t, '#171532')
      .kotak(a, dasar - t, lebar, 1, '#3d3a72')
      .kotak(a, dasar - t, 1, t, '#2a2858');
    for (let b = dasar - t + 3; b < dasar - 1; b += 4)
      for (let q = a + 2; q < a + l - 2; q += 3) if (q + 1 < kanan && r() < 0.5) (r() < 0.12 ? kedip : k).kotak(q, b, 1, 2, r() < 0.78 ? '#ffcf6b' : '#8fd6ff');
    if (r() < 0.35 && a + 4 < kanan) k.kotak(a + 3, dasar - t - 5, 1, 5, '#3d3a72') && kedip.px(a + 3, dasar - t - 6, '#ff5a5a');
    a += l + (r() < 0.25 ? 2 : 0);
  }
  return { diam: k, kedip };
}

function hujan({ x, y, w }, benih) {
  const r = acak(benih);
  return [0, 1, 2]
    .map((i) => {
      let d = '';
      for (let n = 0; n < w / 7; n++) {
        const a = Math.floor(x + r() * (w + 18)),
          b = Math.floor(y + r() * 100),
          p = 4 + i * 2;
        for (const u of [-1, 0, 1]) d += `M${a - u * 18} ${b + u * 100}l${(-p * 0.18).toFixed(2)} ${p}`;
      }
      return `<path class="hj" style="animation-duration:${[1.25, 0.95, 0.75][i]}s" d="${d}" fill="none" stroke="#d3e2ff" stroke-opacity="${[0.28, 0.42, 0.6][i]}" stroke-width=".9" shape-rendering="auto"/>`;
    })
    .join('');
}

// ---- Papan neon KURO, huruf O-nya kepala kucing ----
const NEON = [
  ['M1 0 L1 24', 'M15 0 Q12 8 3 12 Q13 15 16 24'],
  ['M1 0 L1 15 Q1 24 9 24 Q17 24 17 15 L17 0'],
  ['M1 24 L1 0 L9 0 Q17 0 17 7 Q17 13 9 13 L2 13', 'M10 13 L17 24'],
  ['M9.5 1 Q1 1 1 12.5 Q1 24 9.5 24 Q18 24 18 12.5 Q18 1 9.5 1', 'M1.6 8 L1.6 -6 L7.6 0.8', 'M17.6 8 L17.6 -6 L11.4 0.8'],
];
function neon(latar, x, y, nyala) {
  const k = new Kisi(latar.w, latar.h),
    tabung = new Set();
  const semua = NEON.flatMap((h, i) => h.map((d) => [d, x + i * 24]));
  const luar = new Kisi(latar.w, latar.h);
  for (const [d, a] of semua) luar.garis(d, '#ffffff', 3, 1, a, y);
  luar.isi.forEach((c, i) => c && tabung.add(i));
  if (nyala)
    for (let j = 0; j < y + 40; j++)
      for (let i = 0; i < x + 108; i++) {
        let dekat = 99;
        for (let b = -11; b <= 11 && dekat > 1; b++)
          for (let q = -11; q <= 11; q++) if (tabung.has((j + b) * latar.w + i + q) && i + q >= 0 && i + q < latar.w) dekat = Math.min(dekat, Math.hypot(q, b));
        const a = dekat < 2.3 ? 0.42 : dekat < 4.6 ? 0.27 : dekat < 7.2 ? 0.16 : dekat < 10.4 ? 0.08 : 0,
          asli = latar.warna(i, j);
        if (a && asli) k.px(i, j, campur(asli, '#ff5f8f', a));
      }
  for (const [d, a] of semua) k.garis(d, nyala ? '#ff7a9f' : '#5a3350', 3, 1, a, y);
  for (const [d, a] of semua) k.garis(d, nyala ? '#ffe9ee' : '#7a4a68', 1, 1, a, y);
  const o = x + 72;
  for (const q of [6, 12]) k.kotak(o + q, y + 10, 2, 4, nyala ? '#ffd96b' : '#6b5650');
  k.px(o + 9, y + 16, nyala ? '#ffd96b' : '#6b5650').px(o + 10, y + 16, nyala ? '#ffd96b' : '#6b5650');
  return k;
}

function kusen(k, { x, y, w, h }, tiang) {
  const c = '#3a2b45',
    t = '#6a4f6c',
    g = '#271c33';
  k.kotak(x - 5, y - 5, w + 10, 5, c)
    .kotak(x - 5, y - 5, w + 10, 1, t)
    .kotak(x, y - 1, w, 1, g);
  k.kotak(x - 5, y, 5, h, c)
    .kotak(x - 5, y, 1, h, t)
    .kotak(x - 1, y, 1, h, g);
  k.kotak(x + w, y, 5, h, c)
    .kotak(x + w, y, 1, h, t)
    .kotak(x + w + 4, y, 1, h, g);
  for (const q of tiang) k.kotak(q, y, 3, h, c).kotak(q, y, 1, h, t);
  k.kotak(x - 9, y + h, w + 18, 5, t)
    .kotak(x - 9, y + h, w + 18, 1, '#8d6d88')
    .kotak(x - 9, y + h + 4, w + 18, 2, g);
}
function monitor(k, x, y, w, h) {
  const c = '#8f8ab4',
    t = '#c3bee2',
    g = '#5b5683',
    o = '#17132c';
  // kaki
  k.kotak(x + w / 2 - 13, y + h, 26, 5, g)
    .kotak(x + w / 2 - 21, y + h + 5, 42, 4, o)
    .kotak(x + w / 2 - 20, y + h + 5, 40, 2, c)
    .kotak(x + w / 2 - 20, y + h + 5, 40, 1, t);
  k.papan(x - 1, y - 1, w + 2, h + 2, o)
    .papan(x, y, w, h, c)
    .kotak(x + 1, y, w - 2, 1, t)
    .kotak(x, y + 1, 1, h - 2, t)
    .kotak(x + w - 1, y + 1, 1, h - 2, g)
    .kotak(x + 1, y + h - 1, w - 2, 1, g);
  k.papan(x + 4, y + 4, w - 8, h - 13, g).kotak(x + 5, y + 5, w - 10, h - 15, '#0f1230');
  k.kotak(x + w - 11, y + h - 6, 3, 2, '#7ff0c0')
    .kotak(x + w - 17, y + h - 6, 3, 2, g)
    .kotak(x + 7, y + h - 6, 16, 1, g)
    .kotak(x + 7, y + h - 4, 16, 1, g);
  return { x: x + 5, y: y + 5, w: w - 10, h: h - 15 };
}
function bebek(k, x, y) {
  k.cap(
    [
      '..........hhyy....',
      '.........hyyyyy...',
      '.........yyyKyyoo.',
      'y........yyyKyyooo',
      'yy.......yyyyyyrr.',
      'yyy.....yyyyyyy...',
      'yyyyyyyyyyyyyyyy..',
      'hyyyyddddyyyyyyyy.',
      'yyyydddddddyyyyyy.',
      '.yyyyddddddyyyyyd.',
      '..yyyyyddyyyyyyd..',
      '...ddyyyyyyyydd...',
      '.....dddddddd.....',
    ],
    x,
    y,
    { y: '#ffcf3d', h: '#fff0b8', d: '#eaa52c', K: '#17142c', o: '#f5762f', r: '#c94a1c' },
  );
}
function tanaman(k, x, y) {
  // daun lebar di pot tanah liat; x,y = tengah bibir pot
  const daun = [
    ['M0 0 Q-13 -7 -17 -19 Q-5 -17 1 -2 Z', '#2f8068'],
    ['M0 0 Q13 -6 18 -17 Q6 -17 -1 -2 Z', '#2f8068'],
    ['M0 0 Q-10 -14 -7 -29 Q3 -20 2 -1 Z', '#3a9476'],
    ['M0 0 Q-2 -17 8 -31 Q13 -15 3 -1 Z', '#3a9476'],
  ];
  for (const [d, c] of daun) k.isiAlur(d, c, 1, x, y);
  k.garis('M0 -1 Q-10 -8 -15 -17', '#46a583', 1, 1, x, y)
    .garis('M0 -1 Q10 -8 16 -16', '#46a583', 1, 1, x, y)
    .garis('M0 -2 Q-6 -15 -6 -26', '#6ed3a8', 1, 1, x, y)
    .garis('M1 -2 Q2 -17 8 -28', '#6ed3a8', 1, 1, x, y);
  k.kotak(x - 9, y, 18, 4, '#e0906f')
    .kotak(x - 9, y, 18, 1, '#f4b08c')
    .kotak(x - 9, y + 3, 18, 1, '#a9523f');
  k.isiAlur('M-7 4 L7 4 L5 17 L-5 17 Z', '#c96c50', 1, x, y).isiAlur('M3 4 L7 4 L5 17 L2 17 Z', '#a9523f', 1, x, y);
}
function cangkir(k, x, y) {
  k.papan(x - 1, y - 1, 16, 15, '#17132c')
    .papan(x + 12, y + 2, 7, 8, '#17132c')
    .kotak(x + 14, y + 4, 3, 4, '#5a3545');
  k.papan(x, y, 14, 13, '#fff1d6')
    .kotak(x + 11, y + 1, 3, 11, '#d3b795')
    .kotak(x + 1, y, 12, 2, '#5b3226')
    .kotak(x + 13, y + 3, 4, 1, '#fff1d6')
    .kotak(x + 17, y + 4, 1, 4, '#d3b795')
    .kotak(x + 13, y + 8, 4, 1, '#d3b795');
  k.cap(['r...r', 'rr.rr', 'rrrrr', 'r.r.r', 'rrrrr', '.rrr.'], x + 4, y + 4, { r: '#2a2140' });
}
function laptop(k, x, y) {
  // tutup laptop penuh stiker mini, sama seperti gambar laptop di bawah
  k.isiAlur('M7 0 L75 0 L80 29 L2 29 Z', '#17132c', 1, x, y)
    .isiAlur('M8 1 L74 1 L79 28 L3 28 Z', '#aeb6d6', 1, x, y)
    .isiAlur('M56 1 L74 1 L79 28 L66 28 Z', '#99a1c6', 1, x, y)
    .kotak(x + 8, y + 1, 66, 1, '#eef2ff');
  k.kotak(x - 4, y + 28, 90, 4, '#17132c')
    .kotak(x - 3, y + 28, 88, 3, '#7f87a8')
    .kotak(x - 3, y + 28, 88, 1, '#cbd2ec');
  const s = (a, b, w, h, c) => k.papan(x + a - 1, y + b - 1, w + 2, h + 2, '#ffffff').kotak(x + a, y + b, w, h, c);
  s(11, 5, 11, 9, '#20232a').cap(
    ['....ccc....', '...c...c...', '.ccccccccc.', 'c..c...c..c', 'c..c.C.c..c', 'c..c...c..c', '.ccccccccc.', '...c...c...', '....ccc....'],
    x + 11,
    y + 5,
    { c: '#4cc3e8', C: '#ffffff' },
  );
  s(45, 3, 9, 9, '#3178c6').teks('T', x + 47, y + 4, '#ffffff');
  s(11, 19, 14, 5, '#f0382b').kotak(x + 13, y + 21, 10, 1, '#ffffff');
  s(29, 17, 9, 8, '#8a5cc9')
    .kotak(x + 31, y + 20, 3, 1, '#ffffff')
    .kotak(x + 32, y + 19, 1, 3, '#ffffff')
    .px(x + 36, y + 20, '#ffcf6b');
  k.cap(
    [
      '.w.........w.',
      'wKw.......wKw',
      'wKKwwwwwwwKKw',
      'wKKKKKKKKKKKw',
      'wKKKKKKKKKKKw',
      'wKKyyKKKyyKKw',
      'wKKyyKKKyyKKw',
      'wKKKKKpKKKKKw',
      '.wKKKKKKKKKw.',
      '..wwwwwwwww..',
    ],
    x + 42,
    y + 15,
    { w: '#ffffff', K: '#17142c', y: '#ffd34d', p: '#ff8fa3' },
  );
  s(59, 5, 8, 8, '#f7df1e').teks('J', x + 60, y + 5, '#2b2410');
  s(59, 18, 13, 6, '#0b1b33').cap(['.ww...w', 'w..www.'], x + 62, y + 20, { w: '#38bdf8' });
}

// ---- Teks yang diketik ----
/** Menutup teks lalu membukanya huruf demi huruf. Tanpa animasi, teksnya langsung terlihat semua. */
function ketik(id, s, x, y, { warna = [['', '#fff7e6']], skala = 1, latar, mulai, cepat }) {
  const k = new Kisi(x + lebarTeks(s, skala) + 2, y + 9 * skala);
  let geser = x;
  for (const [potong, c] of warna) {
    k.teks(potong, geser, y, c, skala);
    geser += lebarTeks(potong, skala) + skala;
  }
  const n = s.length + 1,
    lama = n * cepat,
    w = lebarTeks(s, skala) + skala + 1;
  let kunci = '',
    jarak = 0;
  [...s].forEach((h, i) => {
    kunci += `${((i / n) * 100).toFixed(1)}%{opacity:1;transform:translate(${jarak}px,0)}`;
    jarak += lebarTeks(h, skala) + skala;
  });
  // langkah terakhir menyingkir dari teks dulu: Chrome tidak selalu menggambar ulang saat animasi berakhir
  kunci += `${((s.length / n) * 100).toFixed(1)}%{opacity:1;transform:translate(${w}px,0)}`;
  return {
    isi: `${k.svg()}<g clip-path="url(#d)"><path class="${id}" opacity="0" fill="${latar}" d="M${x} ${y - 1}h${w}v${9 * skala + 1}h-${w}z"/></g>`,
    gaya: `.${id}{animation:${id} ${lama.toFixed(2)}s steps(1) ${mulai.toFixed(2)}s both}@keyframes ${id}{${kunci}100%{opacity:0}}`,
    selesai: mulai + lama,
  };
}
const SAPA =
  'Panggil saja {Kuro}. Saya membuat <web>, <aplikasi mobile>, dan sesekali <game>. Lulusan RPL [SMK Informatika Pesat], sekarang di [IPB University].';
const JARAK = 11; // jarak antarbaris dialog

const TATA = {
  '': {
    W: 320,
    jendela: { x: 121, y: 12, w: 188, h: 97, bulan: [211, 57, 50] },
    tiang: [150, 278],
    meja: 128,
    neon: [15, 17],
    monitor: [12, 64, 92, 54],
    bebek: [76, 51],
    tanaman: [122, 116],
    kuro: [206, 54],
    laptop: [126, 122],
    tangan: [150, 122],
    cangkir: [222, 133],
    nada: [150, 66],
    kucing: [279, 109],
    dialog: [6, 150, 308],
    judul: ['Halo, saya Abdan!'],
  },
  '-hp': {
    W: 200,
    jendela: { x: 9, y: 54, w: 182, h: 93, bulan: [97, 98, 50] },
    tiang: [30, 167],
    meja: 165,
    neon: [54, 12],
    kuro: [92, 96],
    laptop: [12, 162],
    tangan: [35, 162],
    cangkir: [108, 173],
    nada: [30, 108],
    kucing: [158, 148],
    dialog: [5, 189, 190],
    judul: ['Halo, saya', 'Abdan!'],
  },
};

const LAMA = 17, // satu putaran layar monitor dan lirikan mata, dalam detik
  p = (t) => +((t / LAMA) * 100).toFixed(2);
/** Gerakan mata dari daftar [detik, keadaan]: 0 menatap ke depan, 1 berkedip, 2 melirik. */
const pandangan = (jadwal) =>
  [0, 1, 2]
    .map((k) => `.k${k}{animation:k${k} ${LAMA}s steps(1) infinite}@keyframes k${k}{${jadwal.map(([t, v]) => `${p(t)}%{opacity:${+(v === k)}}`).join('')}}`)
    .join('');
/** Layar monitor: dua halaman terminal yang bergantian. */
function terminal({ x, y, w, h }) {
  const halaman = [
    ['$ whoami', '#7ff0c0', 0.5],
    ['Abdan Syakuro', '#f4efff', 1.8],
    ['$ kota', '#7ff0c0', 2.8],
    ['Bogor, hujan', '#f4efff', 3.9],
    ['$ karya', '#7ff0c0', 9],
    ['Foodie', '#ffcf6b', 10.2],
    ['NipponVibes', '#ff9db0', 10.6],
    ['Dungeon Horde', '#8fd6ff', 11],
  ];
  let gaya = `.kr{animation:kr ${LAMA}s steps(1) infinite}@keyframes kr{0%{opacity:1}${p(0.5)}%{opacity:0}${p(8.4)}%{opacity:1}${p(9)}%{opacity:0}${p(LAMA - 0.1)}%{opacity:1}}`,
    isi = `<path class="kr" opacity="0" fill="#7ff0c0" d="M${x + 3} ${y + 2}h4v7h-4z"/>`;
  halaman.forEach(([s, c, mulai], i) => {
    const dua = i > 3,
      habis = p(dua ? LAMA - 0.1 : 8.4),
      a = p(mulai),
      by = y + 2 + (i % 4) * 9,
      k = new Kisi(x + 84, by + 9).teks(s, x + 3, by, c);
    gaya += `.m${i}{animation:m${i} ${LAMA}s steps(1) infinite}@keyframes m${i}{0%{opacity:0}${a}%{opacity:1}${habis}%{opacity:0}}`;
    isi += `<g class="m${i}"${dua ? ' opacity="0"' : ''}>${k.svg()}`;
    if (s.startsWith('$')) {
      const n = s.length,
        lama = n * 0.09;
      let jarak = 0,
        kunci = '';
      [...s].forEach((h, j) => {
        kunci += `${p(mulai + (lama * j) / n)}%{opacity:1;transform:translate(${jarak}px,0)}`;
        jarak += lebarTeks(h) + 1;
      });
      gaya += `.n${i}{animation:n${i} ${LAMA}s steps(1) infinite}@keyframes n${i}{0%{opacity:0}${kunci}${p(mulai + lama)}%{opacity:0}}`;
      isi += `<g class="n${i}" opacity="0"><path fill="#0f1230" d="M${x + 3} ${by - 1}h${lebarTeks(s) + 2}v10h-${lebarTeks(s) + 2}z"/><path fill="#7ff0c0" d="M${x + 3} ${by}h4v7h-4z"/></g>`;
    }
    isi += '</g>';
  });
  return { isi: `<clipPath id="l"><path d="M${x} ${y}h${w}v${h}h-${w}z"/></clipPath><g clip-path="url(#l)">${isi}</g>`, gaya };
}

function gambar(nama) {
  const t = TATA[nama],
    { W, jendela: J } = t,
    [dx, dy, dw] = t.dialog;
  const baris = bungkusTeks(SAPA, dw - 22),
    tinggi = 9 + t.judul.length * 17 + 3 + baris.length * JARAK + 5,
    H = dy + tinggi + 10;
  const { diam: jauh, kedip } = pemandangan(W, H, J);

  const kamar = dinding(W, H, t.meja);
  for (let y = 0; y < J.h; y++) for (let x = 0; x < J.w; x++) kamar.isi[(J.y + y) * W + J.x + x] = null; // lubang jendela
  kusen(kamar, J, t.tiang);
  meja(kamar, t.meja);
  const [nx, ny] = t.neon;
  kamar.kotak(nx + 12, 0, 1, ny, '#0f0d22').kotak(nx + 74, 0, 1, ny - 6, '#0f0d22');
  const layar = t.monitor && monitor(kamar, ...t.monitor);
  if (t.bebek) bebek(kamar, ...t.bebek);
  const nyala = neon(kamar, nx, ny, true);
  kamar.tempel(neon(kamar, nx, ny, false), 0, 0);
  if (t.tanaman) tanaman(kamar, ...t.tanaman);

  const depan = new Kisi(W, H);
  tanganJauh(depan, ...t.tangan);
  laptop(depan, ...t.laptop);
  cangkir(depan, ...t.cangkir);
  const dialog = new Kisi(W, H);
  kotakDialog(dialog, dx, dy, dw, tinggi);
  papanNama(dialog, dx + 9, dy - 7, 'Kuro');
  // tepi meja sebagai batas ke gambar berikutnya
  tepiKayu(dialog, H - 6);

  // ---- gerakan ----
  let gaya =
    '.hj{animation:hj 1s linear infinite}@keyframes hj{to{transform:translate(-18px,100px)}}' +
    '.kd{animation:kd 3.4s steps(1) infinite}@keyframes kd{0%{opacity:1}55%{opacity:0}80%{opacity:1}}' +
    '.nn{animation:nn 11s steps(1) infinite}@keyframes nn{0%{opacity:0}2%{opacity:1}3%{opacity:0}4.5%{opacity:1}62%{opacity:0}63%{opacity:1}64.5%{opacity:0}65%{opacity:1}}' +
    '.bb{animation:bb 3.6s steps(1) infinite}@keyframes bb{50%{transform:translate(0,1px)}}' +
    '.jr{animation:jr 3.2s steps(1) infinite}@keyframes jr{0%{transform:none}4%{transform:translate(0,-2px)}8%{transform:none}14%{transform:translate(0,-2px)}18%{transform:none}}' +
    // membuka mata saat neon menyala, berkedip, lalu melirik monitor tepat saat daftar karyanya diketik
    pandangan([
      [0, 1],
      [0.7, 0],
      [3.2, 1],
      [3.36, 0],
      [9, 1],
      [9.16, 2],
      [11.3, 1],
      [11.46, 0],
      [14.6, 1],
      [14.76, 0],
    ]) +
    '.ld{animation:ld 1.2s steps(1) infinite}@keyframes ld{0%{opacity:1}35%{opacity:0}}' +
    '.kt{animation:kt 5.8s steps(1) infinite}@keyframes kt{0%{opacity:0}40%{opacity:1}43%{opacity:0}}' +
    '.e0{animation:e0 2.8s steps(1) infinite}@keyframes e0{0%{opacity:1}25%{opacity:0}}' +
    '.e1{animation:e1 2.8s steps(1) infinite}@keyframes e1{0%{opacity:0}25%{opacity:1}50%{opacity:0}75%{opacity:1}}' +
    '.e2{animation:e2 2.8s steps(1) infinite}@keyframes e2{0%{opacity:0}50%{opacity:1}75%{opacity:0}}' +
    '.up{animation:up 2.6s steps(9) infinite}@keyframes up{0%{opacity:0;transform:translate(0,2px)}25%{opacity:.6}100%{opacity:0;transform:translate(0,-8px)}}' +
    '.nd{animation:nd 5s steps(30) infinite}@keyframes nd{0%{opacity:0;transform:translate(6px,8px)}15%{opacity:1}35%{transform:translate(0,-4px)}65%{opacity:1;transform:translate(5px,-18px)}100%{opacity:0;transform:translate(-1px,-32px)}}';

  let teks = '',
    waktu = 0.8;
  const semua = [...t.judul.map((s, i) => [s, dy + 9 + i * 17, 2]), ...baris.map((s, i) => [s, dy + 12 + t.judul.length * 17 + i * JARAK, 1])];
  semua.forEach(([s, y, skala], i) => {
    const r = ketik(`t${i}`, polos(s), dx + 13, y, {
      warna: skala > 1 ? [[s, '#fff7e6']] : warnai(s),
      skala,
      latar: LATAR,
      mulai: waktu,
      cepat: skala > 1 ? 0.055 : 0.03,
    });
    gaya += r.gaya;
    teks += r.isi;
    waktu = r.selesai + (skala > 1 && i === t.judul.length - 1 ? 0.3 : 0);
  });
  // mulut bergerak selama teksnya diketik, lalu tersenyum
  const bicara = 0.36,
    kali = Math.round((waktu - 0.8) / bicara);
  gaya += [
    [0, '0%{opacity:0}67%{opacity:1}'],
    [1, '0%{opacity:1}34%{opacity:0}'],
    [2, '0%{opacity:0}34%{opacity:1}67%{opacity:0}'],
  ]
    .map(([i, d]) => `.b${i}{animation:b${i} ${bicara}s steps(1) .8s ${kali}}@keyframes b${i}{${d}}`)
    .join('');
  gaya += `.lj{animation:la .1s steps(1) ${waktu.toFixed(2)}s backwards,lb .9s steps(1) ${waktu.toFixed(2)}s infinite}@keyframes la{0%{opacity:0}}@keyframes lb{50%{transform:translate(0,2px)}}`;

  const orang = kuro(),
    kosongan = kepala({ polos: true }),
    lapis = (o) => beda(kepala(o), kosongan),
    letak = `<g transform="translate(${t.kuro[0] - KIRI} ${t.kuro[1] - ATAS})">`,
    sinar = (i) => `<g class="nn">${orang.neon[i].svg()}</g>`;
  const mata = ['depan', 'tutup', 'lirik'].map((arah, i) => `<g class="k${i}"${i ? ' opacity="0"' : ''}>${lapis({ arah, buka: null }).svg()}</g>`).join(''),
    bibir = [0, 1, 2].map((buka) => `<g class="b${buka}"${buka ? ' opacity="0"' : ''}>${lapis({ arah: null, buka }).svg()}</g>`).join('');
  const tokoh =
    `${letak}<g class="bb">${orang.belakang.svg()}${sinar(0)}</g>${orang.tubuh.svg()}${sinar(1)}<g class="ld">${lampu().svg()}</g>` +
    `<g class="bb">${orang.muka.svg()}${mata}${bibir}${sinar(2)}</g></g>`;
  // jari yang mengetuk tepi laptop bergantian
  const [jx, jy] = t.tangan,
    ketuk = [7, 8, 8, 7]
      .map((p, i) => `<g class="jr" style="animation-delay:${(i * 0.09).toFixed(2)}s">${jari(new Kisi(W, H), jx + 2 + i * 5, jy, p).svg()}</g>`)
      .join('');

  const kc = kucing(),
    [cx, cy] = t.kucing,
    asalKucing = (g) => [cx - g.ox, cy - g.oy];
  const [gx, gy] = t.cangkir;
  const uap = [
    [3, 0],
    [8, 1.3],
  ]
    .map(([x, tunda]) => {
      const u = new Kisi(W, H);
      [0, 1, 1, 0, -1, -1, 0].forEach((q, i) => u.px(gx + x + q, gy - 4 - i, '#fff4e4'));
      return `<g class="up" opacity="0" style="animation-delay:-${tunda}s">${u.svg()}</g>`;
    })
    .join('');
  const [ax, ay] = t.nada;
  const nada = [
    ['..yyyy', '..y..y', '..y..y', '..y..y', 'yyy.yy', 'yy.yyy'],
    ['..yy', '..yy', '..y.', '..y.', 'yyy.', 'yy..'],
  ]
    .map(
      (b, i) =>
        `<g class="nd" opacity="0" style="animation-delay:-${i * 2.5}s">${new Kisi(W, H).cap(b, ax + i * 8, ay, { y: i ? '#ff9db0' : '#ffd98a' }).svg()}</g>`,
    )
    .join('');
  const tanda = new Kisi(W, H).cap(['yyyyyyy', '.yyyyy.', '..yyy..', '...y...'], dx + dw - 26, dy + tinggi - 11, { y: '#ffcf6b' });
  const term = layar ? terminal(layar) : { isi: '', gaya: '' };
  gaya += term.gaya;

  const isi =
    `<clipPath id="j"><path d="M${J.x} ${J.y}h${J.w}v${J.h}h-${J.w}z"/></clipPath><clipPath id="d"><path d="M${dx + 4} ${dy + 5}h${dw - 8}v${tinggi - 9}h-${dw - 8}z"/></clipPath>` +
    `${jauh.svg()}<g class="kd">${kedip.svg()}</g><g clip-path="url(#j)">${hujan(J, 31)}</g>${kamar.svg()}<g class="nn">${nyala.svg()}</g>${term.isi}${nada}` +
    tokoh +
    `${depan.svg()}${ketuk}${uap}${dialog.svg()}${teks}<g class="lj">${tanda.svg()}</g>` +
    taruh(kc.k, ...asalKucing(kc.k)) +
    `<g class="kt" opacity="0">${taruh(kc.tutup, ...asalKucing(kc.tutup))}</g>` +
    kc.ekor.map((e, i) => `<g class="e${i}"${i ? ' opacity="0"' : ''}>${taruh(e, ...asalKucing(e))}</g>`).join('');
  return bungkus(W, H, `Halo, saya Abdan! ${polos(SAPA)}`, gaya, isi);
}

for (const nama of Object.keys(TATA)) writeFileSync(fileURLToPath(new URL(`../kuro${nama}.svg`, import.meta.url)), gambar(nama));
