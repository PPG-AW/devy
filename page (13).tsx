"use client";

import { useCallback, useEffect, useState } from "react";
import { Card, SectionTitle, Button } from "@/components/ui";
import WizardSupabase from "@/components/guru/WizardSupabase";

type FileSql = { urutan: number; nama: string; isi: string; baris: number; ukuranKb: number };
type SqlData = {
  files: FileSql[];
  gabungan: string;
  totalBerkas: number;
  totalBaris: number;
  amanDigabung: boolean;
};
type Status = {
  terhubung: boolean;
  latensi: number;
  versi: string;
  namaDb: string;
  pesanError: string;
  tabel: { nama: string; ada: boolean; jumlah: number | null }[];
  totalBaris: number;
  penyedia: string;
  supabase: {
    databaseUrlSupabase: boolean;
    adaUrl: boolean;
    adaAnonKey: boolean;
    hostTersamar: string;
    siapPakai: boolean;
  };
  waktuPeriksa: string;
};

const TABS = [
  { id: "status", icon: "🔌", label: "Status Koneksi" },
  { id: "sql", icon: "🗄️", label: "SQL Database" },
  { id: "konfig", icon: "⚙️", label: "Konfigurasi Supabase" },
  { id: "panduan", icon: "📘", label: "Panduan Instalasi" },
] as const;

export default function DatabasePage() {
  const [tab, setTab] = useState<string>("status");
  const [sqlData, setSqlData] = useState<SqlData | null>(null);
  const [status, setStatus] = useState<Status | null>(null);
  const [loading, setLoading] = useState(true);

  const muat = useCallback(async () => {
    setLoading(true);
    const [a, b] = await Promise.all([
      fetch("/api/teacher/sql").then((r) => r.json()).catch(() => null),
      fetch("/api/teacher/db-status").then((r) => r.json()).catch(() => null),
    ]);
    setSqlData(a);
    setStatus(b);
    setLoading(false);
  }, []);

  useEffect(() => {
    muat();
  }, [muat]);

  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-br from-indigo-700/50 to-violet-800/40">
        <h1 className="font-display text-2xl font-extrabold">🗄️ Pengaturan Database</h1>
        <p className="text-sm text-sky-100">
          Lihat status koneksi, salin SQL migration, dan hubungkan RuangMatika dengan Supabase.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-2xl border-2 px-3.5 py-2 text-sm font-bold transition ${
                tab === t.id
                  ? "border-yellow-300 bg-yellow-300 text-indigo-950"
                  : "border-white/20 bg-white/5 text-sky-100 hover:bg-white/20"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </Card>

      {loading ? (
        <Card>⏳ Memuat data database…</Card>
      ) : (
        <>
          {tab === "status" && <TabStatus s={status} muat={muat} />}
          {tab === "sql" && <TabSql d={sqlData} />}
          {tab === "konfig" && <TabKonfig s={status} />}
          {tab === "panduan" && <TabPanduan />}
        </>
      )}
    </div>
  );
}

/* ==================== TAB 1: STATUS KONEKSI ==================== */
function TabStatus({ s, muat }: { s: Status | null; muat: () => void }) {
  if (!s) return <Card>⚠️ Tidak dapat memuat status koneksi.</Card>;

  return (
    <div className="space-y-4">
      <Card
        className={
          s.terhubung
            ? "border-emerald-300/50 bg-emerald-500/20"
            : "border-rose-300/50 bg-rose-500/20"
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-4xl">{s.terhubung ? "✅" : "❌"}</span>
          <div>
            <h2 className="font-display text-xl font-extrabold">
              {s.terhubung ? "Database Terhubung" : "Database Tidak Terhubung"}
            </h2>
            <p className="text-sm text-white/90">
              {s.terhubung
                ? `Pemeriksaan nyata berhasil dalam ${s.latensi} ms.`
                : s.pesanError}
            </p>
          </div>
          <Button className="ml-auto" onClick={muat}>
            🔄 Periksa ulang
          </Button>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        <Info l="Penyedia saat ini" v={s.penyedia} />
        <Info l="Nama database" v={s.namaDb || "—"} />
        <Info l="Versi PostgreSQL" v={s.versi || "—"} />
        <Info l="Total baris tersimpan" v={`${s.totalBaris} baris`} />
      </div>

      <Card
        className={
          s.supabase.siapPakai
            ? "border-emerald-300/50 bg-emerald-500/15"
            : "border-amber-300/50 bg-amber-500/15"
        }
      >
        <SectionTitle icon="🔗" title="Status Supabase" />
        {s.supabase.siapPakai ? (
          <p className="text-sm">
            ✅ Website ini sudah terhubung ke Supabase ({s.supabase.hostTersamar}).
          </p>
        ) : (
          <>
            <p className="text-sm text-white/95">
              ⚠️ <strong>Belum terhubung ke Supabase.</strong> Saat ini data tersimpan di
              PostgreSQL server ini — tetap permanen dan aman, tetapi bukan Supabase.
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              <Cek ok={s.supabase.databaseUrlSupabase} t="DATABASE_URL mengarah ke Supabase" />
              <Cek ok={s.supabase.adaUrl} t="NEXT_PUBLIC_SUPABASE_URL tersedia" />
              <Cek ok={s.supabase.adaAnonKey} t="NEXT_PUBLIC_SUPABASE_ANON_KEY tersedia" />
            </ul>
            <p className="mt-2 text-xs text-white/80">
              Buka tab <strong>Panduan Instalasi</strong> untuk langkah membuat akun Supabase.
            </p>
          </>
        )}
      </Card>

      <Card>
        <SectionTitle
          icon="📋"
          title="Tabel di Database"
          sub="Jumlah baris dihitung langsung dari database saat halaman dimuat."
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-sm">
            <thead>
              <tr className="bg-white/15">
                <th className="border border-white/15 px-3 py-2 text-left">Nama tabel</th>
                <th className="border border-white/15 px-3 py-2">Status</th>
                <th className="border border-white/15 px-3 py-2">Jumlah baris</th>
              </tr>
            </thead>
            <tbody>
              {s.tabel.map((t) => (
                <tr key={t.nama} className="odd:bg-white/5">
                  <td className="border border-white/15 px-3 py-1.5 font-mono text-xs">
                    {t.nama}
                  </td>
                  <td className="border border-white/15 px-3 py-1.5 text-center">
                    {t.ada ? "✅ Ada" : "❌ Belum"}
                  </td>
                  <td className="border border-white/15 px-3 py-1.5 text-center font-bold text-yellow-200">
                    {t.jumlah ?? "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

/* ==================== TAB 2: SQL DATABASE ==================== */
function TabSql({ d }: { d: SqlData | null }) {
  const [tampil, setTampil] = useState(false);
  const [pilih, setPilih] = useState<number>(-1); // -1 = gabungan
  const [salin, setSalin] = useState("");

  if (!d || d.files.length === 0) {
    return <Card>⚠️ Berkas SQL tidak ditemukan di folder supabase/migrations.</Card>;
  }

  const aktif = pilih === -1 ? d.gabungan : d.files[pilih].isi;
  const namaFile =
    pilih === -1 ? "ai-arena-supabase-lengkap.sql" : d.files[pilih].nama;

  const salinSql = async () => {
    try {
      await navigator.clipboard.writeText(aktif);
      setSalin("✅ SQL berhasil disalin ke papan klip!");
    } catch {
      // Cadangan bila clipboard API diblokir browser.
      const ta = document.createElement("textarea");
      ta.value = aktif;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setSalin("✅ SQL berhasil disalin!");
    }
    setTimeout(() => setSalin(""), 2500);
  };

  const unduh = () => {
    const url = URL.createObjectURL(new Blob([aktif], { type: "text/sql;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = namaFile;
    a.click();
    URL.revokeObjectURL(url);
    setSalin(`⬇️ Berkas ${namaFile} diunduh.`);
    setTimeout(() => setSalin(""), 2500);
  };

  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle
          icon="🗄️"
          title="SQL Migration RuangMatika"
          sub={`${d.totalBerkas} berkas · ${d.totalBaris} baris · dibaca langsung dari folder supabase/migrations`}
        />

        <div className="mb-3 overflow-x-auto">
          <table className="w-full min-w-[24rem] border-collapse text-sm">
            <thead>
              <tr className="bg-white/15">
                <th className="border border-white/15 px-3 py-2">Urutan jalankan</th>
                <th className="border border-white/15 px-3 py-2 text-left">Nama berkas</th>
                <th className="border border-white/15 px-3 py-2">Baris</th>
                <th className="border border-white/15 px-3 py-2">Ukuran</th>
              </tr>
            </thead>
            <tbody>
              {d.files.map((f, i) => (
                <tr key={f.nama} className="odd:bg-white/5">
                  <td className="border border-white/15 px-3 py-1.5 text-center font-bold text-yellow-200">
                    {f.urutan}
                  </td>
                  <td className="border border-white/15 px-3 py-1.5 font-mono text-xs">
                    {f.nama}
                  </td>
                  <td className="border border-white/15 px-3 py-1.5 text-center">{f.baris}</td>
                  <td className="border border-white/15 px-3 py-1.5 text-center">
                    {f.ukuranKb} KB
                  </td>
                  <td className="border border-white/15 px-2 py-1.5 text-center">
                    <button
                      onClick={() => {
                        setPilih(i);
                        setTampil(true);
                      }}
                      className="rounded-lg bg-white/50/40 px-2 py-1 text-xs font-bold"
                    >
                      Lihat
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {d.amanDigabung && (
          <p className="mb-3 rounded-xl bg-emerald-500/20 px-3 py-2 text-xs text-emerald-50">
            ✅ Seluruh berkas aman digabung dan dijalankan sekaligus, karena setiap perintah
            bersifat idempoten (<code>create table if not exists</code>,{" "}
            <code>create or replace function</code>). Menjalankannya dua kali tidak merusak data.
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          <Button variant="yellow" onClick={() => setTampil(!tampil)}>
            {tampil ? "🙈 Sembunyikan SQL" : "👁️ Tampilkan SQL Lengkap"}
          </Button>
          <Button onClick={salinSql}>📋 Salin SQL</Button>
          <Button onClick={unduh}>⬇️ Unduh File .sql</Button>
          {d.files.length > 1 && (
            <select
              value={pilih}
              onChange={(e) => setPilih(Number(e.target.value))}
              className="rounded-2xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm font-bold"
            >
              <option value={-1}>📦 Gabungan semua berkas</option>
              {d.files.map((f, i) => (
                <option key={f.nama} value={i}>
                  {f.urutan}. {f.nama}
                </option>
              ))}
            </select>
          )}
        </div>

        {salin && (
          <p className="mt-2 rounded-xl bg-emerald-500/25 px-3 py-2 text-sm text-emerald-50">
            {salin}
          </p>
        )}
      </Card>

      {tampil && (
        <Card className="border-cyan-300/40">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold text-cyan-200">
              {pilih === -1 ? "GABUNGAN SEMUA MIGRATION" : d.files[pilih].nama}
            </span>
            <span className="text-xs text-sky-300">
              {aktif.split("\n").length} baris
            </span>
          </div>
          <pre className="max-h-[32rem] overflow-auto rounded-xl border-2 border-white/15 bg-[#0a0e27] p-4 font-mono text-[11px] leading-relaxed text-cyan-100 sm:text-xs">
            {aktif}
          </pre>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button onClick={salinSql}>📋 Salin SQL</Button>
            <Button onClick={unduh}>⬇️ Unduh .sql</Button>
          </div>
        </Card>
      )}
    </div>
  );
}

/* ==================== TAB 3: KONFIGURASI SUPABASE ==================== */
function TabKonfig({ s }: { s: Status | null }) {
  return (
    <div className="space-y-4">
      <Card className="border-cyan-300/40 bg-cyan-600/20">
        <SectionTitle
          icon="⚙️"
          title="Hubungkan ke Supabase — Tanpa Membuka Berkas"
          sub="Seluruh proses dikerjakan dari halaman ini. Anda tidak perlu akses terminal atau berkas proyek."
        />
        <p className="text-sm text-white/90">
          Penyedia aktif saat ini: <strong>{s?.penyedia ?? "—"}</strong>
        </p>
      </Card>
      <WizardSupabase />
    </div>
  );
}

/* ==================== TAB 4: PANDUAN INSTALASI ==================== */
function TabPanduan() {
  const langkah = [
    {
      n: 1,
      j: "Buat akun Supabase (gratis)",
      isi: [
        "Buka supabase.com lalu klik Start your project.",
        "Daftar memakai akun Google atau GitHub — tidak perlu kartu kredit.",
        "Paket gratis sudah cukup untuk satu sekolah: 500 MB database dan 50.000 pengguna aktif.",
      ],
      link: "https://supabase.com",
    },
    {
      n: 2,
      j: "Buat project baru",
      isi: [
        "Klik New Project di dashboard.",
        "Name: isi 'RuangMatika'.",
        "Database Password: buat kata sandi kuat, lalu SIMPAN baik-baik.",
        "Region: pilih Southeast Asia (Singapore) agar aksesnya cepat dari Indonesia.",
        "Klik Create new project, lalu tunggu sekitar 2 menit.",
      ],
    },
    {
      n: 3,
      j: "Jalankan SQL migration",
      isi: [
        "Buka tab SQL Database di halaman ini, lalu tekan Salin SQL.",
        "Di Supabase, buka menu SQL Editor di sisi kiri.",
        "Klik New query, tempelkan SQL tadi, lalu tekan Run.",
        "Pastikan muncul pesan Success. Ini membuat 11 tabel beserta aturan keamanan RLS.",
      ],
    },
    {
      n: 4,
      j: "Salin URL koneksi database",
      isi: [
        "Di Supabase buka Settings → Database.",
        "Cari bagian Connection string, pilih tab URI.",
        "Klik salin. Ganti [YOUR-PASSWORD] dengan kata sandi dari langkah 2.",
        "Opsional: buka Settings → API untuk menyalin Project URL dan anon public key.",
      ],
    },
    {
      n: 5,
      j: "Tempel di tab Konfigurasi Supabase — selesai di website ini",
      isi: [
        "Buka tab Konfigurasi Supabase pada halaman ini.",
        "Tempel URL koneksi tadi, lalu tekan Uji Koneksi Sekarang.",
        "Bila berhasil, tekan Jalankan Migration Otomatis — server mengirim SQL ke Supabase Anda.",
        "Terakhir tekan Simpan Konfigurasi. Kredensial disimpan di server, bukan di browser.",
        "Anda TIDAK perlu membuka berkas .env atau terminal untuk langkah ini.",
      ],
    },
    {
      n: 6,
      j: "Jadikan akun Anda sebagai guru (setelah pindah penuh)",
      isi: [
        "Setelah Supabase aktif, peran setiap pendaftar baru otomatis 'student'.",
        "Buka SQL Editor di Supabase, lalu jalankan perintah promosi peran di bawah.",
        "Ini sengaja dilakukan lewat SQL agar tidak ada yang bisa mengangkat dirinya jadi guru.",
      ],
      kode: "update public.profiles set role = 'teacher'\nwhere email = 'email-anda@sekolah.sch.id';",
    },
  ];

  return (
    <div className="space-y-4">
      <Card className="border-cyan-300/40 bg-cyan-600/20">
        <SectionTitle
          icon="📘"
          title="Panduan Menghubungkan RuangMatika ke Supabase"
          sub="Enam langkah, sekitar 15 menit. Anda belum perlu punya akun Supabase sebelumnya."
        />
        <p className="rounded-xl bg-black/25 p-3 text-sm text-white/90">
          ℹ️ <strong>Website tetap berfungsi penuh tanpa Supabase.</strong> Saat ini semua data
          sudah tersimpan permanen di PostgreSQL server ini. Supabase berguna bila Anda ingin
          mengelola data lewat dashboard sendiri dan memindahkannya ke hosting permanen.
        </p>
      </Card>

      {langkah.map((l) => (
        <Card key={l.n}>
          <div className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-yellow-300 font-display text-lg font-extrabold text-indigo-950">
              {l.n}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-lg font-extrabold text-yellow-200">{l.j}</h3>
              <ol className="mt-1.5 space-y-1 text-sm text-sky-100">
                {l.isi.map((x, i) => (
                  <li key={i} className="rounded-lg bg-white/5 px-3 py-1.5">
                    {i + 1}. {x}
                  </li>
                ))}
              </ol>
              {l.kode && (
                <pre className="mt-2 overflow-x-auto rounded-xl border-2 border-white/15 bg-[#0a0e27] p-3 font-mono text-xs text-emerald-200">
                  {l.kode}
                </pre>
              )}
              {l.link && (
                <a
                  href={l.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block rounded-xl bg-emerald-500/40 px-3 py-1.5 text-sm font-bold text-white/95"
                >
                  🔗 Buka {l.link.replace("https://", "")}
                </a>
              )}
            </div>
          </div>
        </Card>
      ))}

      <Card className="border-rose-300/50 bg-rose-500/20">
        <SectionTitle
          icon="🔐"
          title="Batas Akses — Apa yang Bisa & Tidak Bisa Anda Lakukan Sendiri"
        />
        <div className="space-y-2 text-sm text-white/95">
          <div className="rounded-xl bg-emerald-500/25 p-3">
            <p className="font-bold text-emerald-100">✅ Bisa Anda lakukan dari website ini:</p>
            <ul className="mt-1 space-y-0.5 text-xs">
              <li>• Membuat project Supabase dan menyalin URL koneksinya.</li>
              <li>• Menguji koneksi ke Supabase (tombol Uji Koneksi).</li>
              <li>• Menjalankan seluruh SQL migration ke Supabase (tombol Jalankan Migration).</li>
              <li>• Menyimpan kredensial dengan aman di server.</li>
              <li>• Melihat, menyalin, dan mengunduh berkas SQL.</li>
            </ul>
          </div>
          <div className="rounded-xl bg-amber-500/25 p-3">
            <p className="font-bold text-amber-100">
              ⚠️ Perlu bantuan pemilik / pengelola platform:
            </p>
            <ul className="mt-1 space-y-0.5 text-xs">
              <li>
                • Mengganti <code>DATABASE_URL</code> utama agar seluruh website membaca dan
                menulis ke Supabase.
              </li>
              <li>• Menjalankan ulang server agar konfigurasi baru terbaca.</li>
            </ul>
            <p className="mt-2 text-xs">
              <strong>Yang perlu Anda minta:</strong> akses ke menu Environment Variables /
              Secrets pada panel hosting, atau minta pengelola menyetel{" "}
              <code>DATABASE_URL</code> dengan URL koneksi Supabase Anda lalu me-restart layanan.
              Sampai itu dilakukan, RuangMatika tetap berjalan normal memakai database saat ini dan{" "}
              <strong>tidak ada data yang hilang</strong>.
            </p>
          </div>
          <p className="text-xs text-white/80">
            Platform ini tidak menyediakan menu Environment Variables yang dapat diakses dari
            dalam website, sehingga langkah terakhir memang berada di luar kendali akun guru.
          </p>
        </div>
      </Card>

      <Card className="border-amber-300/40 bg-amber-500/15">
        <SectionTitle icon="❓" title="Pertanyaan Umum" />
        <div className="space-y-2 text-sm">
          <Faq
            q="Apakah data saya hilang jika pindah ke Supabase?"
            a="Data di PostgreSQL saat ini tidak otomatis ikut pindah. Anda dapat mengekspornya lebih dulu lewat menu Laporan (CSV), atau meminta bantuan untuk menyalin isi tabelnya."
          />
          <Faq
            q="Apakah Supabase berbayar?"
            a="Paket gratisnya sudah mencukupi untuk satu sekolah: 500 MB database dan 50.000 pengguna aktif bulanan. Tidak perlu kartu kredit."
          />
          <Faq
            q="Apa itu RLS?"
            a="Row Level Security adalah aturan keamanan di tingkat basis data. Dengan RLS, seorang guru hanya bisa membaca data kelasnya sendiri dan siswa hanya bisa membaca datanya sendiri — meskipun seseorang mencoba mengakalinya lewat kode."
          />
          <Faq
            q="Saya kesulitan di langkah 3. Bagaimana?"
            a="Pastikan Anda menyalin SELURUH isi SQL dari tab SQL Database (gunakan tombol Salin SQL, jangan menyalin manual). Bila muncul pesan error, salin pesannya dan tanyakan agar dapat ditelusuri."
          />
        </div>
      </Card>
    </div>
  );
}

/* ==================== KOMPONEN KECIL ==================== */
function Info({ l, v }: { l: string; v: string }) {
  return (
    <div className="rounded-2xl border-2 border-white/15 bg-white/5 p-3">
      <div className="text-[10px] uppercase tracking-wide text-sky-300">{l}</div>
      <div className="text-sm font-bold text-white/95">{v}</div>
    </div>
  );
}

function Cek({ ok, t }: { ok: boolean; t: string }) {
  return (
    <li className={ok ? "text-emerald-200" : "text-white/80"}>
      {ok ? "✅" : "⬜"} {t}
    </li>
  );
}

function F({
  l,
  h,
  v,
  set,
  pwd,
}: {
  l: string;
  h: string;
  v: string;
  set: (x: string) => void;
  pwd?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-bold text-yellow-200">{l}</label>
      <p className="mb-1 text-[11px] text-sky-300/80">{h}</p>
      <input
        type={pwd ? "password" : "text"}
        value={v}
        onChange={(e) => set(e.target.value)}
        className="w-full rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 font-mono text-sm text-white/95"
      />
    </div>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  const [buka, setBuka] = useState(false);
  return (
    <div className="rounded-xl bg-black/25">
      <button
        onClick={() => setBuka(!buka)}
        className="w-full px-3 py-2 text-left text-sm font-bold text-yellow-100"
      >
        {buka ? "▾" : "▸"} {q}
      </button>
      {buka && <p className="px-3 pb-2 text-sm text-white/90">{a}</p>}
    </div>
  );
}
