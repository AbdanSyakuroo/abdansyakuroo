// Mesin gambar piksel kecil: menggambar di kisi, lalu menuliskannya sebagai SVG.
// Tidak memakai pustaka luar, jadi bisa langsung jalan di GitHub Actions.

const HURUF = {};
const daftar = (isi, data) => {
  const kolom = data.split(' ');
  [...isi].forEach((h, i) => (HURUF[h] = kolom[i].match(/../g).map((x) => parseInt(x, 16))));
};
daftar(
  `!"#$%&'()*+,-./0123456789:;<=>?@`,
  '00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0008070300 001C224100 0041221C00 2A1C7F1C2A 08083E0808 0080703000 0808080808 0000606000 2010080402 3E5149453E 00427F4000 7249494946 2241494936 1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E 0000140000 0040340000 0008142241 1414141414 0041221408 0201590906 3E415D594E',
);
daftar(
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  '7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314081463 0304780403 6159494D43',
);
daftar(
  'abcdefghijklmnopqrstuvwxyz',
  '2054547840 7F28444438 3844444428 384444287F 3854545418 00087E0902 18A4A49C78 7F08040478 00447D4000 2040403D00 7F10284400 00417F4000 7C04780478 7C08040478 3844444438 FC18242418 18242418FC 7C08040408 4854545424 04043F4424 3C4040207C 1C2040201C 3C4030403C 4428102844 4C9090907C 4464544C44',
);
// Buang kolom kosong di kiri-kanan supaya jarak hurufnya rapi.
for (const h in HURUF) {
  while (HURUF[h][0] === 0) HURUF[h].shift();
  while (HURUF[h].at(-1) === 0) HURUF[h].pop();
}
HURUF[' '] = [0, 0, 0];

export const lebarTeks = (s, k = 1) => [...s].reduce((n, h) => n + (HURUF[h] ?? HURUF['?']).length + 1, -1) * k;

const urai = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const campur = (a, b, t) => {
  const p = urai(a),
    q = urai(b);
  return (
    '#' +
    p
      .map((v, i) =>
        Math.round(v + (q[i] - v) * t)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
};

/** Pembangkit angka acak yang hasilnya selalu sama untuk benih yang sama. */
export const acak = (benih) => () => (benih = (benih * 16807) % 2147483647) / 2147483647;

/** Mengubah alur gaya SVG (M, L, Q, C, dengan koordinat mutlak) menjadi titik-titik. Titik yang sudah jadi boleh langsung dipakai. */
export const alur = (d, geserX = 0, geserY = 0) => {
  if (Array.isArray(d)) return d.map(([x, y]) => [x + geserX, y + geserY]);
  const hasil = [],
    potong = d.match(/[MLQC][^MLQCZ]*/g);
  let p = [0, 0];
  for (const b of potong) {
    const n = b
      .slice(1)
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    const langkah = { M: 2, L: 2, Q: 4, C: 6 }[b[0]];
    for (let i = 0; i < n.length; i += langkah) {
      const t = [p];
      for (let j = 0; j < langkah; j += 2) t.push([n[i + j], n[i + j + 1]]);
      if (langkah === 2) hasil.push(t[1]);
      else
        for (let v = 1; v <= 12; v++) {
          let q = t;
          while (q.length > 1) q = q.slice(1).map((r, j) => [q[j][0] + ((r[0] - q[j][0]) * v) / 12, q[j][1] + ((r[1] - q[j][1]) * v) / 12]);
          hasil.push(q[0]);
        }
      p = t.at(-1);
    }
  }
  return hasil.map(([x, y]) => [x + geserX, y + geserY]);
};

export class Kisi {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.isi = new Array(w * h).fill(null);
    this.ox = this.oy = 0;
    this.terkunci = false;
  }
  /** Selama dikunci, gambar hanya menimpa titik yang sudah berisi. Dipakai untuk bayangan dan cahaya. */
  kunci(ya = true) {
    this.terkunci = ya;
    return this;
  }
  /** Menggeser titik nol, misalnya supaya ada ruang di atas kepala. */
  asal(x, y) {
    this.ox = x;
    this.oy = y;
    return this;
  }
  px(x, y, c, a = 1) {
    x = Math.round(x) + this.ox;
    y = Math.round(y) + this.oy;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return this;
    const i = y * this.w + x;
    if (this.terkunci && !this.isi[i]) return this;
    this.isi[i] = a < 1 && this.isi[i] ? campur(this.isi[i], c, a) : c;
    return this;
  }
  kotak(x, y, w, h, c, a) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c, a);
    return this;
  }
  /** Kotak dengan sudut terpotong satu piksel. */
  papan(x, y, w, h, c) {
    this.kotak(x + 1, y, w - 2, h, c);
    this.kotak(x, y + 1, w, h - 2, c);
    return this;
  }
  oval(cx, cy, rx, ry, c, a) {
    for (let y = -Math.ceil(ry); y <= ry; y++)
      for (let x = -Math.ceil(rx); x <= rx; x++) if ((x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1.02) this.px(cx + x, cy + y, c, a);
    return this;
  }
  bidang(titik, c, a) {
    const ys = titik.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const xs = [];
      titik.forEach((p, i) => {
        const q = titik[(i + 1) % titik.length];
        if (p[1] <= y + 0.5 !== q[1] <= y + 0.5) xs.push(p[0] + ((y + 0.5 - p[1]) / (q[1] - p[1])) * (q[0] - p[0]));
      });
      xs.sort((m, n) => m - n);
      for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) this.px(x, y, c, a);
    }
    return this;
  }
  /** Bidang dari alur gaya SVG. */
  isiAlur(d, c, a, geserX = 0, geserY = 0) {
    return this.bidang(alur(d, geserX, geserY), c, a);
  }
  /** Garis mengikuti alur, setebal t piksel. */
  garis(d, c, t = 1, a = 1, geserX = 0, geserY = 0) {
    const titik = alur(d, geserX, geserY),
      kena = new Set();
    titik.forEach((p, i) => {
      const q = titik[i + 1];
      if (!q) return;
      const n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) * 2));
      for (let v = 0; v <= n; v++) {
        const x = Math.floor(p[0] + ((q[0] - p[0]) * v) / n - (t - 1) / 2),
          y = Math.floor(p[1] + ((q[1] - p[1]) * v) / n - (t - 1) / 2);
        for (let j = 0; j < t; j++) for (let i2 = 0; i2 < t; i2++) kena.add(`${x + i2},${y + j}`);
      }
    });
    for (const s of kena) this.px(...s.split(',').map(Number), c, a);
    return this;
  }
  /** Warna di satu titik, atau null kalau kosong. */
  warna(x, y) {
    x += this.ox;
    y += this.oy;
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.isi[y * this.w + x] : null;
  }
  teks(s, x, y, c, k = 1) {
    for (const h of s) {
      const g = HURUF[h] ?? HURUF['?'];
      g.forEach((v, i) => {
        for (let r = 0; r < 8; r++) if ((v >> r) & 1) this.kotak(x + i * k, y + r * k, k, k, c);
      });
      x += (g.length + 1) * k;
    }
    return this;
  }
  teksTengah(s, cx, y, c, k = 1) {
    return this.teks(s, Math.round(cx - lebarTeks(s, k) / 2), y, c, k);
  }
  /** Teks punggung buku: diputar, dibaca dari atas ke bawah. */
  teksTegak(s, x, y, c) {
    for (const h of s) {
      const g = HURUF[h] ?? HURUF['?'];
      g.forEach((v, i) => {
        for (let r = 0; r < 8; r++) if ((v >> r) & 1) this.px(x + 6 - r, y + i, c);
      });
      y += g.length + 1;
    }
    return this;
  }
  /** Gambar dari baris teks; tiap huruf diterjemahkan lewat palet, titik berarti kosong. */
  cap(baris, x, y, palet, balik = false) {
    baris.forEach((b, j) => [...b].forEach((h, i) => palet[h] && this.px(x + (balik ? b.length - 1 - i : i), y + j, palet[h])));
    return this;
  }
  tempel(lain, x, y) {
    for (let j = 0; j < lain.h; j++)
      for (let i = 0; i < lain.w; i++) if (lain.isi[j * lain.w + i]) this.px(x + i - lain.ox, y + j - lain.oy, lain.isi[j * lain.w + i]);
    return this;
  }
  /** Menjadikan isi kisi sebagai path SVG, satu path per warna. */
  svg() {
    const warna = new Map(),
      pakai = new Uint8Array(this.w * this.h);
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++) {
        const c = this.isi[y * this.w + x];
        if (!c || pakai[y * this.w + x]) continue;
        let w = 1,
          h = 1;
        while (x + w < this.w && this.isi[y * this.w + x + w] === c && !pakai[y * this.w + x + w]) w++;
        const sama = (b) => {
          for (let i = 0; i < w; i++) if (this.isi[b * this.w + x + i] !== c || pakai[b * this.w + x + i]) return false;
          return true;
        };
        while (y + h < this.h && sama(y + h)) h++;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) pakai[(y + j) * this.w + x + i] = 1;
        warna.set(c, (warna.get(c) ?? '') + `M${x} ${y}h${w}v${h}h-${w}z`);
      }
    return [...warna].map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join('');
  }
}

export const bungkus = (w, h, judul, gaya, isi) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 4}" height="${h * 4}" preserveAspectRatio="none" shape-rendering="crispEdges" style="background:#1a1226" role="img" aria-label="${judul}"><title>${judul}</title>` +
  (gaya ? `<style>${gaya}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>` : '') +
  `${isi}</svg>\n`;

/** Kucing hitam Kuro, menghadap kanan: dua gambar langkah. */
const badan = [
  'R...........R...R.',
  'KR..........KR.RK.',
  '.KR.........KKKKK.',
  '.KR.........KKYKY.',
  '..K..RRRRRR.KKKKK.',
  '..KKKKKKKKKKKKKPK.',
  '...KKKKKKKKKCCCK..',
  '...KKKKKKKKKKK....',
  '...KKKKKKKKKK.....',
];
export const KUCING = [
  [...badan, '...KK.KK.KK.KK....', '...K...K..K..K....'],
  [...badan, '....KKK...KKK.....', '....KK.....KK.....'],
];
export const PALET_KUCING = { K: '#0c0a16', R: '#7378ba', Y: '#ffd34d', P: '#ef8076', C: '#e2574c' };
