"use client";

import { useState } from "react";
import type { Question } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { Button, Pill } from "./ui";
import FeedbackCard from "./FeedbackCard";

/**
 * Menyamakan bentuk jawaban yang secara matematis setara,
 * misalnya "7,5" = "7.5" = "7.50", "Rp 25.000" = "25000".
 */
function normalize(v: string) {
  const s = v
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/^rp\s*/, "")
    .replace(/\s*(kursi|orang|porsi|kain|motif|buah|titik|lampion|kotak|paket|kios|ubin|penari|kaos|bungkus|lembar|kg|baris|rumah)\b/g, "")
    .trim();

  // Bentuk angka: samakan pemisah desimal dan buang pemisah ribuan.
  // Aturan: koma selalu desimal; titik dianggap pemisah ribuan HANYA bila
  // diikuti tepat 3 angka (mis. 1.000), selain itu titik adalah desimal.
  let angka = s.replace(/\s/g, "");
  if (angka.includes(",")) {
    angka = angka.replace(/\./g, "").replace(",", ".");
  } else {
    angka = angka.replace(/\.(?=\d{3}(\D|$))/g, "");
  }
  const n = Number(angka);
  if (!Number.isNaN(n) && angka !== "") return String(n);

  // Pecahan sederhana seperti "1/2" dianggap setara dengan "0.5".
  const f = s.match(/^(-?\d+)\s*\/\s*(\d+)$/);
  if (f) return String(Number(f[1]) / Number(f[2]));

  return s;
}

const levelLabel: Record<string, { text: string; tone: string }> = {
  penguatan: { text: "🌱 Penguatan Konsep", tone: "green" },
  mandiri: { text: "🚀 Pengembangan Pemahaman", tone: "sky" },
  tantangan: { text: "🏆 Tantangan Lanjutan", tone: "yellow" },
};

export default function QuestionCard({
  q,
  topicSlug,
  postId,
  points = 10,
  index,
  onCorrect,
  hideLevel = false,
}: {
  q: Question;
  topicSlug: string;
  postId?: string;
  points?: number;
  index?: number;
  onCorrect?: () => void;
  /** Sembunyikan label tingkat kesulitan (dipakai pada LKPD siswa). */
  hideLevel?: boolean;
}) {
  const { solveQuestion, state } = useProgress();
  const already = (state.topics[topicSlug]?.solved ?? []).includes(q.id);
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "wrong" | "correct">(already ? "correct" : "idle");
  const [attempts, setAttempts] = useState(0);
  const [hintLevel, setHintLevel] = useState(0);
  const [pesanIdx, setPesanIdx] = useState(0);
  const [bahas, setBahas] = useState(false);

  const check = () => {
    if (!value.trim()) return;
    if (normalize(value) === normalize(q.answer)) {
      setStatus("correct");
      if (!already) {
        solveQuestion(topicSlug, q.id, points, postId);
        onCorrect?.();
      }
    } else {
      const n = attempts + 1;
      setStatus("wrong");
      setAttempts(n);
      setPesanIdx(n - 1);
      // Petunjuk dibuka bertahap: percobaan ke-2 dan seterusnya.
      if (n >= 2) setHintLevel(Math.min(q.hints.length, n - 1));
    }
  };

  const cobaLagi = () => {
    setStatus("idle");
    if (!q.choices) setValue("");
  };

  const lvl = levelLabel[q.level];

  return (
    <div
      className={`rounded-2xl border-2 p-4 transition ${
        status === "correct"
          ? "border-emerald-400/50 bg-emerald-400/10"
          : status === "wrong"
            ? "border-sky-400/40 bg-sky-400/10"
            : "border-white/10 bg-white/5"
      }`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-sky-200">
          {typeof index === "number" ? `Soal ${index + 1}` : "Soal"}
        </span>
        {!hideLevel && <Pill tone={lvl.tone}>{lvl.text}</Pill>}
      </div>

      {q.story && (
        <p className="mb-2 rounded-xl bg-blue-950/40 p-3 text-sm italic text-sky-100/90">
          {q.story}
        </p>
      )}
      <p className="mb-3 font-medium text-white">{q.prompt}</p>

      {q.choices ? (
        <div className="grid gap-2 sm:grid-cols-2">
          {q.choices.map((c) => (
            <button
              key={c}
              onClick={() => {
                if (status !== "correct") {
                  setValue(c);
                  if (status === "wrong") setStatus("idle");
                }
              }}
              disabled={status === "correct"}
              className={`rounded-xl border-2 px-3 py-2 text-left text-sm transition ${
                value === c
                  ? "border-yellow-300 bg-yellow-300/20 text-white"
                  : "border-white/15 bg-white/5 text-sky-100 hover:bg-white/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      ) : (
        <input
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (status === "wrong") setStatus("idle");
          }}
          onKeyDown={(e) => e.key === "Enter" && check()}
          disabled={status === "correct"}
          placeholder="Tulis jawabanmu…"
          className="w-full rounded-xl border-2 border-white/15 bg-indigo-950/60 px-3 py-2 text-white placeholder:text-sky-300/40 focus:border-yellow-300 focus:outline-none"
        />
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <Button onClick={check} disabled={status === "correct" || !value.trim()} variant="yellow">
          Periksa Jawaban
        </Button>
        {status !== "correct" && hintLevel < q.hints.length && (
          <Button
            variant="ghost"
            onClick={() => setHintLevel((h) => Math.min(q.hints.length, h + 1))}
          >
            💡 Minta Petunjuk ({hintLevel}/{q.hints.length})
          </Button>
        )}
      </div>

      {/* ====== Umpan balik karakter hewan ====== */}
      {status === "correct" && (
        <FeedbackCard
          benar
          seed={q.id}
          pesanIndex={attempts}
          penjelasan={q.explain}
          xp={already ? 0 : points}
          attempts={attempts}
        />
      )}

      {status === "wrong" && (
        <FeedbackCard benar={false} seed={q.id} pesanIndex={pesanIdx} attempts={attempts}>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button variant="yellow" onClick={cobaLagi}>
              🔄 Coba Lagi
            </Button>
            {hintLevel < q.hints.length && (
              <Button
                variant="ghost"
                onClick={() => setHintLevel((h) => Math.min(q.hints.length, h + 1))}
              >
                💡 Beri aku petunjuk
              </Button>
            )}
            {/* Pembahasan langkah demi langkah hanya setelah 3 kali mencoba. */}
            {attempts >= 3 && hintLevel >= q.hints.length && !bahas && (
              <Button variant="ghost" onClick={() => setBahas(true)}>
                📖 Lihat pembahasan
              </Button>
            )}
          </div>
        </FeedbackCard>
      )}

      {hintLevel > 0 && status !== "correct" && (
        <ul className="mt-3 space-y-1 rounded-xl bg-violet-500/20 p-3 text-sm text-violet-50">
          {q.hints.slice(0, hintLevel).map((h, i) => (
            <li key={i}>
              💡 Petunjuk {i + 1}: {h}
            </li>
          ))}
        </ul>
      )}

      {bahas && status !== "correct" && (
        <div className="mt-2 rounded-xl bg-amber-400/20 p-3 text-sm text-amber-50">
          <strong>📖 Pembahasan:</strong> {q.explain}
          <p className="mt-1 text-xs text-amber-100/90">
            Sekarang coba tuliskan jawabannya sendiri ya, supaya kamu benar-benar paham.
          </p>
        </div>
      )}
    </div>
  );
}
