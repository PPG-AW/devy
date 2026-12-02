"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getTopic, MENUS } from "@/content";
import { useProgress } from "@/lib/progress";
import { Card, ProgressBar, Pill } from "@/components/ui";
import { LEVELS } from "@/content/types";

export default function TopicHub() {
  const params = useParams<{ slug: string }>();
  const topic = getTopic(params.slug);
  const { topicProgress } = useProgress();
  if (!topic) return <p>Subbab tidak ditemukan.</p>;
  const tp = topicProgress(topic.slug);

  return (
    <div className="space-y-5">
      <Card>
        <Pill tone="yellow">🎯 Fokus belajar</Pill>
        <p className="mt-2 text-sky-100/90">{topic.ringkasan}</p>
        <ul className="mt-3 grid gap-1 text-sm text-sky-200/80 sm:grid-cols-2">
          {topic.tujuan.map((t) => (
            <li key={t}>✔️ {t}</li>
          ))}
        </ul>
      </Card>

      <Card className="border-sky-300/30 bg-sky-500/10">
        <p className="text-sm font-bold text-yellow-200">🧭 Urutan kegiatan subbab ini:</p>
        <p className="mt-1 text-sm text-sky-50">
          Materi → LKPD → Games → Tugas Rumah → Exit Ticket. Ikuti berurutan agar pemahamanmu
          terbangun bertahap.
        </p>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MENUS.map((m, i) => {
          const pct = tp.menus[m.id] ?? 0;
          const isExit = m.id === "exit-ticket";
          return (
            <Link key={m.id} href={`/subbab/${topic.slug}/${m.id}`} className="group">
              <div
                className={`h-full rounded-2xl border-2 p-5 transition hover:-translate-y-1 hover:border-yellow-300/60 ${
                  isExit
                    ? "border-violet-300/40 bg-violet-500/20"
                    : "border-white/10 bg-white/5 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{m.icon}</span>
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-yellow-300 text-sm font-extrabold text-indigo-950">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-bold group-hover:text-yellow-300">{m.name}</h3>
                <p className="mt-1 text-sm text-sky-200/80">{m.desc}</p>
                {isExit && (
                  <p className="mt-1 text-xs text-violet-100">
                    Refleksi perasaan — bukan soal hitungan.
                  </p>
                )}
                <div className="mt-4 flex items-center gap-2">
                  <ProgressBar value={pct} />
                  <span className="text-xs font-bold text-yellow-300">{pct}%</span>
                </div>
              </div>
            </Link>
          );
        })}


      </div>

      <Card>
        <h3 className="text-lg font-bold">🧭 Pilihan Dukungan Belajar (TaRL)</h3>
        <p className="mt-1 text-sm text-sky-200/80">
          Kamu bebas memilih jalur dukungan di menu Materi, Games, LKPD, dan Tugas Rumah — dan boleh
          berpindah kapan saja sesuai kebutuhanmu hari ini.
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {LEVELS.map((l) => (
            <div key={l.id} className="rounded-xl bg-white/5 p-3">
              <div className="text-xl">{l.icon}</div>
              <div className="font-semibold text-yellow-200">{l.name}</div>
              <p className="text-xs text-sky-200/80">{l.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
