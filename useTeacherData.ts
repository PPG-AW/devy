"use client";

import { useCallback, useEffect, useState } from "react";

export type Overview = {
  guru: { nama: string };
  ringkasan: {
    jumlahKelas: number;
    jumlahSiswa: number;
    gameDimainkan: number;
    tugasDibuat: number;
    tugasTerbit: number;
    tugasDikumpulkan: number;
    belumDinilai: number;
    avgGame: number | null;
    avgTugas: number | null;
  };
  kelas: { id: string; name: string }[];
  siswa: { id: string; fullName: string; absen: string | null; classId: string }[];
  sesi: {
    id: string;
    studentName: string;
    className: string | null;
    gameName: string;
    topicSlug: string;
    score: number;
    maxScore: number;
    accuracy: number | null;
    correctCount: number | null;
    wrongCount: number | null;
    durationSec: number | null;
    attemptNo: number;
    finishedAt: string;
  }[];
  tugas: {
    id: string;
    title: string;
    topicSlug: string;
    difficulty: string;
    status: string;
    maxScore: number;
    dueAt: string | null;
    createdAt: string;
  }[];
  kumpul: {
    id: string;
    assignmentId: string;
    studentName: string;
    className: string | null;
    autoScore: number | null;
    maxScore: number | null;
    attemptNo: number;
    status: string;
    isLate: boolean;
    submittedAt: string;
    answers: Record<string, unknown>;
  }[];
  nilai: {
    submissionId: string;
    score: number | null;
    maxScore: number;
    feedback: string | null;
    returned: boolean;
  }[];
  belumKumpul: { siswa: string; kelas: string; tugas: string; dueAt: string | null }[];
  trend: { tanggal: string; rata: number; n: number }[];
  topik: { slug: string; rata: number; n: number }[];
  logs: {
    id: string;
    studentName: string;
    className: string | null;
    activity: string;
    detail: string | null;
    createdAt: string;
  }[];
};

export function useTeacherData(query = "") {
  const [data, setData] = useState<Overview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const muat = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/teacher/overview${query}`);
      if (!res.ok) throw new Error();
      setData(await res.json());
    } catch {
      setError("Gagal memuat data dari server. Periksa koneksi lalu muat ulang.");
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    muat();
  }, [muat]);

  return { data, loading, error, muat };
}

export const tgl = (iso: string) =>
  new Date(iso).toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export const tglPendek = (iso: string) =>
  new Date(iso).toLocaleDateString("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "2-digit",
    month: "short",
  });
