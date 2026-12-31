// Gambar di atas meja yang tidak berubah: laptop penuh stiker, keyboard untuk tautan, dan penutup.
// Jalankan: node assets/sumber/meja.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Kisi, bungkus, lebarTeks } from './piksel.mjs';
import { GAYA_KUCING, dialogKucing, tinggiKucing } from './dialog.mjs';
import { dinding, meja, tepiKayu, tombol } from './ruang.mjs';
import { kucingTidur } from './kamar.mjs';

const label = (s, latar, huruf, k = 1) => {
  const w = lebarTeks(s, k) + 8 * k,
    h = 7 * k + 6;
  return new Kisi(w, h).papan(0, 0, w, h, latar).teks(s, 4 * k, 3, huruf, k);
};
const orbit = (k, cx, cy, a, rx, ry, c) => {
  for (let t = 0; t < 360; t += 2) {
    const u = (t * Math.PI) / 180,
      x = Math.cos(u) * rx,
      y = Math.sin(u) * ry;
    k.px(cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a), c);
  }
};
const atom = (k, cx, cy, r, c) => {
  for (const a of [0, Math.PI / 3, -Math.PI / 3]) orbit(k, cx, cy, a, r, r * 0.38, c);
  return k.oval(cx, cy, r > 8 ? 2 : 1, r > 8 ? 2 : 1, c);
};

export const STIKER = {
  react: () => atom(new Kisi(37, 37).oval(18, 18, 18, 18, '#20232a'), 18, 18, 15, '#61dafb'),
  next: () => label('Next.js', '#111111', '#ffffff'),
  ts: () => new Kisi(30, 30).papan(0, 0, 30, 30, '#3178c6').teks('TS', 6, 13, '#ffffff', 2),
  js: () => new Kisi(30, 30).papan(0, 0, 30, 30, '#f7df1e').teks('JS', 6, 13, '#2b2410', 2),
  tailwind: () => {
    const k = new Kisi(66, 21).papan(0, 0, 66, 21, '#0b1b33');
    for (const [x, y] of [
      [8, 5],
      [3, 10],
    ])
      k.cap(['..www...w', '.wwwww.ww', 'ww..wwwww', 'w....www.'], x, y, { w: '#38bdf8' });
    return k.teks('Tailwind', 21, 7, '#ffffff');
  },
  laravel: () => label('Laravel', '#f0382b', '#ffffff'),
  php: () => new Kisi(48, 26).oval(24, 13, 23, 12, '#777bb3').teksTengah('php', 25, 5, '#23254a', 2).teksTengah('php', 24, 4, '#ffffff', 2),
  mysql: () => new Kisi(39, 15).papan(0, 0, 39, 15, '#eef6fa').teks('My', 4, 4, '#00678c').teks('SQL', 16, 4, '#d9720a'),
  native: () =>
    atom(
      new Kisi(22, 36).papan(0, 0, 22, 36, '#111827').kotak(2, 4, 18, 27, '#1f3b57').kotak(9, 2, 4, 1, '#6b7280').kotak(8, 33, 6, 1, '#6b7280'),
      11,
      17,
      8,
      '#61dafb',
    ),
  expo: () => label('Expo', '#1c2024', '#ffffff'),
  figma: () => {
    const k = new Kisi(20, 28),
      s = (x, y, c, kiri, kanan) => {
        k.kotak(x + (kiri ? 2 : 0), y, 9 - (kiri ? 2 : 0) - (kanan ? 2 : 0), 9, c);
        if (kiri) k.kotak(x, y + 2, 1, 5, c).kotak(x + 1, y + 1, 1, 7, c);
        if (kanan) k.kotak(x + 8, y + 2, 1, 5, c).kotak(x + 7, y + 1, 1, 7, c);
      };
    s(1, 0, '#f24e1e', true);
    s(10, 0, '#ff7262', false, true);
    s(1, 9, '#a259ff', true);
    s(10, 9, '#1abcfe', true, true);
    s(1, 18, '#0acf83', true, true);
    return k;
  },
  git: () => {
    const k = new Kisi(33, 33).bidang(
      [
        [16, 0],
        [33, 16.5],
        [16.5, 33],
        [0, 16.5],
      ],
      '#f05032',
    );
    k.kotak(15, 9, 2, 15, '#ffffff').oval(16, 9, 2, 2, '#ffffff').oval(16, 24, 2, 2, '#ffffff').oval(22, 16, 2, 2, '#ffffff');
    for (let i = 0; i < 5; i++) k.kotak(16 + i, 11 + i, 2, 1, '#ffffff');
    return k;
  },
  kucing: () =>
    new Kisi(33, 28).cap(
      [
        '..KK.....................KK..',
        '..KKKK.................KKKK..',
        '..KpKKKK.............KKKKpK..',
        '..KppKKKKKKKKKKKKKKKKKKKppK..',
        '..KpKKKKKKKKKKKKKKKKKKKKKpK..',
        '..KKKKKKKKKKKKKKKKKKKKKKKKK..',
        '.KKKKKKKKKKKKKKKKKKKKKKKKKKK.',
        '.KKKKyyyyyKKKKKKKKKyyyyyKKKK.',
        'KKKKyyykkyyKKKKKKKyyykkyyKKKK',
        'KKKKyyykkyyKKKKKKKyyykkyyKKKK',
        'KKKKyyykkyyKKKKKKKyyykkyyKKKK',
        'KKKKKyyyyyKKKKKKKKKyyyyyKKKKK',
        'KKKKKKKKKKKKKpppKKKKKKKKKKKKK',
        'rrrKKKKKKKKKKKpKKKKKKKKKKKrrr',
        '.KKKKKKKKKKKpKpKpKKKKKKKKKKK.',
        'rrrKKKKKKKKKKpKpKKKKKKKKKKrrr',
        '..KKKKKKKKKKKKKKKKKKKKKKKKK..',
        '....KKKKKKKKKKKKKKKKKKKKK....',
        '.......KKKKKKKKKKKKKKK.......',
      ],
      2,
      4,
      { K: '#17142c', p: '#ff8fa3', y: '#ffd34d', k: '#17142c', r: '#aeb0dd' },
    ),
  bebek: () => {
    const k = new Kisi(30, 27)
      .oval(14, 19, 13, 7, '#ffcf3d')
      .bidang(
        [
          [0, 10],
          [7, 16],
          [2, 21],
        ],
        '#ffcf3d',
      )
      .oval(19, 8, 7, 7, '#ffcf3d')
      .oval(13, 18, 6, 3, '#f0a92a')
      .kotak(25, 9, 5, 2, '#f0672a')
      .kotak(25, 11, 4, 1, '#c94a1c');
    return k.kotak(20, 5, 2, 3, '#17142c').px(20, 5, '#ffffff').kotak(15, 3, 3, 1, '#fff0b8');
  },
  lelucon: () => {
    const a = 'di laptop saya',
      b = 'jalan kok',
      w = lebarTeks(a) + 10;
    return new Kisi(w, 26)
      .papan(0, 0, w, 26, '#fff4dc')
      .kotak(0, 1, w, 2, '#e2574c')
      .kotak(0, 23, w, 2, '#e2574c')
      .teksTengah(a, w / 2, 5, '#4a2036')
      .teksTengah(b, w / 2, 14, '#c43c33');
  },
  gamepad: () => {
    const k = new Kisi(40, 25).papan(3, 2, 34, 15, '#8a5cc9').oval(8, 15, 7, 8, '#8a5cc9').oval(31, 15, 7, 8, '#8a5cc9').kotak(5, 2, 30, 1, '#b48cf0');
    return k
      .kotak(8, 9, 7, 2, '#ffffff')
      .kotak(10, 7, 3, 6, '#ffffff')
      .oval(28, 11, 1, 1, '#ffcf6b')
      .oval(32, 8, 1, 1, '#ff8f7a')
      .kotak(17, 9, 2, 1, '#e6d8ff')
      .kotak(21, 9, 2, 1, '#e6d8ff');
  },
};

/** Menempel stiker dengan tepi putih dan bayangan, seperti stiker potong sungguhan. */
function tempelStiker(k, nama, x, y) {
  const s = STIKER[nama](),
    ada = (i, j) => i >= 0 && j >= 0 && i < s.w && j < s.h && s.isi[j * s.w + i];
  const tepi = [];
  for (let j = -2; j < s.h + 2; j++)
    for (let i = -2; i < s.w + 2; i++) {
      let dekat = false;
      for (let b = -2; b <= 2 && !dekat; b++)
        for (let a = -2; a <= 2; a++)
          if (Math.abs(a) + Math.abs(b) <= 3 && ada(i + a, j + b)) {
            dekat = true;
            break;
          }
      if (dekat) tepi.push([i, j]);
    }
  for (const [i, j] of tepi) k.px(x + i + 1, y + j + 2, '#4d5578', 0.55);
  for (const [i, j] of tepi) k.px(x + i, y + j, '#ffffff');
  k.tempel(s, x, y);
}

const TATA = {
  laptop: {
    w: 320,
    h: 130,
    isi: [
      ['react', 17, 14],
      ['next', 101, 14],
      ['ts', 62, 17],
      ['js', 175, 15],
      ['tailwind', 98, 33],
      ['php', 213, 13],
      ['kucing', 270, 10],
      ['git', 19, 61],
      ['laravel', 62, 59],
      ['figma', 121, 63],
      ['native', 153, 61],
      ['gamepad', 186, 54],
      ['mysql', 235, 50],
      ['expo', 279, 49],
      ['bebek', 72, 84],
      ['lelucon', 212, 87],
    ],
  },
  hp: {
    w: 200,
    h: 188,
    isi: [
      ['react', 15, 14],
      ['next', 101, 15],
      ['ts', 60, 17],
      ['tailwind', 99, 34],
      ['js', 154, 62],
      ['php', 13, 60],
      ['figma', 68, 56],
      ['laravel', 97, 65],
      ['git', 14, 95],
      ['kucing', 53, 91],
      ['mysql', 97, 88],
      ['native', 163, 101],
      ['gamepad', 110, 111],
      ['expo', 17, 138],
      ['bebek', 58, 130],
      ['lelucon', 98, 146],
    ],
  },
};

function gambarLaptop(hp) {
  const { w: W, h: L, isi } = TATA[hp ? 'hp' : 'laptop'],
    ajakan = `Mau lihat lebih banyak atau kenalan? ${hp ? 'Ketuk' : 'Tekan'} salah satu <tombol besar> di bawah ini.`,
    H = L + 3 + tinggiKucing(ajakan, W - 12) + 8,
    k = meja(new Kisi(W, H), 0, false);
  // tutup laptop
  k.kotak(8, 10, W - 12, L - 14, '#3d2433')
    .papan(5, 5, W - 10, L - 12, '#7f87a8')
    .papan(6, 5, W - 12, L - 14, '#aeb6d6')
    .kotak(7, 5, W - 14, 1, '#e3e8fb')
    .kotak(6, 7, 1, L - 18, '#cbd2ec');
  k.bidang(
    [
      [W * 0.62, 6],
      [W * 0.78, 6],
      [W * 0.5, L - 10],
      [W * 0.34, L - 10],
    ],
    '#ffffff',
    0.13,
  );
  for (const [n, x, y] of isi) tempelStiker(k, n, x, y);
  const kedip = dialogKucing(k, ajakan, 6, L + 3, W - 12);
  return bungkus(
    W,
    H,
    'Tutup laptop penuh stiker: React, Next.js, TypeScript, JavaScript, Tailwind CSS, Laravel, PHP, MySQL, React Native, Expo, Figma, dan Git. Mau lihat lebih banyak atau kenalan? Tekan salah satu tombol besar di bawah ini.',
    GAYA_KUCING,
    k.svg() + kedip,
  );
}

// ---- Keyboard terbelah: tiap belahan satu tautan ----
const RGB = ['#ff4f86', '#ff7a4f', '#ffc94f', '#8fe05f', '#4fd9a8', '#4fc4ff', '#5f8dff', '#9670ff', '#dc62e6', '#ff5fae'];
const TUTS = {
  kiri: { '': ['123456789', 'ZXCVBNM,.'], '-hp': ['12345', 'ZXCVB'] },
  kanan: { '': ['0-=()<>/;', "/?!:;'+*#"], '-hp': ['67890', 'NM,./'] },
};
function gambarKeyboard(sisi, hp, teks, warna) {
  const W = hp ? 100 : 160,
    H = 90,
    kiri = sisi === 'kiri',
    k = meja(new Kisi(W, H), 0, false).kotak(0, 0, 1, H, kiri ? '#5a3545' : '#2c1826'),
    [atas, bawah] = TUTS[sisi][hp ? '-hp' : ''],
    n = atas.length,
    lebar = n * 16 + 8,
    x0 = kiri ? W - lebar - 3 : 4,
    awal = x0 + 5;
  tepiKayu(k, H - 6);
  // kabel pilin yang menghubungkan kedua belahan
  for (let x = kiri ? x0 + lebar : 0; x < (kiri ? W : x0); x++) k.px(x, 13 + (x % 2), '#ffcf6b').px(x, 15 + (x % 2), '#a8741c');
  // badan
  k.papan(x0 + 1, 7, lebar, 76, '#2f1a28');
  k.papan(x0 - 1, 4, lebar + 2, 77, '#0c0a16')
    .papan(x0, 5, lebar, 75, '#1c1938')
    .papan(x0, 5, lebar, 71, '#322d5c')
    .kotak(x0 + 1, 5, lebar - 2, 1, '#6a659a');
  const gx = x0 + 3,
    gw = lebar - 6;
  for (let y = 8; y < 74; y++) for (let x = gx; x < gx + gw; x++) k.isi[y * W + x] = null; // celah untuk cahaya RGB
  const tuts = new Kisi(W, H),
    kecil = (h, x, y) =>
      tuts
        .papan(x, y, 14, 14, '#0e0c20')
        .papan(x, y, 14, 13, '#1f1c3c')
        .papan(x + 1, y, 12, 10, '#3a3664')
        .kotak(x + 2, y, 10, 1, '#625d92')
        .teksTengah(h, x + 7, y + 2, '#e4e0fb');
  [...atas].forEach((h, i) => kecil(h, awal + i * 16, 10));
  [...bawah].forEach((h, i) => kecil(h, awal + i * 16, 59));
  const besar = tombol(new Kisi(W, H), awal - 1, 25, n * 16, 33, teks, warna, { skala: hp ? 1 : 2 });
  const pita = [...RGB, ...RGB].map((c, i) => `<path fill="${c}" d="M${(i * W) / 10} 8h${W / 10}v66h-${W / 10}z"/>`).join('');
  return bungkus(
    W,
    H,
    teks,
    `.w{animation:w 5s steps(40) infinite}@keyframes w{to{transform:translate(-${W}px,0)}}.t{animation:t 5.2s steps(1) ${kiri ? 0 : 2.6}s infinite}@keyframes t{70%{transform:translate(0,2px)}76%{transform:none}}`,
    `<clipPath id="c"><path d="M${gx} 8h${gw}v66h-${gw}z"/></clipPath><g clip-path="url(#c)"><path fill="#0c0a16" d="M0 0h${W}v${H}H0z"/><g opacity=".6"><g class="w">${pita}</g></g></g>${k.svg()}${tuts.svg()}<g class="t">${besar.svg()}</g>`,
  );
}
/** Penutup: kucingnya sudah tidur di atas tombol kode. */
function penutup(hp) {
  const W = hp ? 200 : 320,
    H = hp ? 74 : 62,
    k = dinding(W, H),
    teks = hp
      ? ['Semua gambar di sini', 'dibuat dari kode.', 'Kota dan kamarnya', 'diperbarui tiap hari.']
      : ['Semua gambar di sini dibuat dari kode.', 'Kota dan kamarnya diperbarui tiap hari.'];
  tepiKayu(k, H - 6);
  teks.forEach((s, i) => k.teks(s, hp ? 9 : 12, Math.round((H - 6 - teks.length * 11) / 2) + 2 + i * 11, i < teks.length / 2 ? '#f3efff' : '#b9b5e0'));
  const [tx, ty, tw] = hp ? [126, 26, 68] : [232, 20, 80];
  tombol(k, tx, ty, tw, 32, 'Lihat kode', '#4a4590', { huruf: '#ffffff', ikon: 'atas' });
  const tidur = kucingTidur(tx + Math.floor((tw - 28) / 2), ty - 8, 8);
  return bungkus(W, H, 'Semua gambar di sini dibuat dari kode. Kota dan kamarnya diperbarui tiap hari. Lihat kodenya', tidur.gaya, k.svg() + tidur.isi);
}

const tulis = (n, s) => writeFileSync(fileURLToPath(new URL(`../${n}`, import.meta.url)), s);
for (const hp of [false, true]) {
  const akhir = hp ? '-hp.svg' : '.svg';
  tulis('laptop' + akhir, gambarLaptop(hp));
  tulis('portofolio' + akhir, gambarKeyboard('kiri', hp, 'Portofolio', '#ffcf6b'));
  tulis('linkedin' + akhir, gambarKeyboard('kanan', hp, 'LinkedIn', '#8fd6ff'));
  tulis('penutup' + akhir, penutup(hp));
}
