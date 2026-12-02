import { NextResponse } from "next/server";
import { db } from "@/db";
import { sql } from "drizzle-orm";
import { requireTeacher } from "@/lib/auth";

export const dynamic = "force-dynamic";

const TABEL = [
  "profiles",
  "classes",
  "class_members",
  "game_sessions",
  "game_answers",
  "assignments",
  "assignment_recipients",
  "assignment_submissions",
  "grades",
  "learning_activity_logs",
];

/** Memeriksa koneksi database SUNGGUHAN, bukan status yang ditulis manual. */
export async function GET() {
  const guru = await requireTeacher();
  if (!guru) return NextResponse.json({ error: "Tidak berwenang" }, { status: 401 });

  const mulai = Date.now();
  let terhubung = false;
  let versi = "";
  let namaDb = "";
  let pesanError = "";

  try {
    const r = await db.execute(
      sql`select version() as versi, current_database() as db`,
    );
    const row = (r.rows?.[0] ?? {}) as { versi?: string; db?: string };
    versi = (row.versi ?? "").split(",")[0];
    namaDb = row.db ?? "";
    terhubung = true;
  } catch (e) {
    pesanError = e instanceof Error ? e.message : "Gagal terhubung";
  }
  const latensi = Date.now() - mulai;

  // Hitung baris tiap tabel — bukti bahwa data benar-benar tersimpan.
  const tabel: { nama: string; ada: boolean; jumlah: number | null }[] = [];
  if (terhubung) {
    for (const t of TABEL) {
      try {
        const r = await db.execute(sql.raw(`select count(*)::int as n from "${t}"`));
        const n = (r.rows?.[0] as { n?: number })?.n ?? 0;
        tabel.push({ nama: t, ada: true, jumlah: n });
      } catch {
        tabel.push({ nama: t, ada: false, jumlah: null });
      }
    }
  }

  // Deteksi apakah lingkungan sudah dikonfigurasi untuk Supabase.
  const url = process.env.DATABASE_URL ?? "";
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  const pakaiSupabase = url.includes("supabase.co") || url.includes("supabase.com");

  return NextResponse.json({
    terhubung,
    latensi,
    versi,
    namaDb,
    pesanError,
    tabel,
    totalBaris: tabel.reduce((s, t) => s + (t.jumlah ?? 0), 0),
    penyedia: pakaiSupabase ? "Supabase PostgreSQL" : "PostgreSQL (lokal/server ini)",
    supabase: {
      databaseUrlSupabase: pakaiSupabase,
      adaUrl: Boolean(supabaseUrl),
      adaAnonKey: Boolean(supabaseKey),
      // Hanya tampilkan potongan host, tidak pernah kunci rahasianya.
      hostTersamar: supabaseUrl ? supabaseUrl.replace(/^https?:\/\//, "").slice(0, 28) + "…" : "",
      siapPakai: pakaiSupabase && Boolean(supabaseUrl) && Boolean(supabaseKey),
    },
    waktuPeriksa: new Date().toISOString(),
  });
}
