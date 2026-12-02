import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  assignments,
  assignmentRecipients,
  assignmentSubmissions,
  grades,
  classes,
} from "@/db/schema";
import { eq, and, inArray, desc } from "drizzle-orm";
import { requireTeacher } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const guru = await requireTeacher();
  if (!guru) return NextResponse.json({ error: "Tidak berwenang" }, { status: 401 });

  const rows = await db
    .select()
    .from(assignments)
    .where(eq(assignments.teacherId, guru.id))
    .orderBy(desc(assignments.createdAt));

  const ids = rows.map((r) => r.id);
  const penerima = ids.length
    ? await db
        .select()
        .from(assignmentRecipients)
        .where(inArray(assignmentRecipients.assignmentId, ids))
    : [];

  return NextResponse.json({ data: rows, penerima });
}

export async function POST(request: Request) {
  const guru = await requireTeacher();
  if (!guru) return NextResponse.json({ error: "Tidak berwenang" }, { status: 401 });

  const b = await request.json().catch(() => ({}));
  const action = String(b.action ?? "create");

  /* ---------- Terbitkan / arsipkan ---------- */
  if (action === "publish" || action === "archive") {
    const id = String(b.id ?? "");
    await db
      .update(assignments)
      .set(
        action === "publish"
          ? { status: "published", publishedAt: new Date() }
          : { status: "archived" }, // riwayat pengumpulan TIDAK dihapus
      )
      .where(and(eq(assignments.id, id), eq(assignments.teacherId, guru.id)));
    return NextResponse.json({ ok: true });
  }

  /* ---------- Memberi nilai & umpan balik ---------- */
  if (action === "grade") {
    const submissionId = String(b.submissionId ?? "");
    const score = b.score != null ? Number(b.score) : null;
    const feedback = String(b.feedback ?? "");
    const maxScore = Number(b.maxScore ?? 100);

    // Pastikan pengumpulan ini milik tugas guru tersebut.
    const sub = await db
      .select({ id: assignmentSubmissions.id, teacher: assignments.teacherId })
      .from(assignmentSubmissions)
      .innerJoin(assignments, eq(assignmentSubmissions.assignmentId, assignments.id))
      .where(eq(assignmentSubmissions.id, submissionId))
      .limit(1);
    if (!sub[0] || sub[0].teacher !== guru.id) {
      return NextResponse.json({ error: "Tidak berwenang" }, { status: 403 });
    }

    const lama = await db.select().from(grades).where(eq(grades.submissionId, submissionId)).limit(1);
    const jejak = {
      pada: new Date().toISOString(),
      oleh: guru.fullName,
      dari: lama[0]?.score ?? null,
      menjadi: score,
    };

    if (lama[0]) {
      const riwayat = Array.isArray(lama[0].history) ? lama[0].history : [];
      await db
        .update(grades)
        .set({
          score,
          maxScore,
          feedback,
          returned: Boolean(b.returned ?? true),
          gradedAt: new Date(),
          history: [...riwayat, jejak],
        })
        .where(eq(grades.submissionId, submissionId));
    } else {
      await db.insert(grades).values({
        submissionId,
        teacherId: guru.id,
        score,
        maxScore,
        feedback,
        returned: Boolean(b.returned ?? true),
        history: [jejak],
      });
    }
    await db
      .update(assignmentSubmissions)
      .set({ status: "dinilai" })
      .where(eq(assignmentSubmissions.id, submissionId));

    return NextResponse.json({ ok: true });
  }

  /* ---------- Buat tugas baru ---------- */
  const title = String(b.title ?? "").trim();
  if (!title) return NextResponse.json({ error: "Judul wajib diisi." }, { status: 400 });

  const [tugas] = await db
    .insert(assignments)
    .values({
      teacherId: guru.id,
      title,
      description: String(b.description ?? ""),
      instructions: String(b.instructions ?? ""),
      objective: String(b.objective ?? ""),
      topicSlug: String(b.topicSlug ?? "barisan"),
      difficulty: String(b.difficulty ?? "mandiri"),
      maxScore: Number(b.maxScore ?? 100),
      allowRetake: Boolean(b.allowRetake ?? true),
      status: b.publish ? "published" : "draft",
      publishedAt: b.publish ? new Date() : null,
      dueAt: b.dueAt ? new Date(b.dueAt) : null,
    })
    .returning();

  // Tetapkan kelas penerima (hanya kelas milik guru ini).
  const classIds: string[] = Array.isArray(b.classIds) ? b.classIds.map(String) : [];
  if (classIds.length > 0) {
    const sah = await db
      .select({ id: classes.id })
      .from(classes)
      .where(and(eq(classes.teacherId, guru.id), inArray(classes.id, classIds)));
    if (sah.length > 0) {
      await db
        .insert(assignmentRecipients)
        .values(sah.map((c) => ({ assignmentId: tugas.id, classId: c.id })));
    }
  }

  return NextResponse.json({ data: tugas }, { status: 201 });
}
