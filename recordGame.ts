"use client";

/**
 * Fungsi bersama untuk mencatat hasil game ke server.
 * Dipakai semua game agar formatnya konsisten.
 * Memakai clientKey sebagai kunci idempotensi supaya pengiriman ulang
 * tidak menghasilkan catatan ganda.
 */
export type HasilGame = {
  clientKey: string;
  studentName: string;
  className?: string | null;
  gameId: string;
  gameName: string;
  topicSlug: string;
  score: number;
  maxScore: number;
  correctCount?: number;
  wrongCount?: number;
  durationSec?: number;
  attemptNo?: number;
  startedAt?: string;
  answers?: { questionId: string; isCorrect: boolean; attempts: number; hintsUsed: number }[];
};

export async function kirimHasilGame(h: HasilGame) {
  const res = await fetch("/api/game-sessions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(h),
  });
  if (!res.ok) throw new Error("gagal");
  return res.json() as Promise<{ duplicate?: boolean }>;
}
