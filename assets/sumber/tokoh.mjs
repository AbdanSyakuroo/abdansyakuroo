// Kuro, tokoh asli untuk profil ini: rambut hitam dengan warna dalam mint, jambul seperti telinga kucing,
// mata emas, jaket putih berlapis emas, dan kalung lonceng yang sama dengan milik kucingnya.
// Dia bersandar di kepalan tangan. Titik (0, 0) ada di antara kedua matanya.
import { Kisi, alur, campur } from './piksel.mjs';

export const KIRI = 72, // jarak dari tepi lembar ke titik nol
  ATAS = 58;
const lembar = () => new Kisi(150, 160).asal(KIRI, ATAS);

// rambut, mint, kulit, jaket, emas, kaus: dari gelap ke terang
const R = { o: '#0a0817', h0: '#0f0c22', h1: '#1a1637', h2: '#282353', h3: '#3b3878', h4: '#6268bb' };
const M = { m0: '#0f5a63', m1: '#1d928c', m2: '#40d3b0', m3: '#aeffe2' };
const K = { o: '#4a1f33', s0: '#7a3b43', s1: '#b06a5c', s2: '#d69672', s3: '#efba90', s4: '#fcdab8' };
const J = { o: '#1f1a3a', j0: '#4d4880', j1: '#7d78b2', j2: '#aeaad6', j3: '#dedaee', j4: '#fdf8f3' };
const E = { e0: '#7a3a1c', e1: '#c9741f', e2: '#ffb63f', e3: '#ffe08f' };
const T = { t0: '#0f0c22', t1: '#1b1738', t2: '#322c60' };

const MIRING = (8 * Math.PI) / 180,
  cos = Math.cos(MIRING),
  sin = Math.sin(MIRING);
/** Alur di kepala ikut miring bersama kepalanya. */
const m = (d) => alur(d).map(([x, y]) => [x * cos - y * sin, x * sin + y * cos]);
const tegak = (x, y) => -x * sin + y * cos; // ketinggian sebelum dimiringkan

const sekitar = (k, i) => {
  const x = i % k.w,
    y = Math.floor(i / k.w);
  return [x > 0 ? i - 1 : -1, x < k.w - 1 ? i + 1 : -1, y > 0 ? i - k.w : -1, y < k.h - 1 ? i + k.w : -1];
};
const luar = (k) => k.isi.flatMap((w, i) => (!w && sekitar(k, i).some((j) => j >= 0 && k.isi[j]) ? [i] : []));
/** Garis tepi satu piksel di sekeliling gambar. */
function tepi(k, c) {
  for (const i of luar(k)) k.isi[i] = c;
  return k;
}
/** Satu bagian: bentuk dasarnya, lalu bayangan dan cahaya yang hanya mengenai bagian itu. */
function bagian(dasar, c, garisTepi, ...lain) {
  const k = lembar().isiAlur(dasar, c).kunci();
  for (const [d, w, t] of lain) t ? k.garis(d, w, t) : k.isiAlur(d, w);
  k.kunci(false);
  return garisTepi ? tepi(k, garisTepi) : k;
}
/** Menumpuk bagian-bagian ke satu lembar. */
const penumpuk =
  (k) =>
  (...a) =>
    k.tempel(bagian(...a), 0, 0);
/** Membuang titik yang menyendiri di tengah warna lain. */
function bersih(k) {
  k.isi.forEach((c, i) => {
    if (!c) return;
    const teman = [-k.w - 1, -k.w, -k.w + 1, -1, 1, k.w - 1, k.w, k.w + 1].map((g) => k.isi[i + g]),
      ramai = teman.find((w) => w && teman.filter((v) => v === w).length > 5);
    if (ramai && !teman.includes(c)) k.isi[i] = ramai;
  });
  return k;
}
/** Helai rambut di atas rambut lain: garis pemisahnya memudar ke arah ubun-ubun. */
function helai(k, batas, dasar, ...lain) {
  const h = bagian(dasar, R.h2, null, ...lain);
  for (const i of luar(h)) {
    const y = tegak((i % k.w) - k.ox, Math.floor(i / k.w) - k.oy);
    if (k.isi[i] && y > batas - 7) k.isi[i] = y > batas ? R.o : R.h1;
  }
  return k.tempel(h, 0, 0);
}

function rambutBelakang() {
  const k = lembar(),
    pasang = penumpuk(k);
  // massa hitam di belakang kepala
  pasang(m('M-24 -20 Q-28 -4 -24 4 L-20 14 L-12 26 L22 26 L30 10 Q34 -10 28 -30 L0 -42 Z'), R.h0, R.o);
  // tengkuk berwarna mint
  pasang(
    m('M-15 0 Q-20 14 -36 16 Q-29 21 -22 20 Q-25 29 -36 34 Q-24 35 -16 28 Q-15 37 -22 46 Q-9 40 -4 27 L2 18 L-6 6 Z'),
    M.m1,
    R.o,
    [m('M-15 0 L-6 6 L2 18 L-4 27 L-7 32 Q-9 24 -10 17 Q-15 20 -21 20 Q-15 12 -15 0 Z'), M.m0],
    [m('M-17 11 Q-23 16.4 -35 16.6'), M.m2, 1],
    [m('M-14 21 Q-22 30 -34 34'), M.m2, 1],
    [m('M-10 26 Q-13 37 -21 45'), M.m2, 1],
    [m('M-13 8 Q-9 14 -8 24'), R.o, 1],
    [m('M-20 13.6 Q-25 16 -31 16.6'), M.m3, 1],
    [m('M-19 26.4 Q-24 31 -30 33'), M.m3, 1],
  );
  pasang(
    m('M22 0 Q32 15 48 11 Q42 19 34 19 Q40 27 50 29 Q39 34 29 28 L18 22 Z'),
    M.m1,
    R.o,
    [m('M22 0 Q26 14 34 19 L29 28 L18 22 Z'), M.m0],
    [m('M30 9 Q37 14 47 11.6'), M.m2, 1],
    [m('M33 21 Q39 27 49 29'), M.m2, 1],
  );
  return k;
}

function wajah() {
  const k = lembar(),
    pasang = penumpuk(k);
  // telinga
  pasang(m('M17 -5 Q24 -9 25.4 -2 Q25.6 5 21.6 10 L17 9 Z'), K.s2, K.o, [m('M19 -3 Q22 -6 23 -1 Q23 3 20 6 Z'), K.s1], [m('M20 -2 L21 2'), K.s0, 1]);
  pasang(
    m('M-17.8 -16 L19.4 -16 L19.8 2 L18.6 9 L15 15 L5.4 24.4 Q1 27.4 -4 25.6 L-11 18.6 L-15.4 11 L-17.2 4.6 L-16.4 0 L-17.8 -5 Z'),
    K.s3,
    K.o,
    // sisi teduh di dekat tangan, sisi terang di dekat neon
    [m('M20 -16 L20 2 L18.6 9 L15 15 L5.4 24.4 L1 27 L-1 25 L7 18 L12 10.6 L13.6 4 L16 -2 L15.6 -16 Z'), K.s2],
    [m('M-18 4 L-15.4 11 L-11 18.6 L-5 25 L-3 24 L-9 17.4 L-13 10.6 L-15 3 Z'), K.s4],
    // hidung
    [m('M-2.6 3 L-1.4 9 L-3 10.6 L0 10.6 L0.4 8.6 Z'), K.s2],
    [m('M-4.4 10.6 L-1.6 11'), K.s1, 1],
  );
  return k;
}

const LAMBANG = ['y...y', 'yy.yy', 'yyyyy', 'yoyoy', 'yyyyy'];
function badan() {
  const k = lembar(),
    pasang = penumpuk(k);
  // kerah bagian dalam di belakang leher
  pasang('M-21 27 Q2 17 25 25 L27 44 L-23 46 Z', E.e1, J.o, ['M-21 27 Q2 17 25 25 L25 28 Q2 21 -21 30 Z', E.e2], ['M-12 30 L18 28 L20 46 L-14 48 Z', E.e0]);
  // leher
  pasang(
    'M-8 16 L15 14 L14 38 Q4 52 -10 42 Z',
    K.s2,
    K.o,
    ['M-8 16 L15 14 L14 32 Q6 38 -8.4 28 Z', K.s0],
    ['M-8 28 Q6 38 14 31 L14 34 Q6 41 -9 31 Z', K.s1],
    ['M1 42 L3 47', K.s1, 1],
  );
  // kaus
  pasang(
    'M-17 42 L-9 41 Q3 53 14 38 L20 42 L24 102 L-24 102 Z',
    T.t1,
    T.t0,
    ['M-9 41 Q3 53 14 38', T.t2, 2],
    ['M-4 62 Q-3 80 -6 102', T.t0, 2],
    ['M9 58 Q10 80 7 102', T.t2, 1],
  );
  // kalung dengan lonceng kecil, kembaran milik kucingnya
  k.garis('M-9 44 Q-6 56 2 61', E.e1).garis('M14 41 Q11 54 4 61', E.e1).px(-8, 47, E.e3).px(-5, 54, E.e3).px(11, 50, E.e3).px(13, 45, E.e3);
  k.papan(0, 60, 7, 7, T.t0).papan(1, 61, 5, 5, E.e2).kotak(2, 61, 2, 1, E.e3).kotak(3, 64, 1, 2, E.e0).kotak(1, 63, 5, 1, E.e1);
  // jaket sisi jauh
  pasang(
    'M-20 27 L-11 34 Q-13 46 -10 57 Q-11 80 -15 102 L-63 102 Q-63 86 -58 73 Q-55 57 -46 51 L-25 44 Q-24 34 -20 27 Z',
    J.j3,
    J.o,
    ['M-11 34 Q-13 46 -10 57 Q-11 80 -15 102 L-24 102 Q-19 80 -18 62 Q-20 48 -17 36 Z', J.j2],
    // bahu dan lipatan lengan
    ['M-46 51 L-25 44 L-24 48 Q-34 51 -40 56 Q-50 62 -54 78 L-58 78 Q-55 57 -46 51 Z', J.j4],
    ['M-40 56 Q-36 66 -37 78 Q-38 92 -35 102 L-42 102 Q-45 90 -42 78 Q-40 66 -40 56 Z', J.j1],
    ['M-58 90 Q-50 88 -44 80 Q-48 92 -57 95 Z', J.j2],
    ['M-20 27 L-23 40 L-21 41 L-17 30 Z', J.j4],
    ['M-38 50 Q-34 58 -35 70 Q-36 86 -34 102', J.j1, 1],
    ['M-24 47 L-22 41', J.j1, 1],
    // ritsleting
    ['M-11.4 36 Q-13 46 -10.6 57 Q-11.6 80 -15.6 102', J.j0, 1],
  );
  for (let y = 38; y < 102; y += 3) if (k.warna(-13, y) || k.warna(-12, y)) for (let x = -16; x < -9; x++) if (k.warna(x, y) === J.j0) k.px(x, y, E.e2);
  // headphone melingkar di leher
  k.garis('M-25 34 Q-29 40 -25 47', R.o, 5).garis('M-25 34 Q-29 40 -25 47', R.h3, 3).garis('M-26 34 Q-30 40 -26 47', R.h4, 1);
  pasang(
    'M-29 50 Q-28 43 -20 43 Q-11 43 -10 53 Q-10 63 -19 65 Q-28 65 -29 57 Z',
    R.h2,
    R.o,
    ['M-29 50 Q-28 43 -22 43 L-24 65 Q-29 62 -29 57 Z', R.h3],
    ['M-27 48 Q-26 44 -21 44', R.h4, 1],
  );
  k.oval(-18, 54, 6, 8, M.m0).oval(-18, 54, 5, 7, M.m2).oval(-18, 54, 4, 6, R.h1).kotak(-22, 50, 1, 4, M.m3);
  k.cap(LAMBANG, -20, 51, { y: E.e2, o: R.h1 });
  // jaket sisi dekat
  pasang(
    'M25 25 L15 33 Q17 46 11 57 Q14 80 18 102 L74 102 Q70 78 62 62 Q56 50 43 46 L29 42 Q29 33 25 25 Z',
    J.j3,
    J.o,
    ['M15 33 Q17 46 11 57 Q14 80 18 102 L30 102 Q25 78 22 60 Q26 46 22 32 Z', J.j2],
    ['M22 60 Q30 58 34 52 L44 102 L30 102 Q25 78 22 60 Z', J.j1],
    ['M29 42 L43 46 Q56 50 62 62 L57 60 Q50 52 40 50 L29 47 Z', J.j4],
  );
  return k;
}

function tangan() {
  const k = lembar(),
    pasang = penumpuk(k);
  // jari yang menopang pipi, dari kelingking ke telunjuk
  for (const [x, y] of [
    [7, 25],
    [10.6, 20.6],
    [14.4, 16.2],
    [18.4, 12],
  ])
    pasang(
      `M${x} ${y + 1} L${x + 1} ${y - 1} L${x + 3} ${y - 2} L${x + 14} ${y + 7} L${x + 10} ${y + 11.4} L${x + 1} ${y + 3} Z`,
      K.s3,
      K.o,
      [`M${x + 1} ${y + 3} L${x + 10} ${y + 11}`, K.s2, 1],
      [`M${x + 1} ${y} L${x + 4} ${y}`, K.s4, 1],
    );
  // sarung tangan tanpa jari
  pasang(
    'M15 35 L31 19 L43 31 L47 39 L30 50 L24 46 Z',
    R.h2,
    R.o,
    ['M15 35 L24 46 L30 50 L37 46 L24 30 Z', R.h1],
    ['M30 21 L42 33', R.h4, 1],
    ['M27 34 L34 41', R.h0, 1],
    ['M31 30 L38 37', R.h0, 1],
  );
  // lengan bawah
  pasang(
    'M27 47 L45 36 Q62 58 74 84 Q76 96 70 102 L42 102 Q34 74 27 47 Z',
    J.j3,
    J.o,
    ['M27 47 L33 43 Q42 66 50 102 L42 102 Q34 74 27 47 Z', J.j2],
    ['M45 36 Q62 58 74 84 L70 84 Q58 60 42 38 Z', J.j4],
    ['M56 68 Q62 84 58 102 L66 102 Q67 84 56 68 Z', J.j1],
    ['M40 62 Q46 70 56 72 Q48 76 42 70 Z', J.j2],
    ['M46 84 Q52 90 64 90 Q54 95 47 90 Z', J.j1],
    ['M34 61 L55 48 L58 52.4 L36 66 Z', T.t2],
    ['M34 61 L55 48 L56 49.4 L34.6 62.6 Z', J.j0],
  );
  k.isiAlur('M43 55 L49 51.4 L51.6 56 L45.6 59.8 Z', M.m0).isiAlur('M44.4 55.8 L48.6 53.2 L50 55.8 L45.8 58.4 Z', M.m2);
  // manset terlipat
  pasang('M24 46 L45 33 L49 40 L29 53 Z', E.e2, J.o, ['M24 46 L45 33 L46 35 L25 48 Z', E.e3], ['M27 51 L48 38 L49 40 L29 53 Z', E.e1]);
  return k;
}

function rambutDepan() {
  const k = lembar();
  // kubah kepala dengan dua jambul yang sekilas seperti telinga kucing
  k.isiAlur(
    m(
      'M-27 0 Q-33 -16 -26 -31 Q-24 -35 -21.6 -37.4 Q-24.6 -43 -30 -49.6 Q-21 -48.6 -14.4 -43.4 Q-14 -46 -15 -49.4 Q-10 -47.6 -6.6 -44.6 Q3 -47 12.6 -44.8 Q20 -50.6 33 -52 Q28.6 -46 27.6 -39.6 Q38 -30 38 -14 Q38 -6 34 0 L22 -8 L10 -20 L-8 -20 L-18 -4 Z',
    ),
    R.h2,
  );
  k.kunci();
  // sisi dalam jambul dan arah helai dari ubun-ubun
  k.isiAlur(m('M-27 -48 Q-20 -43 -17 -36 L-7 -39 Q-14 -46 -27 -48 Z'), R.h1).isiAlur(m('M30 -51 Q23 -45 21 -37 L12 -40 Q17 -48 30 -51 Z'), R.h1);
  k.garis(m('M-27 -48 Q-20 -43 -16 -34'), R.h3).garis(m('M31 -51 Q25 -45 23.6 -36'), R.h3);
  k.garis(m('M-13 -45 Q-11 -40 -4 -37'), R.h0).garis(m('M14 -44 Q11 -40 6 -38'), R.h0);
  k.kunci(false);
  // sisi jauh
  helai(k, -14, m('M-28 -22 Q-32 -4 -26 3 Q-28 9 -37 12 Q-24 14 -18.4 4 Q-17 -8 -13 -18 Z'), [m('M-20 -22 Q-24 -2 -22 9 L-18 4 L-13 -18 Z'), R.h1]);
  // sisi dekat, berlapis dari luar ke dalam
  helai(k, -16, m('M28 -30 Q38 -16 34 -6 Q37 0 46 0 Q41 6 34 5 Q36 13 46 17 Q33 19 28 10 L24 -20 Z'), [m('M28 -30 Q36 -16 32 -6 L34 5 L30 9 L24 -20 Z'), R.h1]);
  helai(k, -18, m('M17 -34 Q26 -16 23 -4 Q23 9 16 19 Q29 15 31 1 Q35 -14 27 -36 Z'), [m('M17 -34 Q26 -16 23 -4 Q23 9 16 19 L21 16 Q28 0 26 -14 Z'), R.h1]);
  // poni
  helai(k, -20, m('M-24 -28 Q-24 -10 -18 -3 Q-16 2 -17 9 Q-11 2 -11 -6 Q-10 -13 -6 -22 Z'), [m('M-14 -26 Q-16 -8 -14 4 L-11 -2 L-6 -22 Z'), R.h1]);
  helai(k, -24, m('M8 -36 Q12 -20 18 -13 Q22 -6 20 4 Q27 -3 26 -14 Q27 -24 20 -36 Z'), [m('M8 -36 Q12 -20 18 -13 L21 -5 Q22 -20 14 -36 Z'), R.h1]);
  helai(k, -24, m('M-2 -34 Q0 -21 5 -15.6 Q8 -13 9.6 -10 Q12.4 -14 11.4 -19 Q11 -24 14 -32 Z'), [m('M6 -32 Q5 -20 9 -12 L11 -16 L14 -32 Z'), R.h1]);
  helai(k, -26, m('M-13 -34 Q-14 -15 -8 -6 Q-4 -1 -3 8 Q2 0 1 -9 Q0 -18 5 -30 Z'), [m('M-3 -32 Q-5 -12 -2 3 L1 -4 Q0 -18 5 -30 Z'), R.h1]);
  // warna dalam mengintip di sela helai
  k.kunci();
  for (const d of ['M-19.4 3 L-23 9.4', 'M-20.6 0 L-22 6', 'M33 7 L38 14', 'M31.6 4 L34 10']) k.garis(m(d), M.m1);
  for (const d of ['M-20 5 L-22.6 9', 'M35 11 L38.6 14.4']) k.garis(m(d), M.m2);
  // kilau: goresan mengikuti arah helai, lebih merah muda di dekat neon, lebih biru di dekat bulan
  const KILAU = [
    [-24.6, -21, -27, -11, 2],
    [-21, -26, -22.6, -17, 1],
    [-17.6, -29, -19.6, -15, 2],
    [-13.6, -32, -14.6, -23, 1],
    [-10, -33.6, -11.4, -17, 2],
    [-5.6, -34.6, -6.2, -22, 2],
    [-2, -34.8, -2, -28, 1],
    [2, -34.8, 2.6, -20, 2],
    [6.4, -34.6, 7.6, -26, 1],
    [11, -34, 14, -20, 2],
    [15.6, -33, 18.4, -24, 1],
    [21, -31.6, 25, -17, 2],
    [25.6, -28.6, 28.6, -21, 1],
    [30.6, -25, 34, -12, 2],
  ];
  const potong = ([a, b, c, d], u, v) => m(`M${a + (c - a) * u} ${b + (d - b) * u} L${a + (c - a) * v} ${b + (d - b) * v}`);
  for (const g of KILAU) k.garis(potong(g, 0, 1), R.h3, g[4]);
  for (const g of KILAU)
    if (g[4] > 1) {
      const v = Math.max(0, Math.min(1, (g[0] + 26) / 58)),
        w = v < 0.4 ? campur('#b0609f', R.h4, v / 0.4) : campur(R.h4, '#86a4f4', (v - 0.4) / 0.6);
      k.garis(potong(g, 0.08, 0.74), w).garis(potong(g, 0.2, 0.42), campur(w, '#ffffff', 0.38));
    }
  k.kunci(false);
  return tepi(bersih(k), R.o);
}

const PALET_MATA = { L: R.o, l: '#5a2a3c', o: E.e0, P: '#1d0b22', a: E.e1, b: E.e2, c: E.e3, h: '#ffffff', w: '#fbf0ea', v: '#a795b8', s: K.s1 };
const MATA_KIRI = [
  '.LL.........',
  '.LLLLLLL....',
  '..LLLLLLLLL.',
  '..LoooooooLL',
  '..LoaPPhhovL',
  '..woaPPhaow.',
  '..wobPPbbow.',
  '...ocbbcco..',
  '....ollll...',
];
const MATA_KANAN = [
  '...........LL.',
  '...LLLLLLLLLL.',
  '.LLLLLLLLLLL..',
  'LLLvooooooLL..',
  'L.wooaPPhhoL..',
  '..wwoaPPhaow..',
  '...wobPPbbow..',
  '....occbbco...',
  '.....lllll....',
];
const LIRIK_KIRI = [
  '.LL.........',
  '.LLLLLLL....',
  '..LLLLLLLLL.',
  '..LoooovvvLL',
  '..LaPPhhovvL',
  '..LaPPhaoww.',
  '..obPPbbow..',
  '...cbbccow..',
  '....ollll...',
];
const LIRIK_KANAN = [
  '...........LL.',
  '...LLLLLLLLLL.',
  '.LLLLLLLLLLL..',
  'LLLooooovvLL..',
  'L.ooaPPhhovL..',
  '..woaPPhaoww..',
  '...obPPbbow...',
  '....ccbbcow...',
  '.....lllll....',
];
/** arah: 'depan', 'lirik' ke arah monitor, atau 'tutup'. */
function mata(k, arah = 'depan') {
  if (arah === 'tutup')
    k.garis('M-15 0 Q-10 4 -5 2', R.o, 1)
      .garis('M-14 1 Q-10 5 -6 3', R.o, 1)
      .garis('M4 3 Q10 7 16 3', R.o, 1)
      .garis('M5 4 Q10 8 15 4', R.o, 1)
      .garis('M6 0 Q10 2 15 -0.4', K.s1, 1);
  else {
    k.cap(arah === 'lirik' ? LIRIK_KIRI : MATA_KIRI, -16, -5, PALET_MATA);
    k.cap(arah === 'lirik' ? LIRIK_KANAN : MATA_KANAN, 3, -2, PALET_MATA);
  }
  // alis yang terangkat, terlihat di sela poni
  if (arah === 'tutup') k.isiAlur(m('M1.8 -4 L2.8 -6.4 Q10 -8 18 -10.4 Q14 -6.8 9 -5.6 Z'), R.h0);
  else k.isiAlur(m('M1.6 -5 L2.6 -7.6 Q10 -9.4 18.4 -12.4 Q15 -8.6 9 -6.8 Z'), R.h0);
  // tahi lalat kecil
  k.px(11, 9, K.s0);
  return k;
}
/** 0 tersenyum miring, 1 terbuka sedikit, 2 terbuka lebar. */
function mulut(k, buka = 0) {
  if (!buka) k.garis(m('M-9 16.4 Q-4 18 2.4 15.4 L4.4 13.6'), '#7c2f3d');
  else
    k.isiAlur(m(buka > 1 ? 'M-8 15.4 L3.6 14.4 Q2 21 -3 21 Q-7 20 -8 15.4 Z' : 'M-8 15.8 L3 14.8 Q1 19 -3 19 Q-7 18.4 -8 15.8 Z'), '#5e1a2e')
      .garis(m(buka > 1 ? 'M-6.6 16.4 L2 15.6' : 'M-6 16.6 L1 16'), '#fff3e8')
      .garis(m(buka > 1 ? 'M-4.6 20 L-1 19.8' : 'M-4 18.6 L-1.6 18.4'), '#d9666a');
  return k.garis(m(buka > 1 ? 'M-4.6 22.6 L-1 22.4' : 'M-4.6 19.8 L-1 19.6'), K.s1);
}

/** Cahaya di tepi badan: neon merah muda dari kiri, bulan dari kanan atas. */
function cahaya(k) {
  const kiri = lembar(),
    kanan = lembar(),
    kosong = (i) => i < 0 || !k.isi[i];
  k.isi.forEach((c, i) => {
    if (!c) return;
    const [l, r, u] = sekitar(k, i),
      x = (i % k.w) - k.ox,
      y = Math.floor(i / k.w) - k.oy;
    if (kosong(l) || kosong(r) || kosong(u)) return; // garis tepi luar tetap gelap
    const gelap = parseInt(c.slice(3, 5), 16) < 0x60;
    if (kosong(sekitar(k, l)[0]) && x < 0) kiri.isi[i] = campur(c, '#ff6f9c', gelap ? 0.62 : 0.72);
    else if ((kosong(sekitar(k, r)[1]) && x > 0) || (kosong(sekitar(k, u)[2]) && x > -12 && y < 60))
      kanan.isi[i] = campur(c, gelap ? '#93a6ff' : '#fffaf0', gelap ? 0.62 : 0.85);
  });
  // sisakan goresan yang utuh saja, titik yang tercecer dibuang
  for (const t of [kiri, kanan]) {
    const teman = (i) => [-t.w - 1, -t.w, -t.w + 1, -1, 1, t.w - 1, t.w, t.w + 1].map((g) => i + g).filter((j) => t.isi[j]);
    for (let ulang = 0; ulang < 2; ulang++)
      for (const i of t.isi.flatMap((c, i) => (c && (teman(i).length ? teman(i).every((j) => teman(j).length < 2) : true) ? [i] : []))) t.isi[i] = null;
  }
  return { kiri, kanan };
}

/** Bagian yang ikut bergerak bersama kepala: wajah, poni, dan tangan yang menopangnya. */
export function kepala({ arah = 'depan', buka = 0, polos = false } = {}) {
  const k = wajah(),
    poni = rambutDepan();
  if (!polos && buka !== null) mulut(k, buka);
  if (!polos && arah) mata(k, arah);
  // bayangan poni di wajah
  for (let y = -30; y < 24; y++)
    for (let x = -24; x < 26; x++)
      if (poni.warna(x, y))
        for (let v = 1; v < 3; v++) {
          const c = k.warna(x + v - 1, y + v);
          if (!poni.warna(x + v - 1, y + v) && [K.s2, K.s3, K.s4].includes(c)) k.px(x + v - 1, y + v, c === K.s2 ? K.s1 : K.s2);
        }
  return k.tempel(poni, 0, 0).tempel(tangan(), 0, 0);
}

/** Semua lapisan Kuro. 'neon' dipisah supaya bisa padam bersama papan neonnya. */
export function kuro() {
  const belakang = rambutBelakang(),
    tubuh = badan(),
    muka = kepala({ polos: true }),
    { kiri, kanan } = cahaya(lembar().tempel(belakang, 0, 0).tempel(tubuh, 0, 0).tempel(muka, 0, 0)),
    bagi = (sinar) => {
      const [a, b, c] = [lembar(), lembar(), lembar()];
      sinar.isi.forEach((w, i) => w && ((muka.isi[i] ? c : tubuh.isi[i] ? b : a).isi[i] = w));
      return [a, b, c];
    };
  bagi(kanan).forEach((s, i) => [belakang, tubuh, muka][i].tempel(s, 0, 0));
  return { belakang, tubuh, muka, neon: bagi(kiri) };
}

/** Cincin lampu headphone saat menyala lebih terang mengikuti musik. */
export const lampu = () => lembar().oval(-18, 54, 5, 7, M.m3).oval(-18, 54, 4, 6, R.h1).cap(LAMBANG, -20, 51, { y: E.e3, o: R.h1 });

/** Tangan satunya, bertengger di tepi atas laptop. (x, y) = ujung kiri telapak di garis atas laptop. */
export function tanganJauh(k, x, y) {
  const g = (d) => alur(d, x, y),
    pasang = (d, c, t, ...lain) => {
      const b = new Kisi(k.w, k.h).bidang(g(d), c).kunci();
      for (const [e, w, u] of lain) u ? b.garis(g(e), w, u) : b.bidang(g(e), w);
      k.tempel(tepi(b.kunci(false), t), 0, 0);
    };
  pasang('M-26 10 Q-20 -2 -8 -8 L-2 4 L-8 14 Z', J.j3, J.o, ['M-26 10 Q-18 2 -4 0 L-8 14 Z', J.j2]);
  pasang('M-8 -9 L-2 -10 L4 4 L-4 6 Z', E.e2, J.o, ['M-8 -9 L-5 -9.6 L0 5 L-4 6 Z', E.e3]);
  pasang('M-1 -8 Q8 -11 17 -6 Q22 -3 22 4 L2 4 Z', R.h2, R.o, ['M2 -6 Q9 -9 17 -5', R.h4, 1], ['M3 0 L22 0 L22 4 L3 4 Z', R.h1]);
}
/** Satu jari di depan laptop. */
export function jari(k, x, y, p) {
  k.papan(x - 1, y - 2, 6, p + 3, K.o)
    .kotak(x, y - 2, 4, p, K.s3)
    .kotak(x + 1, y + p - 2, 2, 1, K.s3)
    .kotak(x + 3, y - 1, 1, p - 1, K.s2)
    .kotak(x, y - 1, 1, 2, K.s4)
    .kotak(x, y + p - 4, 3, 1, K.s4);
  return k;
}
