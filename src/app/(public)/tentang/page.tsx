import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Heading, SectionBg } from "@/components/landing/sections";
import { PillLink, Rise, RiseGroup, RiseItem } from "@/components/landing/kit";
import { MegaphoneIcon, StoreIcon, VerifiedIcon } from "@/components/icons";
import { ArrowUpRight, Globe } from "lucide-react";
import { CREATOR, TEAM } from "@/data/team";
import { PHOTO_CREDITS } from "@/data/credits";
import { getPublicSettings } from "@/lib/queries";
import { formatPhone } from "@/lib/format";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Tentang MEDAL (Media, Event, Dagang & Lapak): fungsi platform, peran Diskoperindag Kabupaten Sumedang, dan tim peneliti.",
};

const LETTERS = [
  { l: "M", word: "Media", body: "Etalase usaha dan produk lokal melalui direktori terverifikasi." },
  { l: "E", word: "Event", body: "Informasi bazar, festival, dan pameran yang disetujui Diskoperindag." },
  { l: "D", word: "Dagang", body: "Peluang pasar baru bagi UMKM di seluruh kecamatan." },
  { l: "AL", word: "& Lapak", body: "Pendaftaran stand transparan hingga nomor lapak final." },
];

const ROLES = [
  { icon: StoreIcon, tint: "bg-brand-100 text-brand-800", title: "Pelaku UMKM", body: "Membuat profil usaha, mendaftar stand, melengkapi dokumen, dan memantau status." },
  { icon: MegaphoneIcon, tint: "bg-sky-tint text-sky-ink", title: "Penyelenggara event", body: "Mengajukan event, menyeleksi peserta yang lolos verifikasi, dan mengekspor rekap." },
  { icon: VerifiedIcon, tint: "bg-[#fdeee9] text-coral", title: "Diskoperindag Sumedang", body: "Memverifikasi akun dan berkas, memublikasikan event, serta mengesahkan nomor stand." },
];

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");

export default async function AboutPage() {
  const { contact } = await getPublicSettings();
  return (
    <>
      <PageHero eyebrow="Tentang" title={<>Satu pintu untuk UMKM Sumedang <span className="text-brand-700">tampil di event.</span></>} description="MEDAL mempertemukan pelaku UMKM dengan penyelenggara event, dikelola bersama Dinas Koperasi, UKM, Perdagangan dan Perindustrian Kabupaten Sumedang." />

      <section className="relative isolate py-20 sm:py-24">
        <SectionBg variant="dots-right" />
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Heading kicker="Latar belakang" title="Mengapa MEDAL dibangun" sub="Informasi event dan kesempatan berjualan sering tersebar di banyak kanal. MEDAL menyatukannya: profil usaha diisi sekali, setiap pendaftaran tercatat, dan setiap keputusan transparan." />
          </div>
          <Rise delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-35px_rgba(5,35,26,.5)]">
              <Image src="/images/p-keranjang-bambu.jpg" alt="Keranjang anyaman bambu karya perajin lokal" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Rise>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-20 sm:py-24">
        <SectionBg variant="dark" />
        <div className="container-page">
          <Heading dark kicker="Arti nama" title="MEDAL — dari semboyan “Insun Medal”" sub="Diambil dari semboyan Kabupaten Sumedang, “Insun Medal Insun Madangan”. Logo memadukan matahari terbit, siluet Tugu Lingga, dan kanopi lapak UMKM. MEDAL juga dapat dibaca sebagai Media, Event, Dagang & Lapak." />
          <RiseGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LETTERS.map((x) => (
              <RiseItem key={x.word}>
                <div className="glass-dark h-full rounded-[24px] p-6">
                  <p className="display text-[44px] font-semibold leading-none text-brand-300">{x.l}</p>
                  <h3 className="display mt-4 text-[20px] font-semibold text-white">{x.word}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-white/70">{x.body}</p>
                </div>
              </RiseItem>
            ))}
          </RiseGroup>
        </div>
      </section>

      <section className="relative isolate py-20 sm:py-24">
        <SectionBg variant="blob-left" />
        <div className="container-page">
          <Heading kicker="Peran" title="Tiga pihak, satu alur." />
          <RiseGroup className="mt-12 grid gap-4 md:grid-cols-3">
            {ROLES.map((r) => (
              <RiseItem key={r.title}>
                <div className="h-full rounded-[24px] bg-white p-7 ring-1 ring-black/[0.06]">
                  <span className={`grid size-12 place-items-center rounded-2xl ${r.tint}`}><r.icon className="size-6" /></span>
                  <h3 className="display mt-6 text-[22px] font-semibold text-brand-950">{r.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4c5c54]">{r.body}</p>
                </div>
              </RiseItem>
            ))}
          </RiseGroup>
        </div>
      </section>

      <section id="tim" className="relative isolate scroll-mt-24 overflow-hidden py-20 sm:py-24">
        <SectionBg variant="mint" />
        <div className="container-page">
          <Heading kicker="Tim peneliti" title="Tujuh orang di balik MEDAL." sub="Kelompok mahasiswa yang meneliti digitalisasi UMKM dan event di Kabupaten Sumedang, lalu merumuskannya menjadi MEDAL." />
          <RiseGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <RiseItem key={m.name + i}>
                <div className="group h-full rounded-[24px] bg-white p-3 pb-5 ring-1 ring-black/[0.06] transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(5,35,26,.4)]">
                  <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[18px] bg-gradient-to-b from-brand-50 to-brand-100">
                    {m.photo ? (
                      <Image src={m.photo} alt={`Foto ${m.name}`} fill sizes="(min-width:1024px) 280px, (min-width:640px) 45vw, 90vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                    ) : (
                      <span className="display grid size-24 place-items-center rounded-full bg-brand-900 text-[30px] font-semibold text-brand-300">{initials(m.name)}</span>
                    )}
                  </div>
                  <div className="px-2">
                  <h3 className="display mt-4 text-[18px] font-semibold leading-snug text-brand-950">{m.name}</h3>
                  <p className="text-[14px] font-medium text-brand-700">{m.role}</p>
                  {m.npm && <p className="mt-3 inline-flex rounded-full bg-brand-50 px-2.5 py-0.5 font-mono text-xs text-brand-900 ring-1 ring-brand-300/50">{m.npm}</p>}
                  <p className="mt-3 text-[14px] leading-relaxed text-[#5b6b63]">{m.focus}</p>
                  </div>
                </div>
              </RiseItem>
            ))}
          </RiseGroup>
          <Rise className="mx-auto mt-6 max-w-[760px]">
            <figure className="flex items-center gap-4 rounded-[24px] bg-white p-3 ring-1 ring-black/[0.06] sm:gap-6 sm:p-4">
              <div className="relative aspect-[3/4] w-[112px] shrink-0 overflow-hidden rounded-[16px] bg-brand-50 sm:w-[150px]">
                <Image src={CREATOR.photo} alt={`Foto ${CREATOR.name}`} fill sizes="(min-width: 640px) 150px, 112px" className="object-cover" />
              </div>
              <figcaption className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Pencipta</p>
                <a href={CREATOR.portfolio} target="_blank" rel="noopener noreferrer" className="group display mt-1 inline-flex items-center gap-1 text-[17px] font-semibold tracking-[-0.01em] text-brand-950 hover:text-brand-700 sm:text-[20px]">
                  {CREATOR.name}
                  <ArrowUpRight aria-hidden className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-700" />
                  <span className="sr-only"> (portofolio, buka di tab baru)</span>
                </a>
                <p className="mt-0.5 text-[14px] text-[#5b6b63]">{CREATOR.role}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a href={CREATOR.portfolio} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-[13px] font-medium text-brand-950 ring-1 ring-black/[0.08] transition-colors hover:text-brand-700 hover:ring-brand-300">
                    <Globe aria-hidden className="size-4 text-brand-700" />
                    Portofolio
                    <span className="sr-only"> (buka di tab baru)</span>
                  </a>
                  <a href={CREATOR.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-[13px] font-medium text-brand-950 ring-1 ring-black/[0.08] transition-colors hover:text-brand-700 hover:ring-brand-300">
                    <svg aria-hidden viewBox="0 0 24 24" className="size-4 text-brand-700" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
                    </svg>
                    Instagram
                    <span className="sr-only"> @{CREATOR.instagramHandle} (buka di tab baru)</span>
                  </a>
                </div>
              </figcaption>
            </figure>
          </Rise>
        </div>
      </section>

      <section className="relative isolate py-20 sm:py-24">
        <SectionBg variant="dots-right" />
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <Heading kicker="Kontak resmi" title={contact.agency} />
            <Rise>
              <ul className="mt-5 space-y-1 text-[15px] text-[#4c5c54]">
                {contact.address && <li>{contact.address}</li>}
                {contact.phone && <li>Telepon: {formatPhone(contact.phone)}</li>}
                {contact.whatsapp && <li>WhatsApp: {formatPhone(contact.whatsapp)}</li>}
                {contact.email && <li>Email: {contact.email}</li>}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <PillLink href="/events">Lihat event</PillLink>
                <PillLink href="/daftar" tone="light">Bergabung</PillLink>
              </div>
            </Rise>
          </div>
          <Rise delay={0.1}>
            <div id="kredit" className="scroll-mt-24 rounded-[24px] bg-white p-6 ring-1 ring-black/[0.06]">
              <p className="display text-[18px] font-semibold text-brand-950">Kredit foto</p>
              <p className="mt-1 text-[13px] text-muted">Foto dari Wikimedia Commons, digunakan sesuai lisensinya.</p>
              <ul className="mt-4 max-h-80 space-y-1.5 overflow-y-auto pr-2 text-xs leading-relaxed text-muted">
                {PHOTO_CREDITS.map((c) => (
                  <li key={c.file}><a href={c.source} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-700 hover:underline">{c.title}</a> — {c.artist} · {c.license}</li>
                ))}
              </ul>
            </div>
          </Rise>
        </div>
      </section>
    </>
  );
}
