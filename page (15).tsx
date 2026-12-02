"use client";

import { useCallback, useEffect, useState } from "react";
import { Card, SectionTitle, Button } from "@/components/ui";
import { Kosong } from "../page";

type Kelas = {
  id: string;
  name: string;
  description: string | null;
  joinCode: string;
  archived: boolean;
  studentCount: number;
};

export default function KelasPage() {
  const [data, setData] = useState<Kelas[]>([]);
  const [loading, setLoading] = useState(true);
  const [nama, setNama] = useState("");
  const [desk, setDesk] = useState("");
  const [pesan, setPesan] = useState("");
  const [siswaBaru, setSiswaBaru] = useState<Record<string, { n: string; a: string }>>({});

  const muat = useCallback(async () => {
    setLoading(true);
    const r = await fetch("/api/teacher/classes");
    const j = await r.json();
    setData(j.data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    muat();
  }, [muat]);

  const buat = async () => {
    if (!nama.trim()) return;
    const r = await fetch("/api/teacher/classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create", name: nama, description: desk }),
    });
    if (r.ok) {
      setNama("");
      setDesk("");
      setPesan("✅ Kelas berhasil dibuat dan tersimpan di database.");
      muat();
    } else setPesan("⚠️ Gagal membuat kelas.");
  };

  const tambahSiswa = async (classId: string) => {
    const s = siswaBaru[classId];
    if (!s?.n?.trim()) return;
    const r = await fetch("/api/teacher/classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "add-student", classId, fullName: s.n, absen: s.a }),
    });
    if (r.ok) {
      setSiswaBaru((x) => ({ ...x, [classId]: { n: "", a: "" } }));
      muat();
    }
  };

  const arsip = async (id: string) => {
    if (!confirm("Arsipkan kelas ini? Riwayat hasil belajar TIDAK akan dihapus.")) return;
    await fetch("/api/teacher/classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "archive", id }),
    });
    muat();
  };

  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle icon="🏫" title="Buat Kelas Baru" />
        <div className="flex flex-wrap gap-2">
          <input
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Nama kelas, misal VIII A"
            className="min-w-[10rem] flex-1 rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm"
          />
          <input
            value={desk}
            onChange={(e) => setDesk(e.target.value)}
            placeholder="Deskripsi (opsional)"
            className="min-w-[10rem] flex-1 rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm"
          />
          <Button variant="yellow" onClick={buat}>
            ➕ Buat Kelas
          </Button>
        </div>
        {pesan && <p className="mt-2 text-sm text-emerald-200">{pesan}</p>}
      </Card>

      {loading ? (
        <Card>⏳ Memuat…</Card>
      ) : data.length === 0 ? (
        <Card>
          <Kosong teks="Belum ada kelas. Buat kelas pertamamu di atas." />
        </Card>
      ) : (
        data.map((k) => (
          <Card key={k.id} className={k.archived ? "opacity-60" : ""}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-xl font-extrabold text-yellow-200">
                  {k.name} {k.archived && <span className="text-xs">(diarsipkan)</span>}
                </h3>
                <p className="text-sm text-sky-100">{k.description || "Tanpa deskripsi"}</p>
                <p className="mt-1 text-xs text-sky-300">👥 {k.studentCount} siswa terdaftar</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase text-sky-300">Kode kelas</p>
                <p className="font-mono text-xl font-extrabold tracking-widest text-emerald-300">
                  {k.joinCode}
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2 border-t border-white/15 pt-3">
              <input
                value={siswaBaru[k.id]?.n ?? ""}
                onChange={(e) =>
                  setSiswaBaru((x) => ({
                    ...x,
                    [k.id]: { n: e.target.value, a: x[k.id]?.a ?? "" },
                  }))
                }
                placeholder="Nama siswa baru"
                className="min-w-[9rem] flex-1 rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm"
              />
              <input
                value={siswaBaru[k.id]?.a ?? ""}
                onChange={(e) =>
                  setSiswaBaru((x) => ({
                    ...x,
                    [k.id]: { n: x[k.id]?.n ?? "", a: e.target.value },
                  }))
                }
                placeholder="Absen"
                className="w-20 rounded-xl border-2 border-white/20 bg-indigo-950/60 px-3 py-2 text-sm"
              />
              <Button onClick={() => tambahSiswa(k.id)}>➕ Tambah Siswa</Button>
              {!k.archived && (
                <button
                  onClick={() => arsip(k.id)}
                  className="rounded-2xl bg-rose-500/25 px-3 py-2 text-sm font-bold text-rose-100"
                >
                  📦 Arsipkan
                </button>
              )}
            </div>
          </Card>
        ))
      )}
    </div>
  );
}
