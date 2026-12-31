// Kuro, digambar dari depan. Badan, kepala, mata, dan mulut dipisah supaya bisa bergerak sendiri-sendiri.
import { Kisi } from './piksel.mjs';

export const LEBAR = 112,
  TINGGI = 132,
  ATAS = 12; // ruang kosong di atas kepala
export const lembar = () => new Kisi(LEBAR, TINGGI).asal(0, ATAS);

const R = { h0: '#0f0c20', h1: '#19152f', h2: '#272247', h3: '#3b3874', h4: '#6a75cc', h5: '#aab8ff' };
const K = { s0: '#74383f', s1: '#b5705f', s2: '#d99a78', s3: '#f0bd94', s4: '#fcd9b6' };
const B = { r0: '#4a182d', r1: '#83293e', r2: '#b93c46', r3: '#dd574b', r4: '#ff8a6e' };

export function badan() {
  const k = lembar();
  // tudung jaket di belakang leher
  k.isiAlur('M33 82 Q32 68 45 66 L67 66 Q80 68 79 82 L74 92 L38 92 Z', B.r0);
  k.isiAlur('M35 82 Q34 70 46 68 L66 68 Q78 70 77 82 L73 90 L39 90 Z', B.r1);
  // bahu dan lengan
  k.isiAlur('M37 79 Q24 82 17 90 Q10 99 8.4 115 Q9 118 13 118 L99 118 Q103 118 103.6 115 Q102 99 95 90 Q88 82 75 79 L66 88 L46 88 Z', B.r0);
  k.isiAlur('M38 80 Q25 83 18 91 Q11 100 9.4 114 Q10 117 13 117 L99 117 Q102 117 102.6 114 Q101 100 94 91 Q87 83 74 80 L66 89 L46 89 Z', B.r2);
  // cahaya di bahu
  k.isiAlur('M37 81 Q26 84 20 91 Q14 98 13 107 L17 107 Q20 97 27 92 Q34 87 41 86 Z', B.r3);
  k.isiAlur('M75 81 Q86 84 92 91 Q98 98 99 107 L96 107 Q92 97 85 92 Q78 87 71 86 Z', B.r3);
  // lipatan kain
  k.garis('M25 114 Q24 106 27 100', B.r1, 2).garis('M86 114 Q88 106 85 100', B.r1, 2);
  k.garis('M31 88 Q36 92 38 97', B.r1).garis('M81 88 Q76 92 74 97', B.r1);
  // leher
  k.isiAlur('M48 60 L64 60 L64 76 Q56 86 48 76 Z', K.s1);
  k.isiAlur('M48 60 L64 60 L64 72 Q56 77.6 48 70 Z', K.s0, 0.6);
  // kerah tudung
  k.isiAlur('M41 70 Q45 80 56 88 L52 95 Q38 88 34.6 77 Z', B.r3);
  k.isiAlur('M71 70 Q67 80 56 88 L60 95 Q74 88 77.4 77 Z', B.r3);
  k.garis('M41 71 Q46 81 56 88', B.r4).garis('M70.6 71 Q66 81 56 88', B.r4);
  k.garis('M35 78 Q39 89 51 95', B.r1).garis('M77 78 Q73 89 60.6 95', B.r1);
  // tali jaket
  for (const [x, a] of [
    [49, -1],
    [62, 1],
  ])
    k.garis(`M${x} 88 Q${x + a} 94 ${x + a * 0.6} 101`, '#cdb08c', 2)
      .garis(`M${x} 88 Q${x + a} 94 ${x + a * 0.6} 101`, '#fff1d6')
      .kotak(x + (a < 0 ? -2 : 0), 101, 3, 4, '#fff1d6')
      .kotak(x + (a < 0 ? 0 : 2), 101, 1, 4, '#cdb08c');
  return k;
}

const WAJAH = 'M36.5 32 L75.5 32 L75.8 46 Q75.6 54.4 70 60.6 Q63.4 67.4 56 68.6 Q48.6 67.4 42 60.6 Q36.4 54.4 36.2 46 Z';
const MATA_KIRI = [
  '...LLLLLL..',
  '.LLLLLLLLL.',
  'LLLdddddLL.',
  'LLwdhhddpL.',
  '.Lwdhhppdw.',
  '.Lwmmppmmw.',
  '..wmmppmmw.',
  '..wbbbbbbs.',
  '..sbcccbhs.',
  '...ccccc...',
  '...nnnnn...',
];
const MATA_KANAN = [
  '..LLLLLL...',
  '.LLLLLLLLL.',
  '.LLdddddLLL',
  '.LdhhddpwLL',
  '.wdhhppdwL.',
  '.wmmppmmwL.',
  '.wmmppmmw..',
  '.sbbbbbbs..',
  '.sbcccbhs..',
  '...ccccc...',
  '...nnnnn...',
];
const PALET_MATA = {
  L: '#15102a',
  d: '#1c2a6e',
  h: '#ffffff',
  p: '#0d1233',
  m: '#2f5fc4',
  b: '#49a9ea',
  c: '#9ceaff',
  w: '#fffaf4',
  s: '#d5d3e4',
  n: '#a8604f',
};

export function mata(k, tutup = false) {
  for (const [x, peta] of [
    [41, MATA_KIRI],
    [60, MATA_KANAN],
  ]) {
    if (!tutup) k.cap(peta, x, 40, PALET_MATA);
    else
      k.garis(`M${x} 47 Q${x + 5} 51 ${x + 10} 47`, '#15102a')
        .garis(`M${x + 1} 48 Q${x + 5} 52 ${x + 9} 48`, '#15102a')
        .garis(`M${x + 2} 50.4 Q${x + 5} 53 ${x + 8} 50.4`, K.s1);
  }
  return k;
}
/** 0 tersenyum, 1 terbuka sedikit, 2 terbuka lebar. */
export function mulut(k, buka = 0) {
  if (!buka) return k.kotak(53, 61, 6, 1, '#8c3a48').px(52, 60, '#8c3a48').px(59, 60, '#8c3a48').kotak(54, 63, 4, 1, K.s2);
  return k
    .papan(53, 60, 7, buka + 2, '#6d1c31')
    .kotak(54, 59 + buka + 1, 5, 1, '#ef7f7a')
    .kotak(54, 60, 5, 1, buka > 1 ? '#fffaf4' : '#6d1c31');
}
function kulit(k) {
  k.isiAlur(WAJAH, K.s3);
  k.isiAlur('M75.8 40 L75.8 46 Q75.6 54.4 70 60.6 Q63.4 67.4 56 68.6 L55 67.2 Q63 65 67.8 59 Q72.6 53 72.8 44 Z', K.s2);
  k.isiAlur('M36.4 49 Q38 56 42.4 60.8 Q46 64.4 50 66.4 Q43 61.4 40.4 56.6 Q38.4 53 38.2 49 Z', K.s4);
  k.kotak(56, 55, 2, 1, K.s1).px(57, 54, K.s2).px(55, 53, K.s4).px(55, 52, K.s4);
  for (const x of [39, 68]) for (let i = 0; i < 3; i++) k.px(x + i * 2 + 1, 54, '#e98672').px(x + i * 2, 55, '#e98672');
  return k;
}

const PONI =
  'M27 48 Q23 32 32 18 Q42 6 57 6 Q73 6 82 18 Q90 32 85 48 Q83 53 78 56 Q78.4 50 75.4 45 L74 39 Q73 44.6 69 48.4 Q69.8 41 66.8 34.6 Q65.6 39.6 61.4 42 Q62 37 60.4 33 Q59.6 43.6 53 50.6 Q55 41 52.4 33.4 Q51 39.6 45.6 43.4 Q47.4 38 45.8 34 Q43.6 41.6 38.6 46.4 Q38 52 34 56.6 Q28 53 27 48 Z';
// tiap helai: garis pemisah di kiri-kanannya, dari ubun-ubun sampai ujung poni
const SELA = [
  'M45.8 34 Q43 23 51 10',
  'M52.4 33 Q50 21 56 9',
  'M60.4 33 Q61 21 59 9',
  'M66.8 34.6 Q68 22 62 9.6',
  'M38.6 46 Q35 28 46 12',
  'M74 39 Q75.6 25 67 11',
  'M33 40 Q31 28 40 15',
  'M79.6 40 Q81 28 73 14',
];
const HELAI = [31, 36, 41, 46.6, 51.4, 56.6, 61.6, 66.6, 72, 77.4, 82];

export function rambutDepan() {
  const k = lembar();
  k.isiAlur(PONI, R.h2);
  // kilau berbentuk mahkota: tiap helai memantulkan cahaya sendiri
  for (let i = 0; i + 1 < HELAI.length; i++) {
    const a = HELAI[i],
      b = HELAI[i + 1],
      m = (a + b) / 2;
    for (let x = Math.ceil(a) + 1; x < b - 0.4; x++) {
      const jauh = Math.abs(x + 0.5 - m) / ((b - a) / 2),
        lengkung = 17.6 + ((x - 56.5) / 25) ** 2 * 11,
        t = Math.round((1 - jauh) * 6) + 2;
      k.kotak(x, lengkung + jauh * 2, 1, t + 2, R.h3).kotak(x, lengkung + jauh * 2 + 1, 1, Math.max(1, t - 1), R.h4);
      if (jauh < 0.35 && i > 0 && i < 9) k.kotak(x, lengkung + 2, 1, 2, R.h5);
    }
  }
  for (const d of SELA) k.garis(d, R.h1);
  // tepi terang di ujung poni
  for (const d of ['M54.6 49 Q58.6 43 59.4 36', 'M47 42 Q50 39.6 51.4 36', 'M62.6 41 Q65 39 65.8 36.6', 'M70 47 Q72.6 43 73 40', 'M39.6 45 Q43 41 44.8 37'])
    k.garis(d, R.h3);
  return k;
}

function headphone(k) {
  const garisPita = (d, c, t) => k.garis(d, c, t);
  garisPita('M25 42 C22 14 38 1.6 56 1.6 C74 1.6 90 14 87 42', '#4a2f3d', 5);
  garisPita('M26 42 C23.4 15.6 39 3.6 56 3.6 C73 3.6 88.6 15.6 86 42', '#d3ab7e', 3);
  garisPita('M25 40 C22.6 14.4 38 2.4 56 2.4 C74 2.4 89.4 14.4 87 40', '#fff1d6', 2);
  for (const s of [-1, 1]) {
    const kotak = (d, y, w, h, c) => k.kotak(s < 0 ? 57 - d - w : 55 + d, y, w, h, c);
    // bantalan telinga
    kotak(26, 37, 5, 20, R.h0);
    kotak(27, 38, 3, 18, '#4a3350');
    kotak(27, 38, 1, 18, '#6a4c70');
    // tempurung luar
    kotak(31, 35, 6, 24, '#4a182d');
    kotak(37, 37, 1, 20, '#4a182d');
    kotak(38, 40, 1, 14, '#4a182d');
    kotak(31, 36, 5, 22, '#ffb63f');
    kotak(36, 38, 1, 18, '#ffb63f');
    kotak(37, 41, 1, 12, '#d98a2e');
    kotak(31, 36, 5, 2, '#ffe7a3');
    kotak(31, 54, 5, 4, '#d98a2e');
    kotak(36, 53, 1, 3, '#d98a2e');
    kotak(33, 42, 3, 10, '#fff1d6');
    kotak(35, 43, 1, 8, '#d3ab7e');
  }
  return k;
}

/** Kepala lengkap. Dengan 'polos' muka dibiarkan kosong, supaya mata dan mulut bisa ditumpuk sesuai gerakan. */
export function kepala({ tutup = false, buka = 0, polos = false, mata: pakaiMata = true, mulut: pakaiMulut = true } = {}) {
  const k = lembar();
  // rambut belakang di tengkuk dan jambul yang mencuat di belakang pita
  k.isiAlur('M30 50 L27.4 60.6 L32 58.4 L32.6 65.6 L37 61 L40.6 67.6 L45 62 L67 62 L71.4 67.6 L75 61 L79.4 65.6 L80 58.4 L84.6 60.6 L82 50 Z', R.h1);
  k.isiAlur('M34 16 Q28 10 29.4 2 Q33 6 39 7 Q38 1 42 -4 Q44 2 50 4 L50 16 Z', R.h1);
  k.isiAlur('M62 14 L63 3 Q69 1 72 -4 Q75 0 74 5 Q79 4 83.6 0.6 Q84.6 8 80 15 Z', R.h1);
  k.garis('M31 6 L34 9', R.h3).garis('M72 -2 L71 1', R.h3).garis('M82 4 L80.6 8', R.h3);
  k.isiAlur('M28 46 Q22 30 32 16 Q43 5 57 5 Q72 5 81 16 Q91 30 85 46 Z', R.h1);
  kulit(k);
  const poni = rambutDepan();
  // bayangan poni di dahi
  for (let y = 20; y < 62; y++)
    for (let x = 30; x < 82; x++)
      if (poni.warna(x, y))
        for (let v = 1; v < 4; v++) if (!poni.warna(x, y + v) && [K.s2, K.s3, K.s4].includes(k.warna(x, y + v))) k.px(x, y + v, v < 3 ? K.s1 : K.s2);
  if (!polos && pakaiMata) mata(k, tutup);
  if (!polos && pakaiMulut) mulut(k, buka);
  k.tempel(poni, 0, 0);
  headphone(k);
  // satu helai bandel di depan pita
  k.isiAlur('M51 9 Q50 2 56 -2.4 Q60 -5.4 66 -5 L65 -3 Q61 -1.4 60.6 2 Q60.4 5 64 9 Z', R.h2).garis('M55 5 Q56 0.6 60.6 -2', R.h4);
  return k;
}
