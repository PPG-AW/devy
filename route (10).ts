import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  classes,
  classMembers,
  profiles,
  gameSessions,
  assignments,
  assignmentSubmissions,
  grades,
  activityLogs,
} from "@/db/schema";
import { eq, desc, inArray, sql, and, gte } from "drizzle-orm";
import { requireTeacher } from "@/lib/auth";

export const dynamic = "force-dynamic";

/**
 * Seluruh angka pada dashboard guru dihitung langsung dari database,
 * dan dibatasi hanya pada kelas yang dikelola guru tersebut.
 */
export async function GET(request: Request) {
  const guru = await requireTeacher();
  if (!guru) return NextResponse.json({ error: "Tidak berwenang" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const fClass = searchParams.get("classId");
  const fTopic = searchParams.get("topic");
  const days = Number(searchParams.get("days") ?? 0);

  const kelasSaya = await db
    .select({ id: classes.id, name: classes.name })
    .from(classes)
    .where(eq(classes.teacherId, guru.id));
  const classIds = kelasSaya.map((c) => c.id);

  // Siswa di kelas-kelas guru ini.
  const siswa = classIds.length
    ? await db
        .select({
          id: profiles.id,
          fullName: profiles.fullName,
          absen: profiles.absen,
          classId: classMembers.classId,
        })
        .from(classMembers)
        .innerJoin(profiles, eq(classMembers.studentId, profiles.id))
        .where(inArray(classMembers.classId, classIds))
    : [];

  /* ---- Sesi game (dibatasi kelas guru / tanpa kelas) ---- */
  const gFilter = [];
  if (classIds.length > 0) {
    gFilter.push(sql`(${gameSessions.classId} is null or ${inArray(gameSessions.classId, classIds)})`);
  } else {
    gFilter.push(sql`${gameSessions.classId} is null`);
  }
  if (fClass) gFilter.push(eq(gameSessions.classId, fClass));
  if (fTopic) gFilter.push(eq(gameSessions.topicSlug, fTopic));
  if (days > 0) {
    gFilter.push(gte(gameSessions.finishedAt, new Date(Date.now() - days * 86400000)));
  }

  const sesi = await db
    .select()
    .from(gameSessions)
    .where(and(...gFilter))
    .orderBy(desc(gameSessions.finishedAt))
    .limit(500);

  /* ---- Tugas milik guru ---- */
  const tugas = await db
    .select()
    .from(assignments)
    .where(eq(assignments.teacherId, guru.id))
    .orderBy(desc(assignments.createdAt));
  const tugasIds = tugas.map((t) => t.id);

  const kumpul = tugasIds.length
    ? await db
        .select()
        .from(assignmentSubmissions)
        .where(inArray(assignmentSubmissions.assignmentId, tugasIds))
        .orderBy(desc(assignmentSubmissions.submittedAt))
    : [];

  const nilai = kumpul.length
    ? await db
        .select()
        .from(grades)
        .where(
          inArray(
            grades.submissionId,
            kumpul.map((k) => k.id),
          ),
        )
    : [];

  /* ---- Rata-rata (hanya dari data yang ada) ---- */
  const avgGame =
    sesi.length > 0
      ? Math.round(
          (sesi.reduce((s, x) => s + (x.maxScore ? (x.score / x.maxScore) * 100 : 0), 0) /
            sesi.length) *
            10,
        ) / 10
      : null;

  const dinilai = nilai.filter((n) => n.score != null);
  const avgTugas =
    dinilai.length > 0
      ? Math.round(
          (dinilai.reduce((s, n) => s + ((n.score ?? 0) / (n.maxScore || 100)) * 100, 0) /
            dinilai.length) *
            10,
        ) / 10
      : null;

  /* ---- Siswa yang belum mengumpulkan tugas terbit ---- */
  const terbit = tugas.filter((t) => t.status === "published");
  const sudahKumpul = new Set(kumpul.map((k) => `${k.assignmentId}|${k.studentName}`));
  const belumKumpul: { siswa: string; kelas: string; tugas: string; dueAt: string | null }[] = [];
  for (const t of terbit) {
    for (const s of siswa) {
      if (!sudahKumpul.has(`${t.id}|${s.fullName}`)) {
        belumKumpul.push({
          siswa: s.fullName,
          kelas: kelasSaya.find((c) => c.id === s.classId)?.name ?? "-",
          tugas: t.title,
          dueAt: t.dueAt ? t.dueAt.toISOString() : null,
        });
      }
    }
  }

  /* ---- Grafik perkembangan: rata-rata persentase per tanggal ---- */
  const perTanggal = new Map<string, { total: number; n: number }>();
  for (const s of sesi) {
    const d = s.finishedAt.toISOString().slice(0, 10);
    const pct = s.maxScore ? (s.score / s.maxScore) * 100 : 0;
    const cur = perTanggal.get(d) ?? { total: 0, n: 0 };
    perTanggal.set(d, { total: cur.total + pct, n: cur.n + 1 });
  }
  const trend = [...perTanggal.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([tanggal, v]) => ({ tanggal, rata: Math.round((v.total / v.n) * 10) / 10, n: v.n }));

  /* ---- Capaian per topik ---- */
  const perTopik = new Map<string, { total: number; n: number }>();
  for (const s of sesi) {
    const cur = perTopik.get(s.topicSlug) ?? { total: 0, n: 0 };
    const pct = s.maxScore ? (s.score / s.maxScore) * 100 : 0;
    perTopik.set(s.topicSlug, { total: cur.total + pct, n: cur.n + 1 });
  }
  const topik = [...perTopik.entries()].map(([slug, v]) => ({
    slug,
    rata: Math.round((v.total / v.n) * 10) / 10,
    n: v.n,
  }));

  const logs = await db
    .select()
    .from(activityLogs)
    .orderBy(desc(activityLogs.createdAt))
    .limit(15);

  return NextResponse.json({
    guru: { nama: guru.fullName },
    ringkasan: {
      jumlahKelas: kelasSaya.length,
      jumlahSiswa: siswa.length,
      gameDimainkan: sesi.length,
      tugasDibuat: tugas.length,
      tugasTerbit: terbit.length,
      tugasDikumpulkan: kumpul.length,
      belumDinilai: kumpul.length - dinilai.length,
      avgGame,
      avgTugas,
    },
    kelas: kelasSaya,
    siswa,
    sesi: sesi.slice(0, 100),
    tugas,
    kumpul,
    nilai,
    belumKumpul: belumKumpul.slice(0, 50),
    trend,
    topik,
    logs,
  });
}
