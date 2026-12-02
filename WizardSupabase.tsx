"use client";

import { useCallback, useEffect, useState } from "react";
import { Card, SectionTitle, Button } from "@/components/ui";

type Status = {
  tersimpan: boolean;
  hostTersamar: string;
  projectUrl: string;
  adaAnonKey: boolean;
  migrationDijalankan: boolean;
  terakhirDiuji: string;
  aktif: boolean;
};

type Hasil = { ok: boolean; pesan: string; versi?: string; namaDb?: string; tabel?: string[]; catatanEnv?: string };

export default function WizardSupabase() {
  const [st, setSt] = useState<Status | null>(null);
  const [conn, setConn] = useState("");
  const [url, setUrl] = useState("");
  const [anon, setAnon] = useState("");
  const [sibuk, setSibuk] = useState("");
  const [uji, setUji] = useState<Hasil | null>(null);
  const [mig, setMig] = useState<Hasil | null>(null);
  const [smp, setSmp] = useState<Hasil | null>(null);

  const muat = useCallback(async () => {
    const r = await fetch("/api/teacher/supabase-setup").then((x) => x.json()).catch(() => null);
    setSt(r);
  }, []);
  useEffect(() => {
    muat();
  }, [muat]);

  const panggil = async (action: string) => {
    setSibuk(action);
    try {
      const r = await fetch("/api/teacher/supabase-setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, connectionString: conn, projectUrl: url, anonKey: anon }),
      });
      const j: Hasil = await r.json();
      if (action === "test") setUji(j);
      if (action === "migrate") setMig(j);
      if (action === "save") {
        setSmp(j);
        muat();
      }
      if (action === "clear") {
        setUji(null);
        setMig(null);
        setSmp(null);
        muat();
      }
    } catch {
      const gagal = { ok: false, pesan: "Tidak dapat menghubungi server. Periksa koneksi internet." };
      if (action === "test") setUji(gagal);
      if (action === "migrate") setMig(gagal);
      if (action === "save") setSmp(gagal);
    } finally {
      setSibuk("");
    }
  };

  const bolehMigrasi = uji?.ok === true;
  const bolehSimpan = uji?.ok === true;

  return (
    <div className="space-y-4">
      {/* Status tersimpan */}
      <Card
        className={
          st?.tersimpan
            ? "border-emerald-300/50 bg-emerald-500/20"
            : "border-amber-300/50 bg-amber-500/15"
        }
      >
        <SectionTitle icon="🔗" title="Status Konfigurasi Supabase" />
        {st?.tersimpan ? (
          <div className="space-y-1 text-sm text-white/95">
            <p>✅ Kredensial Supabase tersimpan di server.</p>
            <p className="font-mono text-xs text-emerald-200">Host: {st.hostTersamar}</p>
            <p className="text-xs">
              Migration dijalankan: {st.migrationDijalankan ? "✅ sudah" : "⬜ belum"} · Terakhir
              diuji:{" "}
              {st.terakhirDiuji
                ? new Date(st.terakhirDiuji).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })
                : "—"}
            </p>
            <Button className="mt-2" onClick={() => panggil("clear")}>
              🗑️ Hapus konfigurasi
            </Button>
          </div>
        ) : (
          <p className="text-sm text-white/95">
            ⬜ Belum ada konfigurasi Supabase. Ikuti tiga langkah di bawah — semuanya dikerjakan
            dari halaman ini, <strong>tanpa perlu membuka berkas atau terminal</strong>.
          </p>
        )}
      </Card>

      {/* LANGKAH 1 */}
      <Card className="border-cyan-300/40">
        <div className="flex items-start gap-3">
          <Num n={1} />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-lg font-extrabold text-yellow-200">
              Tempel URL Koneksi Supabase
            </h3>
            <p className="mt-1 text-sm text-sky-100">
              Di dashboard Supabase buka{" "}
              <strong>Settings → Database → Connection string → URI</strong>, lalu salin. Ganti
              bagian <code className="rounded bg-black/40 px-1">[YOUR-PASSWORD]</code> dengan kata
              sandi database Anda.
            </p>
            <textarea
              rows={3}
              value={conn}
              onChange={(e) => {
                setConn(e.target.value);
                setUji(null);
                setMig(null);
              }}
              placeholder="postgresql://postgres.abcdefgh:KataSandiAnda@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres"
              className="mt-2 w-full rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 font-mono text-xs text-emerald-200"
            />
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Project URL (opsional): https://xxx.supabase.co"
                className="rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 font-mono text-xs"
              />
              <input
                value={anon}
                onChange={(e) => setAnon(e.target.value)}
                placeholder="anon public key (opsional)"
                className="rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 font-mono text-xs"
              />
            </div>

            <Button
              variant="yellow"
              className="mt-3"
              onClick={() => panggil("test")}
              disabled={!conn.trim() || sibuk === "test"}
            >
              {sibuk === "test" ? "⏳ Menguji koneksi…" : "🔌 Uji Koneksi Sekarang"}
            </Button>

            {uji && (
              <div
                className={`mt-3 rounded-xl px-3 py-2 text-sm ${
                  uji.ok ? "bg-emerald-500/25 text-emerald-50" : "bg-rose-500/25 text-rose-50"
                }`}
              >
                {uji.ok ? "✅" : "❌"} {uji.pesan}
                {uji.ok && (
                  <div className="mt-1 font-mono text-xs opacity-90">
                    {uji.versi} · database: {uji.namaDb}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* LANGKAH 2 */}
      <Card className={bolehMigrasi ? "border-cyan-300/40" : "opacity-60"}>
        <div className="flex items-start gap-3">
          <Num n={2} />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-lg font-extrabold text-yellow-200">
              Jalankan SQL Migration ke Supabase
            </h3>
            <p className="mt-1 text-sm text-sky-100">
              Server akan mengirim seluruh berkas migration proyek ini ke Supabase Anda, sehingga
              11 tabel dan aturan keamanan RLS terbentuk otomatis.{" "}
              <strong>Anda tidak perlu menyalin SQL secara manual.</strong>
            </p>
            {!bolehMigrasi && (
              <p className="mt-1 text-xs text-amber-200">
                ⬆️ Selesaikan Langkah 1 lebih dulu (uji koneksi harus berhasil).
              </p>
            )}
            <Button
              variant="yellow"
              className="mt-3"
              onClick={() => panggil("migrate")}
              disabled={!bolehMigrasi || sibuk === "migrate"}
            >
              {sibuk === "migrate" ? "⏳ Menjalankan SQL…" : "▶️ Jalankan Migration Otomatis"}
            </Button>
            {mig && (
              <div
                className={`mt-3 rounded-xl px-3 py-2 text-sm ${
                  mig.ok ? "bg-emerald-500/25 text-emerald-50" : "bg-rose-500/25 text-rose-50"
                }`}
              >
                {mig.ok ? "✅" : "❌"} {mig.pesan}
                {mig.tabel && (
                  <div className="mt-1 text-xs">
                    Tabel terbentuk ({mig.tabel.length}): {mig.tabel.join(", ")}
                  </div>
                )}
              </div>
            )}
            <p className="mt-2 text-xs text-sky-300/80">
              Alternatif manual: buka tab <strong>SQL Database</strong> → tombol{" "}
              <strong>Salin SQL</strong> → tempel di SQL Editor Supabase.
            </p>
          </div>
        </div>
      </Card>

      {/* LANGKAH 3 */}
      <Card className={bolehSimpan ? "border-cyan-300/40" : "opacity-60"}>
        <div className="flex items-start gap-3">
          <Num n={3} />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-lg font-extrabold text-yellow-200">
              Simpan Konfigurasi di Server
            </h3>
            <p className="mt-1 text-sm text-sky-100">
              Kredensial disimpan <strong>di server</strong> (database + berkas konfigurasi), bukan
              di browser maupun localStorage. Server akan menguji ulang koneksi sebelum menyimpan.
            </p>
            <Button
              variant="yellow"
              className="mt-3"
              onClick={() => panggil("save")}
              disabled={!bolehSimpan || sibuk === "save"}
            >
              {sibuk === "save" ? "⏳ Menyimpan…" : "💾 Simpan Konfigurasi"}
            </Button>
            {smp && (
              <div
                className={`mt-3 rounded-xl px-3 py-2 text-sm ${
                  smp.ok ? "bg-emerald-500/25 text-emerald-50" : "bg-rose-500/25 text-rose-50"
                }`}
              >
                {smp.ok ? "✅" : "❌"} {smp.pesan}
                {smp.catatanEnv && <div className="mt-1 text-xs opacity-90">{smp.catatanEnv}</div>}
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Catatan jujur */}
      <Card className="border-amber-300/50 bg-amber-500/15">
        <SectionTitle icon="ℹ️" title="Yang Perlu Anda Ketahui" />
        <ul className="space-y-1.5 text-sm text-white/95">
          <li>
            🔒 Kredensial <strong>tidak pernah disimpan di browser</strong>. Setelah dikirim, nilai
            rahasianya tidak dikembalikan ke layar — hanya nama host yang ditampilkan.
          </li>
          <li>
            ✅ Tombol di atas <strong>benar-benar menghubungi Supabase Anda</strong>. Pesan berhasil
            hanya muncul bila server sungguh-sungguh tersambung.
          </li>
          <li>
            ⚠️ Setelah ketiga langkah selesai, tabel sudah terbentuk di Supabase, tetapi{" "}
            <strong>RuangMatika masih membaca data dari database saat ini</strong>. Pemindahan jalur
            baca-tulis memerlukan penggantian <code>DATABASE_URL</code> utama oleh pengelola
            platform, lalu server dijalankan ulang.
          </li>
          <li>
            🔑 Mekanisme login Mode Guru <strong>tidak diubah</strong> oleh pengaturan ini.
          </li>
        </ul>
      </Card>
    </div>
  );
}

function Num({ n }: { n: number }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-yellow-300 font-display text-lg font-extrabold text-indigo-950">
      {n}
    </span>
  );
}
