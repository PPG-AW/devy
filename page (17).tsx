"use client";

import { useState } from "react";
import { TOPICS } from "@/content";
import { useTeacherData, tgl, tglPendek } from "@/lib/useTeacherData";
import { Card, SectionTitle } from "@/components/ui";

export default function DashboardGuru() {
  const [kelas, setKelas] = useState("");
  const [topik, setTopik] = useState("");
  const [hari, setHari] = useState("");

  const q = new URLSearchParams();
  if (kelas) q.set("classId", kelas);
  if (topik) q.set("topic", topik);
  if (hari) q.set("days", hari);
  const { data, loading, error, muat } = useTeacherData(q.toString() ? `?${q}` : "");

  if (loading) return <Card>⏳ Memuat data dari server…</Card>;
  if (error)
    return (
      <Card className="border-rose-300/50 bg-rose-500/20">
        <p className="text-sm">{error}</p>
        <button onClick={muat} className="mt-2 rounded-xl bg-white/15 px-3 py-1.5 text-sm font-bold">
          🔄 Coba lagi
        </button>
      </Card>
    );
  if (!data) return null;

  const r = data.ringkasan;
  const maxTrend = Math.max(100, ...data.trend.map((t) => t.rata));

  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-br from-indigo-700/50 to-violet-800/40">
        <h1 className="font-display text-2xl font-extrabold">📊 Dashboard Guru</h1>
        <p className="text-sm text-sky-100">
          Selamat datang, <strong>{data.guru.nama}</strong>. Seluruh angka di bawah dihitung
          langsung dari database.
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <Select value={kelas} onChange={setKelas} label="Semua kelas">
            {data.kelas.map((k) => (
              <option key={k.id} value={k.id}>
                {k.name}
              </option>
            ))}
          </Select>
          <Select value={topik} onChange={setTopik} label="Semua topik">
            {TOPICS.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.title}
              </option>
            ))}
          </Select>
          <Select value={hari} onChange={setHari} label="Semua waktu">
            <option value="7">7 hari terakhir</option>
            <option value="30">30 hari terakhir</option>
            <option value="90">90 hari terakhir</option>
          </Select>
          <button onClick={muat} className="rounded-xl bg-white/15 px-3 py-2 text-sm font-bold">
            🔄 Muat ulang
          </button>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon="🏫" label="Kelas dikelola" value={r.jumlahKelas} c="from-sky-500/40" />
        <Stat icon="🧒" label="Siswa aktif" value={r.jumlahSiswa} c="from-emerald-500/40" />
        <Stat icon="🎮" label="Game dimainkan" value={r.gameDimainkan} c="from-violet-500/40" />
        <Stat icon="🏠" label="Tugas dibuat" value={r.tugasDibuat} c="from-amber-500/40" />
        <Stat icon="📥" label="Tugas dikumpulkan" value={r.tugasDikumpulkan} c="from-pink-500/40" />
        <Stat icon="⏳" label="Belum dinilai" value={r.belumDinilai} c="from-rose-500/40" />
        <Stat
          icon="🎯"
          label="Rata-rata game"
          value={r.avgGame == null ? "—" : `${r.avgGame}%`}
          c="from-cyan-500/40"
        />
        <Stat
          icon="📝"
          label="Rata-rata tugas"
          value={r.avgTugas == null ? "—" : `${r.avgTugas}%`}
          c="from-teal-500/40"
        />
      </div>

      {/* Grafik perkembangan */}
      <Card>
        <SectionTitle icon="📈" title="Perkembangan Nilai Game dari Waktu ke Waktu" />
        {data.trend.length === 0 ? (
          <Kosong teks="Data belum cukup untuk menampilkan perkembangan." />
        ) : (
          <div className="flex h-44 items-end gap-1.5 overflow-x-auto pb-1">
            {data.trend.map((t) => (
              <div key={t.tanggal} className="flex min-w-[2.2rem] flex-1 flex-col items-center gap-1">
                <span className="text-[10px] font-bold text-yellow-300">{t.rata}%</span>
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-sky-500 to-emerald-400 transition-all"
                  style={{ height: `${Math.max(4, (t.rata / maxTrend) * 120)}px` }}
                  title={`${t.tanggal}: rata-rata ${t.rata}% dari ${t.n} sesi`}
                />
                <span className="text-[9px] text-sky-300">{tglPendek(t.tanggal)}</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle icon="📚" title="Capaian per Topik" />
          {data.topik.length === 0 ? (
            <Kosong teks="Belum ada hasil game yang tercatat." />
          ) : (
            <div className="space-y-2">
              {data.topik.map((t) => {
                const judul = TOPICS.find((x) => x.slug === t.slug)?.title ?? t.slug;
                const sulit = t.rata < 70;
                return (
                  <div key={t.slug} className="rounded-xl bg-white/5 p-2.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold text-sky-100">{judul}</span>
                      <span className={sulit ? "text-rose-300" : "text-emerald-300"}>
                        {t.rata}% ({t.n} sesi)
                      </span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-black/40">
                      <div
                        className={`h-full rounded-full ${sulit ? "bg-rose-400" : "bg-emerald-400"}`}
                        style={{ width: `${Math.min(100, t.rata)}%` }}
                      />
                    </div>
                    {sulit && (
                      <p className="mt-1 text-[11px] text-rose-200">
                        ⚠️ Rata-rata di bawah 70% — pertimbangkan pengajaran ulang topik ini.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <Card>
          <SectionTitle icon="⚠️" title="Belum Mengumpulkan Tugas" />
          {data.belumKumpul.length === 0 ? (
            <Kosong teks="Tidak ada tunggakan tugas, atau belum ada tugas yang diterbitkan." />
          ) : (
            <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
              {data.belumKumpul.map((b, i) => (
                <div key={i} className="rounded-xl bg-amber-400/15 px-3 py-2 text-sm">
                  <span className="font-bold text-amber-100">{b.siswa}</span>{" "}
                  <span className="text-xs text-sky-200">({b.kelas})</span>
                  <div className="text-xs text-white/80">{b.tugas}</div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card>
        <SectionTitle icon="🕘" title="Aktivitas Belajar Terbaru" />
        {data.logs.length === 0 ? (
          <Kosong teks="Belum ada aktivitas tercatat." />
        ) : (
          <div className="space-y-1.5">
            {data.logs.map((l) => (
              <div
                key={l.id}
                className="flex flex-wrap items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-sm"
              >
                <span className="font-bold text-yellow-200">{l.studentName}</span>
                <span className="text-sky-100">{l.activity}</span>
                <span className="text-xs text-white/80">{l.detail}</span>
                <span className="ml-auto text-[11px] text-sky-300/70">{tgl(l.createdAt)}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

export function Stat({
  icon,
  label,
  value,
  c,
}: {
  icon: string;
  label: string;
  value: number | string;
  c: string;
}) {
  return (
    <div className={`rounded-2xl border-2 border-white/15 bg-gradient-to-br ${c} to-transparent p-3`}>
      <div className="text-xl">{icon}</div>
      <div className="font-display text-2xl font-extrabold text-yellow-200">{value}</div>
      <div className="text-[11px] font-semibold text-white/90">{label}</div>
    </div>
  );
}

export function Kosong({ teks }: { teks: string }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-white/20 p-4 text-center text-sm text-sky-200/80">
      {teks}
    </div>
  );
}

function Select({
  value,
  onChange,
  label,
  children,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm font-semibold text-white/95"
    >
      <option value="">{label}</option>
      {children}
    </select>
  );
}
