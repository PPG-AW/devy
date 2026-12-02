"use client";

import { useEffect, useState } from "react";
import { Card, SectionTitle } from "@/components/ui";

export default function PengaturanPage() {
  const [user, setUser] = useState<{ fullName: string; email: string | null } | null>(null);

  useEffect(() => {
    fetch("/api/auth").then((r) => r.json()).then((j) => setUser(j.user));
  }, []);

  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle icon="⚙️" title="Profil Guru" />
        {user ? (
          <div className="space-y-2 text-sm">
            <div className="rounded-xl bg-white/5 px-3 py-2">
              <div className="text-[10px] uppercase text-sky-300">Nama</div>
              <div className="font-bold">{user.fullName}</div>
            </div>
            <div className="rounded-xl bg-white/5 px-3 py-2">
              <div className="text-[10px] uppercase text-sky-300">Email</div>
              <div className="font-bold">{user.email}</div>
            </div>
            <div className="rounded-xl bg-emerald-500/20 px-3 py-2">
              <div className="text-[10px] uppercase text-emerald-200">Peran</div>
              <div className="font-bold">Guru</div>
              <p className="mt-1 text-xs text-white/80">
                Peran ditetapkan oleh server dan tidak dapat diubah dari sisi klien.
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm">⏳ Memuat…</p>
        )}
      </Card>

      <Card className="border-cyan-300/50 bg-gradient-to-br from-cyan-600/30 to-indigo-700/20">
        <SectionTitle icon="🗄️" title="Database & Supabase" />
        <p className="text-sm text-white/95">
          Pengaturan database kini memiliki halaman tersendiri: periksa status koneksi, lihat dan
          salin SQL migration, susun konfigurasi <code>.env</code>, serta ikuti panduan
          menghubungkan RuangMatika ke Supabase.
        </p>
        <a
          href="/guru/database"
          className="mt-3 inline-block rounded-2xl bg-gradient-to-r from-yellow-300 to-amber-400 px-5 py-2.5 text-sm font-extrabold text-indigo-950"
        >
          🗄️ Buka Pengaturan Database →
        </a>
      </Card>
    </div>
  );
}
