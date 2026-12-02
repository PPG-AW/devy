"use client";

import { useState } from "react";
import type { JenisPola } from "@/content/types";
import { Button } from "./ui";

/** Hitung nilai suku ke-n untuk tiap jenis pola (dipakai kalkulator interaktif). */
function hitung(id: string, n: number): number {
  switch (id) {
    case "genap":
      return 2 * n;
    case "ganjil":
      return 2 * n - 1;
    case "persegi":
      return n * n;
    case "segitiga":
      return (n * (n + 1)) / 2;
    case "fibonacci": {
      let a = 1;
      let b = 1;
      if (n <= 2) return 1;
      for (let i = 3; i <= n; i++) {
        const c = a + b;
        a = b;
        b = c;
      }
      return b;
    }
    default:
      return 0;
  }
}

function langkah(id: string, n: number): string {
  switch (id) {
    case "genap":
      return `U${n} = 2 × ${n} = ${2 * n}`;
    case "ganjil":
      return `U${n} = 2 × ${n} − 1 = ${2 * n} − 1 = ${2 * n - 1}`;
    case "persegi":
      return `U${n} = ${n}² = ${n} × ${n} = ${n * n}`;
    case "segitiga":
      return `U${n} = ${n} × ${n + 1} ÷ 2 = ${n * (n + 1)} ÷ 2 = ${(n * (n + 1)) / 2}`;
    case "fibonacci":
      return n <= 2
        ? `F${n} = 1 (ditetapkan sebagai suku awal)`
        : `F${n} = F${n - 1} + F${n - 2} = ${hitung(id, n - 1)} + ${hitung(id, n - 2)} = ${hitung(id, n)}`;
    default:
      return "";
  }
}

export default function JenisPolaExplorer({
  pola,
  onExplore,
}: {
  pola: JenisPola[];
  onExplore?: () => void;
}) {
  const [aktif, setAktif] = useState(0);
  const [bukaRumus, setBukaRumus] = useState<Record<string, boolean>>({});
  const [bukaContoh, setBukaContoh] = useState<Record<string, boolean>>({});
  const [nCoba, setNCoba] = useState(6);

  const p = pola[aktif];

  return (
    <div>
      {/* Tab jenis pola */}
      <div className="mb-4 flex flex-wrap gap-2">
        {pola.map((x, i) => (
          <button
            key={x.id}
            onClick={() => {
              setAktif(i);
              setNCoba(6);
              onExplore?.();
            }}
            className={`rounded-2xl border-2 px-3.5 py-2 text-xs font-bold transition hover:scale-105 sm:text-sm ${
              aktif === i
                ? "border-yellow-300 bg-yellow-300 text-indigo-950"
                : "border-white/20 bg-white/10 text-sky-50"
            }`}
          >
            {x.emoji} {x.nama.replace("Pola Bilangan ", "")}
          </button>
        ))}
      </div>

      <div className={`rounded-[1.5rem] border-2 bg-gradient-to-br p-5 ${p.warna}`}>
        <h3 className="font-display text-2xl font-extrabold text-white">
          {p.emoji} {p.nama}
        </h3>

        {/* 1. Pengenalan pola */}
        <div className="mt-3 rounded-2xl bg-black/25 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-yellow-200">
            1 · Pengenalan Pola
          </p>
          <p className="mt-1.5 text-sm text-white/95">{p.pengertian}</p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-yellow-200">Suku awal:</span>
            {p.sukuAwal.map((s, i) => (
              <span
                key={i}
                className="rounded-xl bg-white/20 px-3 py-1.5 font-mono text-sm font-bold text-white"
              >
                {s}
              </span>
            ))}
            <span className="text-sm text-white/70">…</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-3">
            {p.ilustrasi.map((ill, i) => (
              <div key={i} className="rounded-xl bg-indigo-950/60 p-3 text-center">
                <pre className="font-mono text-[11px] leading-tight text-cyan-200 sm:text-xs">
                  {ill}
                </pre>
                <div className="mt-1 text-[10px] text-white/60">
                  {p.id === "fibonacci" ? "" : `n = ${i + 1}`}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs italic text-white/80">{p.ilustrasiKet}</p>
        </div>

        {/* 2. Menemukan rumus */}
        <div className="mt-3 rounded-2xl bg-black/25 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-yellow-200">
            2 · Menemukan Rumus Suku ke-n
          </p>

          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[20rem] border-collapse text-sm">
              <thead>
                <tr className="bg-white/20">
                  <th className="border border-white/20 px-3 py-2 text-left">Nomor suku (n)</th>
                  <th className="border border-white/20 px-3 py-2 text-left">Nilai suku (Un)</th>
                  <th className="border border-white/20 px-3 py-2 text-left">Hubungan n dengan Un</th>
                </tr>
              </thead>
              <tbody>
                {p.tabel.map((row, i) => (
                  <tr
                    key={i}
                    className={row.n === "n" ? "bg-yellow-300/25 font-bold" : "odd:bg-white/5"}
                  >
                    <td className="border border-white/15 px-3 py-1.5 font-mono">{row.n}</td>
                    <td className="border border-white/15 px-3 py-1.5 font-mono">{row.un}</td>
                    <td className="border border-white/15 px-3 py-1.5 font-mono text-cyan-200">
                      {row.hubungan}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs font-bold text-yellow-200">🔍 Ayo amati tabelnya:</p>
          <ul className="mt-1 space-y-1 text-sm text-white/95">
            {p.pengamatan.map((o) => (
              <li key={o}>• {o}</li>
            ))}
          </ul>

          <Button
            variant="ghost"
            className="mt-3"
            onClick={() => setBukaRumus((b) => ({ ...b, [p.id]: !b[p.id] }))}
          >
            {bukaRumus[p.id] ? "Sembunyikan penyusunan rumus" : "🧩 Lihat cara menyusun rumusnya"}
          </Button>

          {bukaRumus[p.id] && (
            <>
              <ol className="mt-3 space-y-1.5 text-sm text-white/95">
                {p.penyusunan.map((s, i) => (
                  <li key={i} className="rounded-xl bg-blue-950/50 px-3 py-2">
                    Langkah {i + 1}: {s}
                  </li>
                ))}
              </ol>
              <div className="mt-3 rounded-2xl border-2 border-yellow-300/60 bg-indigo-950/80 p-4 text-center">
                <p className="text-xs font-bold text-yellow-200">RUMUS YANG DIPEROLEH</p>
                <p className="mt-1 font-mono text-lg font-extrabold text-yellow-300 sm:text-xl">
                  {p.rumus}
                </p>
                <p className="mt-1.5 text-xs text-white/80">{p.rumusKet}</p>
              </div>
            </>
          )}
        </div>

        {/* Contoh penggunaan */}
        <div className="mt-3 rounded-2xl bg-black/25 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-yellow-200">
            3 · Contoh Penggunaan Rumus
          </p>
          <p className="mt-1.5 text-sm font-medium text-white">{p.contoh.soal}</p>
          <Button
            variant="ghost"
            className="mt-2"
            onClick={() => setBukaContoh((b) => ({ ...b, [p.id]: !b[p.id] }))}
          >
            {bukaContoh[p.id] ? "Sembunyikan langkah" : "✏️ Lihat langkah penyelesaian"}
          </Button>
          {bukaContoh[p.id] && (
            <ol className="mt-2 space-y-1.5 text-sm text-white/95">
              {p.contoh.langkah.map((s, i) => (
                <li key={i} className="rounded-xl bg-blue-950/50 px-3 py-2">
                  Langkah {i + 1}: {s}
                </li>
              ))}
              <li className="rounded-xl bg-emerald-500/25 px-3 py-2 font-bold text-emerald-50">
                ✅ {p.contoh.jawab}
              </li>
            </ol>
          )}
        </div>

        {/* Kalkulator uji rumus */}
        <div className="mt-3 rounded-2xl border-2 border-cyan-300/40 bg-cyan-500/15 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-cyan-100">
            4 · Uji Rumusnya Sendiri 🧪
          </p>
          <p className="mt-1 text-sm text-white/90">
            Geser nilai n untuk melihat hasil perhitungan beserta langkahnya.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <input
              type="range"
              min={1}
              max={20}
              value={nCoba}
              onChange={(e) => setNCoba(Number(e.target.value))}
              className="h-2 flex-1 accent-yellow-400"
            />
            <span className="rounded-xl bg-yellow-300 px-3 py-1.5 font-mono text-sm font-extrabold text-indigo-950">
              n = {nCoba}
            </span>
          </div>
          <div className="mt-3 rounded-xl bg-indigo-950/70 p-3 text-center">
            <p className="font-mono text-sm text-cyan-200">{langkah(p.id, nCoba)}</p>
            <p className="mt-1 font-display text-3xl font-extrabold text-yellow-300">
              {hitung(p.id, nCoba)}
            </p>
          </div>
          {p.id === "fibonacci" && (
            <p className="mt-2 text-xs text-cyan-100/90">
              ℹ️ Perhatikan: untuk mencari F{nCoba}, kita tetap membutuhkan suku-suku sebelumnya —
              inilah ciri aturan rekursif.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
