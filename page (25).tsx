"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { getTopic } from "@/content";
import { useProgress } from "@/lib/progress";
import { sendSubmission } from "@/lib/api";
import { Card, SectionTitle, LinkButton, Button } from "@/components/ui";
import { Animal, type AnimalId, type Mood } from "@/components/Animals";

type Perasaan = {
  id: string;
  emoji: string;
  label: string;
  hewan: AnimalId;
  mood: Mood;
  warna: string;
};

/**
 * Pilihan perasaan bersifat NETRAL — tidak ada jawaban benar atau salah,
 * dan tidak ada perasaan yang dinilai lebih baik daripada yang lain.
 */
const PERASAAN: Perasaan[] = [
  {
    id: "sangat-senang",
    emoji: "😄",
    label: "Sangat senang",
    hewan: "kucing",
    mood: "senang",
    warna: "from-emerald-400/50 to-teal-600/30 border-emerald-300",
  },
  {
    id: "senang",
    emoji: "🙂",
    label: "Senang",
    hewan: "ayam",
    mood: "senang",
    warna: "from-sky-400/50 to-blue-600/30 border-sky-300",
  },
  {
    id: "biasa",
    emoji: "😐",
    label: "Biasa saja",
    hewan: "capybara",
    mood: "senang",
    warna: "from-amber-300/50 to-yellow-600/30 border-amber-300",
  },
  {
    id: "bingung",
    emoji: "😕",
    label: "Masih bingung",
    hewan: "kelinci",
    mood: "sedih",
    warna: "from-violet-400/50 to-purple-600/30 border-violet-300",
  },
  {
    id: "kesulitan",
    emoji: "😔",
    label: "Masih kesulitan",
    hewan: "panda",
    mood: "sedih",
    warna: "from-rose-400/50 to-pink-600/30 border-rose-300",
  },
];

export default function ExitTicketPage() {
  const { slug } = useParams<{ slug: string }>();
  const topic = getTopic(slug);
  const { state, setMenuProgress, log, award } = useProgress();

  const [perasaan, setPerasaan] = useState<string>("");
  const [dipelajari, setDipelajari] = useState("");
  const [bingung, setBingung] = useState("");
  const [pesan, setPesan] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  if (!topic) return <p>Subbab tidak ditemukan.</p>;

  const terpilih = PERASAAN.find((p) => p.id === perasaan) ?? null;
  const siap = Boolean(perasaan) && dipelajari.trim().length > 0;

  const kirim = async () => {
    setBusy(true);
    setError("");
    try {
      // Pesan sukses hanya tampil SETELAH server benar-benar mengonfirmasi penyimpanan.
      await sendSubmission({
        studentName: state.name || "Siswa",
        topicSlug: topic.slug,
        kind: "exit-ticket",
        payload: {
          perasaan: terpilih?.label ?? "",
          perasaanEmoji: terpilih?.emoji ?? "",
          dipelajari,
          masihBingung: bingung,
          pesanBerikutnya: pesan,
          kelas: state.kelas,
          absen: state.absen,
          dikirimPada: new Date().toISOString(),
        },
      });
      setSent(true);
      setMenuProgress(topic.slug, "exit-ticket", 100);
      award("tuntas");
      log(`Mengirim Exit Ticket ${topic.title}`);
    } catch {
      setError(
        "Maaf, refleksimu belum tersimpan karena koneksi bermasalah. Jangan khawatir, tulisanmu masih ada — silakan tekan Kirim Refleksi sekali lagi.",
      );
    } finally {
      setBusy(false);
    }
  };

  // ---------- Tampilan setelah berhasil dikirim ----------
  if (sent) {
    return (
      <div className="space-y-5">
        <Card className="border-emerald-300/50 bg-gradient-to-br from-emerald-500/30 to-sky-700/25">
          <div className="flex flex-wrap items-center gap-4">
            <Animal id="capybara" mood="senang" size={110} />
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-2xl font-extrabold text-white">
                🎉 Terima kasih sudah berbagi!
              </h2>
              <p className="mt-1 text-sm text-emerald-50">
                Pendapatmu membantu guru membuat pembelajaran lebih baik. Tidak ada perasaan yang
                salah — semuanya berharga.
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-2 text-sm">
            <div className="rounded-2xl bg-white/10 px-4 py-3">
              <p className="text-[11px] uppercase tracking-wide text-sky-200">Perasaanmu hari ini</p>
              <p className="text-lg font-bold text-white">
                {terpilih?.emoji} {terpilih?.label}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3">
              <p className="text-[11px] uppercase tracking-wide text-sky-200">
                Yang kamu pelajari hari ini
              </p>
              <p className="text-white">{dipelajari}</p>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3">
              <p className="text-[11px] uppercase tracking-wide text-sky-200">
                Yang masih membingungkan
              </p>
              <p className="text-white">{bingung.trim() || "— (tidak diisi)"}</p>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3">
              <p className="text-[11px] uppercase tracking-wide text-sky-200">
                Pesanmu untuk guru
              </p>
              <p className="text-white">{pesan.trim() || "— (tidak diisi)"}</p>
            </div>
          </div>

          <p className="mt-3 rounded-xl bg-black/25 p-3 text-xs text-white/80">
            ✅ Refleksimu sudah tersimpan di server dan dapat dibaca gurumu melalui Portal Guru.
          </p>
        </Card>

        <div className="flex flex-wrap gap-2">
          <LinkButton href={`/subbab/${topic.slug}`}>← Menu subbab</LinkButton>
          <LinkButton href="/" variant="yellow">
            🏠 Kembali ke Dashboard
          </LinkButton>
        </div>
      </div>
    );
  }

  // ---------- Formulir refleksi ----------
  return (
    <div className="space-y-5">
      <Card className="border-yellow-300/50 bg-gradient-to-br from-sky-600/35 via-indigo-700/25 to-violet-700/25">
        <div className="flex flex-wrap items-center gap-4">
          <Animal id="kucing" mood="senang" size={92} />
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              🎫 Exit Ticket: Perasaanku Hari Ini
            </h1>
            <p className="mt-1 text-sm text-sky-50">
              Kegiatan penutup subbab <strong>{topic.title}</strong>. Ini{" "}
              <strong>bukan soal dan bukan tes</strong> — ceritakan saja pengalaman belajarmu hari
              ini. Tidak ada jawaban benar atau salah. 💙
            </p>
          </div>
        </div>
      </Card>

      {/* 1. Perasaan */}
      <Card>
        <SectionTitle
          icon="💗"
          title="1. Bagaimana perasaanmu setelah belajar hari ini?"
          sub="Pilih satu yang paling menggambarkan perasaanmu."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {PERASAAN.map((p) => (
            <button
              key={p.id}
              onClick={() => setPerasaan(p.id)}
              aria-pressed={perasaan === p.id}
              className={`rounded-2xl border-2 bg-gradient-to-br p-3 text-center transition hover:scale-105 ${
                perasaan === p.id
                  ? `${p.warna} scale-105 shadow-lg`
                  : "border-white/15 from-white/10 to-white/5 opacity-80 hover:opacity-100"
              }`}
            >
              <div className="flex justify-center">
                <Animal id={p.hewan} mood={p.mood} size={72} />
              </div>
              <div className="mt-1 text-2xl">{p.emoji}</div>
              <div className="mt-0.5 text-xs font-bold text-white">{p.label}</div>
            </button>
          ))}
        </div>
        {terpilih && (
          <p className="mt-3 rounded-xl bg-white/10 px-3 py-2 text-sm text-sky-50">
            Kamu memilih <strong>{terpilih.emoji} {terpilih.label}</strong>. Terima kasih sudah
            jujur — semua perasaan itu wajar dan boleh disampaikan. 🤗
          </p>
        )}
      </Card>

      {/* 2. Yang dipelajari */}
      <Card>
        <SectionTitle icon="💡" title="2. Apa yang kamu pelajari hari ini?" />
        <p className="text-sm text-sky-100/90">
          Ceritakan satu hal yang kamu pelajari atau pahami hari ini.
        </p>
        <textarea
          rows={3}
          value={dipelajari}
          onChange={(e) => setDipelajari(e.target.value)}
          placeholder="Hari ini aku belajar bahwa…"
          className="mt-2 w-full rounded-xl border-2 border-white/15 bg-indigo-950/60 px-3 py-2 text-sm placeholder:text-sky-300/40 focus:border-yellow-300 focus:outline-none"
        />
      </Card>

      {/* 3. Hal yang masih membingungkan */}
      <Card>
        <SectionTitle icon="🤔" title="3. Apa yang masih membingungkan atau ingin kamu tanyakan?" />
        <p className="text-sm text-sky-100/90">
          Tidak apa-apa kalau masih ada yang belum jelas — justru di situlah gurumu bisa membantu.
          Boleh dikosongkan bila tidak ada.
        </p>
        <textarea
          rows={3}
          value={bingung}
          onChange={(e) => setBingung(e.target.value)}
          placeholder="Aku masih bingung pada bagian…"
          className="mt-2 w-full rounded-xl border-2 border-white/15 bg-indigo-950/60 px-3 py-2 text-sm text-white placeholder:text-sky-300/40 focus:border-yellow-300 focus:outline-none"
        />
      </Card>

      {/* 4. Pesan untuk guru */}
      <Card>
        <SectionTitle
          icon="💌"
          title="4. Pesan bebas untuk gurumu"
        />
        <p className="text-sm text-sky-100/90">
          Tuliskan apa saja yang ingin kamu sampaikan kepada gurumu: harapan, saran, pengalaman
          belajarmu hari ini, atau bantuan yang kamu butuhkan. Bebas, tidak ada pilihan yang
          membatasi.
        </p>
        <textarea
          rows={3}
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          placeholder="Bu/Pak Guru, aku ingin menyampaikan…"
          className="mt-2 w-full rounded-xl border-2 border-white/15 bg-indigo-950/60 px-3 py-2 text-sm placeholder:text-sky-300/40 focus:border-yellow-300 focus:outline-none"
        />
      </Card>

      <Card>
        <Button variant="yellow" onClick={kirim} disabled={busy || !siap}>
          {busy ? "Mengirim…" : "📨 Kirim Refleksi"}
        </Button>
        {!siap && (
          <p className="mt-2 text-xs text-sky-300/70">
            Pilih satu emotikon perasaan dan isi bagian nomor 2 dulu ya. Bagian 3 dan 4 boleh
            dikosongkan.
          </p>
        )}
        {error && (
          <p className="mt-3 rounded-xl bg-rose-500/25 px-3 py-2 text-sm text-rose-50">⚠️ {error}</p>
        )}
      </Card>

      <div className="flex flex-wrap gap-2">
        <LinkButton href={`/subbab/${topic.slug}/tugas`}>← Tugas Rumah</LinkButton>
        <LinkButton href={`/subbab/${topic.slug}`}>Menu subbab</LinkButton>
      </div>
    </div>
  );
}
