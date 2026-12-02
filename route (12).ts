import { NextResponse } from "next/server";
import { Pool } from "pg";
import { readdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { db } from "@/db";
import { appConfig } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireTeacher } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Membuka koneksi uji ke Supabase dengan batas waktu agar tidak menggantung. */
async function cobaKoneksi(connStr: string) {
  const pool = new Pool({
    connectionString: connStr,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 12000,
    max: 1,
  });
  try {
    const r = await pool.query("select version() as v, current_database() as db");
    return {
      ok: true as const,
      versi: String(r.rows[0]?.v ?? "").split(",")[0],
      namaDb: String(r.rows[0]?.db ?? ""),
      pool,
    };
  } catch (e) {
    await pool.end().catch(() => {});
    return { ok: false as const, pesan: e instanceof Error ? e.message : "Gagal terhubung" };
  }
}

function pesanRamah(raw: string): string {
  const s = raw.toLowerCase();
  if (s.includes("password authentication failed"))
    return "Kata sandi database salah. Periksa kembali, atau atur ulang di Supabase → Settings → Database → Reset database password.";
  if (s.includes("enotfound") || s.includes("getaddrinfo"))
    return "Alamat host tidak ditemukan. Pastikan Project Reference ID benar dan URL koneksi disalin utuh dari Supabase.";
  if (s.includes("timeout") || s.includes("etimedout"))
    return "Koneksi kehabisan waktu. Periksa jaringan, atau gunakan URL mode Session Pooler dari Supabase.";
  if (s.includes("does not exist"))
    return "Database atau pengguna tidak ditemukan. Pastikan Anda menyalin Connection String dari Supabase, bukan mengetiknya manual.";
  if (s.includes("self-signed") || s.includes("certificate"))
    return "Masalah sertifikat SSL. Salin ulang Connection String resmi dari dashboard Supabase.";
  return raw;
}

export async function GET() {
  const guru = await requireTeacher();
  if (!guru) return NextResponse.json({ error: "Tidak berwenang" }, { status: 401 });

  const rows = await db.select().from(appConfig);
  const get = (k: string) => rows.find((r) => r.key === k)?.value ?? "";

  const conn = get("supabase_db_url");
  return NextResponse.json({
    // Kredensial rahasia TIDAK dikirim ke browser — hanya penandanya.
    tersimpan: Boolean(conn),
    hostTersamar: conn ? (conn.match(/@([^:/]+)/)?.[1] ?? "").slice(0, 34) : "",
    projectUrl: get("supabase_url"),
    adaAnonKey: Boolean(get("supabase_anon_key")),
    migrationDijalankan: get("supabase_migrated") === "true",
    terakhirDiuji: get("supabase_tested_at"),
    aktif: get("supabase_active") === "true",
  });
}

export async function POST(request: Request) {
  const guru = await requireTeacher();
  if (!guru) return NextResponse.json({ error: "Tidak berwenang" }, { status: 401 });

  const b = await request.json().catch(() => ({}));
  const action = String(b.action ?? "");

  const simpan = async (key: string, value: string, isSecret = false) => {
    await db
      .insert(appConfig)
      .values({ key, value, isSecret, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: appConfig.key,
        set: { value, isSecret, updatedAt: new Date() },
      });
  };

  /* ---------- 1. UJI KONEKSI (nyata) ---------- */
  if (action === "test") {
    const conn = String(b.connectionString ?? "").trim();
    if (!conn.startsWith("postgres")) {
      return NextResponse.json(
        { ok: false, pesan: "URL koneksi harus diawali postgresql:// — salin dari Supabase." },
        { status: 400 },
      );
    }
    const hasil = await cobaKoneksi(conn);
    if (!hasil.ok) {
      return NextResponse.json({ ok: false, pesan: pesanRamah(hasil.pesan) });
    }
    await hasil.pool.end().catch(() => {});
    return NextResponse.json({
      ok: true,
      versi: hasil.versi,
      namaDb: hasil.namaDb,
      pesan: "Koneksi ke Supabase berhasil diverifikasi dari server.",
    });
  }

  /* ---------- 2. JALANKAN MIGRATION ke Supabase ---------- */
  if (action === "migrate") {
    const conn = String(b.connectionString ?? "").trim();
    const hasil = await cobaKoneksi(conn);
    if (!hasil.ok) {
      return NextResponse.json({ ok: false, pesan: pesanRamah(hasil.pesan) }, { status: 400 });
    }
    try {
      const dir = path.join(process.cwd(), "supabase", "migrations");
      const berkas = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();
      const dijalankan: string[] = [];
      for (const f of berkas) {
        const sqlText = await readFile(path.join(dir, f), "utf8");
        await hasil.pool.query(sqlText);
        dijalankan.push(f);
      }
      // Hitung tabel yang benar-benar terbentuk sebagai bukti.
      const cek = await hasil.pool.query(
        `select table_name from information_schema.tables where table_schema='public' order by table_name`,
      );
      await hasil.pool.end().catch(() => {});
      await simpan("supabase_migrated", "true");
      return NextResponse.json({
        ok: true,
        dijalankan,
        tabel: cek.rows.map((r: { table_name: string }) => r.table_name),
        pesan: `Migration berhasil dijalankan di Supabase (${dijalankan.length} berkas).`,
      });
    } catch (e) {
      await hasil.pool.end().catch(() => {});
      return NextResponse.json(
        { ok: false, pesan: pesanRamah(e instanceof Error ? e.message : "Gagal menjalankan SQL") },
        { status: 500 },
      );
    }
  }

  /* ---------- 3. SIMPAN konfigurasi di server ---------- */
  if (action === "save") {
    const conn = String(b.connectionString ?? "").trim();
    const hasil = await cobaKoneksi(conn);
    if (!hasil.ok) {
      return NextResponse.json(
        { ok: false, pesan: "Tidak disimpan: " + pesanRamah(hasil.pesan) },
        { status: 400 },
      );
    }
    await hasil.pool.end().catch(() => {});

    await simpan("supabase_db_url", conn, true);
    if (b.projectUrl) await simpan("supabase_url", String(b.projectUrl));
    if (b.anonKey) await simpan("supabase_anon_key", String(b.anonKey), true);
    await simpan("supabase_tested_at", new Date().toISOString());

    // Tulis juga ke .env agar bertahan setelah server dijalankan ulang.
    let catatanEnv = "";
    try {
      const envPath = path.join(process.cwd(), ".env");
      let isi = "";
      try {
        isi = await readFile(envPath, "utf8");
      } catch {
        isi = "";
      }
      const set = (k: string, v: string) => {
        const re = new RegExp(`^${k}=.*$`, "m");
        isi = re.test(isi) ? isi.replace(re, `${k}=${v}`) : `${isi.trimEnd()}\n${k}=${v}\n`;
      };
      set("SUPABASE_DB_URL", conn);
      if (b.projectUrl) set("NEXT_PUBLIC_SUPABASE_URL", String(b.projectUrl));
      if (b.anonKey) set("NEXT_PUBLIC_SUPABASE_ANON_KEY", String(b.anonKey));
      await writeFile(envPath, isi, "utf8");
      catatanEnv = "Konfigurasi juga ditulis ke berkas .env di server.";
    } catch {
      catatanEnv =
        "Konfigurasi tersimpan di database server. Berkas .env tidak dapat ditulis (izin terbatas), sehingga pengelola platform perlu menyalinnya secara manual agar bertahan setelah server dijalankan ulang.";
    }

    return NextResponse.json({
      ok: true,
      pesan: "Konfigurasi Supabase tersimpan di server (bukan di browser).",
      catatanEnv,
    });
  }

  /* ---------- 4. HAPUS konfigurasi ---------- */
  if (action === "clear") {
    for (const k of [
      "supabase_db_url",
      "supabase_url",
      "supabase_anon_key",
      "supabase_migrated",
      "supabase_tested_at",
      "supabase_active",
    ]) {
      await db.delete(appConfig).where(eq(appConfig.key, k));
    }
    return NextResponse.json({ ok: true, pesan: "Konfigurasi Supabase dihapus dari server." });
  }

  return NextResponse.json({ error: "Aksi tidak dikenal" }, { status: 400 });
}
