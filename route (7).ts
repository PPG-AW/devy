import { NextResponse } from "next/server";
import { db } from "@/db";
import { classes, classMembers, profiles } from "@/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { requireTeacher, generateJoinCode } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Daftar kelas milik guru yang sedang login (beserta jumlah siswa). */
export async function GET() {
  const guru = await requireTeacher();
  if (!guru) return NextResponse.json({ error: "Tidak berwenang" }, { status: 401 });

  const rows = await db
    .select({
      id: classes.id,
      name: classes.name,
      description: classes.description,
      joinCode: classes.joinCode,
      archived: classes.archived,
      createdAt: classes.createdAt,
      studentCount: sql<number>`(
        select count(*)::int from ${classMembers} cm where cm.class_id = ${classes.id}
      )`,
    })
    .from(classes)
    .where(eq(classes.teacherId, guru.id))
    .orderBy(classes.createdAt);

  return NextResponse.json({ data: rows });
}

export async function POST(request: Request) {
  const guru = await requireTeacher();
  if (!guru) return NextResponse.json({ error: "Tidak berwenang" }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const action = String(body.action ?? "create");

  /* Tambah siswa ke kelas (guru membuatkan akun siswa). */
  if (action === "add-student") {
    const classId = String(body.classId ?? "");
    const fullName = String(body.fullName ?? "").trim();
    const absen = String(body.absen ?? "").trim();
    if (!classId || !fullName) {
      return NextResponse.json({ error: "Nama siswa wajib diisi." }, { status: 400 });
    }
    // Pastikan kelas memang milik guru ini.
    const kelas = await db
      .select()
      .from(classes)
      .where(and(eq(classes.id, classId), eq(classes.teacherId, guru.id)))
      .limit(1);
    if (kelas.length === 0) {
      return NextResponse.json({ error: "Kelas tidak ditemukan." }, { status: 404 });
    }
    const [siswa] = await db
      .insert(profiles)
      .values({ role: "student", fullName, absen })
      .returning();
    await db.insert(classMembers).values({ classId, studentId: siswa.id });
    return NextResponse.json({ data: siswa }, { status: 201 });
  }

  /* Ubah nama/deskripsi kelas. */
  if (action === "update") {
    const id = String(body.id ?? "");
    await db
      .update(classes)
      .set({
        name: String(body.name ?? "").trim() || "Kelas",
        description: String(body.description ?? ""),
      })
      .where(and(eq(classes.id, id), eq(classes.teacherId, guru.id)));
    return NextResponse.json({ ok: true });
  }

  /* Arsipkan kelas (riwayat hasil belajar TIDAK dihapus). */
  if (action === "archive") {
    const id = String(body.id ?? "");
    await db
      .update(classes)
      .set({ archived: true })
      .where(and(eq(classes.id, id), eq(classes.teacherId, guru.id)));
    return NextResponse.json({ ok: true });
  }

  /* Buat kelas baru. */
  const name = String(body.name ?? "").trim();
  if (!name) return NextResponse.json({ error: "Nama kelas wajib diisi." }, { status: 400 });

  const [kelas] = await db
    .insert(classes)
    .values({
      name,
      description: String(body.description ?? ""),
      joinCode: generateJoinCode(),
      teacherId: guru.id,
    })
    .returning();

  return NextResponse.json({ data: kelas }, { status: 201 });
}
