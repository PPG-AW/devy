"use client";

import { useState } from "react";
import type { Topic } from "@/content/types";
import { Button } from "./ui";

type Pbl = NonNullable<Topic["pbl"]>;

export default function PblFlow({
  pbl,
  slug,
  onProgress,
}: {
  pbl: Pbl;
  slug: string;
  onProgress?: (pct: number) => void;
}) {
  const [tahap, setTahap] = useState(1);
  const [catatan, setCatatan] = useState<Record<string, string>>({});
  const [bukaTurun, setBukaTurun] = useState(false);
  const [bukaRumus, setBukaRumus] = useState(false);
  const s = pbl.sintaks.find((x) => x.no === tahap)!;

  const simpan = (k: string, v: string) =>
    setCatatan((c) => ({ ...c, [`${slug}-${k}`]: v }));
  const nilai = (k: string) => catatan[`${slug}-${k}`] ?? "";

  const Area = ({ k, ph, rows = 3 }: { k: string; ph: string; rows?: number }) => (
    <textarea
      rows={rows}
      value={nilai(k)}
      onChange={(e) => simpan(k, e.target.value)}
      placeholder={ph}
      className="mt-2 w-full rounded-xl border-2 border-white/15 bg-indigo-950/60 px-3 py-2 text-sm placeholder:text-sky-300/40 focus:border-yellow-300 focus:outline-none"
    />
  );

  return (
    <div>
      {/* Navigasi sintaks */}
      <div className="mb-4 flex flex-wrap gap-2">
        {pbl.sintaks.map((x) => (
          <button
            key={x.no}
            onClick={() => {
              setTahap(x.no);
              onProgress?.(40 + x.no * 4);
            }}
            className={`rounded-2xl border-2 px-3 py-2 text-xs font-bold transition hover:scale-105 ${
              tahap === x.no
                ? "border-yellow-300 bg-yellow-300 text-indigo-950"
                : "border-white/20 bg-white/10 text-sky-50"
            }`}
          >
            {x.icon} {x.no}. {x.nama.split(" ")[0]}
          </button>
        ))}
      </div>

      <div className={`rounded-[1.5rem] border-2 bg-gradient-to-br p-5 ${s.warna}`}>
        <p className="text-xs font-bold uppercase tracking-wide text-white/75">
          Sintaks PBL ke-{s.no}
        </p>
        <h3 className="font-display text-2xl font-extrabold text-white">
          {s.icon} {s.nama}
        </h3>
        <p className="mt-1 text-sm italic text-yellow-100">🎯 {s.tujuan}</p>

        {/* ---------- Sintaks 1: Orientasi ---------- */}
        {s.no === 1 && (
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl bg-black/30 p-4">
              <h4 className="font-bold text-yellow-200">📌 {pbl.masalah.judul}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-white/95">{pbl.masalah.cerita}</p>
              <div className="mt-3 rounded-xl bg-indigo-950/70 p-3 font-mono text-[11px] leading-relaxed text-cyan-200 sm:text-xs">
                {pbl.masalah.gambarKet.map((g) => (
                  <div key={g}>{g}</div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-sm font-bold text-yellow-200">
                ✍️ Sebelum menghitung, tuliskan dugaan awalmu:
              </p>
              <Area k="tebakan" ph="Menurut saya totalnya sekitar … karena …" rows={2} />
              <p className="mt-1 text-xs text-white/70">
                Dugaan ini akan kita cocokkan lagi pada sintaks ke-5 nanti.
              </p>
            </div>
          </div>
        )}

        {/* ---------- Sintaks 2: Mengorganisasikan ---------- */}
        {s.no === 2 && (
          <div className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-emerald-500/25 p-3">
                <p className="text-xs font-bold text-emerald-100">✅ DIKETAHUI</p>
                <ul className="mt-1 space-y-1 text-sm text-white/95">
                  {pbl.masalah.diketahui.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-amber-500/25 p-3">
                <p className="text-xs font-bold text-amber-100">❓ DITANYA</p>
                <p className="mt-1 text-sm text-white/95">{pbl.masalah.ditanya}</p>
              </div>
              <div className="rounded-2xl bg-sky-500/25 p-3">
                <p className="text-xs font-bold text-sky-100">🔎 PERLU DICARI</p>
                <ul className="mt-1 space-y-1 text-sm text-white/95">
                  {pbl.masalah.perluDicari.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-sm font-bold text-yellow-200">
                👥 Rencana kelompok (tulis juga di LKPD cetak):
              </p>
              <Area
                k="rencana"
                ph="Pembagian peran: pencatat …, penghitung …, penyaji …. Langkah yang akan kami coba: …"
              />
              <p className="mt-1 text-xs text-white/75">
                💡 Buka menu <strong>📝 LKPD</strong> — soal akan otomatis menyesuaikan level
                kelompokmu (TaRL Level 1/2/3).
              </p>
            </div>
          </div>
        )}

        {/* ---------- Sintaks 3: Penyelidikan ---------- */}
        {s.no === 3 && (
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl bg-black/30 p-4">
              <h4 className="font-bold text-yellow-200">🔬 {pbl.penyelidikan.judul}</h4>
              <p className="mt-1 text-sm text-white/95">{pbl.penyelidikan.instruksi}</p>

              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[20rem] border-collapse text-sm">
                  <thead>
                    <tr className="bg-white/20">
                      {pbl.penyelidikan.tabel.kolom.map((k) => (
                        <th key={k} className="border border-white/20 px-3 py-2 text-left">
                          {k}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {pbl.penyelidikan.tabel.baris.map((b, i) => (
                      <tr key={i} className="odd:bg-white/5">
                        {b.map((c, j) => (
                          <td
                            key={j}
                            className={`border border-white/15 px-3 py-1.5 ${
                              j === 2 ? "font-mono font-bold text-cyan-200" : ""
                            }`}
                          >
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-3 text-xs font-bold text-yellow-200">🔍 Apa yang kamu temukan?</p>
              <Area k="temuan" ph="Temuan kelompok kami: …" rows={2} />

              <Button variant="ghost" className="mt-2" onClick={() => setBukaTurun(!bukaTurun)}>
                {bukaTurun ? "Tutup pembahasan temuan" : "👀 Bandingkan dengan temuan umum"}
              </Button>
              {bukaTurun && (
                <ul className="mt-2 space-y-1 rounded-xl bg-emerald-500/20 p-3 text-sm text-emerald-50">
                  {pbl.penyelidikan.temuan.map((t) => (
                    <li key={t}>✔️ {t}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-sm font-bold text-yellow-200">
                🧮 Sekarang susun rumusnya sendiri dulu:
              </p>
              <Area k="dugaanrumus" ph="Dugaan rumus kami: Sn = …" rows={2} />
              <Button
                variant="yellow"
                className="mt-2"
                onClick={() => setBukaRumus(!bukaRumus)}
                disabled={!nilai("dugaanrumus").trim() && !bukaRumus}
              >
                {bukaRumus ? "Tutup penurunan rumus" : "🧩 Cocokkan penurunan rumus"}
              </Button>
              {!nilai("dugaanrumus").trim() && !bukaRumus && (
                <p className="mt-1 text-xs text-white/70">
                  Tuliskan dugaanmu dulu ya — menemukan sendiri lebih bermakna daripada langsung
                  diberi rumus.
                </p>
              )}
              {bukaRumus && (
                <>
                  <ol className="mt-2 space-y-1.5 text-sm text-white/95">
                    {pbl.penyelidikan.penurunan.map((p, i) => (
                      <li key={i} className="rounded-xl bg-indigo-950/60 px-3 py-2 font-mono text-xs sm:text-sm">
                        {i + 1}. {p}
                      </li>
                    ))}
                  </ol>
                  <div className="mt-2 rounded-2xl border-2 border-yellow-300/60 bg-indigo-950/80 p-3 text-center">
                    <p className="text-xs font-bold text-yellow-200">RUMUS HASIL PENYELIDIKAN</p>
                    <p className="mt-1 font-mono text-base font-extrabold text-yellow-300 sm:text-lg">
                      {pbl.penyelidikan.rumusAkhir}
                    </p>
                  </div>
                  {pbl.penyelidikan.kasusKhusus && (
                    <p className="mt-2 rounded-xl bg-amber-400/25 p-3 text-sm text-amber-50">
                      {pbl.penyelidikan.kasusKhusus}
                    </p>
                  )}
                </>
              )}
              <p className="mt-2 text-xs text-white/75">
                🗺️ Lanjutkan penyelidikan lewat misi <strong>MathTrails</strong> di menu Games.
              </p>
            </div>
          </div>
        )}

        {/* ---------- Sintaks 4: Presentasi ---------- */}
        {s.no === 4 && (
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl bg-black/30 p-4">
              <h4 className="font-bold text-yellow-200">🗣️ Panduan Menyajikan Hasil</h4>
              <ol className="mt-2 space-y-1.5 text-sm text-white/95">
                {pbl.presentasi.map((p, i) => (
                  <li key={i} className="rounded-xl bg-blue-950/50 px-3 py-2">
                    {i + 1}. {p}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-sm font-bold text-yellow-200">
                📝 Catatan tanggapan dari kelompok lain:
              </p>
              <Area k="tanggapan" ph="Kelompok lain bertanya/menyarankan: …" />
              <p className="mt-2 text-sm font-bold text-yellow-200">
                🔄 Adakah strategi berbeda yang hasilnya tetap sama?
              </p>
              <Area k="strategilain" ph="Strategi berbeda yang kami temukan: …" rows={2} />
            </div>
          </div>
        )}

        {/* ---------- Sintaks 5: Evaluasi ---------- */}
        {s.no === 5 && (
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl bg-black/30 p-4">
              <h4 className="font-bold text-yellow-200">🧩 Periksa & Evaluasi Pemecahan Masalah</h4>
              <ol className="mt-2 space-y-1.5 text-sm text-white/95">
                {pbl.evaluasi.map((e, i) => (
                  <li key={i} className="rounded-xl bg-blue-950/50 px-3 py-2">
                    {i + 1}. {e}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-sm font-bold text-yellow-200">
                🔁 Bandingkan dengan dugaan awalmu di sintaks ke-1:
              </p>
              {nilai("tebakan") && (
                <p className="mt-1 rounded-xl bg-indigo-950/60 px-3 py-2 text-sm italic text-cyan-200">
                  Dugaan awalmu: &quot;{nilai("tebakan")}&quot;
                </p>
              )}
              <Area
                k="evaluasidiri"
                ph="Dugaan awal saya ternyata …, karena …"
                rows={2}
              />
              <p className="mt-2 text-xs text-white/75">
                ➡️ Lanjutkan ke <strong>🏠 Tugas Rumah</strong>, <strong>🎫 Exit Ticket</strong>,
                dan <strong>💭 Refleksi</strong> untuk mengecek pemahaman individumu.
              </p>
            </div>
          </div>
        )}

        {/* Peran guru–siswa & pemantik */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/10 p-3">
            <p className="text-xs font-bold text-yellow-200">👩‍🏫 Aktivitas Guru</p>
            <ul className="mt-1 space-y-1 text-xs text-white/90">
              {s.guru.map((g) => (
                <li key={g}>• {g}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white/10 p-3">
            <p className="text-xs font-bold text-yellow-200">🧒 Aktivitas Siswa</p>
            <ul className="mt-1 space-y-1 text-xs text-white/90">
              {s.siswa.map((g) => (
                <li key={g}>• {g}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-3 rounded-2xl bg-violet-500/25 p-3">
          <p className="text-xs font-bold text-violet-100">💬 Pertanyaan Pemantik</p>
          <ul className="mt-1 space-y-1 text-sm text-white/95">
            {s.pemantik.map((p) => (
              <li key={p}>❓ {p}</li>
            ))}
          </ul>
        </div>

        <p className="mt-3 rounded-xl bg-black/25 px-3 py-2 text-xs text-white/80">
          🖥️ <strong>Di website ini:</strong> {s.diWebsite}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {tahap > 1 && (
            <Button variant="ghost" onClick={() => setTahap(tahap - 1)}>
              ← Sintaks {tahap - 1}
            </Button>
          )}
          {tahap < 5 && (
            <Button
              variant="yellow"
              onClick={() => {
                setTahap(tahap + 1);
                onProgress?.(40 + (tahap + 1) * 4);
              }}
            >
              Lanjut ke Sintaks {tahap + 1} →
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
