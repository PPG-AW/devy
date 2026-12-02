"use client";

import { useCallback, useMemo, useState } from "react";
import type { KatakSoal } from "@/content/katak";
import { Button } from "./ui";
import { Animal } from "./Animals";

const TOTAL_PIJAKAN = 10;
const POIN_BENAR = 10;

function acak<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function KatakLoncat({
  bank,
  judul,
  topik,
  onSelesai,
  onBenar,
}: {
  bank: KatakSoal[];
  judul: string;
  topik: string;
  onSelesai?: (skor: number, benar: number) => void;
  onBenar?: () => void;
}) {
  const [antrian, setAntrian] = useState<KatakSoal[]>(() => acak(bank));
  const [idx, setIdx] = useState(0);
  const [pijakan, setPijakan] = useState(0); // 0..10
  const [skor, setSkor] = useState(0);
  const [benar, setBenar] = useState(0);
  const [salah, setSalah] = useState(0);
  const [pilih, setPilih] = useState<number | null>(null);
  const [status, setStatus] = useState<"main" | "benar" | "salah" | "selesai">("main");
  /** id soal yang sudah dijawab BENAR — agar tidak diberi poin dua kali. */
  const [sudahBenar, setSudahBenar] = useState<string[]>([]);

  const soal = antrian[idx] ?? null;

  // Pilihan jawaban diacak sekali per soal, stabil selama soal itu tampil.
  const opsi = useMemo(() => {
    if (!soal) return [];
    return acak([soal.jawab, ...soal.salah]);
  }, [soal]);

  const lanjutSoal = useCallback(
    (naik: boolean) => {
      const pijakanBaru = naik ? pijakan + 1 : pijakan;
      if (pijakanBaru >= TOTAL_PIJAKAN) {
        setStatus("selesai");
        onSelesai?.(skor + (naik ? POIN_BENAR : 0), benar + (naik ? 1 : 0));
        return;
      }
      let next = idx + 1;
      let q = antrian;
      // Bank habis → isi ulang dengan soal yang BELUM pernah dijawab benar,
      // supaya permainan tidak macet dan tidak mengulang soal yang sudah benar.
      if (next >= antrian.length) {
        const sisa = bank.filter(
          (b) => !sudahBenar.includes(b.id) && b.id !== soal?.id,
        );
        q = acak(sisa.length > 0 ? sisa : bank);
        setAntrian(q);
        next = 0;
      }
      setIdx(next);
      setPilih(null);
      setStatus("main");
    },
    [antrian, bank, benar, idx, onSelesai, pijakan, skor, soal, sudahBenar],
  );

  const jawab = () => {
    if (pilih === null || !soal || status !== "main") return;
    if (pilih === soal.jawab) {
      // Cegah skor ganda bila soal yang sama entah bagaimana muncul lagi.
      const baru = !sudahBenar.includes(soal.id);
      if (baru) {
        setSkor((s) => s + POIN_BENAR);
        setBenar((b) => b + 1);
        setSudahBenar((s) => [...s, soal.id]);
        onBenar?.();
      }
      setPijakan((p) => p + 1);
      setStatus("benar");
    } else {
      setSalah((s) => s + 1);
      setStatus("salah");
    }
  };

  const ulangi = () => {
    setAntrian(acak(bank));
    setIdx(0);
    setPijakan(0);
    setSkor(0);
    setBenar(0);
    setSalah(0);
    setPilih(null);
    setSudahBenar([]);
    setStatus("main");
  };

  /* ---------- Layar hasil akhir ---------- */
  if (status === "selesai") {
    const persen = Math.round((benar / TOTAL_PIJAKAN) * 100);
    return (
      <div className="rounded-[1.5rem] border-2 border-emerald-300/50 bg-gradient-to-br from-emerald-500/30 to-sky-700/25 p-5 text-center">
        <div className="flex justify-center">
          <Animal id="kelinci" mood="senang" size={110} />
        </div>
        <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
          🏆 Katak Sampai di Puncak!
        </h3>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <div className="rounded-2xl bg-black/25 p-3">
            <div className="text-[10px] uppercase text-sky-200">Skor akhir</div>
            <div className="font-display text-3xl font-extrabold text-yellow-300">{skor}</div>
          </div>
          <div className="rounded-2xl bg-black/25 p-3">
            <div className="text-[10px] uppercase text-sky-200">Jawaban benar</div>
            <div className="font-display text-3xl font-extrabold text-emerald-300">
              {benar}/{TOTAL_PIJAKAN}
            </div>
          </div>
          <div className="rounded-2xl bg-black/25 p-3">
            <div className="text-[10px] uppercase text-sky-200">Percobaan keliru</div>
            <div className="font-display text-3xl font-extrabold text-amber-300">{salah}</div>
          </div>
        </div>
        <p className="mt-3 text-sm text-emerald-50">
          {persen === 100
            ? "Sempurna! Kamu menguasai materi ini dengan sangat baik. 🎉"
            : salah === 0
              ? "Luar biasa, tanpa kesalahan sama sekali!"
              : "Bagus! Setiap percobaan keliru membuatmu belajar hal baru. 💪"}
        </p>
        <Button variant="yellow" className="mt-4" onClick={ulangi}>
          🔄 Main Lagi
        </Button>
      </div>
    );
  }

  if (!soal) return null;

  return (
    <div className="rounded-[1.5rem] border-2 border-emerald-300/50 bg-gradient-to-br from-emerald-600/30 to-teal-800/25 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-xl font-extrabold text-white">🐸 {judul}</h3>
        <div className="flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-full bg-yellow-400/25 px-3 py-1 text-yellow-100">
            ⭐ Skor {skor}
          </span>
          <span className="rounded-full bg-emerald-400/25 px-3 py-1 text-emerald-100">
            🎯 {pijakan}/{TOTAL_PIJAKAN} pijakan
          </span>
        </div>
      </div>
      <p className="mt-1 text-xs text-emerald-50">
        Jawab benar → katak melompat naik. Jawab keliru → katak tetap di tempat dan kamu mendapat
        soal pengganti. Permainan tidak akan berakhir karena salah.
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-[auto_1fr]">
        {/* ---------- Papan lompatan ---------- */}
        <div className="relative mx-auto h-[330px] w-[130px] shrink-0 overflow-hidden rounded-2xl border-2 border-white/15 bg-gradient-to-b from-sky-700/50 to-emerald-900/50">
          <span className="absolute right-2 top-1 text-lg">🏁</span>
          {Array.from({ length: TOTAL_PIJAKAN }).map((_, i) => {
            const level = TOTAL_PIJAKAN - 1 - i; // 9 di atas, 0 di bawah
            const tercapai = pijakan > level;
            return (
              <div
                key={level}
                className="absolute flex items-center gap-1"
                style={{
                  bottom: `${8 + level * 31}px`,
                  left: level % 2 === 0 ? "12px" : "58px",
                }}
              >
                <span className={`text-2xl ${tercapai ? "opacity-100" : "opacity-45"}`}>
                  {tercapai ? "🪷" : "🍃"}
                </span>
                <span className="text-[9px] font-bold text-white/70">{level + 1}</span>
              </div>
            );
          })}
          {/* Katak bergerak halus ke pijakan berikutnya */}
          <div
            className="absolute text-3xl transition-all duration-500 ease-out"
            style={{
              bottom: `${pijakan >= TOTAL_PIJAKAN ? 8 + 9 * 31 + 24 : 20 + pijakan * 31}px`,
              left: pijakan % 2 === 0 ? "14px" : "60px",
            }}
          >
            <span className={status === "benar" ? "anim-hop inline-block" : "inline-block"}>
              🐸
            </span>
          </div>
        </div>

        {/* ---------- Panel soal ---------- */}
        <div className="min-w-0">
          <div className="rounded-2xl bg-black/30 p-4">
            <p className="text-[10px] font-bold uppercase tracking-wide text-emerald-200">
              Pijakan ke-{Math.min(pijakan + 1, TOTAL_PIJAKAN)} · {topik}
            </p>
            <p className="mt-1.5 text-base font-bold text-white">{soal.soal}</p>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {opsi.map((o) => {
                const terpilih = pilih === o;
                const kunci = o === soal.jawab;
                const selesaiJawab = status !== "main";
                return (
                  <button
                    key={o}
                    onClick={() => status === "main" && setPilih(o)}
                    disabled={selesaiJawab}
                    className={`rounded-xl border-2 px-3 py-2.5 text-left text-sm font-bold transition ${
                      selesaiJawab && kunci
                        ? "border-emerald-300 bg-emerald-500/40 text-white"
                        : selesaiJawab && terpilih
                          ? "border-rose-300 bg-rose-500/35 text-white"
                          : terpilih
                            ? "border-yellow-300 bg-yellow-300/25 text-white"
                            : "border-white/15 bg-white/5 text-sky-100 hover:bg-white/15"
                    }`}
                  >
                    {o}
                    {selesaiJawab && kunci && " ✓"}
                  </button>
                );
              })}
            </div>

            {status === "main" && (
              <Button variant="yellow" className="mt-3" onClick={jawab} disabled={pilih === null}>
                🐸 Lompat!
              </Button>
            )}

            {status === "benar" && (
              <div className="mt-3 rounded-xl bg-emerald-500/30 p-3">
                <p className="text-sm font-bold text-emerald-50">
                  ✅ Benar! Katak melompat naik. +{POIN_BENAR} poin
                </p>
                <p className="mt-1 text-xs text-white/90">{soal.bahas}</p>
                <Button variant="yellow" className="mt-2" onClick={() => lanjutSoal(true)}>
                  Lanjut ke pijakan berikutnya →
                </Button>
              </div>
            )}

            {status === "salah" && (
              <div className="mt-3 rounded-xl bg-sky-500/25 p-3">
                <p className="text-sm font-bold text-sky-50">
                  💪 Belum tepat. Katak menunggu di pijakan ini — jangan menyerah!
                </p>
                <p className="mt-1 text-xs text-white/90">
                  Jawaban yang benar: <strong>{soal.jawab}</strong>. {soal.bahas}
                </p>
                <Button variant="yellow" className="mt-2" onClick={() => lanjutSoal(false)}>
                  🔄 Coba soal pengganti
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
