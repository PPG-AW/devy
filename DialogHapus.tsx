"use client";

import { useState } from "react";

export type Rencana = {
  /** Aksi backend: game-session | submission | student-results | student */
  action: string;
  /** Judul dialog */
  judul: string;
  /** Identitas data yang akan dihapus (ditampilkan tebal) */
  identitas: string;
  /** Penjelasan konsekuensi */
  konsekuensi: string[];
  /** Muatan tambahan untuk API */
  payload: Record<string, string>;
  /** true = tindakan berat, minta guru mengetik KONFIRMASI */
  berat?: boolean;
};

export default function DialogHapus({
  rencana,
  onTutup,
  onBerhasil,
}: {
  rencana: Rencana | null;
  onTutup: () => void;
  onBerhasil: (pesan: string) => void;
}) {
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState("");
  const [ketik, setKetik] = useState("");

  if (!rencana) return null;

  const siap = !rencana.berat || ketik.trim().toUpperCase() === "HAPUS";

  const jalankan = async () => {
    setSibuk(true);
    setGalat("");
    try {
      const r = await fetch("/api/teacher/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: rencana.action, ...rencana.payload }),
      });
      const j = await r.json();
      // Pesan berhasil HANYA setelah backend mengonfirmasi.
      if (!r.ok || !j.ok) {
        setGalat(j.error ?? "Penghapusan gagal. Data tidak diubah.");
        return;
      }
      onBerhasil(j.pesan ?? "Data berhasil dihapus.");
      setKetik("");
      onTutup();
    } catch {
      setGalat("Tidak dapat menghubungi server. Data tidak diubah.");
    } finally {
      setSibuk(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.target === e.currentTarget && !sibuk && onTutup()}
    >
      <div className="anim-pop w-full max-w-md rounded-[1.5rem] border-4 border-rose-400/60 bg-gradient-to-br from-indigo-900 to-violet-950 p-5 shadow-2xl">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-rose-500/30 text-2xl">
            ⚠️
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-lg font-extrabold text-rose-200">{rencana.judul}</h3>
            <p className="mt-1 rounded-xl bg-white/5 px-3 py-2 text-sm font-bold text-yellow-200">
              {rencana.identitas}
            </p>
          </div>
        </div>

        <ul className="mt-3 space-y-1 rounded-xl bg-rose-500/20 p-3 text-sm text-rose-50">
          {rencana.konsekuensi.map((k) => (
            <li key={k}>• {k}</li>
          ))}
        </ul>

        {rencana.berat && (
          <div className="mt-3">
            <label className="block text-xs font-bold text-rose-200">
              Ketik <code className="rounded bg-rose-500/40 px-1">HAPUS</code> untuk melanjutkan:
            </label>
            <input
              value={ketik}
              onChange={(e) => setKetik(e.target.value)}
              placeholder="HAPUS"
              className="mt-1 w-full rounded-xl border-2 border-rose-400/50 bg-indigo-950/70 px-3 py-2 font-mono text-sm text-white"
            />
          </div>
        )}

        {galat && (
          <p className="mt-3 rounded-xl bg-rose-500/30 px-3 py-2 text-sm font-semibold text-rose-50">
            ❌ {galat}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={onTutup}
            disabled={sibuk}
            className="flex-1 rounded-2xl border-2 border-white/20 bg-indigo-950/60 px-4 py-2.5 text-sm font-bold text-sky-100 hover:bg-white/5 disabled:opacity-50"
          >
            Batal
          </button>
          <button
            onClick={jalankan}
            disabled={sibuk || !siap}
            className="flex-1 rounded-2xl bg-rose-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-rose-700 disabled:opacity-40"
          >
            {sibuk ? "Menghapus…" : "🗑️ Ya, Hapus"}
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-white/70">
          Tindakan ini permanen dan dicatat pada riwayat aktivitas.
        </p>
      </div>
    </div>
  );
}
