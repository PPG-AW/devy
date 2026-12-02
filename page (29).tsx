"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getTopic } from "@/content";
import { LEVELS, type Level } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { Card, SectionTitle, LinkButton, Button, Pill } from "@/components/ui";
import QuestionCard from "@/components/QuestionCard";
import JenisPolaExplorer from "@/components/JenisPolaExplorer";
import DeepLearningFlow from "@/components/DeepLearningFlow";
import PblFlow from "@/components/PblFlow";
import { PenemuanRumusCard, PerbedaanCard } from "@/components/PenemuanRumus";

export default function MateriPage() {
  const { slug } = useParams<{ slug: string }>();
  const topic = getTopic(slug);
  const { setMenuProgress, log, award, topicProgress } = useProgress();
  const [level, setLevel] = useState<Level>("penguatan");
  const [openContoh, setOpenContoh] = useState<number | null>(0);

  useEffect(() => {
    if (!topic) return;
    setMenuProgress(topic.slug, "materi", 40);
    award("penjelajah");
    log(`Membuka Materi ${topic.title}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (!topic) return <p>Subbab tidak ditemukan.</p>;
  const tp = topicProgress(topic.slug);
  const latihanSelesai = topic.latihan.filter((q) => tp.solved.includes(q.id)).length;

  return (
    <div className="space-y-5">
      <Card>
        <SectionTitle icon="🎯" title="Tujuan Pembelajaran" />
        <ul className="grid gap-1.5 text-sm text-sky-100/90 sm:grid-cols-2">
          {topic.tujuan.map((t) => (
            <li key={t} className="rounded-lg bg-white/5 px-3 py-2">✔️ {t}</li>
          ))}
        </ul>
      </Card>

      {topic.pbl && (
        <Card className="border-rose-300/40 bg-gradient-to-br from-rose-600/25 to-violet-700/15">
          <SectionTitle
            icon="🧠"
            title="Belajar dengan Problem Based Learning (PBL)"
            sub="Kita mulai dari MASALAH nyata, lalu menyelidiki sampai menemukan sendiri rumusnya. Ikuti lima sintaks berikut secara berurutan."
          />
          <PblFlow
            pbl={topic.pbl}
            slug={topic.slug}
            onProgress={(p) => setMenuProgress(topic.slug, "materi", p)}
          />
        </Card>
      )}

      <Card className="border-yellow-300/30 bg-yellow-300/10">
        <SectionTitle icon="❓" title="Pertanyaan Pemantik" />
        <p className="font-medium text-white">{topic.pemantik.question}</p>
        <p className="mt-2 text-sm text-yellow-100/90">{topic.pemantik.context}</p>
      </Card>

      <Card>
        <SectionTitle
          icon="🧭"
          title="Pilih Dukungan Belajarmu (TaRL)"
          sub="Kamu bisa berpindah jalur kapan saja. Tidak ada label siswa pintar atau lemah di sini."
        />
        <div className="grid gap-2 sm:grid-cols-3">
          {LEVELS.map((l) => (
            <button
              key={l.id}
              onClick={() => setLevel(l.id)}
              className={`rounded-xl border p-3 text-left transition ${
                level === l.id
                  ? "border-yellow-300 bg-yellow-300/15"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
              }`}
            >
              <div className="text-lg">{l.icon}</div>
              <div className="text-sm font-bold">{l.name}</div>
              <p className="text-[11px] text-sky-200/80">{l.desc}</p>
            </button>
          ))}
        </div>
        <div className="mt-3 rounded-xl bg-blue-950/50 p-3 text-sm text-sky-100/90">
          {level === "penguatan" &&
            "🌱 Saran: baca konsep langkah 1–2 pelan-pelan, isi tabel pola, lalu kerjakan latihan bertanda 🌱 dulu."}
          {level === "mandiri" &&
            "🚀 Saran: cermati contoh soal, lalu coba latihan 🚀 tanpa membuka petunjuk lebih dulu."}
          {level === "tantangan" &&
            "🏆 Saran: langsung ke contoh kedua dan soal 🏆. Coba temukan lebih dari satu strategi penyelesaian."}
        </div>
      </Card>

      <Card>
        <SectionTitle icon="📘" title="Penjelasan Konsep Bertahap" />
        <div className="space-y-3">
          {topic.konsep.map((k) => (
            <div key={k.title} className="rounded-xl bg-white/5 p-4">
              <h3 className="font-bold text-yellow-200">{k.title}</h3>
              <p className="mt-1 text-sm text-sky-100/90">{k.body}</p>
              {k.extra && (
                <ul className="mt-2 flex flex-wrap gap-2">
                  {k.extra.map((e) => (
                    <li key={e} className="rounded-lg bg-blue-950/60 px-2.5 py-1 font-mono text-xs text-sky-200">
                      {e}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Card>

      {topic.jenisPola && (
        <Card className="border-cyan-300/40 bg-gradient-to-br from-cyan-600/25 to-teal-700/15">
          <SectionTitle
            icon="🧭"
            title="Alur Belajar Mendalam"
            sub="Tiga pengalaman belajar: Memahami → Mengaplikasikan → Merefleksi."
          />
          <DeepLearningFlow />
        </Card>
      )}

      {topic.jenisPola && (
        <Card className="border-pink-300/40 bg-gradient-to-br from-pink-600/25 to-rose-700/15">
          <SectionTitle
            icon="🔷"
            title="Jelajahi Lima Jenis Pola Bilangan"
            sub="Pilih jenis pola, amati tabelnya, temukan rumusnya, lalu uji sendiri dengan menggeser nilai n."
          />
          <JenisPolaExplorer
            pola={topic.jenisPola}
            onExplore={() => setMenuProgress(topic.slug, "materi", 55)}
          />
        </Card>
      )}

      {topic.penemuan && (
        <div className="space-y-5">
          <Card className="border-yellow-300/40 bg-gradient-to-br from-sky-600/25 to-violet-700/20">
            <SectionTitle
              icon="🔎"
              title="Aktivitas: Temukan Sendiri Rumus Suku ke-n"
              sub="Jangan langsung menghafal rumus! Jawab pertanyaan pemandu satu per satu, dan rumusnya akan terbuka setelah kamu menemukannya sendiri."
            />
          </Card>
          {topic.penemuan.map((p) => (
            <PenemuanRumusCard
              key={p.id}
              data={p}
              onSelesai={() => {
                setMenuProgress(topic.slug, "materi", 70);
                log(`Menyelesaikan penemuan rumus ${p.judul} (${topic.title})`);
              }}
            />
          ))}
        </div>
      )}

      {topic.perbedaan && (
        <Card className="border-amber-300/40 bg-gradient-to-br from-amber-500/20 to-orange-700/15">
          <SectionTitle
            icon="⚖️"
            title="Apa Perbedaan Barisan Aritmatika dan Barisan Geometri?"
            sub="Kenali polanya dulu, baru pilih rumusnya."
          />
          <PerbedaanCard data={topic.perbedaan} />
        </Card>
      )}

      {topic.cekPembeda && topic.cekPembeda.length > 0 && (
        <Card>
          <SectionTitle
            icon="🧪"
            title="Cek Cepat: Bisakah Kamu Membedakannya?"
            sub="Dua pertanyaan singkat untuk memastikan kamu dapat memilih rumus yang tepat."
          />
          <div className="space-y-3">
            {topic.cekPembeda.map((q, i) => (
              <QuestionCard
                key={q.id}
                q={q}
                index={i}
                topicSlug={topic.slug}
                points={10}
                hideLevel
                onCorrect={() => {
                  setMenuProgress(topic.slug, "materi", 85);
                  log(`Menjawab benar cek pembeda ${topic.title}`);
                }}
              />
            ))}
          </div>
        </Card>
      )}

      <Card className="border-sky-300/30 bg-sky-400/10">
        <SectionTitle icon="🧮" title="Rumus Utama" />
        <div className="rounded-xl bg-blue-950/70 p-4 text-center font-mono text-lg text-yellow-200 sm:text-xl">
          {topic.rumus.formula}
        </div>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {topic.rumus.symbols.map((s) => (
            <li key={s.sym} className="rounded-lg bg-white/5 px-3 py-2 text-sm">
              <span className="font-mono font-bold text-yellow-300">{s.sym}</span> = {s.mean}
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <SectionTitle icon="✏️" title="Contoh Soal & Penyelesaian Langkah demi Langkah" />
        <div className="space-y-3">
          {topic.contoh.map((c, i) => (
            <div key={i} className="rounded-xl bg-white/5 p-4">
              <p className="font-medium">Contoh {i + 1}: {c.soal}</p>
              <Button
                variant="ghost"
                className="mt-2"
                onClick={() => setOpenContoh(openContoh === i ? null : i)}
              >
                {openContoh === i ? "Sembunyikan langkah" : "Lihat langkah penyelesaian"}
              </Button>
              {openContoh === i && (
                <ol className="mt-3 space-y-1.5 text-sm text-sky-100/90">
                  {c.langkah.map((l, j) => (
                    <li key={j} className="rounded-lg bg-blue-950/50 px-3 py-2">
                      Langkah {j + 1}: {l}
                    </li>
                  ))}
                  <li className="rounded-lg bg-emerald-500/15 px-3 py-2 font-semibold text-emerald-100">
                    ✅ {c.jawab}
                  </li>
                </ol>
              )}
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <SectionTitle
          icon="🧪"
          title="Latihan Singkat (Cek Pemahaman)"
          sub={`Selesai ${latihanSelesai}/${topic.latihan.length} soal`}
        />
        <div className="space-y-3">
          {topic.latihan.map((q, i) => (
            <QuestionCard
              key={q.id}
              q={q}
              index={i}
              topicSlug={topic.slug}
              points={10}
              onCorrect={() => {
                const done = latihanSelesai + 1;
                setMenuProgress(topic.slug, "materi", 40 + (60 * done) / topic.latihan.length);
                log(`Menjawab benar latihan Materi ${topic.title}`);
              }}
            />
          ))}
        </div>
        {latihanSelesai > 0 && (
          <p className="mt-3 rounded-xl bg-violet-500/15 p-3 text-sm text-violet-100">
            💡 Saran lanjutan: {latihanSelesai === topic.latihan.length
              ? "kamu siap mencoba 🏆 Tantangan Lanjutan di Games atau Tugas Rumah."
              : "lanjutkan dengan 🚀 Latihan Mandiri di menu Games untuk memperkuat pemahamanmu."}
          </p>
        )}
      </Card>

      <div className="flex flex-wrap gap-2">
        <LinkButton href={`/subbab/${topic.slug}`}>← Kembali ke menu subbab</LinkButton>
        <LinkButton href={`/subbab/${topic.slug}/galeri`} variant="yellow">
          Lanjut ke Galeri Budaya 🏛️
        </LinkButton>
      </div>
    </div>
  );
}
