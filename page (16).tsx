"use client";

import { TOPICS } from "@/content";
import { useTeacherData } from "@/lib/useTeacherData";
import { Card, SectionTitle } from "@/components/ui";
import { Kosong } from "../page";

export default function LaporanPage() {
  const { data, loading } = useTeacherData();
  if (loading) return <Card>⏳ Memuat…</Card>;
  if (!data) return null;

  const unduh = (nama: string, head: string[], rows: (string | number)[][]) => {
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const csv = [head.join(","), ...rows.map((r) => r.map(esc).join(","))].join("\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${nama}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle icon="📈" title="Laporan" sub="Unduh rekap data untuk arsip atau rapat." />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() =>
              unduh(
                "rekap-hasil-game",
                ["Siswa", "Kelas", "Game", "Topik", "Skor", "Maks", "Ketepatan", "Waktu"],
                data.sesi.map((s) => [
                  s.studentName, s.className ?? "-", s.gameName,
                  TOPICS.find((t) => t.slug === s.topicSlug)?.title ?? s.topicSlug,
                  s.score, s.maxScore, s.accuracy ?? "", s.finishedAt,
                ]),
              )
            }
            disabled={data.sesi.length === 0}
            className="rounded-xl bg-emerald-500/40 px-3 py-2 text-sm font-bold disabled:opacity-40"
          >
            ⬇️ Rekap Hasil Game ({data.sesi.length})
          </button>
          <button
            onClick={() =>
              unduh(
                "rekap-tugas",
                ["Siswa", "Kelas", "Tugas", "Status", "Terlambat", "Waktu"],
                data.kumpul.map((k) => [
                  k.studentName, k.className ?? "-",
                  data.tugas.find((t) => t.id === k.assignmentId)?.title ?? "-",
                  k.status, k.isLate ? "Ya" : "Tidak", k.submittedAt,
                ]),
              )
            }
            disabled={data.kumpul.length === 0}
            className="rounded-xl bg-white/50/40 px-3 py-2 text-sm font-bold disabled:opacity-40"
          >
            ⬇️ Rekap Pengumpulan Tugas ({data.kumpul.length})
          </button>
        </div>
      </Card>

      <Card>
        <SectionTitle icon="📚" title="Ringkasan Capaian per Topik" />
        {data.topik.length === 0 ? (
          <Kosong teks="Belum ada data hasil belajar." />
        ) : (
          <div className="space-y-2">
            {data.topik.map((t) => (
              <div key={t.slug} className="rounded-xl bg-white/5 p-3">
                <div className="flex justify-between text-sm">
                  <span className="font-bold">
                    {TOPICS.find((x) => x.slug === t.slug)?.title ?? t.slug}
                  </span>
                  <span className={t.rata < 70 ? "text-rose-300" : "text-emerald-300"}>
                    {t.rata}% · {t.n} sesi
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
