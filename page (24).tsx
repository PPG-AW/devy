"use client";

import { useEffect, useState } from "react";
import { TOPICS } from "@/content";
import { Card, SectionTitle, Button, LinkButton, Pill } from "@/components/ui";
import GroupManager from "@/components/GroupManager";
import ModulAjar from "@/components/ModulAjar";

type Row = {
  id: number;
  studentName: string;
  topicSlug: string;
  kind: string;
  level: string | null;
  score: number | null;
  maxScore: number | null;
  createdAt: string;
  payload: Record<string, unknown>;
};

export default function PanduanPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  const load = async () => {
    setLoading(true);
    const res = await fetch(`/api/submissions${filter ? `?topic=${filter}` : ""}`);
    const json = await res.json();
    setRows(json.data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  return (
    <div className="space-y-5">
      <Card className="bg-gradient-to-br from-blue-800/60 to-violet-800/50">
        <SectionTitle
          icon="📖"
          title="Panduan & Papan Guru"
          sub="Penjelasan struktur RuangMatika serta kiriman siswa yang tersimpan di server."
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-white/5 p-4 text-sm">
            <h3 className="font-bold text-yellow-200">Struktur platform</h3>
            <p className="mt-1 text-sky-100/90">
              RuangMatika → 4 Subbab (Barisan Aritmatika, Barisan Geometri, Deret Aritmatika, Deret
              Geometri) → 5 menu: Materi, Games, LKPD, Tugas Rumah, Refleksi. Exit Ticket berdiri
              sendiri sebagai asesmen individu.
            </p>
          </div>
          <div className="rounded-xl bg-white/5 p-4 text-sm">
            <h3 className="font-bold text-yellow-200">Fungsi nyata vs simulasi</h3>
            <ul className="mt-1 space-y-1 text-sky-100/90">
              <li>✅ Nyata: pemeriksaan jawaban, petunjuk bertahap, poin/XP, lencana, progres.</li>
              <li>✅ Nyata (server): kiriman LKPD, Tugas Rumah, Refleksi, Exit Ticket.</li>
              <li>💾 Lokal: XP, lencana, dan progres menu disimpan di localStorage browser ini.</li>
              <li>🧪 Ilustrasi: angka pada soal kontekstual adalah data pembelajaran, bukan data faktual.</li>
              <li>🚫 Tidak ada analisis otomatis berbasis AI — rekomendasi dihitung dari skor jawaban.</li>
            </ul>
          </div>
        </div>
      </Card>

      <ShareCard />

      <RekapRefleksi rows={rows} />

      <ModulAjar />

      <GroupManager />

      <Card>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <SectionTitle icon="🗂️" title="Kiriman Siswa Terbaru" />
        </div>
        <div className="mb-3 flex flex-wrap gap-2">
          <Button variant={filter === "" ? "yellow" : "ghost"} onClick={() => setFilter("")}>
            Semua
          </Button>
          {TOPICS.map((t) => (
            <Button
              key={t.slug}
              variant={filter === t.slug ? "yellow" : "ghost"}
              onClick={() => setFilter(t.slug)}
            >
              {t.emoji} {t.title}
            </Button>
          ))}
          <Button variant="ghost" onClick={load}>🔄 Muat ulang</Button>
        </div>

        {loading ? (
          <p className="text-sm text-sky-200/80">Memuat…</p>
        ) : rows.length === 0 ? (
          <p className="text-sm text-sky-200/80">
            Belum ada kiriman. Minta siswa mengirim LKPD, Tugas Rumah, Refleksi, atau Exit Ticket.
          </p>
        ) : (
          <div className="space-y-2">
            {rows.map((r) => (
              <div key={r.id} className="rounded-xl bg-white/5 p-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <Pill tone="violet">{r.kind}</Pill>
                  <span className="font-semibold text-yellow-200">{r.studentName}</span>
                  <span className="text-sky-200/80">
                    {TOPICS.find((t) => t.slug === r.topicSlug)?.title ?? r.topicSlug}
                  </span>
                  {r.level && <Pill>{r.level}</Pill>}
                  {r.score !== null && (
                    <Pill tone="green">
                      skor {r.score}/{r.maxScore ?? "-"}
                    </Pill>
                  )}
                  <span className="ml-auto text-xs text-sky-300/60">
                    {new Date(r.createdAt).toLocaleString("id-ID")}
                  </span>
                </div>
                <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-blue-950/60 p-2 text-[11px] text-sky-200">
                  {JSON.stringify(r.payload, null, 2)}
                </pre>
              </div>
            ))}
          </div>
        )}
      </Card>

      <LinkButton href="/">← Kembali ke Dashboard</LinkButton>
    </div>
  );
}

/** Rekap Exit Ticket (refleksi perasaan) untuk guru. */
function RekapRefleksi({ rows }: { rows: Row[] }) {
  const ref = rows.filter((r) => r.kind === "exit-ticket");
  const hitung = (label: string) =>
    ref.filter((r) => (r.payload?.perasaan as string) === label).length;

  const PERASAAN = [
    { e: "😄", l: "Sangat senang" },
    { e: "🙂", l: "Senang" },
    { e: "😐", l: "Biasa saja" },
    { e: "😕", l: "Masih bingung" },
    { e: "😔", l: "Masih kesulitan" },
  ];

  return (
    <Card className="border-pink-300/40 bg-gradient-to-br from-pink-600/25 to-violet-700/20">
      <SectionTitle
        icon="🎫"
        title="Rekap Exit Ticket — Perasaan & Pesan Siswa"
        sub="Refleksi penutup tiap subbab. Gunakan untuk merancang pembelajaran berikutnya."
      />

      <div className="mb-3 flex flex-wrap gap-2">
        {PERASAAN.map((p) => (
          <span
            key={p.l}
            className="rounded-full border-2 border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white"
          >
            {p.e} {p.l}: <span className="text-yellow-300">{hitung(p.l)}</span>
          </span>
        ))}
      </div>

      {ref.length === 0 ? (
        <p className="text-sm text-sky-200/80">
          Belum ada Exit Ticket yang masuk. Minta siswa membuka menu 🎫 Exit Ticket di akhir
          pembelajaran.
        </p>
      ) : (
        <div className="max-h-96 space-y-2 overflow-y-auto pr-1">
          {ref.map((r) => (
            <div key={r.id} className="rounded-2xl bg-white/10 p-3 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xl">{(r.payload?.perasaanEmoji as string) ?? "🎫"}</span>
                <strong className="text-yellow-200">{r.studentName}</strong>
                <span className="text-xs text-sky-200">
                  {(r.payload?.kelas as string) || "-"} · absen{" "}
                  {(r.payload?.absen as string) || "-"}
                </span>
                <Pill tone="violet">{(r.payload?.perasaan as string) || "-"}</Pill>
                <span className="ml-auto text-xs text-sky-300/70">
                  {new Date(r.createdAt).toLocaleString("id-ID")}
                </span>
              </div>
              <p className="mt-1.5 rounded-xl bg-black/25 px-3 py-2 text-white/95">
                <span className="text-[11px] font-bold uppercase text-sky-300">Dipelajari: </span>
                {(r.payload?.dipelajari as string) || "—"}
              </p>
              <p className="mt-1 rounded-xl bg-black/25 px-3 py-2 text-white/95">
                <span className="text-[11px] font-bold uppercase text-sky-300">
                  Pesan untuk pembelajaran berikutnya:{" "}
                </span>
                {(r.payload?.pesanBerikutnya as string) || "—"}
              </p>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

function ShareCard() {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setUrl(window.location.origin);
  }, []);

  const pesan = `Halo anak-anak! 👋\nAyo belajar Pola Bilangan di RuangMatika — Explore, Solve, and Level Up! 🚀\n\nBuka link ini: ${url}\n\nIsi nama, nomor absen, dan kelasmu, lalu mulai petualangan di Peta Salatiga. Selamat belajar! 🎉`;

  return (
    <Card className="border-emerald-300/40 bg-gradient-to-br from-emerald-600/30 to-teal-700/20">
      <SectionTitle
        icon="📣"
        title="Bagikan ke Siswa"
        sub="Salin tautan berikut lalu kirim ke grup kelas. Siswa cukup membuka link, mengisi nama, absen, dan kelas."
      />
      <div className="flex flex-wrap items-center gap-2">
        <input
          readOnly
          value={url}
          onFocus={(e) => e.currentTarget.select()}
          className="min-w-[14rem] flex-1 rounded-2xl border-2 border-white/15 bg-indigo-950/60 px-4 py-2.5 text-sm text-yellow-200"
        />
        <Button
          variant="yellow"
          onClick={() => {
            navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
        >
          {copied ? "✅ Tersalin!" : "🔗 Salin Tautan"}
        </Button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(pesan)}`}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-2 text-sm font-bold text-white shadow-md transition hover:scale-[1.03]"
        >
          💬 Kirim via WhatsApp
        </a>
      </div>
      <div className="mt-4 grid gap-2 text-sm text-emerald-50 sm:grid-cols-2">
        <div className="rounded-xl bg-white/10 p-3">
          <strong className="text-yellow-200">Cara pakai di kelas</strong>
          <ol className="mt-1 list-decimal space-y-0.5 pl-4">
            <li>Siswa membuka tautan di HP/laptop masing-masing.</li>
            <li>Mengisi nama, nomor absen, kelas, dan memilih avatar.</li>
            <li>Belajar: Materi → Games → LKPD → Tugas Rumah → Refleksi.</li>
            <li>Menutup pembelajaran dengan Exit Ticket.</li>
          </ol>
        </div>
        <div className="rounded-xl bg-white/10 p-3">
          <strong className="text-yellow-200">Jika satu perangkat dipakai bergantian</strong>
          <p className="mt-1">
            Tekan tombol <strong>🚪 Ganti Siswa</strong> di pojok kanan atas sebelum siswa
            berikutnya memakai. Kiriman LKPD, Tugas, Refleksi, dan Exit Ticket tetap tersimpan di
            server dan muncul pada daftar di bawah.
          </p>
        </div>
      </div>
    </Card>
  );
}
