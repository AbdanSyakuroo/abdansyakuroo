// Tiga karya di dalam monitor, masing-masing dengan adegan piksel yang bergerak.
// Jalankan: node assets/sumber/karya.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Kisi, acak, bungkus, campur, lebarTeks } from './piksel.mjs';
import { dinding, meja, tepiKayu, tombol } from './ruang.mjs';

const L = 89,
  T = 58; // ukuran layar monitor
const layar = () => new Kisi(L, T);
const tebal = (k, s, x, y, c) => k.teks(s, x, y, c).teks(s, x + 1, y, c);

/** Foodie: meja putar berisi hidangan, seperti halaman depannya. */
function foodie() {
  const k = layar().kotak(0, 0, L, T, '#ffbd12'),
    hijau = '#12392b';
  k.oval(56, 84, 56, 52, '#ffcf52');
  k.kotak(4, 3, 12, 2, hijau).kotak(46, 3, 6, 1, hijau).kotak(55, 3, 6, 1, hijau).kotak(64, 3, 6, 1, hijau).papan(74, 1, 12, 5, hijau);
  tebal(k, 'Diantar', 4, 11, hijau);
  tebal(k, 'hangat', 4, 20, hijau);
  // piring di tepi kiri dan kanan
  const piring = (g, cx, cy, r) =>
    g
      .oval(cx, cy, r, r, hijau)
      .oval(cx, cy, r - 1, r - 1, '#fffaf0')
      .oval(cx, cy, r - 3, r - 3, '#e8dcc4')
      .oval(cx, cy, r - 4, r - 4, '#4b3a3f');
  piring(k, 2, 49, 12).oval(-1, 46, 3, 3, '#f08a4b').oval(4, 51, 3, 2, '#fff1d6').oval(5, 45, 2, 2, '#6fb23a').oval(0, 53, 2, 2, '#e2574c');
  piring(k, 88, 47, 12).oval(85, 44, 3, 3, '#6fb23a').oval(87, 51, 3, 2, '#ff8fa3').oval(82, 49, 2, 2, '#ffe066');
  k.papan(41, 46, 37, 11, hijau).kotak(43, 47, 33, 1, '#2f6d55').teks('Pesan', 45, 48, '#ffe19a');
  // piring utama berputar pelan: 16 gambar per putaran
  const isi = [
    [0.1, 9, 5, 4, '#f08a4b', '#ffb27a'],
    [0.75, 8.5, 4.6, 3.6, '#f08a4b', '#ffb27a'],
    [1.5, 9.4, 4.4, 4, '#5da130', '#8ccf4f'],
    [2.2, 8.6, 4, 3.6, '#5da130', '#8ccf4f'],
    [2.95, 9.4, 3.8, 3.4, '#fff6e6', '#ffcf3d'],
    [3.65, 9, 4.2, 3.6, '#e2574c', '#ff8a6e'],
    [4.35, 9.2, 4.2, 3.6, '#7d3f8f', '#b06fc4'],
    [5.05, 9, 4, 3.8, '#ffe066', '#fff3a8'],
    [5.7, 9.2, 3.8, 3.4, '#5da130', '#8ccf4f'],
  ];
  const cx = 60,
    cy = 26,
    N = 16;
  k.oval(cx + 1, cy + 2, 18, 18, '#d99a00')
    .oval(cx, cy, 18, 18, hijau)
    .oval(cx, cy, 17, 17, '#fffaf0')
    .oval(cx, cy, 15, 15, '#e8dcc4')
    .oval(cx, cy, 14, 14, '#3f6b34');
  let gerak = '',
    gaya = '';
  for (let n = 0; n < N; n++) {
    const g = layar();
    g.oval(cx, cy, 14, 14, '#3f6b34');
    for (const [a, r, rx, ry, c, t] of isi) {
      const s = a + (n / N) * Math.PI * 2,
        x = Math.round(cx + Math.cos(s) * r),
        y = Math.round(cy + Math.sin(s) * r);
      g.oval(x, y, rx, ry, c).oval(x - 1, y - 1, rx * 0.45, ry * 0.45, t);
    }
    g.oval(cx, cy, 4, 4, '#f08a4b').oval(cx - 1, cy - 1, 2, 2, '#ffb27a');
    // rapikan ke dalam piring
    for (let y = 0; y < T; y++) for (let x = 0; x < L; x++) if (Math.hypot(x - cx, y - cy) > 14.6) g.isi[y * L + x] = null;
    gerak += `<g class="f" style="animation-delay:-${(4.8 * (1 - n / N)).toFixed(2)}s"${n ? ' opacity="0"' : ''}>${g.svg()}</g>`;
  }
  gaya = `.f{animation:f 4.8s steps(1) infinite}@keyframes f{0%{opacity:1}${(100 / N).toFixed(2)}%{opacity:0}}`;
  return { diam: k, gerak, gaya };
}

/** NipponVibes: shinkansen lewat di depan Gunung Fuji. */
function nippon() {
  const k = layar(),
    langit = ['#2f6cb0', '#3f7fc0', '#5795cf', '#78add9', '#a3c6de', '#d9d6c6', '#f4d3a4', '#f7bf87'];
  for (let y = 0; y < 41; y++) {
    const f = (y / 41) * (langit.length - 1),
      i = Math.floor(f);
    for (let x = 0; x < L; x++) k.px(x, y, langit[i + (f - i > 0.8 || (f - i > 0.5 && (x + y) % 2) ? 1 : 0)]);
  }
  k.teks('Jepang', 11, 5, '#4f86b8', 2).teks('Jepang', 10, 4, '#ffffff', 2);
  // Fuji menutup kaki huruf, sama seperti di webnya
  k.isiAlur('M2 41 Q26 33 37 18 L41 15 L49 15 L53 18 Q64 33 88 41 Z', '#51618f').isiAlur('M49 15 L53 18 Q64 33 88 41 L52 41 Q54 30 47 15 Z', '#3f4d78');
  k.isiAlur('M31 25 Q35 21 37 18 L41 15 L49 15 L53 18 Q55 21 59 25 L55 24 L53 29 L50 24 L46 31 L43 25 L39 29 L36 24 Z', '#ffffff').isiAlur(
    'M47 15 L49 15 L53 18 Q55 21 59 25 L55 24 L53 29 L50 24 Z',
    '#cfd9ee',
  );
  k.isiAlur('M0 34 Q10 33 20 38 L30 41 L0 41 Z', '#22384a').isiAlur('M89 32 Q76 33 68 38 L58 41 L89 41 Z', '#1b2f40');
  // danau
  k.kotak(0, 41, L, 17, '#2f5f8f').kotak(0, 41, L, 1, '#f4d3a4');
  const r = acak(9);
  for (let i = 0; i < 26; i++) k.kotak(Math.floor(r() * L), 43 + Math.floor(r() * 14), 3 + Math.floor(r() * 9), 1, r() < 0.5 ? '#4a80b0' : '#6f9fc4');
  k.isiAlur('M30 43 L46 55 L60 43 Z', '#3b5583', 0.5);
  // jembatan
  for (let x = 3; x < L; x += 14) k.kotak(x, 49, 3, 9, '#8d97ad').kotak(x, 49, 1, 9, '#c4ccdc');
  k.kotak(0, 47, L, 3, '#aeb7ca').kotak(0, 47, L, 1, '#e6ebf5');
  // kereta
  const s = new Kisi(74, 12);
  s.isiAlur('M0 2 L56 2 Q66 3 73 9 Q73 11 70 11 L0 11 Z', '#17213a')
    .isiAlur('M0 3 L56 3 Q65 4 72 9 Q72 10 70 10 L0 10 Z', '#fbfcff')
    .kotak(0, 8, 71, 1, '#d8343f')
    .kotak(0, 9, 70, 1, '#cdd5e6');
  for (let x = 2; x < 48; x += 5) s.kotak(x, 5, 3, 2, '#f2a640');
  s.isiAlur('M55 4 L60 4 Q63 5 65 7 L55 7 Z', '#24345c')
    .kotak(56, 4, 4, 1, '#7fa8e0')
    .kotak(68, 8, 3, 1, '#fff3a8')
    .kotak(24, 3, 1, 5, '#cdd5e6')
    .kotak(49, 3, 1, 5, '#cdd5e6');
  // kartu pencarian di depan
  const d = layar()
    .papan(4, 42, 27, 14, '#ffffff')
    .kotak(7, 45, 14, 1, '#23304f')
    .kotak(7, 47, 10, 1, '#23304f')
    .kotak(7, 51, 6, 2, '#b9c2d6')
    .papan(20, 50, 9, 4, '#d8343f');
  return {
    diam: k,
    gerak: `<g transform="translate(9 36)"><g class="s">${s.svg()}</g></g>${d.svg()}`,
    gaya: '.s{animation:s 6s linear infinite}@keyframes s{0%{transform:translate(-88px,0)}62%,100%{transform:translate(92px,0)}}',
  };
}

/** Dungeon Horde: layar judul gamenya, dengan jagoan yang dikepung. */
function dungeon() {
  const k = layar();
  for (let y = 0; y < T; y += 8)
    for (let x = 0; x < L; x += 8)
      k.kotak(x, y, 8, 8, ((x + y) >> 3) % 2 ? '#2f2724' : '#292120')
        .kotak(x, y + 7, 8, 1, '#211a1a')
        .kotak(x + 7, y, 1, 8, '#211a1a');
  const r = acak(4);
  for (let i = 0; i < 12; i++) k.kotak(Math.floor(r() * L), Math.floor(r() * T), 2, 1, '#41352f');
  k.teks('DUNGEON', 5, 5, '#7d4a12', 2).teks('DUNGEON', 4, 3, '#ffcf4a', 2).teks('HORDE', 17, 21, '#7a1d24', 2).teks('HORDE', 16, 19, '#ff6152', 2);
  for (const [s, x, y] of [
    ['DUNGEON', 4, 3],
    ['HORDE', 16, 19],
  ]) {
    // baris atas huruf lebih terang
    const h = new Kisi(L, T).teks(s, x, y, '#ffffff', 2);
    for (let i = 0; i < L; i++) for (let j = y; j < y + 2; j++) if (h.warna(i, j)) k.px(i, j, s === 'HORDE' ? '#ff9a86' : '#fff0a8');
  }
  const pahlawan = [
      '...hhhh....',
      '..hhhhhh...',
      '..hssssh..w',
      '..sksksh..w',
      '..ssssss.w.',
      '.rrrrrrr.w.',
      'rrbbbbbryy.',
      '.sbbbbbs...',
      '..bbbbb....',
      '..n...n....',
      '..n...n....',
    ],
    pp = { h: '#8a5a2c', s: '#f0bd94', k: '#17142c', r: '#d8343f', b: '#4a7fd0', w: '#e6ecff', y: '#ffcf4a', n: '#3a2b45' };
  const lendir = [
      ['..ggggg..', '.ggggggg.', 'ggkgggkgg', 'ggkgggkgg', 'ggggggggg', 'dgggggggd'],
      ['.........', '..ggggg..', '.ggggggg.', 'ggkgggkgg', 'ggkgggkgg', 'dgggggggd'],
    ],
    tengkorak = [
      ['.wwwww.', 'wwwwwww', 'wkkwkkw', 'wwwkwww', '.wwwww.', '..w.w..', '.wwwww.', 'w.www.w', '..w.w..', '..w..w.'],
      ['.wwwww.', 'wwwwwww', 'wkkwkkw', 'wwwkwww', '.wwwww.', '..w.w..', 'wwwwwww', '..www..', '..w.w..', '.w..w..'],
    ];
  const bayang = layar().kotak(39, 55, 10, 1, '#1a1414');
  k.tempel(bayang, 0, 0);
  const jalan = (f, x, y, p, balik, kelas) =>
    `<g class="${kelas}">${[0, 1].map((i) => `<g class="g${i}"${i ? ' opacity="0"' : ''}>${layar().cap(f[i], x, y, p, balik).svg()}</g>`).join('')}</g>`;
  const h = { g: '#6fcf5a', d: '#3f8f3c', k: '#17142c' },
    u = { g: '#b06fe0', d: '#6b3f96', k: '#17142c' },
    w = { w: '#e8e4da', k: '#2a1f22' };
  // tebasan pedang melingkar
  const tebas = layar();
  for (let a = -70; a < 60; a += 4)
    tebas
      .px(45 + Math.cos((a * Math.PI) / 180) * 13, 49 + Math.sin((a * Math.PI) / 180) * 9, '#bfe8ff')
      .px(45 + Math.cos((a * Math.PI) / 180) * 12, 49 + Math.sin((a * Math.PI) / 180) * 8, '#ffffff');
  const obor = [0, 1].map((i) =>
    [2, 82]
      .map((x) =>
        layar()
          .kotak(x + 1, 42, 3, 6, '#6b4630')
          .cap(i ? ['..o..', '.oyo.', '.oyo.', 'oywyo', '.ooo.'] : ['.o...', '.oo..', 'oyyo.', 'oywyo', '.ooo.'], x, 37, {
            o: '#ff7a2e',
            y: '#ffcf4a',
            w: '#fff7d6',
          })
          .svg(),
      )
      .join(''),
  );
  return {
    diam: k,
    gerak:
      `<g class="g0">${obor[0]}</g><g class="g1" opacity="0">${obor[1]}</g>` +
      jalan(lendir, 12, 49, h, false, 'ka') +
      jalan(tengkorak, 22, 38, w, false, 'ka') +
      jalan(lendir, 68, 40, u, true, 'ki') +
      jalan(tengkorak, 62, 47, w, true, 'ki') +
      `<g class="gp">${layar().cap(pahlawan, 39, 44, pp).svg()}</g><g class="gt" opacity="0">${tebas.svg()}</g>`,
    gaya:
      '.g0{animation:g0 .5s steps(1) infinite}@keyframes g0{50%{opacity:0}}.g1{animation:g1 .5s steps(1) infinite}@keyframes g1{0%{opacity:0}50%{opacity:1}}' +
      '.ka{animation:ka 3s steps(9) infinite}@keyframes ka{0%{transform:translate(-26px,0)}80%,100%{transform:translate(4px,0)}}' +
      '.ki{animation:ki 3s steps(9) infinite}@keyframes ki{0%{transform:translate(26px,0)}80%,100%{transform:translate(-4px,0)}}' +
      '.gp{animation:gp .5s steps(1) infinite}@keyframes gp{50%{transform:translate(0,-1px)}}.gt{animation:gt 1.5s steps(1) infinite}@keyframes gt{0%{opacity:0}40%{opacity:1}52%{opacity:0}}',
  };
}

const KARYA = {
  foodie: {
    judul: 'Foodie',
    adegan: foodie,
    warna: '#ffbd12',
    teks: ['Pesan makanan', 'dari meja putar'],
    buka: 'Buka web',
    alt: 'Foodie, web pesan makanan dengan meja putar. Buka webnya',
  },
  nipponvibes: {
    judul: 'NipponVibes',
    adegan: nippon,
    warna: '#ef6157',
    teks: ['Paket wisata ke', 'enam kota Jepang'],
    buka: 'Buka web',
    alt: 'NipponVibes, web paket wisata ke enam kota di Jepang. Buka webnya',
  },
  'dungeon-horde': {
    judul: 'Dungeon Horde',
    adegan: dungeon,
    warna: '#a577e6',
    teks: ['Bertahan sampai', 'Raja Iblis tumbang'],
    buka: 'Mainkan',
    alt: 'Dungeon Horde, game pixel bertahan sampai Raja Iblis. Mainkan',
  },
};

function monitor(k, x, y, warna, judul) {
  const w = 99,
    h = 77,
    o = '#0c0a16',
    t = campur(warna, '#ffffff', 0.5),
    g = campur(warna, '#0c0a16', 0.42);
  k.kotak(x + 36, y + h, 27, 5, g)
    .kotak(x + 36, y + h, 27, 1, o)
    .papan(x + 26, y + h + 4, 47, 5, o)
    .kotak(x + 27, y + h + 5, 45, 2, warna)
    .kotak(x + 27, y + h + 5, 45, 1, t);
  k.papan(x - 1, y - 1, w + 2, h + 2, o)
    .papan(x, y, w, h, warna)
    .kotak(x + 1, y, w - 2, 1, t)
    .kotak(x, y + 1, 1, h - 2, t)
    .kotak(x + w - 1, y + 1, 1, h - 2, g)
    .kotak(x + 1, y + h - 1, w - 2, 1, g);
  k.papan(x + 4, y + 4, L + 2, T + 2, g)
    .kotak(x + 4, y + 5, 1, T, o)
    .kotak(x + 5, y + 4, L, 1, o);
  if (judul) k.teks(judul, x + 6, y + 67, '#17142c');
  else for (let i = 0; i < 9; i++) k.kotak(x + 7 + i * 3, y + 69, 1, 4, g);
  k.kotak(x + w - 11, y + 69, 4, 4, o).kotak(x + w - 10, y + 70, 2, 2, '#7ff0c0');
  return [x + 5, y + 5];
}

/** Satu kolom di laptop: monitor di atas meja, keterangan, lalu tombol. */
function kolom(nama) {
  const d = KARYA[nama],
    W = 107,
    H = 142,
    k = dinding(W, H, 88);
  meja(k, 88);
  k.kotak(0, 0, 1, 88, '#14112b')
    .kotak(1, 0, 1, 88, '#262250')
    .kotak(0, 91, 1, H - 91, '#2c1826');
  const [x, y] = monitor(k, 4, 5, d.warna, d.judul),
    a = d.adegan();
  d.teks.forEach((s, i) => k.teksTengah(s, W / 2, 98 + i * 10, '#f6e6e2'));
  tombol(k, 13, 120, W - 26, 22, d.buka, d.warna);
  return bungkus(W, H, d.alt, a.gaya, `${k.svg()}<svg x="${x}" y="${y}" width="${L}" height="${T}" viewBox="0 0 ${L} ${T}">${a.diam.svg()}${a.gerak}</svg>`);
}
/** Satu baris di HP: monitor di kiri, keterangan dan tombol di kanan. */
function baris(nama) {
  const d = KARYA[nama],
    W = 200,
    H = 101,
    k = dinding(W, H);
  tepiKayu(k, H - 6);
  const [x, y] = monitor(k, 5, 6, d.warna),
    a = d.adegan();
  // keterangan dipotong supaya muat di kolom kanan
  k.teks(d.judul, 111, 14, campur(d.warna, '#ffffff', 0.25));
  d.teks
    .join(' ')
    .split(' ')
    .reduce((b, s) => {
      if (b.length && lebarTeks(b.at(-1) + ' ' + s) <= 84) b[b.length - 1] += ' ' + s;
      else b.push(s);
      return b;
    }, [])
    .forEach((s, i) => k.teks(s, 111, 27 + i * 10, '#d9d5f0'));
  tombol(k, 110, 62, 80, 28, d.buka, d.warna);
  return bungkus(W, H, d.alt, a.gaya, `${k.svg()}<svg x="${x}" y="${y}" width="${L}" height="${T}" viewBox="0 0 ${L} ${T}">${a.diam.svg()}${a.gerak}</svg>`);
}
/** Tombol menuju kodenya, satu per karya. */
function tombolKode(nama, hp) {
  const d = KARYA[nama],
    W = hp ? 67 : 107,
    H = hp ? 42 : 37,
    k = meja(new Kisi(W, H), 0, false).kotak(0, 0, 1, H, '#2c1826');
  tombol(k, hp ? 2 : 13, hp ? 5 : 4, hp ? W - 4 : W - 26, hp ? 32 : 26, hp ? d.judul.split(/(?=V)| /)[0] : 'Lihat kode', '#3b3874', {
    huruf: '#ffffff',
    ikon: hp ? 'atas' : true,
  });
  return bungkus(W, H, `Kode ${d.judul} di GitHub`, '', k.svg());
}
const tulis = (n, s) => writeFileSync(fileURLToPath(new URL(`../${n}.svg`, import.meta.url)), s);
for (const nama of Object.keys(KARYA)) {
  tulis(nama, kolom(nama));
  tulis(nama + '-hp', baris(nama));
  tulis('kode-' + nama, tombolKode(nama));
  tulis('kode-' + nama + '-hp', tombolKode(nama, true));
}
