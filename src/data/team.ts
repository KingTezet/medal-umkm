/**
 * Anggota kelompok riset MEDAL (mahasiswa FISIP). Pengembangan teknis: NATA Space.
 * TODO(tim): isi NPM anggota bila sudah ada.
 * `photo` opsional — potret 4:5 (640×800) di /public/images/team/.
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
  { name: "Indri Fahira", npm: "", photo: "/images/team/indri.jpg", role: "Ketua Tim & Koordinator Riset", focus: "Mengarahkan rumusan masalah, membagi tugas, menjaga timeline, dan menjadi penghubung dengan dosen serta Diskoperindag." },
  { name: "Riska Putri Cahyani", npm: "", photo: "/images/team/riska.jpg", role: "Sekretaris & Administrasi Riset", focus: "Menyusun surat izin penelitian, notulen rapat, jadwal wawancara, dan arsip dokumen kelompok." },
  { name: "Muhammad Arian Nazara F.", npm: "", photo: "/images/team/arian.jpg", role: "Peneliti Lapangan — Pelaku UMKM", focus: "Mewawancarai dan menyurvei pelaku UMKM Sumedang tentang kendala pemasaran dan akses ke event." },
  { name: "Harlan Fadillah", npm: "", photo: "/images/team/harlan.jpg", role: "Peneliti Lapangan — Event & Penyelenggara", focus: "Menggali kebutuhan komunitas, EO, dan desa penyelenggara event serta alur seleksi tenant." },
  { name: "Taufik", npm: "", photo: "/images/team/taufik.jpg", role: "Analis Kebijakan & Kelembagaan", focus: "Mengkaji regulasi pemberdayaan UMKM, peran Diskoperindag, dan alur perizinan event di Kabupaten Sumedang." },
  { name: "Salma Nabila", npm: "", photo: "/images/team/salma.jpg", role: "Analis Data & Penulis Laporan", focus: "Mengolah hasil survei dan wawancara, menyusun temuan, serta menulis laporan akhir kelompok." },
  { name: "Tiara Cantika", npm: "", photo: "/images/team/tiara.jpg", role: "Konsep Produk & Presentasi", focus: "Merumuskan konsep dan mockup MEDAL dari temuan riset, serta menyiapkan materi presentasi dan publikasi." },
];

/** Pencipta aplikasi (pengembangan teknis). */
export const CREATOR = {
  name: "Moch Sugih Nugraha",
  role: "Pencipta · Perancang & pengembang sistem",
  focus: "Merancang dan membangun aplikasi MEDAL lewat NATA Space: tampilan, server, database, dan alur verifikasi.",
  photo: "/images/team/sugih.jpg",
  portfolio: "https://www.mochsugihnugraha.my.id/",
  instagram: "https://www.instagram.com/sugihnugrahaa/",
  instagramHandle: "sugihnugrahaa",
} as const;
