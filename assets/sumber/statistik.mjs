// Mengambil data publik GitHub lalu menggambar ulang kota dan kamar.
// Jalankan: node assets/sumber/statistik.mjs            (ambil data baru)
//           node assets/sumber/statistik.mjs --lokal    (pakai data tersimpan)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gambarKota } from './kota.mjs';
import { gambarKamar } from './kamar.mjs';

const AKUN = 'AbdanSyakuroo';
// Repo pribadi yang tidak ikut dihitung sebagai karya
const LEWATI = ['My-Love', 'Birthday-My-Girl', 'abdansyakuroo'];
const PANGGILAN = {
  Sistem_Informasi_Keuangan_Sekolah_Pesat: 'Finschool',
  Portofolio_Kuro: 'Portofolio',
  FoodieWeb: 'Foodie',
  'Dungeon-Horde': 'Dungeon',
  Library_management: 'Library',
  Hotel_Booking: 'Hotel',
  PengaduanSiswa: 'Pengaduan',
};
const GABUNG = { Hack: 'PHP', SCSS: 'CSS', Batchfile: 'Shell', PowerShell: 'Shell' };

const jalur = (n) => fileURLToPath(new URL(n, import.meta.url));
const SIMPAN = jalur('./data.json');

async function ambil(url, kunci = process.env.GITHUB_TOKEN) {
  const kepala = { accept: 'application/vnd.github+json', 'user-agent': 'profil-readme' };
  if (kunci) kepala.authorization = `Bearer ${kunci}`;
  const r = await fetch(`https://api.github.com${url}`, { headers: kepala, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`${r.status} saat membuka ${url.split('?')[0]}`);
  return r.json();
}

async function semuaCommit(kunci) {
  const hasil = [];
  for (let hal = 1; hal <= 10; hal++) {
    const j = await ambil(`/search/commits?q=author:${AKUN}&sort=author-date&order=desc&per_page=100&page=${hal}`, kunci);
    if (j.incomplete_results) throw new Error('hasil pencarian commit belum lengkap');
    hasil.push(...j.items);
    if (!j.items.length || hasil.length >= j.total_count) return { total: j.total_count, commit: hasil };
  }
  throw new Error('commit lebih dari 1000, perlu cara ambil lain');
}

async function dataBaru(lama) {
  const profil = await ambil(`/users/${AKUN}`);
  const repo = await ambil(`/users/${AKUN}/repos?per_page=100&type=owner`);
  const karya = repo.filter((r) => !r.fork && !LEWATI.includes(r.name));
  const isi = await Promise.all(karya.map((r) => ambil(`/repos/${AKUN}/${r.name}/languages`)));

  // Bahasa dihitung per repo, bukan per ukuran berkas, supaya satu berkas besar tidak menang sendiri.
  // Yang kurang dari 15% isi repo dilewati: biasanya cuma berkas pengaturan bawaan.
  const bahasa = {};
  for (const satu of isi) {
    const rapi = {};
    for (const [n, b] of Object.entries(satu)) rapi[GABUNG[n] ?? n] = (rapi[GABUNG[n] ?? n] ?? 0) + b;
    const total = Object.values(rapi).reduce((a, b) => a + b, 0);
    for (const [n, b] of Object.entries(rapi)) if (b / total >= 0.15) bahasa[n] = (bahasa[n] ?? 0) + 1;
  }

  // Token Actions kadang hanya melihat repo ini. Kalau hasilnya janggal, coba tanpa token.
  let c = await semuaCommit().catch(() => null);
  if (!c || (lama && c.total < lama.total / 2)) c = await semuaCommit('');
  if (lama && c.total < lama.total / 2) throw new Error(`jumlah commit janggal: ${c.total}, sebelumnya ${lama.total}`);

  const WIB = 7 * 36e5,
    jam = Array(24).fill(0),
    perBulan = {},
    perRepo = {};
  for (const x of c.commit) {
    const t = new Date(new Date(x.commit.author.date).getTime() + WIB);
    jam[t.getUTCHours()]++;
    const kunci = t.toISOString().slice(0, 7);
    perBulan[kunci] = (perBulan[kunci] ?? 0) + 1;
    if (!LEWATI.includes(x.repository.name)) perRepo[x.repository.name] = (perRepo[x.repository.name] ?? 0) + 1;
  }
  const sejak = Object.keys(perBulan).sort()[0],
    kini = new Date(Date.now() + WIB).toISOString().slice(0, 7),
    bulan = [];
  for (let [y, m] = sejak.split('-').map(Number); ; m === 12 ? (y++, (m = 1)) : m++) {
    const kunci = `${y}-${String(m).padStart(2, '0')}`;
    bulan.push([kunci, perBulan[kunci] ?? 0]);
    if (kunci >= kini) break;
  }
  const terbanyak = (o) => Object.entries(o).sort((a, b) => b[1] - a[1])[0];
  const [namaRepo, nRepo] = terbanyak(perRepo),
    [bln, nBln] = terbanyak(perBulan);
  return {
    total: c.commit.length,
    repo: profil.public_repos,
    sejak,
    bulan,
    jam,
    bahasa: Object.entries(bahasa)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 6)
      .map(([nama, n]) => ({ nama, repo: n })),
    tersibuk: { bulan: bln, n: nBln },
    utama: { nama: PANGGILAN[namaRepo] ?? namaRepo.replace(/[-_]/g, ' ').slice(0, 14), n: nRepo },
  };
}

const lama = existsSync(SIMPAN) ? JSON.parse(readFileSync(SIMPAN, 'utf8')) : null;
const data = process.argv.includes('--lokal') ? lama : await dataBaru(lama);
// Semua gambar dibuat dulu; berkas baru ditulis kalau tidak ada yang gagal
const berkas = {
  '../kota.svg': gambarKota(data),
  '../kota-hp.svg': gambarKota(data, { hp: true }),
  '../kamar.svg': gambarKamar(data),
  '../kamar-hp.svg': gambarKamar(data, { hp: true }),
  './data.json': JSON.stringify(data) + '\n',
};
for (const [n, isi] of Object.entries(berkas)) writeFileSync(jalur(n), isi);
console.log(`${data.total} commit, ${data.repo} repo, ${data.bahasa.map((b) => `${b.nama} ${b.repo}`).join(', ')}`);
