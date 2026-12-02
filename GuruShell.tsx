"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const MENU = [
  { href: "/guru", icon: "📊", label: "Dashboard" },
  { href: "/guru/kelas", icon: "🏫", label: "Kelas Saya" },
  { href: "/guru/siswa", icon: "🧒", label: "Data Siswa" },
  { href: "/guru/hasil-game", icon: "🎮", label: "Game & Hasil" },
  { href: "/guru/tugas", icon: "🏠", label: "Tugas Rumah" },
  { href: "/guru/rekap", icon: "🗂️", label: "Rekap Exit & Tugas" },
  { href: "/guru/buku-nilai", icon: "📒", label: "Buku Nilai" },
  { href: "/guru/laporan", icon: "📈", label: "Laporan" },
  { href: "/guru/database", icon: "🗄️", label: "Pengaturan Database" },
  { href: "/guru/pengaturan", icon: "⚙️", label: "Pengaturan" },
];

export default function GuruShell({
  nama,
  children,
}: {
  nama: string;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const [buka, setBuka] = useState(false);

  const keluar = async () => {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    window.location.href = "/";
  };

  return (
    <div className="flex flex-col gap-4 lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-56 lg:shrink-0">
        <div className="rounded-2xl border-2 border-white/20 bg-indigo-950/60 p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-wide text-sky-500">Mode Guru</p>
              <p className="truncate text-sm font-bold text-yellow-200">{nama}</p>
            </div>
            <button
              onClick={() => setBuka(!buka)}
              className="rounded-lg bg-white/5 px-2 py-1 text-xs lg:hidden"
            >
              {buka ? "✕" : "☰"}
            </button>
          </div>

          <nav className={`mt-3 space-y-1 ${buka ? "block" : "hidden lg:block"}`}>
            {MENU.map((m) => {
              const aktif = path === m.href;
              return (
                <Link
                  key={m.href}
                  href={m.href}
                  onClick={() => setBuka(false)}
                  className={`block rounded-xl px-3 py-2 text-sm font-bold transition ${
                    aktif
                      ? "bg-yellow-300 text-indigo-950"
                      : "text-sky-100 hover:bg-white/15"
                  }`}
                >
                  {m.icon} {m.label}
                </Link>
              );
            })}
            <Link
              href="/"
              className="mt-2 block rounded-xl bg-white/10 px-3 py-2 text-sm font-bold text-sky-100 hover:bg-white/20"
            >
              🎓 Halaman Siswa
            </Link>
            <button
              onClick={keluar}
              className="block w-full rounded-xl bg-rose-500/25 px-3 py-2 text-left text-sm font-bold text-rose-100 hover:bg-rose-500/40"
            >
              🚪 Keluar
            </button>
          </nav>
        </div>
      </aside>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
