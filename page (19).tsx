"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { TOPICS } from "@/content";
import { Card, SectionTitle, Button } from "@/components/ui";
import { Kosong } from "../page";

type Row = {
  id: number;
  studentName: string;
  topicSlug: string;
  kind: string;
  score: number | null;
  maxScore: number | null;
  createdAt: string;
  payload: Record<string, unknown>;
};

const tgl = (iso: string) =>
  new Date(iso).toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export default function RekapPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [galat, setGalat] = useState("");
  const [tab, setTab] = useState<"exit-ticket" | "tugas">("exit-ticket");
  const [fTopik, setFTopik] = useState("");
  const [fKelas, setFKelas] = useState("");
  const [cari, setCari] = useState("");
  const [dari, setDari] = useState("");
  const [sampai, setSampai] = useState("");
  const [urut, setUrut] = useState<"baru" | "lama">("baru");
  const [buka, setBuka] = useState<number | null>(null);

  const muat = useCallback(async () => {
    setLoading(true);
    setGalat("");
    try {
      const r = await fetch("/api/submissions?limit=500");
      if (!r.ok) throw new Error();
      const j = await r.json();
      setRows(j.data ?? []);
    } catch {
      setGalat("Gagal memuat data dari server. Periksa koneksi lalu tekan Muat Ulang.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    muat();
  }, [muat]);

  const kelasTersedia = useMemo(
    () =>
      [...new Set(rows.map((r) => String(r.payload?.kelas ?? "")).filter(Boolean))].sort(),
    [rows],
  );

  const data = useMemo(() => {
    let d = rows.filter((r) => r.kind === tab);
    if (fTopik) d = d.filter((r) => r.topicSlug === fTopik);
    if (fKelas) d = d.filter((r) => String(r.payload?.kelas ?? "") === fKelas);
    if (cari) d = d.filter((r) => r.studentName.toLowerCase().includes(cari.toLowerCase()));
    if (dari) d = d.filter((r) => new Date(r.createdAt) >= new Date(dari));
    if (sampai) d = d.filter((r) => new Date(r.createdAt) <= new Date(sampai + "T23:59:59"));
    return [...d].sort((a, b) =>
      urut === "baru"
        ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        : new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
  }, [rows, tab, fTopik, fKelas, cari, dari, sampai, urut]);

  /** Rekap jumlah per subbab dan per kelas. */
  const perSubbab = useMemo(() => {
    const m = new Map<string, number>();
    data.forEach((r) => m.set(r.topicSlug, (m.get(r.topicSlug) ?? 0) + 1));
    return [...m.entries()];
  }, [data]);
  const perKelas = useMemo(() => {
    const m = new Map<string, number>();
    data.forEach((r) => {
      const k = String(r.payload?.kelas ?? "—");
      m.set(k, (m.get(k) ?? 0) + 1);
    });
    return [...m.entries()];
  }, [data]);

  const judul = (s: string) => TOPICS.find((t) => t.slug === s)?.title ?? s;

  const ekspor = () => {
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    let head: string[];
    let baris: string[][];
    if (tab === "exit-ticket") {
      head = ["Nama", "Kelas", "Absen", "Subbab", "Waktu", "Perasaan", "Dipahami", "Masih bingung", "Pesan untuk guru"];
      baris = data.map((r) => [
        r.studentName,
        String(r.payload?.kelas ?? ""),
        String(r.payload?.absen ?? ""),
        judul(r.topicSlug),
        tgl(r.createdAt),
        String(r.payload?.perasaan ?? ""),
        String(r.payload?.dipelajari ?? ""),
        String(r.payload?.masihBingung ?? ""),
        String(r.payload?.pesanBerikutnya ?? ""),
      ]);
    } else {
      head = ["Nama", "Kelas", "Absen", "Subbab", "Waktu", "Jumlah soal", "Nomor dipilih", "Dasar", "Cakap", "Mahir", "Benar", "Status nilai"];
      baris = data.map((r) => {
        const sk = (r.payload?.sebaranKategori ?? {}) as Record<string, number>;
        return [
          r.studentName,
          String(r.payload?.kelas ?? ""),
          String(r.payload?.absen ?? ""),
          judul(r.topicSlug),
          tgl(r.createdAt),
          String(r.payload?.jumlahDikerjakan ?? r.maxScore ?? ""),
          (r.payload?.nomorDipilih as number[] | undefined)?.join(" ") ?? "",
          String(sk.Dasar ?? ""),
          String(sk.Cakap ?? ""),
          String(sk.Mahir ?? ""),
          `${r.score ?? "-"}/${r.maxScore ?? "-"}`,
          String(r.payload?.statusPenilaian ?? "belum dinilai"),
        ];
      });
    }
    const csv = [head.join(","), ...baris.map((b) => b.map(esc).join(","))].join("\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `rekap-${tab}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-br from-indigo-700/50 to-violet-800/40">
        <SectionTitle
          icon="🗂️"
          title="Rekap Exit Ticket & Tugas Rumah"
          sub="Seluruh data diambil langsung dari database, bukan data contoh."
        />
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["exit-ticket", "🎫 Exit Ticket"],
              ["tugas", "🏠 Tugas Rumah"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                setTab(id);
                setBuka(null);
              }}
              className={`rounded-2xl border-2 px-4 py-2 text-sm font-bold transition ${
                tab === id
                  ? "border-yellow-300 bg-yellow-300 text-indigo-950"
                  : "border-white/20 bg-white/10 text-sky-100 hover:bg-white/20"
              }`}
            >
              {label}
            </button>
          ))}
          <Button onClick={muat}>🔄 Muat Ulang</Button>
          <Button variant="yellow" onClick={ekspor} disabled={data.length === 0}>
            ⬇️ Ekspor CSV
          </Button>
        </div>
      </Card>

      <Card>
        <div className="flex flex-wrap gap-2">
          <input
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            placeholder="🔍 Cari nama siswa…"
            className="min-w-[9rem] flex-1 rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm text-white"
          />
          <select
            value={fTopik}
            onChange={(e) => setFTopik(e.target.value)}
            className="rounded-xl border-2 border-white/20 bg-indigo-950 px-3 py-2 text-sm"
          >
            <option value="">Semua subbab</option>
            {TOPICS.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.title}
              </option>
            ))}
          </select>
          <select
            value={fKelas}
            onChange={(e) => setFKelas(e.target.value)}
            className="rounded-xl border-2 border-white/20 bg-indigo-950 px-3 py-2 text-sm"
          >
            <option value="">Semua kelas</option>
            {kelasTersedia.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-1 text-xs text-sky-200">
            dari
            <input
              type="date"
              value={dari}
              onChange={(e) => setDari(e.target.value)}
              className="rounded-xl border-2 border-white/20 bg-indigo-950/60 px-2 py-1.5 text-sm"
            />
          </label>
          <label className="flex items-center gap-1 text-xs text-sky-200">
            s.d.
            <input
              type="date"
              value={sampai}
              onChange={(e) => setSampai(e.target.value)}
              className="rounded-xl border-2 border-white/20 bg-indigo-950/60 px-2 py-1.5 text-sm"
            />
          </label>
          <select
            value={urut}
            onChange={(e) => setUrut(e.target.value as typeof urut)}
            className="rounded-xl border-2 border-white/20 bg-indigo-950 px-3 py-2 text-sm"
          >
            <option value="baru">Terbaru dulu</option>
            <option value="lama">Terlama dulu</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-yellow-400/20 px-3 py-1 font-bold text-yellow-100">
            📥 {data.length} respons
          </span>
          {perSubbab.map(([s, n]) => (
            <span key={s} className="rounded-full bg-sky-400/20 px-3 py-1 text-sky-100">
              {judul(s)}: {n}
            </span>
          ))}
          {perKelas.map(([k, n]) => (
            <span key={k} className="rounded-full bg-emerald-400/20 px-3 py-1 text-emerald-100">
              Kelas {k}: {n}
            </span>
          ))}
        </div>
      </Card>

      {loading ? (
        <Card>⏳ Memuat data…</Card>
      ) : galat ? (
        <Card className="border-rose-300/50 bg-rose-500/20">
          <p className="text-sm">{galat}</p>
        </Card>
      ) : data.length === 0 ? (
        <Card>
          <Kosong teks="Belum ada data yang cocok dengan filter ini." />
        </Card>
      ) : (
        <div className="space-y-2">
          {data.map((r) => {
            const p = r.payload;
            const terbuka = buka === r.id;
            return (
              <Card key={r.id}>
                <button
                  onClick={() => setBuka(terbuka ? null : r.id)}
                  className="flex w-full flex-wrap items-center gap-2 text-left"
                >
                  <span className="text-xl">
                    {tab === "exit-ticket" ? String(p?.perasaanEmoji ?? "🎫") : "🏠"}
                  </span>
                  <strong className="text-yellow-200">{r.studentName}</strong>
                  <span className="text-xs text-sky-200">
                    {String(p?.kelas ?? "—")} · absen {String(p?.absen ?? "—")}
                  </span>
                  <span className="rounded-full bg-violet-400/20 px-2 py-0.5 text-xs text-violet-100">
                    {judul(r.topicSlug)}
                  </span>
                  {tab === "tugas" && (
                    <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-xs text-emerald-100">
                      {String(p?.jumlahDikerjakan ?? r.maxScore ?? "-")} soal · benar{" "}
                      {r.score ?? "-"}/{r.maxScore ?? "-"}
                    </span>
                  )}
                  <span className="ml-auto text-[11px] text-sky-300/70">{tgl(r.createdAt)}</span>
                  <span className="text-xs text-sky-300">{terbuka ? "▾" : "▸"}</span>
                </button>

                {terbuka && tab === "exit-ticket" && (
                  <div className="mt-2 space-y-1.5 text-sm">
                    <Baris l="Perasaan" v={`${p?.perasaanEmoji ?? ""} ${p?.perasaan ?? "—"}`} />
                    <Baris l="Yang sudah dipahami" v={String(p?.dipelajari ?? "—")} />
                    <Baris l="Masih membingungkan" v={String(p?.masihBingung ?? "—")} />
                    <Baris l="Pesan untuk guru" v={String(p?.pesanBerikutnya ?? "—")} />
                  </div>
                )}

                {terbuka && tab === "tugas" && (
                  <div className="mt-2 space-y-2 text-sm">
                    <Baris
                      l="Nomor soal yang dipilih"
                      v={(p?.nomorDipilih as number[] | undefined)?.join(", ") ?? "—"}
                    />
                    <Baris
                      l="Sebaran kategori internal"
                      v={
                        p?.sebaranKategori
                          ? Object.entries(p.sebaranKategori as Record<string, number>)
                              .map(([k, v]) => `${k}: ${v}`)
                              .join(" · ")
                          : "—"
                      }
                    />
                    <Baris l="Catatan siswa" v={String(p?.catatan ?? "—")} />
                    <Baris l="Status penilaian" v={String(p?.statusPenilaian ?? "belum dinilai")} />
                    {Array.isArray(p?.rincian) && (
                      <div className="space-y-1.5">
                        {(p.rincian as Record<string, unknown>[]).map((d, i) => (
                          <div
                            key={i}
                            className={`rounded-xl p-2.5 ${
                              d.benar ? "bg-emerald-500/15" : "bg-amber-500/15"
                            }`}
                          >
                            <p className="text-xs font-bold text-sky-200">
                              Soal nomor {String(d.nomor)} ·{" "}
                              <span className="text-violet-200">
                                {String(d.kategoriInternal)}
                              </span>{" "}
                              {d.benar ? "✅ benar" : "❌ belum tepat"}
                            </p>
                            <p className="text-white/90">{String(d.soal)}</p>
                            <p className="mt-0.5 text-white">
                              Jawaban siswa: <strong>{String(d.jawabanSiswa)}</strong>
                              {!d.benar && (
                                <span className="text-amber-200"> · kunci: {String(d.kunci)}</span>
                              )}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Baris({ l, v }: { l: string; v: string }) {
  return (
    <div className="rounded-xl bg-white/5 px-3 py-2">
      <div className="text-[10px] uppercase tracking-wide text-sky-300">{l}</div>
      <div className="whitespace-pre-wrap text-white">{v || "—"}</div>
    </div>
  );
}
