"use client";

import { useState } from "react";
import { TOPICS } from "@/content";
import { useTeacherData, tgl } from "@/lib/useTeacherData";
import { Card, SectionTitle } from "@/components/ui";
import { Kosong } from "../page";
import DialogHapus, { type Rencana } from "@/components/guru/DialogHapus";

export default function SiswaPage() {
  const { data, loading, muat } = useTeacherData();
  const [cari, setCari] = useState("");
  const [pilih, setPilih] = useState<string | null>(null);
  const [rencana, setRencana] = useState<Rencana | null>(null);
  const [kabar, setKabar] = useState("");

  if (loading) return <Card>⏳ Memuat…</Card>;
  if (!data) return null;

  const siswa = data.siswa.filter((s) =>
    s.fullName.toLowerCase().includes(cari.toLowerCase()),
  );
  const detail = siswa.find((s) => s.fullName === pilih);

  // Data milik siswa terpilih saja.
  const sesiSiswa = detail ? data.sesi.filter((x) => x.studentName === detail.fullName) : [];
  const kumpulSiswa = detail
    ? data.kumpul.filter((x) => x.studentName === detail.fullName)
    : [];

  return (
    <div className="space-y-4">
      <DialogHapus
        rencana={rencana}
        onTutup={() => setRencana(null)}
        onBerhasil={(m) => {
          setKabar(m);
          setPilih(null);
          muat();
        }}
      />
      {kabar && (
        <Card className="border-emerald-300/50 bg-emerald-500/20">
          <p className="text-sm font-semibold text-emerald-100">✅ {kabar}</p>
        </Card>
      )}
      <Card>
        <SectionTitle icon="🧒" title="Data Siswa" sub={`${data.siswa.length} siswa terdaftar`} />
        <input
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          placeholder="🔍 Cari nama siswa…"
          className="w-full rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm"
        />
        {siswa.length === 0 ? (
          <div className="mt-3">
            <Kosong teks="Belum ada siswa. Tambahkan siswa melalui menu Kelas Saya." />
          </div>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[30rem] border-collapse text-sm">
              <thead>
                <tr className="bg-white/15">
                  <th className="border border-white/15 px-2 py-2 text-left">Nama</th>
                  <th className="border border-white/15 px-2 py-2">Absen</th>
                  <th className="border border-white/15 px-2 py-2">Kelas</th>
                  <th className="border border-white/15 px-2 py-2">Sesi game</th>
                  <th className="border border-white/15 px-2 py-2">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {siswa.map((s) => {
                  const n = data.sesi.filter((x) => x.studentName === s.fullName).length;
                  return (
                    <tr key={s.id} className="odd:bg-white/5">
                      <td className="border border-white/15 px-2 py-1.5 font-bold text-yellow-100">
                        {s.fullName}
                      </td>
                      <td className="border border-white/15 px-2 py-1.5 text-center">
                        {s.absen || "-"}
                      </td>
                      <td className="border border-white/15 px-2 py-1.5 text-center">
                        {data.kelas.find((k) => k.id === s.classId)?.name ?? "-"}
                      </td>
                      <td className="border border-white/15 px-2 py-1.5 text-center">{n}</td>
                      <td className="border border-white/15 px-2 py-1.5 text-center">
                        <div className="flex flex-wrap justify-center gap-1">
                          <button
                            onClick={() => setPilih(s.fullName)}
                            className="rounded-lg bg-white/50 px-2 py-1 text-xs font-bold text-white hover:bg-sky-600"
                          >
                            Lihat profil
                          </button>
                          <button
                            onClick={() =>
                              setRencana({
                                action: "student-results",
                                judul: "Hapus Hasil Belajar Siswa",
                                identitas: `${s.fullName} · Absen ${s.absen || "-"} · ${data.kelas.find((k) => k.id === s.classId)?.name ?? "-"}`,
                                konsekuensi: [
                                  "Seluruh hasil permainan dan pengumpulan tugas siswa ini dihapus.",
                                  "Nilai dan umpan balik yang menyertainya ikut terhapus.",
                                  "Profil siswa TETAP ADA, sehingga ia masih terdaftar di kelas.",
                                  "Data siswa lain dan kelas lain tidak tersentuh.",
                                ],
                                payload: { studentId: s.id },
                              })
                            }
                            className="rounded-lg bg-amber-400 px-2 py-1 text-xs font-bold text-amber-950 hover:bg-amber-300"
                          >
                            Hapus hasil
                          </button>
                          <button
                            onClick={() =>
                              setRencana({
                                action: "student",
                                judul: "Hapus SELURUH Data Siswa",
                                identitas: `${s.fullName} · Absen ${s.absen || "-"} · ${data.kelas.find((k) => k.id === s.classId)?.name ?? "-"}`,
                                konsekuensi: [
                                  "Profil siswa dihapus permanen dari kelas.",
                                  "Seluruh hasil permainan, pengumpulan tugas, nilai, dan riwayat belajarnya ikut dihapus.",
                                  "Tindakan ini TIDAK dapat dibatalkan.",
                                  "Data siswa lain dan kelas lain tidak tersentuh.",
                                ],
                                payload: { studentId: s.id },
                                berat: true,
                              })
                            }
                            className="rounded-lg bg-rose-600 px-2 py-1 text-xs font-bold text-white hover:bg-rose-700"
                          >
                            🗑️ Hapus siswa
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {detail && (
        <Card className="border-yellow-300/40">
          <SectionTitle icon="👤" title={`Profil Belajar: ${detail.fullName}`} />
          <p className="text-sm text-sky-100">
            Kelas {data.kelas.find((k) => k.id === detail.classId)?.name ?? "-"} · Absen{" "}
            {detail.absen || "-"}
          </p>

          <h4 className="mt-3 font-bold text-yellow-200">🎮 Riwayat Game</h4>
          {sesiSiswa.length === 0 ? (
            <Kosong teks="Data belum cukup untuk menampilkan perkembangan." />
          ) : (
            <div className="space-y-1.5">
              {sesiSiswa.map((s) => (
                <div key={s.id} className="rounded-xl bg-white/5 px-3 py-2 text-sm">
                  <span className="font-bold">{s.gameName}</span> ·{" "}
                  {TOPICS.find((t) => t.slug === s.topicSlug)?.title ?? s.topicSlug}
                  <span className="ml-2 text-emerald-300">
                    {s.score}/{s.maxScore} ({s.accuracy ?? "—"}%)
                  </span>
                  <span className="ml-2 text-xs text-sky-300">percobaan ke-{s.attemptNo}</span>
                  <div className="text-[11px] text-sky-300/70">{tgl(s.finishedAt)}</div>
                </div>
              ))}
            </div>
          )}

          <h4 className="mt-3 font-bold text-yellow-200">🏠 Tugas</h4>
          {kumpulSiswa.length === 0 ? (
            <Kosong teks="Belum ada tugas yang dikumpulkan." />
          ) : (
            <div className="space-y-1.5">
              {kumpulSiswa.map((k) => {
                const t = data.tugas.find((x) => x.id === k.assignmentId);
                const n = data.nilai.find((x) => x.submissionId === k.id);
                return (
                  <div key={k.id} className="rounded-xl bg-white/5 px-3 py-2 text-sm">
                    <span className="font-bold">{t?.title ?? "Tugas"}</span>
                    <span className="ml-2 text-xs">
                      {n?.score != null ? (
                        <span className="text-emerald-300">
                          Nilai {n.score}/{n.maxScore}
                        </span>
                      ) : (
                        <span className="text-amber-300">Belum dinilai</span>
                      )}
                    </span>
                    {k.isLate && <span className="ml-2 text-xs text-rose-300">Terlambat</span>}
                    {n?.feedback && (
                      <div className="mt-1 text-[11px] text-sky-200">💬 {n.feedback}</div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <button
            onClick={() => setPilih(null)}
            className="mt-3 rounded-xl bg-white/15 px-3 py-1.5 text-sm font-bold"
          >
            Tutup profil
          </button>
        </Card>
      )}
    </div>
  );
}
