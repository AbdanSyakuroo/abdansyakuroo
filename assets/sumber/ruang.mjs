// Perabot yang dipakai bersama: dinding, meja, tepi kayu, dan tombol keyboard.
import { Kisi, acak, campur, lebarTeks } from './piksel.mjs';

export const TEMBOK = '#1d1a38';
export function dinding(W, H, sampai = H) {
  const k = new Kisi(W, H).kotak(0, 0, W, sampai, TEMBOK);
  for (let y = 0; y < sampai; y++) for (let x = 0; x < W; x++) if ((x + y * 3) % 23 === 0) k.px(x, y, '#252150');
  return k;
}
/** Permukaan meja kayu mulai dari baris y sampai ke bawah. Tanpa tepi, gambarnya menjadi papan yang menyambung ke papan di atasnya. */
export function meja(k, y, tepi = true) {
  k.kotak(0, y, k.w, k.h - y, '#5a3545');
  if (tepi) k.kotak(0, y, k.w, 2, '#a4656a').kotak(0, y + 2, k.w, 1, '#6d414f');
  else k.kotak(0, y, k.w, 1, '#2c1826').kotak(0, y + 1, k.w, 1, '#6d414f');
  const r = acak(5);
  for (let j = y + (tepi ? 6 : 5); j < k.h; j += 5)
    for (let i = 0; i < k.w / 90; i++) k.kotak(Math.floor(r() * k.w), j, 12 + Math.floor(r() * 40), 1, '#4c2b3b');
  return k;
}
/** Garis kayu di tepi bawah gambar, sebagai sambungan ke gambar berikutnya. */
export const tepiKayu = (k, y, x = 0, w = k.w) =>
  k
    .kotak(x, y, w, 1, '#a4656a')
    .kotak(x, y + 1, w, 3, '#6d414f')
    .kotak(x, y + 4, w, 2, '#1a1226');

const KODE = ['...k...k.k...', '..k....k..k..', '.k....k....k.', 'k.....k.....k', '.k....k....k.', '..k..k....k..', '...k.k...k...'];
/** Tombol keyboard dengan tulisan di tengah. 'ikon' menambah tanda kode di samping atau di atas tulisan. */
export function tombol(k, x, y, w, h, teks, warna, { huruf = '#17142c', skala = 1, ikon } = {}) {
  const gelap = campur(warna, '#0c0a16', 0.45);
  k.papan(x, y, w, h, '#0c0a16')
    .papan(x + 1, y + 1, w - 2, h - 2, gelap)
    .papan(x + 3, y + 1, w - 6, h - 8, warna)
    .kotak(x + 4, y + 1, w - 8, 1, campur(warna, '#ffffff', 0.55))
    .kotak(x + 3, y + 2, 1, h - 11, campur(warna, '#ffffff', 0.3));
  const samping = ikon === true ? 18 : 0,
    lebar = lebarTeks(teks, skala) + samping,
    awal = x + Math.floor((w - lebar) / 2) + samping,
    atas = y + 1 + Math.floor((h - 8 - 7 * skala) / 2) + (ikon === 'atas' ? 5 : 0);
  if (ikon) k.cap(KODE, ikon === 'atas' ? x + Math.floor((w - 13) / 2) : awal - 18, ikon === 'atas' ? atas - 10 : atas, { k: huruf });
  return k.teks(teks, awal, atas, huruf, skala);
}
