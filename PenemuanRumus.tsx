"use client";

import { useState } from "react";
import type { Penemuan, Perbedaan } from "@/content/types";
import { Button } from "./ui";

function samakan(v: string) {
  return v.trim().toLowerCase().replace(/\s|×|\*/g, "").replace(/,/g, ".");
}

/** Satu langkah penemuan: siswa menjawab dulu, baru pembahasan terbuka. */
function Langkah({
  no,
  data,
  onBenar,
}: {
  no: number;
  data: Penemuan["langkah"][number];
  onBenar: () => void;
}) {
  const [isi, setIsi] = useState("");
  const [status, setStatus] = useState<"idle" | "salah" | "benar">("idle");
  const [hint, setHint] = useState(false);

  const cek = () => {
    if (!isi.trim()) return;
    if (samakan(isi) === samakan(data.kunci)) {
      setStatus("benar");
      onBenar();
    } else {
      setStatus("salah");
      setHint(true);
    }
  };

  return (
    <div
      className={`rounded-2xl border-2 p-3 transition ${
        status === "benar"
          ? "border-emerald-300/60 bg-emerald-500/20"
          : status === "salah"
            ? "border-sky-300/50 bg-sky-500/15"
            : "border-white/15 bg-black/25"
      }`}
    >
      <p className="text-sm font-bold text-white">{data.tanya}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <input
          value={isi}
          onChange={(e) => {
            setIsi(e.target.value);
            if (status === "salah") setStatus("idle");
          }}
          onKeyDown={(e) => e.key === "Enter" && cek()}
          disabled={status === "benar"}
          placeholder="Jawabanmu…"
          className="min-w-[8rem] flex-1 rounded-xl border-2 border-white/15 bg-indigo-950/60 px-3 py-2 text-sm text-white placeholder:text-sky-300/40 focus:border-yellow-300 focus:outline-none"
        />
        <Button variant="yellow" onClick={cek} disabled={status === "benar" || !isi.trim()}>
          Periksa
        </Button>
        {status !== "benar" && (
          <Button variant="ghost" onClick={() => setHint(true)}>
            💡 Petunjuk
          </Button>
        )}
      </div>
      {hint && status !== "benar" && (
        <p className="mt-2 rounded-xl bg-violet-500/25 px-3 py-2 text-xs text-violet-50">
          💡 {data.petunjuk}
        </p>
      )}
      {status === "salah" && (
        <p className="mt-2 text-xs text-sky-100">
          Belum tepat — tidak apa-apa! Baca petunjuk di atas, lalu coba lagi. 💪
        </p>
      )}
      {status === "benar" && (
        <p className="mt-2 rounded-xl bg-emerald-500/25 px-3 py-2 text-xs text-emerald-50">
          ✅ Tepat sekali! {data.pembahasan}
        </p>
      )}
      <p className="mt-1 text-[10px] text-white/45">Langkah {no}</p>
    </div>
  );
}

export function PenemuanRumusCard({
  data,
  onSelesai,
}: {
  data: Penemuan;
  onSelesai?: () => void;
}) {
  const [benar, setBenar] = useState(0);
  const [bukaTabel, setBukaTabel] = useState(false);
  const [bukaRumus, setBukaRumus] = useState(false);
  const [bukaContoh, setBukaContoh] = useState(false);
  const tuntas = benar >= data.langkah.length;

  return (
    <div className={`rounded-[1.5rem] border-2 bg-gradient-to-br p-5 ${data.warna}`}>
      <h3 className="font-display text-2xl font-extrabold text-white">{data.judul}</h3>

      {/* Pengertian & ciri */}
      <div className="mt-3 rounded-2xl bg-black/25 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-yellow-200">
          1 · Pengertian & Ciri-ciri
        </p>
        <p className="mt-1.5 text-sm text-white/95">{data.pengertian}</p>
        <ul className="mt-2 space-y-1 text-sm text-white/90">
          {data.ciri.map((c) => (
            <li key={c}>✔️ {c}</li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-yellow-200">Contoh:</span>
          {data.contohLain.map((c) => (
            <span key={c} className="rounded-lg bg-white/15 px-2.5 py-1 font-mono text-xs text-white">
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Aktivitas penemuan */}
      <div className="mt-3 rounded-2xl bg-black/25 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-yellow-200">
          2 · Ayo Temukan Sendiri Rumusnya!
        </p>
        <p className="mt-1 text-sm text-white/90">
          Perhatikan barisan berikut, lalu jawab pertanyaan pemandu satu per satu.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {data.barisan.map((b, i) => (
            <span
              key={i}
              className="rounded-xl bg-yellow-300/90 px-3 py-1.5 font-mono text-base font-extrabold text-indigo-950"
            >
              {b}
            </span>
          ))}
          <span className="text-lg text-white/70">, …</span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-black/40">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-300 to-yellow-300 transition-all"
              style={{ width: `${(100 * benar) / data.langkah.length}%` }}
            />
          </div>
          <span className="text-xs font-bold text-yellow-200">
            {benar}/{data.langkah.length}
          </span>
        </div>

        <div className="mt-3 space-y-2">
          {data.langkah.map((l, i) => (
            <Langkah
              key={i}
              no={i + 1}
              data={l}
              onBenar={() =>
                setBenar((b) => {
                  const n = b + 1;
                  if (n >= data.langkah.length) onSelesai?.();
                  return n;
                })
              }
            />
          ))}
        </div>
      </div>

      {/* Tabel pengamatan */}
      <div className="mt-3 rounded-2xl bg-black/25 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-yellow-200">
          3 · Tabel Pengamatan
        </p>
        <Button variant="ghost" className="mt-2" onClick={() => setBukaTabel(!bukaTabel)}>
          {bukaTabel ? "Tutup tabel" : "📊 Buka tabel nomor suku & nilai suku"}
        </Button>
        {bukaTabel && (
          <>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full min-w-[18rem] border-collapse text-sm">
                <thead>
                  <tr className="bg-white/20">
                    <th className="border border-white/20 px-3 py-2 text-left">Nomor suku (n)</th>
                    <th className="border border-white/20 px-3 py-2 text-left">Nilai suku (Un)</th>
                    <th className="border border-white/20 px-3 py-2 text-left">Pola pembentukan</th>
                  </tr>
                </thead>
                <tbody>
                  {data.tabel.map((r, i) => (
                    <tr key={i} className={r.n === "n" ? "bg-yellow-300/25 font-bold" : "odd:bg-white/5"}>
                      <td className="border border-white/15 px-3 py-1.5 font-mono">{r.n}</td>
                      <td className="border border-white/15 px-3 py-1.5 font-mono">{r.un}</td>
                      <td className="border border-white/15 px-3 py-1.5 font-mono text-cyan-200">
                        {r.pola}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-2 rounded-xl bg-indigo-950/70 p-3">
              {data.polaSuku.map((p) => (
                <div key={p} className="font-mono text-[11px] leading-relaxed text-cyan-200 sm:text-xs">
                  {p}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Rumus */}
      <div className="mt-3 rounded-2xl bg-black/25 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-yellow-200">
          4 · Kesimpulan & Rumus Umum
        </p>
        <Button
          variant="yellow"
          className="mt-2"
          onClick={() => setBukaRumus(!bukaRumus)}
          disabled={!tuntas && !bukaRumus}
        >
          {bukaRumus ? "Tutup rumus" : "🧩 Buka rumus hasil penemuan"}
        </Button>
        {!tuntas && !bukaRumus && (
          <p className="mt-1 text-xs text-white/75">
            Selesaikan dulu {data.langkah.length} langkah penemuan di atas ya — menemukan sendiri
            jauh lebih bermakna daripada langsung diberi rumus. 😊
          </p>
        )}
        {bukaRumus && (
          <>
            <p className="mt-2 rounded-xl bg-white/10 px-3 py-2 text-sm text-white/95">
              {data.kesimpulan}
            </p>
            <div className="mt-2 rounded-2xl border-2 border-yellow-300/60 bg-indigo-950/80 p-4 text-center">
              <p className="font-mono text-xl font-extrabold text-yellow-300">{data.rumus}</p>
            </div>
            <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {data.simbol.map((s) => (
                <li key={s.sym} className="rounded-lg bg-white/10 px-3 py-1.5 text-sm text-white/95">
                  <span className="font-mono font-bold text-yellow-300">{s.sym}</span> = {s.arti}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {/* Contoh soal */}
      <div className="mt-3 rounded-2xl bg-black/25 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-yellow-200">
          5 · Contoh Soal & Penyelesaian
        </p>
        <p className="mt-1.5 text-sm font-medium text-white">{data.contohSoal.soal}</p>
        <Button variant="ghost" className="mt-2" onClick={() => setBukaContoh(!bukaContoh)}>
          {bukaContoh ? "Sembunyikan langkah" : "✏️ Lihat langkah penyelesaian"}
        </Button>
        {bukaContoh && (
          <ol className="mt-2 space-y-1.5 text-sm text-white/95">
            {data.contohSoal.langkah.map((l, i) => (
              <li key={i} className="rounded-xl bg-indigo-950/60 px-3 py-2">
                Langkah {i + 1}: {l}
              </li>
            ))}
            <li className="rounded-xl bg-emerald-500/25 px-3 py-2 font-bold text-emerald-50">
              ✅ {data.contohSoal.jawab}
            </li>
          </ol>
        )}
      </div>
    </div>
  );
}

export function PerbedaanCard({ data }: { data: Perbedaan }) {
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[26rem] border-collapse text-sm">
          <thead>
            <tr className="bg-white/20">
              <th className="border border-white/20 px-3 py-2 text-left">Aspek</th>
              <th className="border border-white/20 px-3 py-2 text-left text-sky-200">
                Barisan Aritmatika
              </th>
              <th className="border border-white/20 px-3 py-2 text-left text-violet-200">
                Barisan Geometri
              </th>
            </tr>
          </thead>
          <tbody>
            {data.baris.map((b) => (
              <tr key={b.aspek} className="odd:bg-white/5">
                <td className="border border-white/15 px-3 py-2 font-bold text-yellow-200">
                  {b.aspek}
                </td>
                <td className="border border-white/15 px-3 py-2 text-white/95">{b.aritmatika}</td>
                <td className="border border-white/15 px-3 py-2 text-white/95">{b.geometri}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {data.contoh.map((c) => (
          <div key={c.teks} className="rounded-2xl bg-white/10 p-3">
            <p className="font-mono text-lg font-extrabold text-yellow-300">{c.teks}</p>
            <p className="text-sm font-bold text-white">{c.jenis}</p>
            <p className="text-xs text-white/85">{c.alasan}</p>
          </div>
        ))}
      </div>

      <p className="mt-3 rounded-2xl bg-amber-400/25 p-3 text-sm text-amber-50">
        ⚠️ <strong>Penting:</strong> {data.catatan}
      </p>
    </div>
  );
}
