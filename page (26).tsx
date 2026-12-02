"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getTopic } from "@/content";
import { useProgress } from "@/lib/progress";
import { Card, SectionTitle, LinkButton, Button } from "@/components/ui";
import QuestionCard from "@/components/QuestionCard";

export default function GaleriPage() {
  const { slug } = useParams<{ slug: string }>();
  const topic = getTopic(slug);
  const { setMenuProgress, log } = useProgress();
  const [aktif, setAktif] = useState(0);
  const [bukaJawab, setBukaJawab] = useState<Record<string, boolean>>({});
  const [dilihat, setDilihat] = useState<number[]>([0]);

  useEffect(() => {
    if (!topic?.galeri) return;
    setMenuProgress(topic.slug, "galeri", Math.round((100 * dilihat.length) / topic.galeri.length));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dilihat.length, slug]);

  if (!topic) return <p>Subbab tidak ditemukan.</p>;
  const g = topic.galeri;
  if (!g || g.length === 0)
    return (
      <Card>
        <p className="text-sm">Galeri budaya belum tersedia untuk subbab ini.</p>
      </Card>
    );

  const item = g[aktif];

  const pilih = (i: number) => {
    setAktif(i);
    if (!dilihat.includes(i)) {
      setDilihat((d) => [...d, i]);
      log(`Membuka galeri budaya: ${g[i].nama}`);
    }
  };

  return (
    <div className="space-y-5">
      <Card className="border-yellow-300/30 bg-gradient-to-br from-amber-600/30 to-rose-700/25">
        <SectionTitle
          icon="🏛️"
          title="Galeri Budaya Salatiga"
          sub={`Telusuri ${g.length} objek budaya dan temukan kaitannya dengan ${topic.title}.`}
        />
        <p className="text-sm text-white/95">
          Matematika tidak hanya ada di buku. Pola, susunan, dan perhitungan juga hidup dalam
          budaya dan keseharian masyarakat Salatiga. Ketuk setiap kartu untuk menjelajah.
        </p>
        <p className="mt-2 text-xs text-sky-200/80">
          📖 Dijelajahi: {dilihat.length}/{g.length} objek budaya.
        </p>
      </Card>

      {/* Pemilih objek budaya */}
      <div className="flex flex-wrap gap-2">
        {g.map((x, i) => (
          <button
            key={x.id}
            onClick={() => pilih(i)}
            className={`rounded-2xl border-2 px-3.5 py-2 text-xs font-bold transition hover:scale-105 sm:text-sm ${
              aktif === i
                ? "border-yellow-300 bg-yellow-400 text-blue-950"
                : dilihat.includes(i)
                  ? "border-emerald-300/50 bg-emerald-500/25 text-emerald-50"
                  : "border-white/20 bg-white/10 text-sky-100 hover:bg-white/20"
            }`}
          >
            {x.emoji} {x.nama}
          </button>
        ))}
      </div>

      {/* Kartu objek budaya */}
      <div className={`rounded-[1.5rem] border-2 bg-gradient-to-br p-5 ${item.warna}`}>
        <h2 className="font-display text-2xl font-extrabold text-white">
          {item.emoji} {item.nama}
        </h2>

        {/* Visual pola */}
        <div className="mt-3 overflow-x-auto rounded-xl bg-indigo-950/70 p-4">
          <pre className="font-mono text-[11px] leading-relaxed text-cyan-200 sm:text-sm">
            {item.visual.join("\n")}
          </pre>
        </div>
        <p className="mt-1.5 text-xs italic text-white/85">{item.visualKet}</p>

        {/* Informasi budaya */}
        <div className="mt-3 rounded-2xl bg-black/25 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-yellow-200">
            📜 Tentang budaya ini
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-white/95">{item.info}</p>
          <ul className="mt-2 space-y-1 text-sm text-white/90">
            {item.ciri.map((c) => (
              <li key={c}>• {c}</li>
            ))}
          </ul>
        </div>

        {/* Kaitan matematika */}
        <div className="mt-3 rounded-2xl border-2 border-yellow-300/40 bg-yellow-300/15 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-yellow-200">
            🧮 Hubungannya dengan {topic.title}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-white">{item.kaitan}</p>
        </div>

        {/* Pertanyaan eksplorasi */}
        <div className="mt-3 rounded-2xl bg-black/25 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-yellow-200">
            💭 Ayo Eksplorasi
          </p>
          <div className="mt-2 space-y-2">
            {item.eksplorasi.map((e, i) => {
              const key = `${item.id}-${i}`;
              return (
                <div key={key} className="rounded-xl bg-white/10 p-3">
                  <p className="text-sm font-medium text-white">
                    {i + 1}. {e.tanya}
                  </p>
                  <Button
                    variant="ghost"
                    className="mt-2"
                    onClick={() => setBukaJawab((b) => ({ ...b, [key]: !b[key] }))}
                  >
                    {bukaJawab[key] ? "Tutup petunjuk" : "💡 Lihat petunjuk"}
                  </Button>
                  {bukaJawab[key] && (
                    <p className="mt-2 rounded-xl bg-emerald-500/25 px-3 py-2 text-sm text-emerald-50">
                      {e.petunjuk}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-white/75">
            Coba jawab sendiri dulu di buku catatanmu sebelum membuka petunjuk.
          </p>
        </div>

        {/* Latihan soal berbasis budaya */}
        {item.latihan && item.latihan.length > 0 && (
          <div className="mt-3 rounded-2xl border-2 border-emerald-300/50 bg-emerald-600/25 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-100">
              ✏️ Latihan Soal Berbasis Budaya Salatiga
            </p>
            <p className="mt-1 text-sm text-white/95">
              Terapkan konsep {topic.title} pada konteks {item.nama}. Jawab, lalu periksa
              jawabanmu untuk melihat pembahasannya.
            </p>
            <div className="mt-3 space-y-3">
              {item.latihan.map((q, i) => (
                <QuestionCard
                  key={q.id}
                  q={q}
                  index={i}
                  topicSlug={topic.slug}
                  points={10}
                  hideLevel
                  onCorrect={() => {
                    setMenuProgress(topic.slug, "galeri", 100);
                    log(`Menjawab benar latihan budaya: ${item.nama}`);
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Navigasi antar objek */}
        <div className="mt-4 flex flex-wrap gap-2">
          {aktif > 0 && (
            <Button variant="ghost" onClick={() => pilih(aktif - 1)}>
              ← {g[aktif - 1].emoji} {g[aktif - 1].nama}
            </Button>
          )}
          {aktif < g.length - 1 && (
            <Button variant="yellow" onClick={() => pilih(aktif + 1)}>
              {g[aktif + 1].emoji} {g[aktif + 1].nama} →
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <LinkButton href={`/subbab/${topic.slug}/materi`}>← Materi</LinkButton>
        <LinkButton href={`/subbab/${topic.slug}/games`} variant="yellow">
          Lanjut ke Games 🎮
        </LinkButton>
      </div>
    </div>
  );
}
