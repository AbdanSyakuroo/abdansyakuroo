// Kota Bogor malam hari. Satu gedung = satu bulan, satu jendela menyala = satu commit.
// Bulan tanpa commit menjadi taman.
import { Kisi, KUCING, PALET_KUCING, acak, bungkus, campur, lebarTeks } from './piksel.mjs';
import { GAYA_KUCING, dialogKucing, tinggiKucing } from './dialog.mjs';
import { tepiKayu } from './ruang.mjs';

const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export const namaBulan = (kunci, pendek) => {
  const [t, b] = kunci.split('-');
  return `${pendek ? BULAN[b - 1].slice(0, 3) : BULAN[b - 1]} ${t}`;
};

const LANGIT = ['#121838', '#151d43', '#1a244f', '#202c5c', '#283569', '#323f77', '#404a86', '#535394', '#68599b', '#7e61a0', '#9569a1'];
const TEMBOK = ['#231f4c', '#2c2659', '#1f1d47', '#342b62', '#292556'];
const LAMPU = ['#ffcf6b', '#ffcf6b', '#ffe19a', '#ffb74d', '#ffcf6b', '#a8e4ff'];

const kolomUntuk = (n) => (n <= 1 ? 1 : n <= 4 ? 2 : n <= 12 ? 3 : Math.max(4, Math.ceil(n / 12)));
const lebarUntuk = (n) => kolomUntuk(n) * 3 + 3;

/** Menata bulan-bulan supaya pas selebar gambar. Bulan terlama dilepas kalau tidak muat. */
function tata(bulan, W) {
  const TAMAN = 5;
  let tampil = [...bulan];
  const total = (b) => b.reduce((s, [, n]) => s + (n ? lebarUntuk(n) : TAMAN), 0);
  while (total(tampil) > W) tampil.shift();
  let sisa = W - total(tampil);
  const kosong = tampil.filter(([, n]) => !n).length;
  let x = kosong ? 0 : Math.floor(sisa / 2);
  let ke = 0;
  return tampil.map(([kunci, n]) => {
    let w = n ? lebarUntuk(n) : TAMAN;
    if (!n) w += Math.floor((sisa * (ke + 1)) / kosong) - Math.floor((sisa * ke++) / kosong);
    const petak = { kunci, n, x, w };
    x += w;
    return petak;
  });
}

const pohon = (k, x, dasar, r, tua) => {
  const [a, b, c] = tua ? ['#1d4a45', '#28635a', '#347a68'] : ['#23564c', '#317264', '#419079'];
  k.kotak(x, dasar - r, 2, r, '#4a3240');
  k.oval(x + 0.5, dasar - r - r * 0.9, r, r * 0.95, a);
  k.oval(x, dasar - r - r * 1.05, r * 0.72, r * 0.66, b);
  k.oval(x - r * 0.25, dasar - r - r * 1.35, r * 0.36, r * 0.3, c);
};

const RUSA = ['.b..b.....', '..bb......', '.dBB......', '.BBB......', '...BBBBBBw', '...BwBwBB.', '...BBBBBB.', '...B.B.B.B', '...B.B.B.B'];
const PALET_RUSA = { B: '#c98a5a', w: '#f3dcc0', b: '#8a6a58', d: '#5c3b33' };

function tugu(k, x, dasar) {
  // Tugu Kujang: tiang batu dengan bilah kujang di puncaknya
  const batu = '#b9b3d6',
    gelap = '#7d78a8';
  k.kotak(x - 8, dasar - 3, 17, 3, gelap)
    .kotak(x - 6, dasar - 6, 13, 3, batu)
    .kotak(x + 3, dasar - 6, 4, 3, gelap);
  k.bidang(
    [
      [x - 3, dasar - 6],
      [x - 2, dasar - 40],
      [x + 3, dasar - 40],
      [x + 4, dasar - 6],
    ],
    batu,
  );
  k.bidang(
    [
      [x + 1, dasar - 6],
      [x + 1, dasar - 40],
      [x + 3, dasar - 40],
      [x + 4, dasar - 6],
    ],
    gelap,
  );
  k.kotak(x - 3, dasar - 42, 7, 2, '#ffcf6b');
  k.cap(['...yy.', '..yyyy', '.yyoy.', '.yyyy.', 'yyoy..', 'yyyy..', '.yyoy.', '..yyy.', '..yy..', '..yy..'], x - 2, dasar - 52, {
    y: '#ffd98a',
    o: '#8a6330',
  });
}

function gerobak(k, x, dasar) {
  k.kotak(x, dasar - 14, 15, 3, '#e2574c')
    .kotak(x + 3, dasar - 14, 3, 3, '#fff4dc')
    .kotak(x + 9, dasar - 14, 3, 3, '#fff4dc');
  k.kotak(x + 1, dasar - 11, 1, 5, '#8a6a58').kotak(x + 13, dasar - 11, 1, 5, '#8a6a58');
  k.kotak(x + 2, dasar - 11, 11, 5, '#ffcf6b').kotak(x + 5, dasar - 9, 5, 3, '#aeb6d6');
  k.kotak(x, dasar - 6, 15, 4, '#3f8fb0').kotak(x, dasar - 6, 15, 1, '#7cc6de');
  k.oval(x + 4, dasar - 2, 2, 2, '#0c0a16').oval(x + 11, dasar - 2, 2, 2, '#0c0a16');
}

function angkot() {
  const k = new Kisi(33, 15);
  k.kotak(5, 0, 24, 1, '#2f7d46').kotak(4, 1, 26, 6, '#46b063').kotak(1, 6, 29, 6, '#46b063').kotak(1, 10, 29, 2, '#2f7d46');
  k.kotak(5, 2, 5, 4, '#bfe8ff').kotak(12, 2, 5, 4, '#ffe19a').kotak(18, 2, 5, 4, '#ffe19a').kotak(24, 2, 5, 4, '#ffe19a');
  k.kotak(13, 3, 2, 3, '#5c3b33').kotak(20, 3, 2, 3, '#5c3b33').kotak(12, 7, 17, 1, '#fff4dc').kotak(1, 7, 2, 2, '#fff7d6').kotak(29, 7, 1, 2, '#e2574c');
  k.oval(7, 12, 2.4, 2.4, '#0c0a16').oval(24, 12, 2.4, 2.4, '#0c0a16').px(7, 12, '#aeb6d6').px(24, 12, '#aeb6d6');
  return k;
}

const CERITA = 'Tugas saya menyalakan lampu: <satu jendela> untuk <satu commit>. Satu [gedung] itu [satu bulan], dan bulan yang kosong jadi «taman».';

export function gambarKota(data, { hp = false } = {}) {
  const W = hp ? 200 : 320,
    TANAH = hp ? 136 : 122,
    DIALOG = TANAH + 27,
    H = DIALOG + tinggiKucing(CERITA, W - 12) + 11,
    r = acak(11);
  const petak = tata(data.bulan, W);
  const terlihat = petak.reduce((s, p) => s + p.n, 0);
  const k = new Kisi(W, H);

  for (let y = 0; y < TANAH; y++) {
    const f = (y / TANAH) * (LANGIT.length - 1),
      i = Math.floor(f);
    for (let x = 0; x < W; x += 2) k.kotak(x, y, 2, 1, LANGIT[i + (f - i > 0.82 || (f - i > 0.6 && ((x >> 1) + y) % 2 === 0) ? 1 : 0)]);
  }
  for (let i = 0; i < W / 9; i++) k.px(Math.floor(r() * W), 8 + Math.floor(r() * 56), r() < 0.4 ? '#cfd8ff' : '#6f7cbf');
  const bx = W - (hp ? 26 : 38),
    by = hp ? 58 : 32;
  k.oval(bx, by, 21, 21, '#fff0c9', 0.08)
    .oval(bx, by, 17, 17, '#fff0c9', 0.13)
    .oval(bx, by, 13, 13, '#ffeec4')
    .oval(bx + 5, by - 4, 3, 3, '#ecd3a4')
    .oval(bx + 5.6, by - 3.4, 2, 2, '#f8e3b6')
    .oval(bx - 5, by + 4, 2, 2, '#ecd3a4')
    .oval(bx + 4, by + 7, 2, 1.4, '#ecd3a4')
    .kotak(bx - 6, by - 6, 3, 2, '#ecd3a4');

  // Gunung Salak dan kota di kejauhan
  const g = TANAH - 62;
  const punggung = [
    [0, 34],
    [0.1, 28],
    [0.2, 30],
    [0.36, 22],
    [0.47, 9],
    [0.52, 13],
    [0.57, 2],
    [0.62, 10],
    [0.66, 6],
    [0.76, 24],
    [0.88, 30],
    [1, 27],
  ];
  k.bidang([...punggung.map(([x, y]) => [x * W, g + y]), [W, TANAH], [0, TANAH]], '#3a3670');
  k.bidang(
    [
      [0.47 * W, g + 9],
      [0.52 * W, g + 13],
      [0.57 * W, g + 2],
      [0.6 * W, g + 9],
      [0.555 * W, g + 17],
      [0.52 * W, g + 24],
      [0.49 * W, g + 18],
      [0.42 * W, g + 24],
    ],
    '#4d4886',
  );
  for (let x = 0; x < W;) {
    const w = 6 + Math.floor(r() * 9),
      h = 10 + Math.floor(r() * 16);
    k.kotak(x, TANAH - h, w, h, '#2b2860');
    for (let i = 0; i < 3; i++) if (r() < 0.55) k.px(x + 1 + Math.floor(r() * (w - 2)), TANAH - h + 2 + Math.floor(r() * (h - 4)), '#8f7a80');
    x += w;
  }

  // Jalan basah
  k.kotak(0, TANAH, W, 3, '#4b4377')
    .kotak(0, TANAH, W, 1, '#6a609c')
    .kotak(0, TANAH + 3, W, 12, '#1a1737')
    .kotak(0, TANAH + 15, W, H - TANAH - 15, '#0f0d22');
  for (let x = 4; x < W; x += 16) k.kotak(x, TANAH + 9, 7, 1, '#4b4377');

  // Taman: gabungkan bulan kosong yang berurutan
  const taman = [];
  petak.forEach((p, i) => {
    if (p.n) return;
    const akhir = taman.at(-1);
    if (akhir && petak[i - 1] && !petak[i - 1].n) akhir.w += p.w;
    else taman.push({ x: p.x, w: p.w });
  });
  const besar = [...taman].sort((a, b) => b.w - a.w);
  for (const t of taman) {
    const urut = besar.indexOf(t);
    k.kotak(t.x, TANAH - 1, t.w, 2, '#2f6d58');
    for (let x = t.x + 3; x < t.x + t.w - 2; x += 7 + Math.floor(r() * 3)) pohon(k, x, TANAH, 4 + Math.floor(r() * 3), r() < 0.5);
    if (urut === 0 && t.w >= 24) tugu(k, t.x + Math.floor(t.w / 2), TANAH);
    if (urut === 1 && t.w >= 24) k.cap(RUSA, t.x + 4, TANAH - 9, PALET_RUSA).cap(RUSA, t.x + t.w - 13, TANAH - 9, PALET_RUSA, true);
    if (urut === 2 && t.w >= 16) gerobak(k, t.x + Math.floor((t.w - 15) / 2), TANAH);
  }

  // Gedung
  const lampu = [],
    kedip = new Kisi(W, H);
  petak.forEach((p, i) => {
    p.atas = TANAH;
    if (!p.n) return;
    const kol = kolomUntuk(p.n),
      lantai = Math.ceil(p.n / kol),
      h = lantai * 5 + 12,
      x = p.x,
      w = p.w - 1,
      y = TANAH - h,
      c = TEMBOK[i % TEMBOK.length];
    p.atas = y;
    k.kotak(x, y, w, h, c)
      .kotak(x, y, w, 1, campur(c, '#a9a4e6', 0.45))
      .kotak(x, y, 1, h, campur(c, '#a9a4e6', 0.22))
      .kotak(x + w - 1, y + 1, 1, h - 1, campur(c, '#0c0a16', 0.4));
    // pintu dan kanopi
    k.kotak(x + 1, TANAH - 8, w - 2, 1, ['#e2574c', '#46b063', '#ffbd3d'][i % 3]).kotak(x + Math.floor(w / 2) - 1, TANAH - 6, 3, 6, '#ffe19a', 0.8);
    // toren air atau antena
    if (w >= 11 && i % 2)
      k.kotak(x + w - 6, y - 5, 4, 4, '#e8793a')
        .kotak(x + w - 6, y - 5, 1, 4, '#ffa869')
        .kotak(x + w - 6, y - 1, 1, 1, '#6a609c')
        .kotak(x + w - 3, y - 1, 1, 1, '#6a609c');
    else if (w >= 11)
      k
        .kotak(x + 5, y - 9, 1, 9, '#8a86bd')
        .kotak(x + 2, y - 9, 7, 1, '#cfcbea')
        .kotak(x + 3, y - 7, 5, 1, '#cfcbea')
        .kotak(x + 4, y - 5, 3, 1, '#cfcbea') && kedip.kotak(x + w - 3, y - 2, 1, 2, '#ff5a5a');
    const l = new Kisi(W, H);
    for (let j = 0; j < lantai * kol; j++) {
      const lx = x + 2 + (j % kol) * 3,
        ly = y + h - 14 - Math.floor(j / kol) * 5,
        c2 = LAMPU[Math.floor(r() * LAMPU.length)];
      if (j < p.n) l.kotak(lx, ly, 2, 3, c2);
      else k.kotak(lx, ly, 2, 3, campur(c, '#0c0a16', 0.45));
      if (j < p.n) k.kotak(lx, ly, 2, 3, campur(c, c2, 0.12));
    }
    // pantulan lampu di jalan basah
    for (let q = 0; q < kol; q++)
      for (let v = 0; v < Math.min(10, 2 + lantai); v++) if ((v + q) % 3) k.kotak(x + 2 + q * 3, TANAH + 4 + v, 2, 1, '#ffcf6b', 0.3 * (1 - v / 11));
    lampu.push({ p, svg: l.svg() });
  });

  // Tahun di bawah jalan
  petak.forEach((p, i) => {
    if (!p.kunci.endsWith('-01') && i) return;
    const s = p.kunci.slice(0, 4),
      berikut = petak.findIndex((q, j) => j > i && q.kunci.endsWith('-01'));
    if (i === 0 && berikut > 0 && petak[berikut].x - p.x < 26) return;
    const muat = p.x + 4 + lebarTeks(s) <= W,
      garis = Math.max(p.x, 2);
    k.kotak(garis, TANAH + 16, 1, 8, '#8a86bd').teks(s, muat ? garis + 3 : garis - 2 - lebarTeks(s), TANAH + 16, '#b9b5e0');
  });

  // Judul di langit
  const angka = String(data.total);
  k.teks(angka, 11, 15, '#0c0f2a', 3).teks(angka, 10, 14, '#ffffff', 3);
  const tx = 10 + lebarTeks(angka, 3) + 6;
  k.teks('commit', tx, 16, '#ffffff').teks(`sejak ${namaBulan(data.sejak)}`, tx, 27, '#c9d2ff');
  if (terlihat < data.total) k.teks(`+${data.total - terlihat} sebelum ${namaBulan(petak[0].kunci, true)}`, 10, 41, '#c9d2ff');

  // balok kusen di atas, dan dialog kucing di trotoar
  k.kotak(0, 0, W, 6, '#3a2b45').kotak(0, 0, W, 1, '#6a4f6c').kotak(0, 5, W, 1, '#271c33');
  tepiKayu(k, H - 6);
  const kedipPotret = dialogKucing(k, CERITA, 6, DIALOG, W - 12);

  // ---- Animasi ----
  const LAMA = hp ? 18 : 26,
    JALAN = 86,
    awal = -20,
    jarak = W + 20,
    waktu = (x) => (((x - awal) / jarak) * JALAN).toFixed(2);
  let gaya = `.j{animation:jx ${LAMA}s linear infinite}.jy{animation:jy ${LAMA}s linear infinite}@keyframes jx{0%{transform:translate(${awal}px,0)}${JALAN}%,100%{transform:translate(${W}px,0)}}`;
  // naik-turun kucing mengikuti atap; loncat di batas gedung
  const titik = [[awal, petak[0].atas]];
  const permukaan = [];
  petak.forEach((p) => (permukaan.at(-1)?.atas === p.atas ? (permukaan.at(-1).x2 = p.x + p.w) : permukaan.push({ x: p.x, x2: p.x + p.w, atas: p.atas })));
  permukaan.forEach((p, i) => {
    const q = permukaan[i + 1];
    if (!q) return titik.push([W, p.atas]);
    const batas = q.x - 9;
    titik.push([batas - 3, p.atas], [batas, Math.min(p.atas, q.atas) - 5], [batas + 3, q.atas]);
  });
  let lalu = -1;
  const kunciY = titik
    .map(([x, y]) => [Math.max(+waktu(x), lalu + 0.01), y])
    .map(([t, y]) => ((lalu = t), `${t.toFixed(2)}%{transform:translate(0,${y - 11}px)}`))
    .join('');
  gaya += `@keyframes jy{${kunciY}100%{transform:translate(0,${petak.at(-1).atas - 11}px)}}`;
  gaya += '.a,.b{animation:k .36s steps(1) infinite}.b{opacity:0;animation-delay:-.18s}@keyframes k{0%{opacity:1}50%{opacity:0}}';
  gaya +=
    '.r{animation:r 1.1s linear infinite}@keyframes r{to{transform:translate(-14px,76px)}}.d{animation:d 1.6s steps(1) infinite}@keyframes d{50%{opacity:0}}';
  gaya += `.o{animation:o 15s linear infinite}@keyframes o{0%,12%{transform:translate(${W + 6}px,0)}70%,100%{transform:translate(-60px,0)}}`;
  const isiLampu = lampu
    .map(({ p, svg }, i) => {
      const t = +waktu(p.x - 6);
      gaya += `.l${i}{animation:l${i} ${LAMA}s linear infinite}@keyframes l${i}{0%,${t}%{opacity:.5}${(t + 1).toFixed(2)}%,95%{opacity:1}100%{opacity:.5}}`;
      return `<g class="l${i}">${svg}</g>`;
    })
    .join('');

  const hujan = [0, 1, 2]
    .map((i) => {
      let d = '';
      for (let n = 0; n < W / 9; n++) {
        const x = Math.floor(r() * (W + 14)),
          y = Math.floor(r() * 76),
          p = 3 + i;
        for (let u = -1; u < 2; u++) d += `M${x - u * 14} ${y + u * 76}l-${(p * 14) / 76} ${p}`;
      }
      return `<path class="r" style="animation-duration:${[0.8, 1, 1.35][i]}s" d="${d}" fill="none" stroke="#cfe0ff" stroke-opacity="${[0.5, 0.36, 0.24][i]}" stroke-width=".8" shape-rendering="auto"/>`;
    })
    .join('');

  const langkah = KUCING.map((b) => new Kisi(18, 11).cap(b, 0, 0, PALET_KUCING).svg());
  const puncak = petak.reduce((a, b) => (b.atas < a.atas ? b : a));
  const kucing = `<g class="j" transform="translate(${puncak.x + Math.floor(puncak.w / 2) - 9} 0)"><g class="jy" transform="translate(0 ${puncak.atas - 11})"><g class="a">${langkah[0]}</g><g class="b">${langkah[1]}</g></g></g>`;
  const mobil = `<g class="o" transform="translate(${Math.round(W * 0.62)} 0)"><path fill="#fff7d6" fill-opacity=".16" d="M1 ${TANAH + 4}l-24 5v5l24-4z"/><g transform="translate(0 ${TANAH - 4})">${angkot().svg()}</g></g>`;

  gaya += GAYA_KUCING;
  const judul = `${data.total} commit sejak ${namaBulan(data.sejak)}, digambar sebagai kota Bogor malam hari: satu jendela menyala adalah satu commit`;
  return bungkus(
    W,
    H,
    judul,
    gaya,
    `<clipPath id="z"><path d="M0 6h${W}v${TANAH + 9}H0z"/></clipPath>${k.svg()}<g class="d">${kedip.svg()}</g>${isiLampu}<g clip-path="url(#z)">${kucing}${mobil}${hujan}</g>${kedipPotret}`,
  );
}
