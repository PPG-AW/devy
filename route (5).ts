import { NextResponse } from "next/server";
import { db } from "@/db";
import { submissions } from "@/db/schema";
import { desc, eq, and } from "drizzle-orm";
import { requireTeacher } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  // Rekapitulasi seluruh siswa hanya boleh diakses guru.
  const guru = await requireTeacher();
  if (!guru) return NextResponse.json({ error: "Tidak berwenang" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const topicSlug = searchParams.get("topic");
  const kind = searchParams.get("kind");
  const filters = [];
  if (topicSlug) filters.push(eq(submissions.topicSlug, topicSlug));
  if (kind) filters.push(eq(submissions.kind, kind));

  const rows = await db
    .select()
    .from(submissions)
    .where(filters.length ? and(...filters) : undefined)
    .orderBy(desc(submissions.createdAt))
    .limit(Math.min(1000, Number(searchParams.get("limit") ?? 300)));

  return NextResponse.json({ data: rows });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const [row] = await db
      .insert(submissions)
      .values({
        studentName: String(body.studentName ?? "Siswa"),
        topicSlug: String(body.topicSlug ?? "umum"),
        kind: String(body.kind ?? "lkpd"),
        level: body.level ? String(body.level) : null,
        score: typeof body.score === "number" ? body.score : null,
        maxScore: typeof body.maxScore === "number" ? body.maxScore : null,
        payload: body.payload ?? {},
      })
      .returning();
    return NextResponse.json({ data: row }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Gagal menyimpan kiriman" }, { status: 500 });
  }
}
