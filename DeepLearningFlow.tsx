"use client";

import { useState } from "react";

const TAHAP = [
  {
    id: "memahami",
    icon: "👀",
    nama: "Memahami",
    warna: "from-sky-500/40 to-blue-700/25 border-sky-300/50",
    ajakan: "Amati dulu, jangan buru-buru menghafal rumus.",
    langkah: [
      "Perhatikan ilustrasi susunan titik pada setiap jenis pola di bawah.",
      "Catat 5 suku awalnya di buku atau LKPD cetakmu.",
      "Cari keteraturannya: apakah ditambah tetap, dikali tetap, atau dijumlah dari dua suku sebelumnya?",
      "Tuliskan dugaanmu sebelum melihat tabel hubungan.",
    ],
    profil: "🧠 Penalaran kritis · 🗣️ Komunikasi",
  },
  {
    id: "mengaplikasikan",
    icon: "🛠️",
    nama: "Mengaplikasikan",
    warna: "from-amber-400/40 to-orange-600/25 border-amber-300/50",
    ajakan: "Susun rumusnya, lalu uji — jangan hanya percaya.",
    langkah: [
      "Isi kolom 'hubungan n dengan Un' pada tabel setiap pola.",
      "Susun rumus umum Un dari pola hubungan yang kamu temukan.",
      "Uji rumusmu memakai slider 🧪 dengan minimal 3 nilai n berbeda.",
      "Kerjakan latihan sesuai jalur TaRL yang kamu pilih hari ini.",
    ],
    profil: "💡 Kreativitas · 🎯 Kemandirian · 🤝 Kolaborasi",
  },
  {
    id: "merefleksi",
    icon: "🪞",
    nama: "Merefleksi",
    warna: "from-violet-500/40 to-fuchsia-700/25 border-violet-300/50",
    ajakan: "Ceritakan caramu menemukan rumus, bukan hanya hasilnya.",
    langkah: [
      "Jelaskan dengan kalimatmu sendiri bagaimana rumus itu ditemukan.",
      "Nilai keyakinanmu: pola mana yang sudah dikuasai, mana yang masih bingung?",
      "Sampaikan bagian yang membingungkan di menu 💭 Refleksi.",
      "Tutup pembelajaran dengan 🎫 Exit Ticket secara mandiri.",
    ],
    profil: "🗣️ Komunikasi · 🧠 Penalaran kritis",
  },
];

export default function DeepLearningFlow() {
  const [aktif, setAktif] = useState("memahami");
  const t = TAHAP.find((x) => x.id === aktif)!;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {TAHAP.map((x, i) => (
          <div key={x.id} className="flex items-center gap-2">
            <button
              onClick={() => setAktif(x.id)}
              className={`rounded-2xl border-2 px-3.5 py-2 text-xs font-bold transition hover:scale-105 sm:text-sm ${
                aktif === x.id
                  ? "border-yellow-300 bg-yellow-300 text-indigo-950"
                  : "border-white/20 bg-white/10 text-sky-50"
              }`}
            >
              {x.icon} {i + 1}. {x.nama}
            </button>
            {i < TAHAP.length - 1 && <span className="text-yellow-300">→</span>}
          </div>
        ))}
      </div>

      <div className={`rounded-2xl border-2 bg-gradient-to-br p-4 ${t.warna}`}>
        <p className="font-display text-lg font-extrabold text-white">
          {t.icon} {t.nama}
        </p>
        <p className="mt-0.5 text-sm italic text-yellow-100">{t.ajakan}</p>
        <ol className="mt-3 space-y-1.5">
          {t.langkah.map((l, i) => (
            <li
              key={i}
              className="flex gap-2 rounded-xl bg-black/25 px-3 py-2 text-sm text-white/95"
            >
              <span className="font-bold text-yellow-300">{i + 1}.</span>
              {l}
            </li>
          ))}
        </ol>
        <p className="mt-3 rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold text-white">
          Dimensi profil lulusan: {t.profil}
        </p>
      </div>
    </div>
  );
}
