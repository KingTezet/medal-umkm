/**
 * Anggota kelompok riset MEDAL (mahasiswa FISIP). Pengembangan teknis: NATA Space.
 * TODO(tim): isi NPM anggota bila sudah ada.
 * `photo` opsional — taruh file di /public/images/team/ lalu isi path-nya.
 */
export interface TeamMember {
  name: string;
  /** Kosongkan bila belum ada; chip NPM disembunyikan. */
  npm: string;
  role: string;
  focus: string;
  photo?: string;
}

export const TEAM: TeamMember[] = [
  { name: "Indri Fahira", npm: "", role: "Ketua Tim & Koordinator Riset", focus: "Mengarahkan rumusan masalah, membagi tugas, menjaga timeline, dan menjadi penghubung dengan dosen serta Diskoperindag." },
  { name: "Riska Putri Cahyani", npm: "", role: "Sekretaris & Administrasi Riset", focus: "Menyusun surat izin penelitian, notulen rapat, jadwal wawancara, dan arsip dokumen kelompok." },
  { name: "Muhammad Arian Nazara F.", npm: "", role: "Peneliti Lapangan — Pelaku UMKM", focus: "Mewawancarai dan menyurvei pelaku UMKM Sumedang tentang kendala pemasaran dan akses ke event." },
  { name: "Harlan Fadillah", npm: "", role: "Peneliti Lapangan — Event & Penyelenggara", focus: "Menggali kebutuhan komunitas, EO, dan desa penyelenggara event serta alur seleksi tenant." },
  { name: "Taufik", npm: "", role: "Analis Kebijakan & Kelembagaan", focus: "Mengkaji regulasi pemberdayaan UMKM, peran Diskoperindag, dan alur perizinan event di Kabupaten Sumedang." },
  { name: "Salma Nabila", npm: "", role: "Analis Data & Penulis Laporan", focus: "Mengolah hasil survei dan wawancara, menyusun temuan, serta menulis laporan akhir kelompok." },
  { name: "Tiara Cantika", npm: "", role: "Konsep Produk & Presentasi", focus: "Merumuskan konsep dan mockup MEDAL dari temuan riset, serta menyiapkan materi presentasi dan publikasi." },
];
