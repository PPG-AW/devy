import type { Question, Topic } from "@/content/types";

/** Kategori internal — HANYA untuk sistem & Mode Guru, tidak ditampilkan ke siswa. */
export type KategoriInternal = "Dasar" | "Cakap" | "Mahir";

export type SoalBernomor = Question & {
  /** Nomor 1–15 yang dilihat siswa. */
  nomor: number;
  /** Metadata internal: 1–5 Dasar, 6–10 Cakap, 11–15 Mahir. */
  kategori: KategoriInternal;
};

/**
 * Menyusun 15 soal bernomor dari bank subbab.
 * Urutan penomoran mengikuti pemetaan internal:
 *   nomor 1–5   → penguatan (Dasar)
 *   nomor 6–10  → mandiri   (Cakap)
 *   nomor 11–15 → tantangan (Mahir)
 */
export function bankBernomor(topic: Topic): SoalBernomor[] {
  const urut = [...topic.tugas.penguatan, ...topic.tugas.mandiri, ...topic.tugas.tantangan];
  return urut.map((q, i) => {
    const nomor = i + 1;
    const kategori: KategoriInternal = nomor <= 5 ? "Dasar" : nomor <= 10 ? "Cakap" : "Mahir";
    return { ...q, nomor, kategori };
  });
}

export const MIN_SOAL = 5;
