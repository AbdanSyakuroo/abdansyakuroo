// Kotak dialog ala game dan kucing hitam yang menjadi pemandu di semua gambar.
import { Kisi, lebarTeks } from './piksel.mjs';

// ---- Teks berwarna: {merah muda}, <kuning>, [biru], «hijau» ----
const TANDA = { '{': '#ff9db0', '<': '#ffd98a', '[': '#8fe3ff', '«': '#7ff0c0' };
export const polos = (s) => s.replace(/[{}<>[\]«»]/g, '');
/** Memecah teks bertanda menjadi potongan [teks, warna]. */
export function warnai(s, dasar = '#e9e4ff') {
  const hasil = [];
  let c = dasar;
  for (const p of s.split(/([{}<>[\]«»])/)) {
    if (TANDA[p]) c = TANDA[p];
    else if ('}>]»'.includes(p) && p) c = dasar;
    else if (p) hasil.push([p, c]);
  }
  return hasil;
}
/** Memotong teks menjadi baris-baris yang muat, tanpa menghitung tanda warnanya. */
export function bungkusTeks(s, lebar) {
  const baris = [];
  let kini = '';
  for (const kata of s.split(' ')) {
    const coba = kini ? kini + ' ' + kata : kata;
    if (kini && lebarTeks(polos(coba)) > lebar) {
      baris.push(kini);
      kini = kata;
    } else kini = coba;
  }
  baris.push(kini);
  // warna yang terpotong di akhir baris dibuka lagi di baris berikutnya
  let buka = '';
  return baris.map((b) => {
    const awal = buka;
    for (const h of b)
      if (TANDA[h]) buka = h;
      else if ('}>]»'.includes(h)) buka = '';
    return awal + b;
  });
}
export function teksWarna(k, s, x, y, dasar) {
  for (const [p, c] of warnai(s, dasar)) {
    k.teks(p, x, y, c);
    x += lebarTeks(p) + 1;
  }
  return k;
}

// ---- Kotak ----
export const LATAR = '#16133a';
export function kotakDialog(k, x, y, w, h) {
  k.papan(x - 1, y - 1, w + 2, h + 2, '#0c0a16');
  k.papan(x, y, w, h, '#ffdca8')
    .papan(x + 2, y + 2, w - 4, h - 4, '#8a5a7a')
    .papan(x + 3, y + 3, w - 6, h - 6, LATAR)
    .kotak(x + 5, y + 4, w - 10, 1, '#26215a');
  for (const a of [x + 1, x + w - 4]) for (const b of [y + 1, y + h - 4]) k.kotak(a, b, 3, 3, '#ff8fa3').px(a + 1, b + 1, '#ffe9ee');
  return k;
}
export function papanNama(k, x, y, s) {
  const w = lebarTeks(s) + 16;
  return k
    .papan(x - 1, y - 1, w + 2, 15, '#0c0a16')
    .papan(x, y, w, 13, '#ffdca8')
    .papan(x + 1, y + 1, w - 2, 11, '#e2574c')
    .kotak(x + 2, y + 1, w - 4, 1, '#ff9a7e')
    .teks(s, x + 8, y + 3, '#fff7e6');
}

// ---- Lapisan ----
/** Hanya titik di a yang berbeda dari b. */
export const beda = (a, b) => {
  const k = new Kisi(a.w, a.h).asal(a.ox, a.oy);
  a.isi.forEach((c, i) => c && c !== b.isi[i] && (k.isi[i] = c));
  return k;
};
export const taruh = (k, x, y) => `<g transform="translate(${x} ${y})">${k.svg()}</g>`;

// ---- Kucing ----
/** Kucing duduk menghadap depan: badan utuh, mata tertutup, dan tiga posisi ekor. */
export function kucing() {
  const lembar = (h = 52) => new Kisi(50, h).asal(5, 10),
    k = lembar(),
    c = '#14102a',
    t = '#2f2a5c',
    m = '#7a83d2';
  const badan = 'M9 41 Q4.6 31 10 23 Q13 19 20 19 Q27 19 30 23 Q35.4 31 31 41 Z',
    kepala = 'M6.6 12 Q6.6 7 9 4.6 L8.4 -5 Q12 -3 15.4 1.8 Q20 0.6 24.6 1.8 Q28 -3 31.6 -5 L31 4.6 Q33.4 7 33.4 12 Q33.4 21.6 20 21.6 Q6.6 21.6 6.6 12 Z';
  const isi = (d, tepi) => {
    const a = lembar().isiAlur(d, c);
    // cahaya bulan menyapu tepi kanan dan atas, neon merah muda di tepi kiri
    a.isi.forEach((w, i) => {
      if (!w) return;
      const x = (i % a.w) - a.ox,
        y = Math.floor(i / a.w) - a.oy;
      if (!a.warna(x + 1, y) || !a.warna(x, y - 1)) k.px(x, y, x < 14 && !a.warna(x - 1, y) ? tepi : m);
      else k.px(x, y, !a.warna(x - 1, y) ? tepi : c);
    });
  };
  isi(badan, '#a8527f');
  k.isiAlur('M13 23 Q9 30 11.4 38 L14 38 Q12 30 16 24 Z', t);
  isi(kepala, '#a8527f');
  k.isiAlur('M10.4 3 L10.2 -2 L14 2.4 Z', '#d9688a').isiAlur('M29.6 3 L29.8 -2 L26 2.4 Z', '#d9688a');
  k.kotak(16, 4, 1, 3, t).kotak(19, 3, 2, 4, t).kotak(23, 4, 1, 3, t);
  for (const x of [9, 24])
    k.papan(x, 7, 7, 7, '#ffd34d')
      .kotak(x, 7, 7, 2, c)
      .kotak(x, 9, 7, 1, '#ffe58a')
      .kotak(x + 1, 13, 5, 1, '#e39a2e')
      .kotak(x + 2, 9, 3, 4, c)
      .px(x + 2, 10, '#ffffff');
  k.kotak(19, 14, 2, 1, '#ff8fa3').px(17, 15, m).px(18, 16, m).px(19, 15, m).px(20, 15, m).px(21, 16, m).px(22, 15, m);
  for (const [x, y] of [
    [4, 14],
    [4, 17],
    [32, 14],
    [32, 17],
  ])
    k.kotak(x, y, 4, 1, '#c3c8f4');
  k.kotak(12, 21, 16, 2, '#e2574c')
    .kotak(13, 23, 14, 1, '#a83344')
    .kotak(18, 22, 4, 4, '#ffd34d')
    .kotak(18, 22, 3, 1, '#fff0b8')
    .kotak(19, 24, 2, 1, '#8a5a1c');
  k.kotak(20, 31, 1, 10, t)
    .papan(11, 38, 9, 3, t)
    .papan(21, 38, 9, 3, t)
    .kotak(14, 39, 1, 2, c)
    .kotak(17, 39, 1, 2, c)
    .kotak(24, 39, 1, 2, c)
    .kotak(27, 39, 1, 2, c);
  const tutup = lembar();
  for (const x of [9, 24])
    tutup
      .papan(x, 7, 7, 7, c)
      .kotak(x, 10, 1, 1, '#ffd34d')
      .kotak(x + 1, 11, 5, 1, '#ffd34d')
      .kotak(x + 6, 10, 1, 1, '#ffd34d');
  const ekor = ['M31 38 Q39 41 37 49 Q35 55 38 60', 'M31 38 Q38 42 36 49 Q34 56 34.6 60', 'M31 38 Q37 42 35 49 Q33 56 30 59'].map((d) =>
    lembar(78).garis(d, m, 5).garis(d, c, 3),
  );
  return { k, tutup, ekor };
}

const TINGGI_BARIS = 10,
  POTRET = 33;
/** Tinggi kotak dialog kucing untuk teks dan lebar tertentu. */
export const tinggiKucing = (s, w) => Math.max(38, bungkusTeks(s, w - POTRET - 18).length * TINGGI_BARIS + 13);
/** Kotak dialog kecil dengan potret kucing di kiri. Mengembalikan isi SVG; kedipnya memakai kelas 'pk'. */
export function dialogKucing(k, s, x, y, w) {
  const h = tinggiKucing(s, w),
    baris = bungkusTeks(s, w - POTRET - 18);
  kotakDialog(k, x, y, w, h);
  // potret: kepala kucing di depan bulan
  const px = x + 5,
    py = y + Math.floor((h - 29) / 2),
    { k: utuh, tutup } = kucing(),
    kedip = new Kisi(k.w, k.h);
  k.papan(px, py, POTRET - 1, 29, '#8a5a7a').papan(px + 1, py + 1, POTRET - 3, 27, '#2c3878');
  for (let j = 0; j < 27; j++)
    for (let i = 0; i < POTRET - 3; i++) {
      const jauh = Math.hypot(i - 21, j - 9);
      if (jauh < 9.4 && !((i === 0 || i === POTRET - 4) && (j === 0 || j === 26))) k.px(px + 1 + i, py + 1 + j, jauh < 8.6 ? '#ffeec4' : '#6f6f8f');
      const c = utuh.warna(i + 5, j - 4);
      if (c) k.px(px + 1 + i, py + 1 + j, c);
      const t = tutup.warna(i + 5, j - 4);
      if (t) kedip.px(px + 1 + i, py + 1 + j, t);
    }
  const awal = y + Math.round((h - baris.length * TINGGI_BARIS) / 2) + 1;
  baris.forEach((b, i) => teksWarna(k, b, x + POTRET + 9, awal + i * TINGGI_BARIS, '#f3efff'));
  return `<g class="pk" opacity="0">${kedip.svg()}</g>`;
}
export const GAYA_KUCING = '.pk{animation:pk 5.3s steps(1) infinite}@keyframes pk{0%{opacity:0}46%{opacity:1}49%{opacity:0}}';
