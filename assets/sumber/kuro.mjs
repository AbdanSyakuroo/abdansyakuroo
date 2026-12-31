// Gambar utama: Kuro ngoding saat malam hujan. Butuh 'npm i sharp' dan ffmpeg.
// Jalankan: node assets/sumber/kuro.mjs
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { Kisi, acak, lebarTeks } from './piksel.mjs';
import { STIKER } from './meja.mjs';

const W = 320,
  H = 150,
  N = 100;
let k; // kisi yang sedang digambar
const px = (...a) => k.px(...a),
  rect = (...a) => k.kotak(...a),
  ell = (...a) => k.oval(...a),
  poly = (...a) => k.bidang(...a);
const rnd = acak(7);
const wx = 130,
  wy = 9,
  ww = 182,
  wh = 92;
const sky = ['#161c45', '#1b2455', '#222d66', '#2c3878', '#3b4488', '#514f94', '#6d5a9b', '#8c659c', '#a97098'];
const bld = [];
for (let x = wx; x < wx + ww;) {
  const w = 9 + Math.floor(rnd() * 10),
    h = 12 + Math.floor(rnd() * 20);
  const l = [];
  for (let j = 3; j < h - 1; j += 4)
    for (let i = 2; i < w - 2; i += 3) if (rnd() < 0.42) l.push([i, j, rnd() < 0.75 ? '#ffcf6b' : '#7fd8ff', rnd() < 0.12 ? Math.floor(rnd() * N) : -1]);
  bld.push({ x, w, h, l });
  x += w + (rnd() < 0.3 ? 2 : 0);
}
const rain = [...Array(95)].map(() => ({ x: wx + rnd() * (ww + 20), y: rnd() * wh, k: [4, 5, 5][Math.floor(rnd() * 3)], n: rnd() < 0.35 }));
const lines = [
  ['$ whoami', '#7ff0c0'],
  ['Abdan Syakuro', '#f4efff'],
  ['$ kota', '#7ff0c0'],
  ['Bogor, hujan terus', '#f4efff'],
  ['$ karya -a', '#7ff0c0'],
  ['Foodie', '#ffcf6b'],
  ['NipponVibes', '#ff9db0'],
  ['Dungeon Horde', '#8fd6ff'],
];
function kamar(t) {
  k = new Kisi(W, H);
  const T = t / N,
    sin = (k, p = 0) => Math.sin((T * k + p) * Math.PI * 2);
  rect(0, 0, W, H, '#1d1a38');
  for (let y = 0; y < 118; y += 1) for (let x = 0; x < W; x++) if ((x + y * 3) % 23 === 0) px(x, y, '#24204a');
  // jendela
  for (let j = 0; j < wh; j++) {
    const f = (j / wh) * (sky.length - 1),
      i = Math.floor(f);
    for (let x = 0; x < ww; x++) px(wx + x, wy + j, sky[f - i > ((x + j) % 2 ? 0.35 : 0.7) ? Math.min(i + 1, 8) : i]);
  }
  ell(288, 27, 9, 9, '#fff0c9');
  ell(284, 25, 8, 8, '#fff0c9');
  ell(292, 24, 3, 3, '#ecd6b0');
  ell(286, 31, 2, 2, '#ecd6b0');
  ell(288, 27, 14, 14, '#fff0c9', 0.13);
  const cl = (x, y, c) => {
    ell(x, y, 17, 4, c);
    ell(x - 6, y - 4, 8, 5, c);
    ell(x + 6, y - 3, 7, 4, c);
  };
  const d = Math.round(sin(1) * 3);
  cl(160 + d, 30, '#39427f');
  cl(258 - d, 45, '#544f92');
  poly(
    [
      [130, 86],
      [146, 70],
      [158, 62],
      [166, 56],
      [172, 60],
      [180, 50],
      [190, 58],
      [202, 68],
      [222, 60],
      [238, 66],
      [262, 54],
      [282, 68],
      [312, 80],
      [312, 101],
      [130, 101],
    ],
    '#2b2a5e',
  );
  poly(
    [
      [158, 62],
      [166, 56],
      [172, 60],
      [180, 50],
      [190, 58],
      [184, 60],
      [178, 57],
      [170, 65],
    ],
    '#3f3c78',
  );
  for (const o of bld) {
    rect(o.x, 101 - o.h, Math.min(o.w, wx + ww - o.x), o.h, '#191737');
    rect(o.x, 101 - o.h, Math.min(o.w, wx + ww - o.x), 1, '#37346b');
    for (const [i, j, c, z] of o.l) if (o.x + i < wx + ww - 1 && !(z >= 0 && (t + z) % N < 30)) rect(o.x + i, 101 - o.h + j, 1, 2, c);
  }
  for (const r of rain) {
    const y = (r.y + T * wh * r.k) % wh,
      x = r.x - y * 0.18;
    for (let i = 0; i < (r.n ? 6 : 3); i++)
      if (y + i < wh && x - i * 0.18 >= wx && x - i * 0.18 < wx + ww) px(x - i * 0.18, wy + y + i, '#bcd4ff', r.n ? 0.6 : 0.32);
  }
  const fr = '#3a2b45',
    fl = '#5d4560';
  rect(wx - 4, wy - 4, ww + 8, 4, fr);
  rect(wx - 4, wy - 4, ww + 8, 1, fl);
  rect(wx - 4, wy, 4, wh, fr);
  rect(wx + ww, wy, 4, wh, fr);
  rect(wx + 59, wy, 3, wh, fr);
  rect(wx + 120, wy, 3, wh, fr);
  rect(wx - 7, 101, ww + 14, 4, fl);
  rect(wx - 7, 105, ww + 14, 2, fr);
  // lampu gantung
  const bulbs = ['#ffcf6b', '#ff8fa3', '#7ff0c0', '#8fd6ff'];
  for (let x = 0; x <= ww + 6; x++) {
    const y = 6 + Math.sin(((x % 47) / 47) * Math.PI) * 7;
    px(wx - 3 + x, y, '#17142c');
    if (x % 12 === 6) {
      const c = bulbs[Math.floor(x / 12) % 4],
        on = (Math.floor(t / 12.5) + Math.floor(x / 12)) % 4 !== 0;
      rect(wx - 4 + x, y + 1, 2, 3, c, on ? 1 : 0.45);
      if (on) ell(wx - 3 + x, y + 2, 4, 4, c, 0.16);
    }
  }
  // meja
  rect(0, 121, W, 29, '#5a3545');
  rect(0, 121, W, 2, '#8d5560');
  rect(0, 123, W, 1, '#6d414f');
  for (const [x, y, w] of [
    [12, 130, 40],
    [90, 138, 60],
    [150, 129, 22],
    [250, 134, 46],
    [190, 144, 50],
    [20, 145, 34],
  ])
    rect(x, y, w, 1, '#4c2b3b');
  // orang
  const bob = [0, 1, 1, 0][Math.floor(t / 6.25) % 4],
    cx = 218,
    o = '#120f20';
  poly(
    [
      [178, 122],
      [182, 109],
      [193, 100],
      [210, 97],
      [226, 97],
      [243, 100],
      [254, 109],
      [258, 122],
    ],
    o,
  );
  poly(
    [
      [180, 122],
      [184, 110],
      [194, 102],
      [210, 98],
      [226, 98],
      [242, 102],
      [252, 110],
      [256, 122],
    ],
    '#e2574c',
  );
  poly(
    [
      [180, 122],
      [184, 110],
      [190, 106],
      [188, 122],
    ],
    '#b63d45',
  );
  poly(
    [
      [256, 122],
      [252, 110],
      [246, 106],
      [248, 122],
    ],
    '#b63d45',
  );
  ell(cx, 101, 15, 5, '#b63d45');
  rect(cx - 4, 93, 8, 9, '#c98a68');
  const y0 = bob;
  ell(cx, 66 + y0, 24, 23, o);
  ell(cx, 66 + y0, 23, 22, '#221d3a');
  poly(
    [
      [195, 68 + y0],
      [191, 86 + y0],
      [199, 82 + y0],
      [202, 90 + y0],
      [206, 80 + y0],
    ],
    '#221d3a',
  );
  poly(
    [
      [241, 68 + y0],
      [245, 86 + y0],
      [237, 82 + y0],
      [234, 90 + y0],
      [230, 80 + y0],
    ],
    '#221d3a',
  );
  const sk = '#e9b18c',
    sh = '#cf8f70';
  poly(
    [
      [201, 64],
      [235, 64],
      [236, 78],
      [232, 87],
      [225, 93],
      [218, 96],
      [211, 93],
      [204, 87],
      [200, 78],
    ].map((p) => [p[0], p[1] + y0]),
    sk,
  );
  poly(
    [
      [201, 64],
      [235, 64],
      [235, 70],
      [201, 70],
    ].map((p) => [p[0], p[1] + y0]),
    sh,
  );
  // mata
  const bl = [30, 31, 78, 79].includes(t);
  for (const s of [-1, 1]) {
    const ex = cx + s * 9 - 3,
      ey = 75 + y0;
    if (bl) {
      rect(ex - 1, ey + 5, 8, 1, o);
      rect(ex, ey + 6, 6, 1, sh);
    } else {
      rect(ex, ey, 7, 9, '#ffffff');
      rect(ex - 1, ey - 1, 9, 2, o);
      px(s < 0 ? ex - 2 : ex + 8, ey, o);
      rect(ex + 1, ey + 1, 5, 8, '#27418f');
      rect(ex + 1, ey + 5, 5, 3, '#4fc3e8');
      rect(ex + 2, ey + 3, 3, 3, '#101a44');
      rect(ex + 1, ey + 2, 2, 2, '#ffffff');
      px(ex + 5, ey + 7, '#d8fbff');
      rect(ex + 1, ey + 9, 5, 1, sh);
    }
    rect(ex, ey - 5, 7, 1, o);
    rect(cx + s * 13 - 2, 87 + y0, 4, 1, '#ef8076');
  }
  px(cx, 85 + y0, sh);
  rect(cx - 3, 89 + y0, 6, 1, '#7c3440');
  px(cx - 4, 88 + y0, '#7c3440');
  px(cx + 3, 88 + y0, '#7c3440');
  // poni
  for (const p of [
    [
      [196, 70],
      [198, 54],
      [212, 50],
      [207, 77],
    ],
    [
      [204, 56],
      [218, 48],
      [216, 75],
      [209, 66],
    ],
    [
      [212, 52],
      [228, 50],
      [225, 77],
      [218, 65],
    ],
    [
      [222, 50],
      [238, 56],
      [234, 76],
      [227, 66],
    ],
    [
      [230, 54],
      [241, 62],
      [238, 80],
      [233, 70],
    ],
  ])
    poly(
      p.map((q) => [q[0], q[1] + y0]),
      '#221d3a',
    );
  poly(
    [
      [214, 46],
      [211, 36],
      [219, 43],
      [226, 37],
      [225, 46],
    ].map((q) => [q[0], q[1] + y0]),
    '#221d3a',
  );
  for (let x = -15; x <= 15; x++) {
    const y = 58 + x * x * 0.022 + y0;
    if (x % 6) rect(cx + x, y, 1, (x + 30) % 4 ? 2 : 3, '#5a5fae');
  }
  // headphone
  for (let a = 0; a <= 180; a += 1) {
    const r = (a * Math.PI) / 180;
    for (const [q, c] of [
      [25, '#fff4dc'],
      [26, '#fff4dc'],
      [27, '#d9b98f'],
    ])
      px(cx + Math.cos(r) * q, 69 + y0 - Math.sin(r) * (q - 1), c);
  }
  for (const s of [-1, 1]) {
    ell(cx + s * 25, 76 + y0, 5, 9, o);
    ell(cx + s * 25, 76 + y0, 4, 8, '#ffbd3d');
    ell(cx + s * 26, 76 + y0, 2, 5, '#fff4dc');
  }
  // laptop
  poly(
    [
      [192, 105],
      [244, 105],
      [248, 125],
      [188, 125],
    ],
    o,
  );
  poly(
    [
      [193, 106],
      [243, 106],
      [247, 124],
      [189, 124],
    ],
    '#aeb6d6',
  );
  poly(
    [
      [193, 106],
      [243, 106],
      [243, 108],
      [193, 108],
    ],
    '#e3e8fb',
  );
  poly(
    [
      [228, 108],
      [243, 108],
      [247, 124],
      [235, 124],
    ],
    '#99a1c6',
  );
  rect(186, 124, 64, 3, '#79809f');
  rect(186, 127, 64, 1, o);
  rect(212, 97 + 0, 1, 8, '#fff4dc');
  rect(223, 97, 1, 7, '#fff4dc');
  const gl = 0.75 + 0.25 * sin(4);
  for (const [x, y, w, h] of [
    [-10, 0, 2, 2],
    [-12, 2, 2, 2],
    [-14, 4, 2, 2],
    [-12, 6, 2, 2],
    [-10, 8, 2, 2],
    [8, 0, 2, 2],
    [10, 2, 2, 2],
    [12, 4, 2, 2],
    [10, 6, 2, 2],
    [8, 8, 2, 2],
    [2, -1, 2, 3],
    [0, 2, 2, 4],
    [-2, 6, 2, 4],
  ])
    rect(cx + x, 111 + y, w, h, '#fdfbff', gl);
  // kopi
  rect(158, 111, 15, 14, o);
  rect(159, 112, 13, 12, '#f3e9dc');
  rect(169, 112, 3, 12, '#cdbfb8');
  rect(159, 112, 13, 2, '#5b3226');
  rect(154, 114, 4, 8, o);
  rect(156, 116, 2, 4, '#5a3545');
  rect(162, 117, 5, 4, '#e2574c');
  for (let i = 0; i < 3; i++)
    for (let k = 0; k < 11; k++) {
      const y = 109 - ((k + T * 44 + i * 5) % 16);
      px(161 + i * 4 + Math.sin(y * 0.5 + i + T * Math.PI * 4) * 1.6, y, '#ffffff', 0.5 * (1 - (109 - y) / 17));
    }
  // kucing
  const kx = 285,
    ck = '#0e0c18',
    rm = '#5b5f9e';
  for (let i = 0; i < 24; i++) {
    const f = i / 24,
      x = kx + 13 + Math.sin(f * 2.6) * 11 + sin(2) * f * f * 5,
      y = 122 - f * 24;
    ell(x, y, 2, 2, rm);
  }
  for (let i = 0; i < 24; i++) {
    const f = i / 24,
      x = kx + 13 + Math.sin(f * 2.6) * 11 + sin(2) * f * f * 5,
      y = 122 - f * 24;
    ell(x - 0.5, y, 1, 2, ck);
  }
  ell(kx, 112, 14, 13, rm);
  ell(kx, 113, 13, 13, ck);
  ell(kx, 94, 12, 10, rm);
  ell(kx, 95, 12, 10, ck);
  for (const s of [-1, 1]) {
    poly(
      [
        [kx + s * 12, 92],
        [kx + s * 11, 78],
        [kx + s * 2, 87],
      ],
      rm,
    );
    poly(
      [
        [kx + s * 11, 92],
        [kx + s * 10.4, 81],
        [kx + s * 2, 88],
      ],
      ck,
    );
    poly(
      [
        [kx + s * 9, 89],
        [kx + s * 9, 84],
        [kx + s * 5, 88],
      ],
      '#c9566b',
    );
  }
  const cb = t >= 52 && t < 55;
  for (const s of [-1, 1]) {
    if (cb) rect(kx + s * 5 - 2, 95, 4, 1, '#ffd34d');
    else {
      rect(kx + s * 5 - 2, 92, 4, 5, '#ffd34d');
      rect(kx + s * 5 - 2 + (t < 50 ? 1 : 2), 92, 1, 5, ck);
    }
  }
  rect(kx - 1, 98, 2, 1, '#ef8076');
  for (const s of [-1, 1]) {
    rect(kx + s * 10 - (s < 0 ? 3 : 0), 98, 4, 1, '#8a8fc4');
  }
  rect(kx - 9, 104, 18, 2, '#e2574c');
  rect(kx - 1, 105, 3, 3, '#ffd34d');
  ell(kx - 5, 125, 4, 2, ck);
  ell(kx + 5, 125, 4, 2, ck);
  // tanaman
  rect(131, 111, 13, 13, '#c4685a');
  rect(130, 109, 15, 3, '#de8570');
  for (const [x, y] of [
    [-9, -14],
    [-4, -20],
    [2, -22],
    [8, -17],
    [11, -10],
  ]) {
    poly(
      [
        [137, 109],
        [137 + x - 2, 109 + y + 4],
        [137 + x, 109 + y],
        [137 + x + 2, 109 + y + 5],
        [139, 109],
      ],
      x % 2 ? '#3f9a78' : '#56b98c',
    );
  }
  // nada
  for (const [x, p] of [
    [250, 0],
    [178, 0.5],
  ]) {
    const f = (T * 2 + p) % 1,
      y = 62 - f * 26,
      a = f < 0.15 ? f / 0.15 : 1 - Math.max(0, (f - 0.6) / 0.4),
      X = x + Math.sin(f * 7) * 3;
    rect(X, y, 1, 7, '#ffcf6b', a);
    rect(X, y, 4, 2, '#ffcf6b', a);
    rect(X - 3, y + 6, 4, 3, '#ffcf6b', a);
  }
  return k;
}
// bebek karet dan catatan di meja, hanya muat di versi laptop
function hiasan() {
  k.tempel(bebek, 14, 119);
  rect(54, 130, 70, 17, '#3d2433');
  rect(53, 128, 70, 17, '#ffe08a');
  rect(53, 128, 70, 2, '#fff0b8');
  rect(119, 141, 4, 4, '#d9b45a');
  k.teks('todo: tidur', 58, 133, '#5b3510');
}
const bebek = STIKER.bebek();
function nama(x, y) {
  k.teks('KURO', x + 2, y + 3, '#0d0b1c', 4).teks('KURO', x, y, '#ff8fa3', 4);
}
function terminal(t, x, y, w) {
  rect(x, y, w, 75, '#0d0b1c');
  rect(x + 1, y + 1, w - 2, 73, '#14122a');
  rect(x + 1, y + 1, w - 2, 7, '#322d5c');
  ['#ff6b6b', '#ffcf6b', '#5fd99a'].forEach((c, i) => rect(x + 4 + i * 5, y + 3, 3, 3, c));
  let sisa = t < 4 ? 0 : (t - 4) * 1.75;
  lines.forEach(([s, c], i) => {
    const n = Math.max(0, Math.min(s.length, Math.floor(sisa))),
      b = y + 10 + i * 8;
    if (n) k.teks(s.slice(0, n), x + 5, b, c);
    if (sisa >= 0 && (sisa < s.length || i === 7) && Math.floor(t / 5) % 2 === 0) rect(x + 5 + (n ? lebarTeks(s.slice(0, n)) + 2 : 0), b, 4, 7, '#7ff0c0');
    sisa -= s.length;
  });
}
function laptop(t) {
  kamar(t);
  hiasan();
  nama(9, 8);
  terminal(t, 6, 43, 118);
  return k;
}
function hp(t) {
  const adegan = kamar(t);
  k = new Kisi(200, 252).kotak(0, 0, 200, 252, '#1d1a38');
  for (let y = 0; y < 60; y++) for (let x = 0; x < 200; x++) if ((x + y * 3) % 23 === 0) px(x, y, '#24204a');
  k.kotak(0, 180, 200, 72, '#5a3545');
  k.tempel(adegan, -120, 36);
  nama(9, 6);
  terminal(t, 8, 169, 184);
  return k;
}

const byte = (g) => {
  const b = Buffer.alloc(g.w * g.h * 3);
  g.isi.forEach((c, i) => {
    const n = parseInt(c.slice(1), 16);
    b[i * 3] = n >> 16;
    b[i * 3 + 1] = (n >> 8) & 255;
    b[i * 3 + 2] = n & 255;
  });
  return b;
};
const jalur = (n) => fileURLToPath(new URL('../' + n, import.meta.url));
for (const [berkas, buat, skala] of [
  ['kuro', laptop, 4],
  ['kuro-hp', hp, 3],
]) {
  const satu = buat(90),
    { w, h } = satu;
  await sharp(byte(satu), { raw: { width: w, height: h, channels: 3 } })
    .resize(w * skala, h * skala, { kernel: 'nearest' })
    .png({ palette: true })
    .toFile(jalur(berkas + '.png'));
  const semua = Buffer.concat(Array.from({ length: N }, (_, t) => byte(buat(t))));
  const r = spawnSync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgb24',
      '-s',
      `${w}x${h}`,
      '-r',
      '12.5',
      '-i',
      '-',
      '-vf',
      `scale=${w * skala}:${h * skala}:flags=neighbor,split[a][b];[a]palettegen=max_colors=160[p];[b][p]paletteuse=dither=none:diff_mode=rectangle`,
      '-loop',
      '0',
      jalur(berkas + '.gif'),
    ],
    { input: semua, maxBuffer: 1e9 },
  );
  if (r.status) throw new Error(String(r.stderr));
}
