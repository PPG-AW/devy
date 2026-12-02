"use client";

import { useState } from "react";
import { TOPICS } from "@/content";
import { useTeacherData, tgl } from "@/lib/useTeacherData";
import { Card, SectionTitle } from "@/components/ui";
import { Kosong } from "../page";

type Baris = {
  siswa: string;
  kelas: string;
  aktivitas: string;
  jenis: string;
  topik: string;
  nilai: string;
  persen: number | null;
  tanggal: string;
  status: string;
  umpanBalik: string;
};

export default function BukuNilaiPage() {
  const { data, loading } = useTeacherData();
  const [cari, setCari] = useState("");
  const [jenis, setJenis] = useState("");

  if (loading) return <Card>⏳ Memuat…</Card>;
  if (!data) return null;

  const judul = (s: string) => TOPICS.find((t) => t.slug === s)?.title ?? s;

  const baris: Baris[] = [
    ...data.sesi.map((s) => ({
      siswa: s.studentName,
      kelas: s.className ?? "-",
      aktivitas: s.gameName,
      jenis: "Game",
      topik: judul(s.topicSlug),
      nilai: `${s.score}/${s.maxScore}`,
      persen: s.maxScore ? Math.round((s.score / s.maxScore) * 100) : null,
      tanggal: s.finishedAt,
      status: "Selesai",
      umpanBalik: "—",
    })),
    ...data.kumpul.map((k) => {
      const t = data.tugas.find((x) => x.id === k.assignmentId);
      const n = data.nilai.find((x) => x.submissionId === k.id);
      const maks = n?.maxScore ?? k.maxScore ?? t?.maxScore ?? 100;
      return {
        siswa: k.studentName,
        kelas: k.className ?? "-",
        aktivitas: t?.title ?? "Tugas",
        jenis: "Tugas",
        topik: judul(t?.topicSlug ?? "-"),
        // Nilai yang belum ada ditampilkan sebagai "Belum dinilai", BUKAN nol.
        nilai: n?.score != null ? `${n.score}/${maks}` : "Belum dinilai",
        persen: n?.score != null ? Math.round((n.score / maks) * 100) : null,
        tanggal: k.submittedAt,
        status: k.isLate ? "Terlambat" : n?.score != null ? "Sudah dinilai" : "Dikumpulkan",
        umpanBalik: n?.feedback || "—",
      };
    }),
  ]
    .filter(
      (b) =>
        (!jenis || b.jenis === jenis) &&
        (b.siswa.toLowerCase().includes(cari.toLowerCase()) ||
          b.aktivitas.toLowerCase().includes(cari.toLowerCase())),
    )
    .sort((a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime());

  // Rata-rata hanya dari baris yang BENAR-BENAR punya nilai.
  const berNilai = baris.filter((b) => b.persen != null);
  const rataSiswa = new Map<string, { t: number; n: number }>();
  const rataKelas = new Map<string, { t: number; n: number }>();
  for (const b of berNilai) {
    const s = rataSiswa.get(b.siswa) ?? { t: 0, n: 0 };
    rataSiswa.set(b.siswa, { t: s.t + b.persen!, n: s.n + 1 });
    const k = rataKelas.get(b.kelas) ?? { t: 0, n: 0 };
    rataKelas.set(b.kelas, { t: k.t + b.persen!, n: k.n + 1 });
  }

  const ekspor = () => {
    const head = [
      "Nama Siswa",
      "Kelas",
      "Aktivitas",
      "Jenis",
      "Topik",
      "Nilai",
      "Persen",
      "Tanggal",
      "Status",
      "Umpan Balik",
    ];
    const esc = (v: string) => `"${String(v).replace(/"/g, '""')}"`;
    const csv = [
      head.join(","),
      ...baris.map((b) =>
        [
          b.siswa,
          b.kelas,
          b.aktivitas,
          b.jenis,
          b.topik,
          b.nilai,
          b.persen ?? "",
          tgl(b.tanggal),
          b.status,
          b.umpanBalik,
        ]
          .map((x) => esc(String(x)))
          .join(","),
      ),
    ].join("\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `buku-nilai-ai-arena-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const perluPendampingan = [...rataSiswa.entries()]
    .map(([nama, v]) => ({ nama, rata: Math.round(v.t / v.n), n: v.n }))
    .filter((x) => x.rata < 70 && x.n >= 2);

  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle
          icon="📒"
          title="Buku Nilai"
          sub={`${baris.length} catatan gabungan dari game dan tugas`}
        />
        <div className="flex flex-wrap gap-2">
          <input
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            placeholder="🔍 Cari siswa atau aktivitas…"
            className="min-w-[10rem] flex-1 rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm"
          />
          <select
            value={jenis}
            onChange={(e) => setJenis(e.target.value)}
            className="rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm"
          >
            <option value="">Semua jenis</option>
            <option value="Game">Game</option>
            <option value="Tugas">Tugas</option>
          </select>
          <button
            onClick={ekspor}
            disabled={baris.length === 0}
            className="rounded-xl bg-emerald-500/40 px-3 py-2 text-sm font-bold disabled:opacity-40"
          >
            ⬇️ Ekspor CSV
          </button>
        </div>
      </Card>

      <Card>
        {baris.length === 0 ? (
          <Kosong teks="Belum ada nilai tercatat." />
        ) : (
          <div className="max-h-[32rem] overflow-auto">
            <table className="w-full min-w-[46rem] border-collapse text-sm">
              <thead className="sticky top-0">
                <tr className="bg-indigo-900">
                  {["Siswa", "Kelas", "Aktivitas", "Jenis", "Topik", "Nilai", "Tanggal", "Status", "Umpan balik"].map(
                    (h) => (
                      <th key={h} className="border border-white/15 px-2 py-2 text-left">
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {baris.map((b, i) => (
                  <tr key={i} className="odd:bg-white/5">
                    <td className="border border-white/15 px-2 py-1.5 font-bold text-yellow-100">
                      {b.siswa}
                    </td>
                    <td className="border border-white/15 px-2 py-1.5">{b.kelas}</td>
                    <td className="border border-white/15 px-2 py-1.5">{b.aktivitas}</td>
                    <td className="border border-white/15 px-2 py-1.5">{b.jenis}</td>
                    <td className="border border-white/15 px-2 py-1.5">{b.topik}</td>
                    <td
                      className={`border border-white/15 px-2 py-1.5 font-bold ${
                        b.persen == null
                          ? "text-amber-300"
                          : b.persen >= 70
                            ? "text-emerald-300"
                            : "text-rose-300"
                      }`}
                    >
                      {b.nilai}
                    </td>
                    <td className="border border-white/15 px-2 py-1.5 text-[11px]">
                      {tgl(b.tanggal)}
                    </td>
                    <td className="border border-white/15 px-2 py-1.5 text-xs">{b.status}</td>
                    <td className="border border-white/15 px-2 py-1.5 text-xs">{b.umpanBalik}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle icon="👤" title="Rata-rata per Siswa" />
          {rataSiswa.size === 0 ? (
            <Kosong teks="Belum ada nilai." />
          ) : (
            <div className="max-h-52 space-y-1 overflow-y-auto pr-1 text-sm">
              {[...rataSiswa.entries()].map(([n, v]) => (
                <div key={n} className="flex justify-between rounded-lg bg-white/5 px-3 py-1.5">
                  <span>{n}</span>
                  <span className="font-bold text-yellow-200">
                    {Math.round(v.t / v.n)}% <span className="text-xs text-sky-300">({v.n})</span>
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <SectionTitle icon="🏫" title="Rata-rata per Kelas" />
          {rataKelas.size === 0 ? (
            <Kosong teks="Belum ada nilai." />
          ) : (
            <div className="space-y-1 text-sm">
              {[...rataKelas.entries()].map(([n, v]) => (
                <div key={n} className="flex justify-between rounded-lg bg-white/5 px-3 py-1.5">
                  <span>{n}</span>
                  <span className="font-bold text-yellow-200">{Math.round(v.t / v.n)}%</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card className="border-amber-300/40 bg-amber-500/15">
        <SectionTitle icon="🧭" title="Catatan untuk Tindak Lanjut" />
        {perluPendampingan.length === 0 ? (
          <p className="text-sm text-white/90">
            Belum ada siswa dengan rata-rata di bawah 70% dari minimal 2 aktivitas. Data akan muncul
            bila bukti sudah memadai.
          </p>
        ) : (
          <>
            <p className="text-sm text-white/90">
              Siswa berikut memiliki rata-rata di bawah 70% dari sedikitnya 2 aktivitas:
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {perluPendampingan.map((s) => (
                <span key={s.nama} className="rounded-full bg-black/30 px-3 py-1 text-sm">
                  {s.nama} — {s.rata}% ({s.n} aktivitas)
                </span>
              ))}
            </div>
            <p className="mt-2 text-xs text-white/80">
              Catatan ini hanya ringkasan statistik dari data tersimpan, bukan kesimpulan tentang
              kemampuan siswa. Mohon dipadukan dengan pengamatan Anda di kelas.
            </p>
          </>
        )}
      </Card>
    </div>
  );
}
