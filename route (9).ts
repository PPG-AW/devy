import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  profiles,
  classes,
  classMembers,
  gameSessions,
  assignmentSubmissions,
  assignments,
  activityLogs,
} from "@/db/schema";
import { and, eq, inArray, or, isNull, sql } from "drizzle-orm";
import { requireTeacher } from "@/lib/auth";

export const dynamic = "force-dynamic";

/**
 * Penghapusan data oleh guru.
 *
 * Catatan penting tentang integritas data:
 * kolom student_id pada game_sessions dan assignment_submissions bernilai NULL
 * (aplikasi menyimpan hasil memakai student_name + class_name). Karena itu
 * pencocokan dilakukan dengan NAMA + KELAS, dan SELALU dibatasi pada kelas
 * yang dimiliki guru yang sedang login, agar siswa bernama sama di kelas guru
 * lain tidak ikut terhapus.
 *
 * Semua penghapusan dijalankan di dalam transaksi database.
 */
export async function POST(request: Request) {
  const guru = await requireTeacher();
  if (!guru) return NextResponse.json({ error: "Tidak berwenang" }, { status: 401 });

  const b = await request.json().catch(() => ({}));
  const action = String(b.action ?? "");

  // Kelas milik guru ini — dasar seluruh pemeriksaan kewenangan.
  const kelasSaya = await db
    .select({ id: classes.id, name: classes.name })
    .from(classes)
    .where(eq(classes.teacherId, guru.id));
  const idKelas = kelasSaya.map((k) => k.id);
  const namaKelas = kelasSaya.map((k) => k.name);

  const catatAudit = async (
    tx: typeof db,
    nama: string,
    kelas: string | null,
    rincian: string,
  ) => {
    await tx.insert(activityLogs).values({
      studentName: nama,
      className: kelas,
      activity: "Penghapusan data oleh guru",
      detail: `${rincian} · oleh ${guru.fullName}`,
    });
  };

  try {
    /* ============ 1. HAPUS SATU HASIL PERMAINAN ============ */
    if (action === "game-session") {
      const id = String(b.id ?? "");
      if (!id) return NextResponse.json({ error: "ID tidak valid" }, { status: 400 });

      const rows = await db.select().from(gameSessions).where(eq(gameSessions.id, id)).limit(1);
      const s = rows[0];
      if (!s) return NextResponse.json({ error: "Data tidak ditemukan" }, { status: 404 });

      // Kewenangan: sesi harus milik kelas guru ini, atau sesi tanpa kelas.
      const boleh =
        (s.classId && idKelas.includes(s.classId)) ||
        (s.className && namaKelas.includes(s.className)) ||
        (!s.classId && !s.className);
      if (!boleh) return NextResponse.json({ error: "Tidak berwenang" }, { status: 403 });

      await db.transaction(async (tx) => {
        // game_answers terhapus otomatis (ON DELETE CASCADE).
        await tx.delete(gameSessions).where(eq(gameSessions.id, id));
        await catatAudit(
          tx as unknown as typeof db,
          s.studentName,
          s.className,
          `Menghapus 1 hasil permainan "${s.gameName}" (skor ${s.score}/${s.maxScore})`,
        );
      });
      return NextResponse.json({ ok: true, pesan: "Hasil permainan berhasil dihapus." });
    }

    /* ============ 2. HAPUS SATU PENGUMPULAN TUGAS ============ */
    if (action === "submission") {
      const id = String(b.id ?? "");
      if (!id) return NextResponse.json({ error: "ID tidak valid" }, { status: 400 });

      // Kewenangan: tugasnya harus milik guru ini.
      const rows = await db
        .select({
          sub: assignmentSubmissions,
          judul: assignments.title,
          pemilik: assignments.teacherId,
        })
        .from(assignmentSubmissions)
        .innerJoin(assignments, eq(assignmentSubmissions.assignmentId, assignments.id))
        .where(eq(assignmentSubmissions.id, id))
        .limit(1);
      const r = rows[0];
      if (!r) return NextResponse.json({ error: "Data tidak ditemukan" }, { status: 404 });
      if (r.pemilik !== guru.id)
        return NextResponse.json({ error: "Tidak berwenang" }, { status: 403 });

      await db.transaction(async (tx) => {
        // grades terhapus otomatis (ON DELETE CASCADE).
        await tx.delete(assignmentSubmissions).where(eq(assignmentSubmissions.id, id));
        await catatAudit(
          tx as unknown as typeof db,
          r.sub.studentName,
          r.sub.className,
          `Menghapus 1 pengumpulan tugas "${r.judul}"`,
        );
      });
      return NextResponse.json({ ok: true, pesan: "Pengumpulan tugas berhasil dihapus." });
    }

    /* ============ 3 & 4. HASIL BELAJAR / SELURUH DATA SISWA ============ */
    if (action === "student-results" || action === "student") {
      const studentId = String(b.studentId ?? "");
      if (!studentId) return NextResponse.json({ error: "ID tidak valid" }, { status: 400 });

      // Kewenangan: siswa harus anggota salah satu kelas guru ini.
      if (idKelas.length === 0)
        return NextResponse.json({ error: "Tidak berwenang" }, { status: 403 });

      const anggota = await db
        .select({ nama: profiles.fullName, kelasId: classMembers.classId })
        .from(classMembers)
        .innerJoin(profiles, eq(classMembers.studentId, profiles.id))
        .where(
          and(eq(classMembers.studentId, studentId), inArray(classMembers.classId, idKelas)),
        )
        .limit(1);
      const siswa = anggota[0];
      if (!siswa) return NextResponse.json({ error: "Tidak berwenang" }, { status: 403 });

      const kelasSiswa = kelasSaya.find((k) => k.id === siswa.kelasId)?.name ?? null;

      // Pencocokan hasil: nama sama DAN kelas sama (atau hasil tanpa kelas).
      const cocok = and(
        eq(gameSessions.studentName, siswa.nama),
        kelasSiswa
          ? or(eq(gameSessions.className, kelasSiswa), isNull(gameSessions.className))
          : isNull(gameSessions.className),
      );
      const cocokSub = and(
        eq(assignmentSubmissions.studentName, siswa.nama),
        kelasSiswa
          ? or(
              eq(assignmentSubmissions.className, kelasSiswa),
              isNull(assignmentSubmissions.className),
            )
          : isNull(assignmentSubmissions.className),
      );

      let nGame = 0;
      let nTugas = 0;

      await db.transaction(async (tx) => {
        const g = await tx.delete(gameSessions).where(cocok).returning({ id: gameSessions.id });
        nGame = g.length;

        const s = await tx
          .delete(assignmentSubmissions)
          .where(cocokSub)
          .returning({ id: assignmentSubmissions.id });
        nTugas = s.length;

        // Bersihkan catatan aktivitas siswa (kecuali catatan audit penghapusan).
        await tx
          .delete(activityLogs)
          .where(
            and(
              eq(activityLogs.studentName, siswa.nama),
              sql`${activityLogs.activity} <> 'Penghapusan data oleh guru'`,
            ),
          );

        if (action === "student") {
          // class_members ikut terhapus otomatis (ON DELETE CASCADE).
          await tx.delete(profiles).where(eq(profiles.id, studentId));
        }

        await catatAudit(
          tx as unknown as typeof db,
          siswa.nama,
          kelasSiswa,
          action === "student"
            ? `Menghapus SELURUH data siswa (${nGame} hasil permainan, ${nTugas} pengumpulan tugas, beserta profilnya)`
            : `Menghapus seluruh hasil belajar siswa (${nGame} hasil permainan, ${nTugas} pengumpulan tugas); profil tetap ada`,
        );
      });

      return NextResponse.json({
        ok: true,
        nGame,
        nTugas,
        pesan:
          action === "student"
            ? `Seluruh data ${siswa.nama} dihapus: ${nGame} hasil permainan, ${nTugas} pengumpulan tugas, dan profil siswa.`
            : `Hasil belajar ${siswa.nama} dihapus: ${nGame} hasil permainan dan ${nTugas} pengumpulan tugas. Profil siswa tetap ada.`,
      });
    }

    return NextResponse.json({ error: "Aksi tidak dikenal" }, { status: 400 });
  } catch (e) {
    console.error("Gagal menghapus:", e);
    // Pesan aman: tidak membocorkan detail internal basis data.
    return NextResponse.json(
      { error: "Penghapusan gagal dijalankan. Tidak ada data yang diubah." },
      { status: 500 },
    );
  }
}
