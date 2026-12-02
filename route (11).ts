import { NextResponse } from "next/server";
import { readdir, readFile } from "fs/promises";
import path from "path";
import { requireTeacher } from "@/lib/auth";

export const dynamic = "force-dynamic";

/**
 * Membaca berkas migration SQL yang BENAR-BENAR ada di proyek
 * (folder supabase/migrations) lalu mengirimkannya ke antarmuka guru.
 * Tidak ada teks SQL yang ditulis ulang di sini — isinya dibaca apa adanya.
 */
export async function GET() {
  const guru = await requireTeacher();
  if (!guru) return NextResponse.json({ error: "Tidak berwenang" }, { status: 401 });

  const dir = path.join(process.cwd(), "supabase", "migrations");

  try {
    const semua = await readdir(dir);
    // Urutan eksekusi mengikuti urutan nama berkas (0001_, 0002_, dst).
    const berkasSql = semua.filter((f) => f.endsWith(".sql")).sort();

    const files = await Promise.all(
      berkasSql.map(async (nama, i) => {
        const isi = await readFile(path.join(dir, nama), "utf8");
        return {
          urutan: i + 1,
          nama,
          isi,
          baris: isi.split("\n").length,
          ukuranKb: Math.round((Buffer.byteLength(isi, "utf8") / 1024) * 10) / 10,
        };
      }),
    );

    // Gabungan aman: setiap migration idempoten (create table if not exists,
    // create or replace function) sehingga boleh dijalankan berurutan sekaligus.
    const gabungan = files
      .map(
        (f) =>
          `-- ======================================================\n` +
          `-- BERKAS ${f.urutan}/${files.length}: ${f.nama}\n` +
          `-- ======================================================\n\n${f.isi}`,
      )
      .join("\n\n");

    return NextResponse.json({
      files,
      gabungan,
      totalBerkas: files.length,
      totalBaris: files.reduce((s, f) => s + f.baris, 0),
      amanDigabung: true,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Folder supabase/migrations tidak ditemukan atau tidak terbaca.", files: [] },
      { status: 500 },
    );
  }
}
