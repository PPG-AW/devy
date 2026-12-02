"use client";

import { useState } from "react";
import { TOPICS } from "@/content";
import { useTeacherData, tgl } from "@/lib/useTeacherData";
import { Card, SectionTitle, Button } from "@/components/ui";
import { Kosong } from "../page";
import DialogHapus, { type Rencana } from "@/components/guru/DialogHapus";

const WARNA: Record<string, string> = {
  draft: "bg-white/15 text-sky-100",
  published: "bg-emerald-500/30 text-emerald-100",
  archived: "bg-rose-500/25 text-rose-100",
};

export default function TugasPage() {
  const { data, loading, muat } = useTeacherData();
  const [f, setF] = useState({
    title: "",
    description: "",
    instructions: "",
    objective: "",
    topicSlug: "barisan",
    difficulty: "mandiri",
    maxScore: 100,
    dueAt: "",
    allowRetake: true,
    classIds: [] as string[],
  });
  const [pesan, setPesan] = useState("");
  const [nilaiForm, setNilaiForm] = useState<Record<string, { s: string; f: string }>>({});
  const [rencana, setRencana] = useState<Rencana | null>(null);
  const [kabar, setKabar] = useState("");

  if (loading) return <Card>⏳ Memuat…</Card>;
  if (!data) return null;

  const simpan = async (publish: boolean) => {
    if (!f.title.trim()) return setPesan("⚠️ Judul tugas wajib diisi.");
    const r = await fetch("/api/teacher/assignments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...f, publish, dueAt: f.dueAt || null }),
    });
    if (r.ok) {
      setPesan(publish ? "✅ Tugas diterbitkan ke siswa." : "✅ Tugas disimpan sebagai draf.");
      setF({ ...f, title: "", description: "", instructions: "", objective: "" });
      muat();
    } else setPesan("⚠️ Gagal menyimpan tugas.");
  };

  const aksi = async (id: string, action: "publish" | "archive") => {
    await fetch("/api/teacher/assignments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, id }),
    });
    muat();
  };

  const beriNilai = async (submissionId: string, maxScore: number) => {
    const v = nilaiForm[submissionId];
    if (!v?.s) return;
    await fetch("/api/teacher/assignments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "grade",
        submissionId,
        score: Number(v.s),
        feedback: v.f ?? "",
        maxScore,
        returned: true,
      }),
    });
    muat();
  };

  return (
    <div className="space-y-4">
      <DialogHapus
        rencana={rencana}
        onTutup={() => setRencana(null)}
        onBerhasil={(m) => { setKabar(m); muat(); }}
      />
      {kabar && (
        <Card className="border-emerald-300/50 bg-emerald-500/20">
          <p className="text-sm font-semibold text-emerald-100">✅ {kabar}</p>
        </Card>
      )}
      <Card>
        <SectionTitle icon="➕" title="Buat Tugas Rumah" />
        <div className="grid gap-2 sm:grid-cols-2">
          <In v={f.title} set={(x) => setF({ ...f, title: x })} p="Judul tugas" />
          <In v={f.objective} set={(x) => setF({ ...f, objective: x })} p="Tujuan pembelajaran" />
          <In v={f.description} set={(x) => setF({ ...f, description: x })} p="Deskripsi" />
          <In v={f.instructions} set={(x) => setF({ ...f, instructions: x })} p="Petunjuk" />
          <select
            value={f.topicSlug}
            onChange={(e) => setF({ ...f, topicSlug: e.target.value })}
            className={sel}
          >
            {TOPICS.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.title}
              </option>
            ))}
          </select>
          <select
            value={f.difficulty}
            onChange={(e) => setF({ ...f, difficulty: e.target.value })}
            className={sel}
          >
            <option value="penguatan">Mudah</option>
            <option value="mandiri">Medium</option>
            <option value="tantangan">Hard</option>
          </select>
          <label className="flex items-center gap-2 text-sm">
            Nilai maksimal
            <input
              type="number"
              value={f.maxScore}
              onChange={(e) => setF({ ...f, maxScore: Number(e.target.value) })}
              className="w-24 rounded-xl border-2 border-white/20 bg-indigo-950/60 px-2 py-1.5 text-sm"
            />
          </label>
          <label className="flex items-center gap-2 text-sm">
            Batas kumpul
            <input
              type="datetime-local"
              value={f.dueAt}
              onChange={(e) => setF({ ...f, dueAt: e.target.value })}
              className="rounded-xl border-2 border-white/20 bg-indigo-950/60 px-2 py-1.5 text-sm"
            />
          </label>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-xs font-bold text-yellow-200">Kelas penerima:</span>
          {data.kelas.length === 0 ? (
            <span className="text-xs text-sky-300">Belum ada kelas — tugas berlaku untuk semua.</span>
          ) : (
            data.kelas.map((k) => (
              <label key={k.id} className="flex items-center gap-1 text-xs">
                <input
                  type="checkbox"
                  checked={f.classIds.includes(k.id)}
                  onChange={(e) =>
                    setF({
                      ...f,
                      classIds: e.target.checked
                        ? [...f.classIds, k.id]
                        : f.classIds.filter((x) => x !== k.id),
                    })
                  }
                />
                {k.name}
              </label>
            ))
          )}
          <label className="ml-2 flex items-center gap-1 text-xs">
            <input
              type="checkbox"
              checked={f.allowRetake}
              onChange={(e) => setF({ ...f, allowRetake: e.target.checked })}
            />
            Boleh dikerjakan ulang
          </label>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <Button onClick={() => simpan(false)}>💾 Simpan Draf</Button>
          <Button variant="yellow" onClick={() => simpan(true)}>
            📢 Terbitkan ke Siswa
          </Button>
        </div>
        {pesan && <p className="mt-2 text-sm text-emerald-200">{pesan}</p>}
      </Card>

      {data.tugas.length === 0 ? (
        <Card>
          <Kosong teks="Belum ada tugas. Buat tugas pertamamu di atas." />
        </Card>
      ) : (
        data.tugas.map((t) => {
          const kumpul = data.kumpul.filter((k) => k.assignmentId === t.id);
          return (
            <Card key={t.id}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-yellow-200">
                    {t.title}
                  </h3>
                  <p className="text-xs text-sky-200">
                    {TOPICS.find((x) => x.slug === t.topicSlug)?.title} · nilai maks {t.maxScore}
                    {t.dueAt && ` · batas ${tgl(t.dueAt)}`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${WARNA[t.status]}`}
                  >
                    {t.status === "draft"
                      ? "Draf"
                      : t.status === "published"
                        ? "Dipublikasikan"
                        : "Diarsipkan"}
                  </span>
                  {t.status === "draft" && (
                    <button
                      onClick={() => aksi(t.id, "publish")}
                      className="rounded-xl bg-emerald-500/40 px-3 py-1 text-xs font-bold"
                    >
                      📢 Terbitkan
                    </button>
                  )}
                  {t.status !== "archived" && (
                    <button
                      onClick={() => aksi(t.id, "archive")}
                      className="rounded-xl bg-rose-500/30 px-3 py-1 text-xs font-bold"
                    >
                      📦 Arsipkan
                    </button>
                  )}
                </div>
              </div>

              <p className="mt-2 text-xs text-sky-100">
                📥 {kumpul.length} pengumpulan ·{" "}
                {kumpul.filter((k) => data.nilai.some((n) => n.submissionId === k.id)).length}{" "}
                sudah dinilai
              </p>

              {kumpul.length > 0 && (
                <div className="mt-2 space-y-2">
                  {kumpul.map((k) => {
                    const n = data.nilai.find((x) => x.submissionId === k.id);
                    return (
                      <div key={k.id} className="rounded-xl bg-white/5 p-2.5 text-sm">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-yellow-100">{k.studentName}</span>
                          <span className="text-xs text-sky-300">{k.className ?? "-"}</span>
                          {k.isLate && (
                            <span className="rounded bg-rose-500/40 px-1.5 text-[10px]">
                              Terlambat
                            </span>
                          )}
                          <span className="text-xs">
                            Auto: {k.autoScore ?? "—"}/{k.maxScore ?? t.maxScore}
                          </span>
                          <span className="ml-auto text-[11px] text-sky-300/70">
                            {tgl(k.submittedAt)} · percobaan {k.attemptNo}
                          </span>
                        </div>
                        {n?.score != null ? (
                          <p className="mt-1 text-xs text-emerald-200">
                            ✅ Nilai {n.score}/{n.maxScore}
                            {n.feedback ? ` · 💬 ${n.feedback}` : ""}
                          </p>
                        ) : (
                          <p className="mt-1 text-xs text-amber-200">Belum dinilai</p>
                        )}
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          <input
                            type="number"
                            placeholder="Nilai"
                            value={nilaiForm[k.id]?.s ?? ""}
                            onChange={(e) =>
                              setNilaiForm((x) => ({
                                ...x,
                                [k.id]: { s: e.target.value, f: x[k.id]?.f ?? "" },
                              }))
                            }
                            className="w-20 rounded-lg border-2 border-white/20 bg-indigo-950/60 px-2 py-1 text-xs"
                          />
                          <input
                            placeholder="Umpan balik untuk siswa"
                            value={nilaiForm[k.id]?.f ?? ""}
                            onChange={(e) =>
                              setNilaiForm((x) => ({
                                ...x,
                                [k.id]: { s: x[k.id]?.s ?? "", f: e.target.value },
                              }))
                            }
                            className="min-w-[8rem] flex-1 rounded-lg border-2 border-white/20 bg-indigo-950/60 px-2 py-1 text-xs"
                          />
                          <button
                            onClick={() => beriNilai(k.id, k.maxScore ?? t.maxScore)}
                            className="rounded-lg bg-amber-400 px-3 py-1 text-xs font-bold text-amber-950 hover:bg-amber-500"
                          >
                            Simpan nilai
                          </button>
                          <button
                            onClick={() =>
                              setRencana({
                                action: "submission",
                                judul: "Hapus Satu Pengumpulan Tugas",
                                identitas: `${k.studentName} · ${t.title}`,
                                konsekuensi: [
                                  "Hanya SATU pengumpulan tugas ini yang dihapus.",
                                  "Nilai dan umpan balik pada pengumpulan ini ikut terhapus.",
                                  "Tugas itu sendiri dan pengumpulan siswa lain TIDAK terpengaruh.",
                                ],
                                payload: { id: k.id },
                              })
                            }
                            className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-bold text-white hover:bg-rose-700"
                          >
                            🗑️ Hapus
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          );
        })
      )}
    </div>
  );
}

const sel = "rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm";
function In({ v, set, p }: { v: string; set: (x: string) => void; p: string }) {
  return (
    <input
      value={v}
      onChange={(e) => set(e.target.value)}
      placeholder={p}
      className="rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm"
    />
  );
}
