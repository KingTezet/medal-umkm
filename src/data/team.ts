/**
 * Anggota kelompok riset MEDAL (mahasiswa FISIP). Pengembangan teknis: NATA Space.
 * TODO(tim): ganti nama, NPM, dan peran di bawah dengan data asli anggota.
 * `photo` opsional — taruh file di /public/images/team/ lalu isi path-nya.
 */
export interface TeamMember {
  name: string;
  npm: string;
  role: string;
  focus: string;
  photo?: string;
}

export const TEAM: TeamMember[] = [
  { name: "Nama Anggota 1", npm: "NPM 0000000001", role: "Ketua Tim & Koordinator Riset", focus: "Mengarahkan rumusan masalah, membagi tugas, menjaga timeline, dan menjadi penghubung dengan dosen serta Disperindag." },
  { name: "Nama Anggota 2", npm: "NPM 0000000002", role: "Sekretaris & Administrasi Riset", focus: "Menyusun surat izin penelitian, notulen rapat, jadwal wawancara, dan arsip dokumen kelompok." },
  { name: "Nama Anggota 3", npm: "NPM 0000000003", role: "Peneliti Lapangan — Pelaku UMKM", focus: "Mewawancarai dan menyurvei pelaku UMKM Sumedang tentang kendala pemasaran dan akses ke event." },
  { name: "Nama Anggota 4", npm: "NPM 0000000004", role: "Peneliti Lapangan — Event & Penyelenggara", focus: "Menggali kebutuhan komunitas, EO, dan desa penyelenggara event serta alur seleksi tenant." },
  { name: "Nama Anggota 5", npm: "NPM 0000000005", role: "Analis Kebijakan & Kelembagaan", focus: "Mengkaji regulasi pemberdayaan UMKM, peran Disperindag, dan alur perizinan event di Kabupaten Sumedang." },
  { name: "Nama Anggota 6", npm: "NPM 0000000006", role: "Analis Data & Penulis Laporan", focus: "Mengolah hasil survei dan wawancara, menyusun temuan, serta menulis laporan akhir kelompok." },
  { name: "Nama Anggota 7", npm: "NPM 0000000007", role: "Konsep Produk & Presentasi", focus: "Merumuskan konsep dan mockup MEDAL dari temuan riset, serta menyiapkan materi presentasi dan publikasi." },
];
