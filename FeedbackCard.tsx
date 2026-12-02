"use client";

import {
  Animal,
  Confetti,
  Sparkles,
  pickAnimal,
  PESAN_BENAR,
  PESAN_SALAH,
  type AnimalId,
} from "./Animals";

export default function FeedbackCard({
  benar,
  seed,
  pesanIndex,
  penjelasan,
  xp,
  attempts = 0,
  children,
}: {
  benar: boolean;
  seed: string;
  pesanIndex: number;
  /** Penjelasan konsep (hanya ditampilkan saat jawaban benar). */
  penjelasan?: string;
  xp?: number;
  attempts?: number;
  /** Area tambahan: tombol Coba Lagi, petunjuk, dsb. */
  children?: React.ReactNode;
}) {
  // Saat salah, pakai hewan berbeda agar terasa ada "teman lain" yang menyemangati.
  const animal: AnimalId = pickAnimal(benar ? seed : seed + "-x");
  const pesan = benar
    ? PESAN_BENAR[pesanIndex % PESAN_BENAR.length]
    : PESAN_SALAH[pesanIndex % PESAN_SALAH.length];

  return (
    <div
      role="status"
      aria-live="polite"
      className={`anim-feedback relative mt-3 overflow-hidden rounded-[1.5rem] border-2 p-4 shadow-lg ${
        benar
          ? "border-emerald-300/60 bg-gradient-to-br from-emerald-500/30 via-sky-600/25 to-blue-700/25"
          : "border-sky-300/50 bg-gradient-to-br from-sky-600/30 via-indigo-700/25 to-violet-700/25"
      }`}
    >
      {benar && <Confetti />}

      <div className="relative flex flex-wrap items-center gap-4 sm:flex-nowrap">
        <div className="relative shrink-0">
          {benar && <Sparkles />}
          <Animal id={animal} mood={benar ? "senang" : "sedih"} size={100} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-display text-lg font-extrabold leading-tight text-white sm:text-xl">
            {benar ? "🎉 " : "💪 "}
            {pesan}
          </p>

          {benar ? (
            <>
              {penjelasan && (
                <p className="mt-1.5 rounded-xl bg-black/25 px-3 py-2 text-sm text-white/95">
                  <span className="font-bold text-yellow-200">Mengapa benar: </span>
                  {penjelasan}
                </p>
              )}
              {typeof xp === "number" && xp > 0 && (
                <p className="mt-2 inline-block rounded-full bg-yellow-300 px-3 py-1 text-xs font-extrabold text-indigo-950">
                  ⭐ +{xp} XP
                </p>
              )}
              {attempts > 0 && (
                <p className="mt-2 text-xs text-emerald-100">
                  👏 Hebat! Kamu berhasil setelah mencoba {attempts + 1} kali — usaha dan
                  ketekunanmu membuahkan hasil.
                </p>
              )}
            </>
          ) : (
            <p className="mt-1.5 text-sm text-sky-50">
              {attempts <= 1
                ? "Tenang, kesalahan itu bagian dari belajar. Periksa kembali langkahmu, lalu coba lagi ya!"
                : "Ayo buka petunjuk di bawah untuk membantumu menemukan letak kesalahannya. Kamu sudah di jalur yang benar!"}
            </p>
          )}

          {children}
        </div>
      </div>
    </div>
  );
}
