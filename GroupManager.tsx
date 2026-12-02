"use client";

import { useEffect, useState } from "react";
import { LEVELS, type Level } from "@/content/types";
import { Card, SectionTitle, Button } from "./ui";

type Row = { name: string; level: Level };

const LEVEL_BG: Record<Level, string> = {
  penguatan: "bg-emerald-500/25 border-emerald-300/50",
  mandiri: "bg-sky-500/25 border-sky-300/50",
  tantangan: "bg-amber-500/25 border-amber-300/50",
};

export default function GroupManager() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [bulk, setBulk] = useState("");

  const load = async () => {
    setLoading(true);
    const r = await fetch("/api/groups");
    const j = await r.json();
    setRows((j.data ?? []).map((g: Row) => ({ name: g.name, level: g.level })));
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const save = async () => {
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/groups", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ groups: rows }),
      });
      if (!res.ok) throw new Error();
      setMsg("✅ Daftar kelompok tersimpan. Siswa langsung mendapat LKPD sesuai levelnya.");
      await load();
    } catch {
      setMsg("⚠️ Gagal menyimpan. Coba lagi.");
    } finally {
      setSaving(false);
    }
  };

  const applyBulk = () => {
    const names = bulk
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    if (names.length === 0) return;
    const cycle: Level[] = ["penguatan", "mandiri", "tantangan"];
    setRows(
      names.map((name, i) => ({
        name,
        level: rows.find((r) => r.name === name)?.level ?? cycle[i % 3],
      })),
    );
    setBulk("");
    setMsg("📋 Nama kelompok dimuat. Atur levelnya lalu tekan Simpan.");
  };

  const counts = LEVELS.map((l) => ({
    ...l,
    n: rows.filter((r) => r.level === l.id).length,
  }));

  return (
    <Card className="border-violet-300/40 bg-gradient-to-br from-violet-700/30 to-indigo-800/20">
      <SectionTitle
        icon="👥"
        title="Daftar Kelompok & Level LKPD"
        sub="Atur nama kelompok dan levelnya. Saat siswa memilih nama kelompoknya di menu LKPD, soal sesuai level akan muncul otomatis."
      />

      {loading ? (
        <p className="text-sm text-sky-200/80">Memuat…</p>
      ) : (
        <>
          <div className="mb-3 flex flex-wrap gap-2">
            {counts.map((c) => (
              <span
                key={c.id}
                className={`rounded-full border px-3 py-1 text-xs font-bold ${LEVEL_BG[c.id]}`}
              >
                {c.icon} {c.name}: {c.n} kelompok
              </span>
            ))}
          </div>

          <div className="space-y-2">
            {rows.map((r, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center gap-2 rounded-2xl border-2 border-white/15 bg-white/8 p-2.5"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/15 text-sm font-bold">
                  {i + 1}
                </span>
                <input
                  value={r.name}
                  onChange={(e) =>
                    setRows((x) => x.map((v, j) => (j === i ? { ...v, name: e.target.value } : v)))
                  }
                  placeholder="Nama kelompok"
                  className="min-w-[10rem] flex-1 rounded-xl border-2 border-white/15 bg-indigo-950/60 px-3 py-2 text-sm focus:border-yellow-300 focus:outline-none"
                />
                <div className="flex gap-1">
                  {LEVELS.map((l) => (
                    <button
                      key={l.id}
                      onClick={() =>
                        setRows((x) => x.map((v, j) => (j === i ? { ...v, level: l.id } : v)))
                      }
                      title={l.name}
                      className={`rounded-xl border-2 px-2.5 py-1.5 text-xs font-bold transition ${
                        r.level === l.id
                          ? LEVEL_BG[l.id] + " text-white"
                          : "border-white/10 bg-white/5 text-sky-200/60"
                      }`}
                    >
                      {l.icon} {l.name.split(" ")[0]}
                    </button>
                  ))}
                  <button
                    onClick={() => setRows((x) => x.filter((_, j) => j !== i))}
                    className="rounded-xl bg-rose-500/25 px-2.5 py-1.5 text-xs font-bold text-rose-100 hover:bg-rose-500/40"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              variant="ghost"
              onClick={() => setRows((x) => [...x, { name: `Kelompok ${x.length + 1}`, level: "mandiri" }])}
            >
              ➕ Tambah kelompok
            </Button>
            <Button variant="yellow" onClick={save} disabled={saving}>
              {saving ? "Menyimpan…" : "💾 Simpan Daftar Kelompok"}
            </Button>
          </div>

          <div className="mt-4 rounded-2xl bg-black/25 p-3">
            <p className="text-xs font-bold text-yellow-200">
              📋 Tempel daftar nama kelompok sekaligus (satu nama per baris)
            </p>
            <textarea
              rows={4}
              value={bulk}
              onChange={(e) => setBulk(e.target.value)}
              placeholder={"Contoh:\nKelompok Merbabu\nKelompok Rawa Pening\nKelompok Batik\n…"}
              className="mt-2 w-full rounded-xl border-2 border-white/15 bg-indigo-950/60 px-3 py-2 text-sm placeholder:text-sky-300/40 focus:border-yellow-300 focus:outline-none"
            />
            <Button variant="ghost" className="mt-2" onClick={applyBulk}>
              ⬇️ Muat nama ke daftar
            </Button>
            <p className="mt-2 text-[11px] text-sky-300/70">
              Level akan diisi bergiliran (Penguatan → Mandiri → Tantangan) dan masih bisa Anda ubah
              satu per satu sebelum disimpan.
            </p>
          </div>

          {msg && <p className="mt-3 rounded-xl bg-white/10 px-3 py-2 text-sm">{msg}</p>}
        </>
      )}
    </Card>
  );
}
