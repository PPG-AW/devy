import { NextResponse } from "next/server";
import { db } from "@/db";
import { gameSessions, gameAnswers, classes, activityLogs } from "@/db/schema";
import { eq, desc, and, inArray, sql } from "drizzle-orm";
import { requireTeacher } from "@/lib/auth";

export const dynamic = "force-dynamic";

/**
 * Menyimpan hasil permainan siswa.
 * Memakai clientKey sebagai kunci idempotensi: pengiriman ulang dengan
 * kunci sama TIDAK membuat catatan ganda.
 */
export async function POST(request: Request) {
  try {
    const b = await request.json();
    const clientKey = String(b.clientKey ?? "").trim();
    if (!clientKey) {
      return NextResponse.json({ error: "clientKey wajib diisi" }, { status: 400 });
    }

    const sudah = await db
      .select()
      .from(gameSessions)
      .where(eq(gameSessions.clientKey, clientKey))
      .limit(1);
    if (sudah.length > 0) {
      return NextResponse.json({ data: sudah[0], duplicate: true });
    }

    const score = Number(b.score ?? 0);
    const maxScore = Number(b.maxScore ?? 0);
    const correct = b.correctCount != null ? Number(b.correctCount) : null;
    const wrong = b.wrongCount != null ? Number(b.wrongCount) : null;

    // Cocokkan nama kelas dengan kelas yang terdaftar (bila ada).
    let classId: string | null = null;
    const className = b.className ? String(b.className) : null;
    if (className) {
      const k = await db.select().from(classes).where(eq(classes.name, className)).limit(1);
      classId = k[0]?.id ?? null;
    }

    const [row] = await db
      .insert(gameSessions)
      .values({
        clientKey,
        studentName: String(b.studentName ?? "Siswa"),
        className,
        classId,
        gameId: String(b.gameId ?? "petualangan"),
        gameName: String(b.gameName ?? "Petualangan Arena"),
        topicSlug: String(b.topicSlug ?? "umum"),
        score,
        maxScore,
        accuracy: maxScore > 0 ? Math.round((score / maxScore) * 1000) / 10 : null,
        correctCount: correct,
        wrongCount: wrong,
        durationSec: b.durationSec != null ? Number(b.durationSec) : null,
        attemptNo: Number(b.attemptNo ?? 1),
        status: String(b.status ?? "selesai"),
        startedAt: b.startedAt ? new Date(b.startedAt) : null,
      })
      .returning();

    // Simpan detail jawaban HANYA bila game benar-benar mengirimkannya.
    if (Array.isArray(b.answers) && b.answers.length > 0) {
      await db.insert(gameAnswers).values(
        b.answers.map((a: Record<string, unknown>) => ({
          sessionId: row.id,
          questionId: String(a.questionId ?? ""),
          isCorrect: Boolean(a.isCorrect),
          attempts: Number(a.attempts ?? 1),
          hintsUsed: Number(a.hintsUsed ?? 0),
        })),
      );
    }

    await db.insert(activityLogs).values({
      studentName: row.studentName,
      className,
      topicSlug: row.topicSlug,
      activity: "Menyelesaikan games",
      detail: `${row.gameName} — skor ${score}/${maxScore}`,
    });

    return NextResponse.json({ data: row }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Gagal menyimpan hasil game" }, { status: 500 });
  }
}

/** Guru melihat hasil game — hanya dari kelas yang ia kelola, atau yang belum berkelas. */
export async function GET(request: Request) {
  const guru = await requireTeacher();
  if (!guru) return NextResponse.json({ error: "Tidak berwenang" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const topic = searchParams.get("topic");
  const classId = searchParams.get("classId");

  const milik = await db
    .select({ id: classes.id })
    .from(classes)
    .where(eq(classes.teacherId, guru.id));
  const ids = milik.map((c) => c.id);

  const filters = [];
  // Batasi: hanya kelas milik guru ini, atau sesi tanpa kelas (siswa tamu).
  if (ids.length > 0) {
    filters.push(
      sql`(${gameSessions.classId} is null or ${inArray(gameSessions.classId, ids)})`,
    );
  } else {
    filters.push(sql`${gameSessions.classId} is null`);
  }
  if (topic) filters.push(eq(gameSessions.topicSlug, topic));
  if (classId) filters.push(eq(gameSessions.classId, classId));

  const rows = await db
    .select()
    .from(gameSessions)
    .where(and(...filters))
    .orderBy(desc(gameSessions.finishedAt))
    .limit(300);

  return NextResponse.json({ data: rows });
}


