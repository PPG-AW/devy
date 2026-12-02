"use client";

import { useState } from "react";
import { Card, Button } from "@/components/ui";
import { Animal } from "@/components/Animals";

export default function LoginGuru() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [fullName, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setSandi] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const kirim = async () => {
    setBusy(true);
    setErr("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: mode, fullName, email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErr(json.error ?? "Terjadi kesalahan.");
        return;
      }
      window.location.reload();
    } catch {
      setErr("Tidak dapat terhubung ke server. Periksa koneksi lalu coba lagi.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-md py-6">
      <Card className="border-yellow-300/50 bg-gradient-to-br from-indigo-800/70 to-violet-800/60">
        <div className="flex items-center gap-3">
          <Animal id="beruang" mood="senang" size={84} />
          <div>
            <h1 className="font-display text-2xl font-extrabold text-white/95">
              👩‍🏫 Mode Guru{" "}
              <span data-teks="RuangMatika" className="logo-3d">
                RuangMatika
              </span>
            </h1>
            <p className="text-sm text-sky-100">
              Masuk untuk mengelola kelas, tugas, dan hasil belajar siswa.
            </p>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          {(["login", "register"] as const).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setErr("");
              }}
              className={`flex-1 rounded-2xl border-2 px-3 py-2 text-sm font-bold transition ${
                mode === m
                  ? "border-yellow-300 bg-yellow-300 text-indigo-950"
                  : "border-white/20 bg-white/5 text-sky-100"
              }`}
            >
              {m === "login" ? "Masuk" : "Daftar Akun Guru"}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-3">
          {mode === "register" && (
            <Field label="Nama lengkap guru">
              <input
                value={fullName}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Contoh: Ibu Sinta, S.Pd."
                className={inputCls}
              />
            </Field>
          )}
          <Field label="Email">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="guru@sekolah.sch.id"
              className={inputCls}
            />
          </Field>
          <Field label="Kata sandi">
            <input
              type="password"
              value={password}
              onChange={(e) => setSandi(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && kirim()}
              placeholder="Minimal 6 karakter"
              className={inputCls}
            />
          </Field>
        </div>

        {err && (
          <p className="mt-3 rounded-xl bg-rose-500/25 px-3 py-2 text-sm text-rose-50">⚠️ {err}</p>
        )}

        <Button variant="yellow" className="mt-4 w-full" onClick={kirim} disabled={busy}>
          {busy ? "Memproses…" : mode === "login" ? "🔐 Masuk" : "✨ Buat Akun Guru"}
        </Button>

        <p className="mt-3 text-xs text-sky-200/80">
          Akun guru dibuat melalui jalur pendaftaran ini. Peran guru ditetapkan oleh server —
          pengguna tidak dapat menaikkan perannya sendiri.
        </p>
        <a href="/" className="mt-3 block text-center text-xs text-yellow-300 underline">
          ← Kembali ke halaman siswa
        </a>
      </Card>
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm text-white placeholder:text-sky-300/40 focus:border-yellow-300 focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-bold text-yellow-200">{label}</label>
      {children}
    </div>
  );
}
