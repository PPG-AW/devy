"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProgress } from "@/lib/progress";
import { Animal } from "./Animals";

const KELAS = ["VIII A", "VIII B", "VIII C", "VIII D", "VIII E", "VIII F"];

const AVATARS = ["🦊", "🐨", "🐯", "🦉", "🐙", "🦄", "🐼", "🐥"];

export default function Gate({ children }: { children: React.ReactNode }) {
  const { state, setProfile } = useProgress();
  const pathname = usePathname();
  const [nama, setNama] = useState("");
  const [absen, setAbsen] = useState("");
  const [kelas, setKelas] = useState("");
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [err, setErr] = useState("");

  // Mode Guru memakai autentikasi sendiri (Supabase Auth / sesi guru),
  // jadi gerbang identitas siswa TIDAK boleh menghalanginya.
  if (pathname?.startsWith("/guru")) return <>{children}</>;

  if (state.name && state.absen && state.kelas) return <>{children}</>;

  const masuk = () => {
    if (!nama.trim()) return setErr("Nama belum diisi ya 😊");
    if (!absen.trim() || Number.isNaN(Number(absen))) return setErr("Nomor absen harus berupa angka 🔢");
    if (!kelas) return setErr("Pilih kelasmu dulu 🏫");
    setProfile({ name: `${avatar} ${nama.trim()}`, absen: absen.trim(), kelas });
  };

  return (
    <div className="relative z-10 mx-auto max-w-5xl px-1 py-4">
      <div className="anim-pop overflow-hidden rounded-[2rem] border-4 border-yellow-300/60 bg-gradient-to-br from-indigo-800/80 via-violet-800/70 to-sky-800/70 shadow-[0_20px_60px_-20px_rgba(250,204,21,0.5)]">
        <div className="relative h-52 w-full sm:h-72">
          <Image
            src="/images/salatiga-hero.jpg"
            alt="Ilustrasi Salatiga: Tugu Jam Tamansari, Gunung Merbabu dan Merapi, Rawa Pening, Kirab Budaya, wayang, dan Pasar Raya"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-950 via-indigo-950/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-3 px-5 text-center">
            <h1
              data-teks="RuangMatika"
              className="logo-3d logo-3d-xl text-4xl sm:text-6xl"
            >
              RuangMatika
            </h1>
            <p className="font-display text-sm text-yellow-200 sm:text-lg">
              ✨ Explore, Solve, and Level Up! ✨
            </p>
            <p className="mt-1 text-[11px] text-sky-100 sm:text-sm">
              Petualangan Matematika <strong>Pola Bilangan</strong> rasa Salatiga 🏔️🛶🥁
            </p>
          </div>
          <span className="anim-bob absolute left-3 top-3 text-3xl">🎉</span>
          <span className="anim-wiggle absolute right-3 top-3 text-3xl">🧮</span>
        </div>

        <div className="p-5 sm:p-8">
          <div className="mb-4 flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-white/10 p-3 text-sm text-sky-50">
            <Animal id="kucing" mood="senang" size={76} />
            <p className="max-w-sm text-center sm:text-left">
              👋 Halo petualang! Aku <strong className="text-yellow-200">Melon si kucing</strong>,
              temanmu di RuangMatika. Isi identitasmu dulu ya, lalu kita mulai petualangannya!
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="👤 Nama Lengkap">
              <input
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Contoh: Alya Putri"
                className="w-full rounded-2xl border-2 border-white/20 bg-indigo-950/60 px-4 py-3 text-white placeholder:text-sky-300/40 focus:border-yellow-300 focus:outline-none"
              />
            </Field>
            <Field label="🔢 Nomor Absen">
              <input
                value={absen}
                inputMode="numeric"
                onChange={(e) => setAbsen(e.target.value)}
                placeholder="Contoh: 12"
                className="w-full rounded-2xl border-2 border-white/20 bg-indigo-950/60 px-4 py-3 text-white placeholder:text-sky-300/40 focus:border-yellow-300 focus:outline-none"
              />
            </Field>
          </div>

          <Field label="🏫 Kelas" className="mt-4">
            <div className="flex flex-wrap gap-2">
              {KELAS.map((k) => (
                <button
                  key={k}
                  onClick={() => setKelas(k)}
                  className={`rounded-2xl border-2 px-4 py-2 text-sm font-bold transition hover:scale-105 ${
                    kelas === k
                      ? "border-yellow-300 bg-yellow-300 text-indigo-950"
                      : "border-white/20 bg-white/10 text-sky-100"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </Field>

          <Field label="🎭 Pilih Avatar Petualanganmu" className="mt-4">
            <div className="flex flex-wrap gap-2">
              {AVATARS.map((a) => (
                <button
                  key={a}
                  onClick={() => setAvatar(a)}
                  className={`grid h-12 w-12 place-items-center rounded-2xl border-2 text-2xl transition hover:scale-110 ${
                    avatar === a
                      ? "border-yellow-300 bg-yellow-300/30"
                      : "border-white/15 bg-white/10"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </Field>

          {err && (
            <p className="mt-4 rounded-2xl bg-rose-500/20 px-4 py-2 text-sm text-rose-100">{err}</p>
          )}

          <button
            onClick={masuk}
            className="anim-bob mt-6 w-full rounded-2xl bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 px-6 py-4 text-lg font-extrabold text-indigo-950 shadow-lg transition hover:brightness-110"
          >
            🚀 Masuk ke RuangMatika!
          </button>

          <p className="mt-3 text-center text-[11px] text-sky-300/70">
            Identitasmu disimpan di browser ini (localStorage) agar progres belajarmu tidak hilang.
          </p>

          {/* Jalur masuk guru: TIDAK melewati formulir identitas siswa. */}
          <div className="mt-5 border-t-2 border-white/20 pt-4 text-center">
            <p className="text-xs font-semibold text-sky-200">Anda seorang guru?</p>
            <Link
              href="/guru"
              className="mt-2 inline-flex items-center gap-2 rounded-2xl border-2 border-emerald-400 bg-gradient-to-r from-emerald-400 to-teal-400 px-6 py-3 text-base font-extrabold text-white shadow-lg transition hover:scale-105 hover:brightness-110"
            >
              👩‍🏫 Masuk Mode Guru
            </Link>
            <p className="mt-2 text-[11px] text-sky-700/70">
              Guru langsung menuju halaman login guru — tanpa perlu mengisi identitas siswa.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-sm font-bold text-yellow-200">{label}</label>
      {children}
    </div>
  );
}
