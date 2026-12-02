"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProgress } from "@/lib/progress";

export default function HeaderBar() {
  const { state, logout } = useProgress();
  const pathname = usePathname();

  // Mode Guru punya navigasi sendiri (sidebar), jadi header siswa disembunyikan.
  if (pathname?.startsWith("/guru")) return null;

  return (
    <header className="sticky top-0 z-30 border-b-4 border-yellow-300/40 bg-gradient-to-r from-indigo-900/90 via-violet-900/90 to-sky-900/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5">
        <Link href="/" className="flex items-center gap-2">
          <span className="anim-wiggle grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-yellow-300 to-orange-500 text-xl shadow-lg">
            🤖
          </span>
          <span>
            <span
              data-teks="RuangMatika"
              className="logo-3d block text-lg leading-none"
            >
              RuangMatika
            </span>
            <span className="block text-[10px] font-semibold text-yellow-200">
              Explore, Solve, and Level Up!
            </span>
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          {state.name && (
            <span className="rounded-full border border-emerald-300/40 bg-emerald-400/20 px-3 py-1.5 text-emerald-100">
              {state.name} · No {state.absen} · {state.kelas}
            </span>
          )}
          <span className="rounded-full border border-yellow-300/40 bg-yellow-400/20 px-3 py-1.5 text-yellow-100">
            ⭐ {state.xp} XP
          </span>
          <Link
            href="/"
            className="rounded-full bg-white/10 px-3 py-1.5 text-sky-100 hover:bg-white/20"
          >
            🏠 Dashboard
          </Link>
          <Link
            href="/panduan"
            className="rounded-full bg-white/10 px-3 py-1.5 text-sky-100 hover:bg-white/20"
          >
            📖 Panduan
          </Link>
          <Link
            href="/guru"
            className="rounded-full bg-emerald-500/40 px-3 py-1.5 text-emerald-50 hover:bg-emerald-500/60"
          >
            👩‍🏫 Mode Guru
          </Link>
          <button
            onClick={() => {
              if (confirm("Keluar dan ganti identitas siswa? Progres belajar di perangkat ini tetap tersimpan.")) {
                logout();
              }
            }}
            className="rounded-full bg-rose-500/30 px-3 py-1.5 text-rose-100 hover:bg-rose-500/50"
          >
            🚪 Ganti Siswa
          </button>
        </div>
      </div>
    </header>
  );
}
