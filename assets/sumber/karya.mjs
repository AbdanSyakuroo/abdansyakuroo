// Monitor berisi tangkapan layar karya. Butuh 'npm i sharp'.
// Jalankan: node assets/sumber/karya.mjs foodie=layar.png nipponvibes=layar.png dungeon-horde=layar.png
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { Kisi, campur } from './piksel.mjs';

const KARYA = {
  foodie: ['Foodie', 'Pesan makanan', '#ffbd12'],
  nipponvibes: ['NipponVibes', 'Wisata Jepang', '#e5584f'],
  'dungeon-horde': ['Dungeon Horde', 'Game pixel', '#9a6bdb'],
};
const W = 112,
  H = 104,
  SKALA = 8,
  LAYAR = { x: 9, y: 9, w: 94, h: 58 };

for (const [nama, berkas] of process.argv.slice(2).map((a) => a.split('='))) {
  const [judul, ket, warna] = KARYA[nama],
    k = new Kisi(W, H).kotak(0, 0, W, H, '#1d1a38'),
    gelap = campur(warna, '#0c0a16', 0.45),
    terang = campur(warna, '#ffffff', 0.45);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ((x + y * 3) % 23 === 0) k.px(x, y, '#252150');
  k.kotak(0, 93, W, 2, '#a86a6a').kotak(0, 95, W, 9, '#6d414f');
  k.papan(3, 3, 106, 84, '#0c0a16')
    .papan(4, 4, 104, 82, warna)
    .kotak(5, 4, 102, 1, terang)
    .kotak(4, 5, 1, 80, terang)
    .kotak(5, 84, 102, 1, gelap)
    .kotak(107, 5, 1, 80, gelap);
  k.papan(LAYAR.x - 2, LAYAR.y - 2, LAYAR.w + 4, LAYAR.h + 4, gelap).kotak(LAYAR.x - 1, LAYAR.y - 1, LAYAR.w + 2, LAYAR.h + 2, '#0c0a16');
  k.kotak(38, 87, 36, 3, gelap).kotak(30, 90, 52, 3, '#0c0a16').kotak(31, 90, 50, 2, warna);
  k.teks(judul, 9, 72, '#17142c').kotak(98, 74, 4, 4, '#0c0a16').kotak(99, 75, 2, 2, '#7ff0c0');
  k.teksTengah(ket, W / 2, 96, '#ffe19a');
  const b = Buffer.alloc(W * H * 3);
  k.isi.forEach((c, i) => b.writeUIntBE(parseInt(c.slice(1), 16), i * 3, 3));
  const isi = await sharp(berkas)
    .resize(LAYAR.w * SKALA, LAYAR.h * SKALA, { fit: 'cover', position: 'top' })
    .toBuffer();
  await sharp(
    await sharp(b, { raw: { width: W, height: H, channels: 3 } })
      .resize(W * SKALA, H * SKALA, { kernel: 'nearest' })
      .png()
      .toBuffer(),
  )
    .composite([{ input: isi, left: LAYAR.x * SKALA, top: LAYAR.y * SKALA }])
    .webp({ quality: 88 })
    .toFile(fileURLToPath(new URL(`../${nama}.webp`, import.meta.url)));
}
