"use client";

import { useState } from "react";
import { TOPICS } from "@/content";
import { useTeacherData, tgl } from "@/lib/useTeacherData";
import { Card, SectionTitle } from "@/components/ui";
import { Kosong } from "../page";
import DialogHapus, { type Rencana } from "@/components/guru/DialogHapus";

export default function HasilGamePage() {
  const { data, loading, muat } = useTeacherData();
  const [topik, setTopik] = useState("");
  const [kelas, setKelas] = useState("");
  const [cari, setCari] = useState("");
  const [urut, setUrut] = useState<"baru" | "tinggi" | "rendah">("baru");
  const [detail, setDetail] = useState<string | null>(null);
  const [rencana, setRencana] = useState<Rencana | null>(null);
  const [kabar, setKabar] = useState("");

  if (loading) return <Card>⏳ Memuat…</Card>;
  if (!data) return null;

  let rows = data.sesi.filter(
    (s) =>
      (!topik || s.topicSlug === topik) &&
      (!kelas || s.className === kelas) &&
      s.studentName.toLowerCase().includes(cari.toLowerCase()),
  );
  const pct = (s: (typeof rows)[number]) => (s.maxScore ? (s.score / s.maxScore) * 100 : 0);
  rows = [...rows].sort((a, b) =>
    urut === "tinggi"
      ? pct(b) - pct(a)
      : urut === "rendah"
        ? pct(a) - pct(b)
        : new Date(b.finishedAt).getTime() - new Date(a.finishedAt).getTime(),
  );

  const dipilih = rows.find((r) => r.id === detail);

  return (
    <div className="space-y-4">
      <DialogHapus
        rencana={rencana}
        onTutup={() => setRencana(null)}
        onBerhasil={(m) => { setKabar(m); setDetail(null); muat(); }}
      />
      {kabar && (
        <Card className="border-emerald-300/50 bg-emerald-500/20">
          <p className="text-sm font-semibold text-emerald-100">✅ {kabar}</p>
        </Card>
      )}
      <Card>
        <SectionTitle
          icon="🎮"
          title="Hasil Game Siswa"
          sub={`${rows.length} sesi tercatat di database`}
        />
        <div className="flex flex-wrap gap-2">
          <input
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            placeholder="🔍 Cari siswa…"
            className="min-w-[9rem] flex-1 rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm"
          />
          <select
            value={topik}
            onChange={(e) => setTopik(e.target.value)}
            className="rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm"
          >
            <option value="">Semua topik</option>
            {TOPICS.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.title}
              </option>
            ))}
          </select>
          <select
            value={kelas}
            onChange={(e) => setKelas(e.target.value)}
            className="rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm"
          >
            <option value="">Semua kelas</option>
            {data.kelas.map((k) => (
              <option key={k.id} value={k.name}>
                {k.name}
              </option>
            ))}
          </select>
          <select
            value={urut}
            onChange={(e) => setUrut(e.target.value as typeof urut)}
            className="rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm"
          >
            <option value="baru">Terbaru</option>
            <option value="tinggi">Nilai tertinggi</option>
            <option value="rendah">Nilai terendah</option>
          </select>
        </div>
      </Card>

      <Card>
        {rows.length === 0 ? (
          <Kosong teks="Belum ada hasil game. Hasil akan muncul otomatis setelah siswa menyelesaikan petualangan di menu Games." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-sm">
              <thead>
                <tr className="bg-white/15">
                  <th className="border border-white/15 px-2 py-2 text-left">Siswa</th>
                  <th className="border border-white/15 px-2 py-2">Kelas</th>
                  <th className="border border-white/15 px-2 py-2 text-left">Topik</th>
                  <th className="border border-white/15 px-2 py-2">Skor</th>
                  <th className="border border-white/15 px-2 py-2">Ketepatan</th>
                  <th className="border border-white/15 px-2 py-2">Durasi</th>
                  <th className="border border-white/15 px-2 py-2">Ke-</th>
                  <th className="border border-white/15 px-2 py-2">Waktu</th>
                  <th className="border border-white/15 px-2 py-2">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((s) => (
                  <tr
                    key={s.id}
                    onClick={() => setDetail(s.id === detail ? null : s.id)}
                    className="cursor-pointer odd:bg-white/5 hover:bg-yellow-300/15"
                  >
                    <td className="border border-white/15 px-2 py-1.5 font-bold text-yellow-100">
                      {s.studentName}
                    </td>
                    <td className="border border-white/15 px-2 py-1.5 text-center">
                      {s.className ?? "-"}
                    </td>
                    <td className="border border-white/15 px-2 py-1.5">
                      {TOPICS.find((t) => t.slug === s.topicSlug)?.title ?? s.topicSlug}
                    </td>
                    <td className="border border-white/15 px-2 py-1.5 text-center font-bold">
                      {s.score}/{s.maxScore}
                    </td>
                    <td
                      className={`border border-white/15 px-2 py-1.5 text-center ${
                        pct(s) >= 70 ? "text-emerald-300" : "text-rose-300"
                      }`}
                    >
                      {s.accuracy ?? "—"}%
                    </td>
                    <td className="border border-white/15 px-2 py-1.5 text-center">
                      {s.durationSec != null ? `${s.durationSec}s` : "—"}
                    </td>
                    <td className="border border-white/15 px-2 py-1.5 text-center">
                      {s.attemptNo}
                    </td>
                    <td className="border border-white/15 px-2 py-1.5 text-center text-[11px]">
                      {tgl(s.finishedAt)}
                    </td>
                    <td className="border border-white/15 px-2 py-1.5 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setRencana({
                            action: "game-session",
                            judul: "Hapus Satu Hasil Permainan",
                            identitas: `${s.studentName} · ${s.gameName} · skor ${s.score}/${s.maxScore}`,
                            konsekuensi: [
                              "Hanya SATU hasil permainan ini yang dihapus.",
                              "Rincian jawaban pada sesi ini ikut terhapus.",
                              "Hasil permainan lain dan data siswa TIDAK terpengaruh.",
                            ],
                            payload: { id: s.id },
                          });
                        }}
                        className="rounded-lg bg-rose-600 px-2 py-1 text-xs font-bold text-white hover:bg-rose-700"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {dipilih && (
        <Card className="border-yellow-300/40">
          <SectionTitle icon="🔍" title={`Detail Sesi: ${dipilih.studentName}`} />
          <div className="grid gap-2 sm:grid-cols-2">
            <Info l="Game" v={dipilih.gameName} />
            <Info
              l="Topik"
              v={TOPICS.find((t) => t.slug === dipilih.topicSlug)?.title ?? dipilih.topicSlug}
            />
            <Info l="Skor" v={`${dipilih.score} dari ${dipilih.maxScore}`} />
            <Info l="Ketepatan" v={`${dipilih.accuracy ?? "—"}%`} />
            <Info
              l="Jawaban benar"
              v={dipilih.correctCount != null ? String(dipilih.correctCount) : "Tidak tersedia"}
            />
            <Info
              l="Jawaban salah"
              v={dipilih.wrongCount != null ? String(dipilih.wrongCount) : "Tidak tersedia"}
            />
            <Info l="Percobaan ke" v={String(dipilih.attemptNo)} />
            <Info l="Selesai" v={tgl(dipilih.finishedAt)} />
          </div>
          <p className="mt-2 text-xs text-sky-300/75">
            Hanya data yang benar-benar dikirim oleh game yang ditampilkan di sini.
          </p>
        </Card>
      )}
    </div>
  );
}

function Info({ l, v }: { l: string; v: string }) {
  return (
    <div className="rounded-xl bg-white/5 px-3 py-2">
      <div className="text-[10px] uppercase text-sky-300">{l}</div>
      <div className="text-sm font-bold text-white/95">{v}</div>
    </div>
  );
}
