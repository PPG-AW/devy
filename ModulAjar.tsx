"use client";

import { useState } from "react";
import { TOPICS } from "@/content";
import { Card, SectionTitle, Button } from "./ui";

const PERTEMUAN = [
  {
    no: 1,
    judul: "Jenis-Jenis Pola Bilangan (Bagian 1)",
    jp: "2 JP (80 menit)",
    isi: "Pola genap, ganjil, dan persegi. Penemuan rumus Un lewat tabel pengamatan.",
    deep: "Memahami → Mengaplikasikan",
    baru: true,
  },
  {
    no: 2,
    judul: "Jenis-Jenis Pola Bilangan (Bagian 2)",
    jp: "2 JP (80 menit)",
    isi: "Pola segitiga dan Fibonacci, LKPD penemuan rumus, latihan TaRL, Exit Ticket.",
    deep: "Mengaplikasikan → Merefleksi",
    baru: true,
  },
  {
    no: 3,
    judul: "Barisan Aritmatika",
    jp: "2 JP (80 menit)",
    isi: "Beda (b), suku ke-n, Games peta, LKPD, Exit Ticket.",
    deep: "Memahami → Mengaplikasikan → Merefleksi",
    baru: false,
  },
  {
    no: 4,
    judul: "Barisan Geometri",
    jp: "2 JP (80 menit)",
    isi: "Rasio (r), suku ke-n, Games peta, LKPD, Exit Ticket.",
    deep: "Memahami → Mengaplikasikan → Merefleksi",
    baru: false,
  },
  {
    no: 5,
    judul: "Deret Aritmatika — model PBL",
    jp: "2 JP (80 menit)",
    isi: "Masalah kursi Kirab Budaya → penyelidikan pasangan bilangan → Sn = n/2(a+Un). MathTrails, LKPD, Refleksi PBL, Exit Ticket.",
    deep: "5 sintaks PBL · Memahami → Mengaplikasikan → Merefleksi",
    baru: false,
    pbl: true,
  },
  {
    no: 6,
    judul: "Deret Geometri — model PBL",
    jp: "2 JP (80 menit)",
    isi: "Masalah donasi berantai → penurunan kali-r → Sn = a(rⁿ−1)/(r−1), r≠1; Sn = na bila r=1. MathTrails, LKPD, Refleksi PBL, Exit Ticket.",
    deep: "5 sintaks PBL · Memahami → Mengaplikasikan → Merefleksi",
    baru: false,
    pbl: true,
  },
];

const SINTAKS_RINGKAS = [
  { no: 1, nama: "Orientasi pada masalah", di: "Kartu masalah kontekstual Salatiga di awal Materi + kolom dugaan awal siswa." },
  { no: 2, nama: "Mengorganisasikan siswa", di: "Panel Diketahui–Ditanya–Perlu dicari, pembagian peran, LKPD otomatis sesuai level TaRL." },
  { no: 3, nama: "Membimbing penyelidikan", di: "Lab Penyelidikan (tabel + penurunan bertahap) dan misi MathTrails di menu Games." },
  { no: 4, nama: "Menyajikan hasil", di: "Panduan presentasi + kolom catatan tanggapan kelompok lain." },
  { no: 5, nama: "Menganalisis & mengevaluasi", di: "Panel Evaluasi (cocokkan dugaan awal), Tugas Rumah, Exit Ticket, Refleksi PBL." },
];

const DIMENSI = [
  { icon: "🧠", nama: "Penalaran Kritis", ind: "Menguji rumus dengan beberapa nilai n dan memeriksa kesalahan penggunaan rumus." },
  { icon: "💡", nama: "Kreativitas", ind: "Menyusun sendiri soal pola bertema budaya Salatiga untuk ditukar antar kelompok." },
  { icon: "🤝", nama: "Kolaborasi", ind: "Berdiskusi mengisi tabel pengamatan dan menyepakati rumus pada LKPD kelompok." },
  { icon: "🎯", nama: "Kemandirian", ind: "Mengerjakan Tugas Rumah dan Exit Ticket secara individu sesuai jalur TaRL." },
  { icon: "🗣️", nama: "Komunikasi", ind: "Menjelaskan alasan pemilihan rumus dan mempresentasikan temuan kelompok." },
];

const MMJ = [
  { icon: "🧘", nama: "Berkesadaran (Mindful)", isi: "Siswa memilih jalur TaRL sesuai kesiapan belajarnya dan mengisi refleksi tingkat keyakinan 1–5." },
  { icon: "💖", nama: "Bermakna (Meaningful)", isi: "Seluruh konteks soal memakai budaya Salatiga: kirab, batik, Nyadran, Pasar Raya, Rawa Pening." },
  { icon: "🎉", nama: "Menggembirakan (Joyful)", isi: "Peta petualangan, poin XP, lencana, avatar, dan umpan balik langsung yang memotivasi." },
];

export default function ModulAjar() {
  const [buka, setBuka] = useState(false);
  const [kunciTopic, setKunciTopic] = useState(TOPICS[0].slug);

  const topic = TOPICS.find((t) => t.slug === kunciTopic)!;
  const semua = [
    ...topic.latihan.map((q) => ({ ...q, asal: "Materi" })),
    ...topic.tugas.penguatan.map((q) => ({ ...q, asal: "Tugas · Penguatan" })),
    ...topic.tugas.mandiri.map((q) => ({ ...q, asal: "Tugas · Mandiri" })),
    ...topic.tugas.tantangan.map((q) => ({ ...q, asal: "Tugas · Tantangan" })),
    ...topic.posts.flatMap((p) => p.questions.map((q) => ({ ...q, asal: `Games · ${p.name}` }))),
    ...topic.exitTicket.map((q) => ({ ...q, asal: "Exit Ticket" })),
  ];

  return (
    <Card className="border-amber-300/40 bg-gradient-to-br from-amber-600/25 to-orange-700/15">
      <SectionTitle
        icon="📚"
        title="Modul Ajar: Alur Pertemuan & Kunci Jawaban"
        sub="Penyesuaian alur setelah penambahan subbab Jenis-Jenis Pola Bilangan."
      />

      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-sm">
          <thead>
            <tr className="bg-white/20">
              <th className="border border-white/20 px-2 py-2">Pert.</th>
              <th className="border border-white/20 px-2 py-2 text-left">Materi</th>
              <th className="border border-white/20 px-2 py-2">Alokasi</th>
              <th className="border border-white/20 px-2 py-2 text-left">Pengalaman belajar</th>
            </tr>
          </thead>
          <tbody>
            {PERTEMUAN.map((p) => (
              <tr
                key={p.no}
                className={
                  p.baru ? "bg-emerald-400/20" : p.pbl ? "bg-rose-400/20" : "odd:bg-white/5"
                }
              >
                <td className="border border-white/15 px-2 py-2 text-center font-bold">{p.no}</td>
                <td className="border border-white/15 px-2 py-2">
                  <span className="font-bold text-yellow-200">{p.judul}</span>
                  {p.baru && (
                    <span className="ml-1 rounded bg-emerald-400 px-1.5 py-0.5 text-[10px] font-bold text-emerald-950">
                      BARU
                    </span>
                  )}
                  {p.pbl && (
                    <span className="ml-1 rounded bg-rose-400 px-1.5 py-0.5 text-[10px] font-bold text-rose-950">
                      PBL
                    </span>
                  )}
                  <div className="text-xs text-white/80">{p.isi}</div>
                </td>
                <td className="border border-white/15 px-2 py-2 text-center text-xs">{p.jp}</td>
                <td className="border border-white/15 px-2 py-2 text-xs">{p.deep}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 rounded-xl bg-black/25 p-3 text-xs text-white/90">
        ⏱️ <strong>Catatan penyesuaian:</strong> subbab Jenis-Jenis Pola Bilangan menambah{" "}
        <strong>2 pertemuan</strong>. Setelah revisi, Deret Aritmatika dan Deret Geometri{" "}
        <strong>dipisah menjadi dua pertemuan tersendiri</strong> karena model PBL memerlukan waktu
        utuh untuk lima sintaks (orientasi → organisasi → penyelidikan → presentasi → evaluasi).
        Total menjadi <strong>6 pertemuan (12 JP)</strong>. Bila alokasi sekolah terbatas, tahap
        presentasi dapat diringkas menjadi 2 kelompok penyaji saja — jangan memangkas tahap
        penyelidikan karena di situlah siswa menemukan rumusnya.
      </div>

      <div className="mt-3 rounded-2xl border-2 border-rose-300/40 bg-rose-500/20 p-3">
        <h4 className="font-bold text-yellow-200">
          🧠 Perwujudan 5 Sintaks PBL (Deret Aritmatika & Deret Geometri)
        </h4>
        <ul className="mt-1.5 space-y-1 text-xs text-white/90">
          {SINTAKS_RINGKAS.map((s) => (
            <li key={s.no}>
              <strong className="text-rose-100">
                {s.no}. {s.nama}:
              </strong>{" "}
              {s.di}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[11px] text-white/75">
          Model: <strong>Problem Based Learning</strong> (berbasis masalah), bukan Project Based
          Learning. Pertemuan 1–4 tetap memakai pendekatan penemuan terbimbing seperti sebelumnya.
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-white/10 p-3">
          <h4 className="font-bold text-yellow-200">🌟 Dimensi Profil Lulusan</h4>
          <ul className="mt-1.5 space-y-1 text-xs text-white/90">
            {DIMENSI.map((d) => (
              <li key={d.nama}>
                {d.icon} <strong>{d.nama}:</strong> {d.ind}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-white/10 p-3">
          <h4 className="font-bold text-yellow-200">🧭 Prinsip Pembelajaran Mendalam</h4>
          <ul className="mt-1.5 space-y-1 text-xs text-white/90">
            {MMJ.map((m) => (
              <li key={m.nama}>
                {m.icon} <strong>{m.nama}:</strong> {m.isi}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Button variant="yellow" className="mt-4" onClick={() => setBuka((b) => !b)}>
        {buka ? "Tutup kunci jawaban" : "🔑 Buka Kunci Jawaban & Pembahasan (untuk guru)"}
      </Button>

      {buka && (
        <div className="mt-3">
          <div className="mb-3 flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <button
                key={t.slug}
                onClick={() => setKunciTopic(t.slug)}
                className={`rounded-xl border-2 px-3 py-1.5 text-xs font-bold transition ${
                  kunciTopic === t.slug
                    ? "border-yellow-300 bg-yellow-300 text-indigo-950"
                    : "border-white/20 bg-white/10 text-sky-50"
                }`}
              >
                {t.emoji} {t.title}
              </button>
            ))}
          </div>
          <p className="mb-2 text-xs text-white/80">
            Total {semua.length} butir soal pada subbab ini. Jangan tampilkan layar ini kepada siswa
            sebelum mereka mencoba mengerjakan.
          </p>
          <div className="max-h-[28rem] space-y-2 overflow-y-auto pr-1">
            {semua.map((q, i) => (
              <div key={q.id} className="rounded-xl bg-indigo-950/60 p-3 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-yellow-300">{i + 1}.</span>
                  <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px]">{q.asal}</span>
                  <span className="rounded bg-violet-500/40 px-1.5 py-0.5 text-[10px]">
                    {q.level}
                  </span>
                </div>
                {q.story && <p className="mt-1 italic text-white/70">{q.story}</p>}
                <p className="mt-1 text-white/95">{q.prompt}</p>
                <p className="mt-1 font-bold text-emerald-300">Kunci: {q.answer}</p>
                <p className="text-white/80">Pembahasan: {q.explain}</p>
                <p className="text-white/60">Petunjuk bertahap: {q.hints.join(" → ")}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
