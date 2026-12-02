import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  assignments,
  assignmentRecipients,
  assignmentSubmissions,
  grades,
  classes,
  activityLogs,
} from "@/db/schema";
import { eq, and, desc, inArray } from "drizzle-orm";

export const dynamic = "force-dynamic";

/**
 * Endpoint SISWA.
 * - GET  : daftar tugas yang diterbitkan untuk kelas siswa + status miliknya sendiri.
 * - POST : mengumpulkan tugas.
 * Siswa hanya menerima data pengumpulan miliknya sendiri (difilter berdasarkan nama).
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const className = searchParams.get("class");
  const studentName = searchParams.get("student");

  let classId: string | null = null;
  if (className) {
    const k = await db.select().from(classes).where(eq(classes.name, className)).limit(1);
    classId = k[0]?.id ?? null;
  }

  const terbit = await db
    .select()
    .from(assignments)
    .where(eq(assignments.status, "published"))
    .orderBy(desc(assignments.publishedAt));

  // Jika tugas punya daftar kelas penerima, tampilkan hanya yang sesuai kelas siswa.
  const ids = terbit.map((t) => t.id);
  const penerima = ids.length
    ? await db
        .select()
        .from(assignmentRecipients)
        .where(inArray(assignmentRecipients.assignmentId, ids))
    : [];

  const untukSaya = terbit.filter((t) => {
    const target = penerima.filter((p) => p.assignmentId === t.id);
    if (target.length === 0) return true; // tanpa pembatasan kelas
    return classId ? target.some((p) => p.classId === classId) : false;
  });

  // Hanya pengumpulan MILIK siswa ini.
  const milikSaya = studentName
    ? await db
        .select()
        .from(assignmentSubmissions)
        .where(eq(assignmentSubmissions.studentName, studentName))
    : [];

  const nilaiSaya = milikSaya.length
    ? await db
        .select()
        .from(grades)
        .where(
          inArray(
            grades.submissionId,
            milikSaya.map((m) => m.id),
          ),
        )
    : [];

  return NextResponse.json({
    data: untukSaya,
    pengumpulan: milikSaya,
    nilai: nilaiSaya.filter((n) => n.returned),
  });
}

export async function POST(request: Request) {
  try {
    const b = await request.json();
    const assignmentId = String(b.assignmentId ?? "");
    const studentName = String(b.studentName ?? "").trim();
    if (!assignmentId || !studentName) {
      return NextResponse.json({ error: "Data tidak lengkap." }, { status: 400 });
    }

    const t = await db.select().from(assignments).where(eq(assignments.id, assignmentId)).limit(1);
    const tugas = t[0];
    if (!tugas || tugas.status !== "published") {
      return NextResponse.json({ error: "Tugas tidak tersedia." }, { status: 404 });
    }

    const sebelumnya = await db
      .select()
      .from(assignmentSubmissions)
      .where(
        and(
          eq(assignmentSubmissions.assignmentId, assignmentId),
          eq(assignmentSubmissions.studentName, studentName),
        ),
      );

    if (sebelumnya.length > 0 && !tugas.allowRetake) {
      return NextResponse.json(
        { error: "Tugas ini hanya boleh dikumpulkan satu kali." },
        { status: 409 },
      );
    }

    const isLate = tugas.dueAt ? new Date() > tugas.dueAt : false;

    const [row] = await db
      .insert(assignmentSubmissions)
      .values({
        assignmentId,
        studentName,
        className: b.className ? String(b.className) : null,
        answers: b.answers ?? {},
        autoScore: b.autoScore != null ? Number(b.autoScore) : null,
        maxScore: b.maxScore != null ? Number(b.maxScore) : tugas.maxScore,
        attemptNo: sebelumnya.length + 1,
        status: isLate ? "terlambat" : "dikumpulkan",
        isLate,
        startedAt: b.startedAt ? new Date(b.startedAt) : null,
      })
      .returning();

    await db.insert(activityLogs).values({
      studentName,
      className: b.className ? String(b.className) : null,
      topicSlug: tugas.topicSlug,
      activity: "Mengumpulkan tugas",
      detail: `${tugas.title}${isLate ? " (terlambat)" : ""}`,
    });

    return NextResponse.json({ data: row }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Gagal menyimpan pengumpulan." }, { status: 500 });
  }
}
