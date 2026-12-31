// Gambar yang tidak berubah: laptop penuh stiker dan tombol keyboard untuk tautan.
// Jalankan: node assets/sumber/meja.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Kisi, bungkus, campur, lebarTeks } from './piksel.mjs';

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

function gambarLaptop(ukuran) {
  const { w: W, h: H, isi } = TATA[ukuran],
    k = new Kisi(W, H).kotak(0, 0, W, H, '#5a3545');
  for (let y = 6; y < H; y += 13) k.kotak((y * 7) % 60, y, W - ((y * 11) % 120), 1, '#4c2b3b');
  // tutup laptop
  k.kotak(8, 10, W - 12, H - 14, '#3d2433')
    .papan(5, 5, W - 10, H - 12, '#7f87a8')
    .papan(6, 5, W - 12, H - 14, '#aeb6d6')
    .kotak(7, 5, W - 14, 1, '#e3e8fb')
    .kotak(6, 7, 1, H - 18, '#cbd2ec');
  k.bidang(
    [
      [W * 0.62, 6],
      [W * 0.78, 6],
      [W * 0.5, H - 10],
      [W * 0.34, H - 10],
    ],
    '#ffffff',
    0.13,
  );
  for (const [n, x, y] of isi) tempelStiker(k, n, x, y);
  return bungkus(
    W,
    H,
    'Tutup laptop penuh stiker: React, Next.js, TypeScript, JavaScript, Tailwind CSS, Laravel, PHP, MySQL, React Native, Expo, Figma, dan Git',
    '',
    k.svg(),
  );
}

function gambarTombol(teks, warna) {
  const w = lebarTeks(teks) + 20,
    h = 26,
    k = new Kisi(w, h),
    gelap = campur(warna, '#0c0a16', 0.45);
  k.papan(0, 1, w, h - 1, '#0c0a16')
    .papan(1, 2, w - 2, h - 3, gelap)
    .papan(3, 2, w - 6, h - 9, warna)
    .kotak(4, 2, w - 8, 1, campur(warna, '#ffffff', 0.55));
  k.teks(teks, 10, 7, '#17142c');
  return bungkus(w, h, teks, '', k.svg());
}

const tulis = (n, s) => writeFileSync(fileURLToPath(new URL(`../${n}`, import.meta.url)), s);
tulis('laptop.svg', gambarLaptop('laptop'));
tulis('laptop-hp.svg', gambarLaptop('hp'));
tulis('tombol-portofolio.svg', gambarTombol('Portofolio', '#ffcf6b'));
tulis('tombol-linkedin.svg', gambarTombol('LinkedIn', '#8fd6ff'));
