"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { getTopic } from "@/content";
import type { Question } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { Card, SectionTitle, LinkButton, ProgressBar, Pill } from "@/components/ui";
import QuestionCard from "@/components/QuestionCard";
import { Animal } from "@/components/Animals";
import { kirimHasilGame } from "@/lib/recordGame";
import KatakLoncat from "@/components/KatakLoncat";
import { katakDeretAritmatika, katakDeretGeometri } from "@/content/katak";

type Misi = {
  id: string;
  nama: string;
  emoji: string;
  desc: string;
  x: number;
  y: number;
  soal: Question;
};

const HADIAH = [
  { icon: "💎", nama: "Kristal Pola" },
  { icon: "🔮", nama: "Bola Rasio" },
  { icon: "👑", nama: "Mahkota Arena" },
];

export default function GamesPage() {
  const { slug } = useParams<{ slug: string }>();
  const topic = getTopic(slug);
  const { topicProgress, setMenuProgress, log, award, state } = useProgress();
  const [aktif, setAktif] = useState<string | null>(null);
  const [mulai] = useState(() => new Date().toISOString());
  const [simpan, setSimpan] = useState<"idle" | "proses" | "sukses" | "gagal">("idle");

  /** Ambil 1 soal dari tiap lokasi → 3 misi singkat per subbab (permainan individu). */
  const misi: Misi[] = useMemo(() => {
    if (!topic) return [];
    return topic.posts.slice(0, 3).map((p) => ({
      id: p.id,
      nama: p.name,
      emoji: p.emoji,
      desc: p.desc,
      x: p.x,
      y: p.y,
      soal: p.questions[0],
    }));
  }, [topic]);

  if (!topic) return <p>Subbab tidak ditemukan.</p>;

  const tp = topicProgress(topic.slug);
  const selesai = misi.filter((m) => tp.solved.includes(m.soal.id)).length;
  const total = misi.length;
  const tuntas = total > 0 && selesai === total;
  const misiAktif = misi.find((m) => m.id === aktif) ?? null;
  const sudah = (m: Misi) => tp.solved.includes(m.soal.id);

  // Kunci idempotensi: satu kunci per siswa + subbab + sesi mulai.
  const kirimHasil = async () => {
    setSimpan("proses");
    try {
      await kirimHasilGame({
        clientKey: `${state.name}|${topic.slug}|${mulai}`,
        studentName: state.name || "Siswa",
        className: state.kelas || null,
        gameId: `petualangan-${topic.slug}`,
        gameName: `Petualangan Arena: ${topic.title}`,
        topicSlug: topic.slug,
        score: selesai,
        maxScore: total,
        correctCount: selesai,
        wrongCount: total - selesai,
        durationSec: Math.max(1, Math.round((Date.now() - new Date(mulai).getTime()) / 1000)),
        startedAt: mulai,
        answers: misi.map((m) => ({
          questionId: m.soal.id,
          isCorrect: tp.solved.includes(m.soal.id),
          attempts: 1,
          hintsUsed: 0,
        })),
      });
      setSimpan("sukses");
    } catch {
      setSimpan("gagal");
    }
  };
  // Lokasi berikutnya terbuka setelah lokasi sebelumnya dituntaskan.
  const terbuka = (i: number) => i === 0 || sudah(misi[i - 1]);

  /* ===== Subbab deret memakai permainan KATAK LONCAT KE ATAS ===== */
  const bankKatak =
    topic.slug === "deret-aritmatika"
      ? katakDeretAritmatika
      : topic.slug === "deret-geometri"
        ? katakDeretGeometri
        : null;

  if (bankKatak) {
    return (
      <div className="space-y-5">
        <Card className="border-emerald-300/50 bg-gradient-to-br from-emerald-600/30 via-teal-700/25 to-sky-800/25">
          <div className="flex flex-wrap items-center gap-4">
            <span className="anim-hop text-5xl">🐸</span>
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Katak Loncat ke Atas
              </h1>
              <p className="mt-1 text-sm text-emerald-50">
                Bantu katak melompat sampai pijakan ke-10 dengan menjawab soal{" "}
                <strong>{topic.title}</strong>. Satu sesi berisi 10 pijakan soal.
              </p>
            </div>
          </div>
          <ul className="mt-3 space-y-1 rounded-2xl bg-black/25 p-3 text-xs text-white/90">
            <li>✅ Jawaban benar → katak naik satu pijakan dan kamu dapat 10 poin.</li>
            <li>🔄 Jawaban keliru → katak tetap di tempat, lalu muncul soal pengganti.</li>
            <li>🚫 Salah menjawab tidak membuat permainan berakhir.</li>
            <li>📊 Skor akhir dan jumlah jawaban benar ditampilkan setelah sampai puncak.</li>
          </ul>
        </Card>

        <KatakLoncat
          bank={bankKatak}
          judul={`Katak Loncat — ${topic.title}`}
          topik={topic.title}
          onBenar={() => log(`Menjawab benar Katak Loncat (${topic.title})`)}
          onSelesai={async (skorAkhir, benarAkhir) => {
            setMenuProgress(topic.slug, "games", Math.round((benarAkhir / 10) * 100));
            award("penakluk-pos");
            if (benarAkhir === 10) award("juara-peta");
            log(`Menyelesaikan Katak Loncat ${topic.title} (${benarAkhir}/10)`);
            try {
              await kirimHasilGame({
                clientKey: `katak|${state.name}|${topic.slug}|${new Date().toISOString()}`,
                studentName: state.name || "Siswa",
                className: state.kelas || null,
                gameId: `katak-${topic.slug}`,
                gameName: `Katak Loncat ke Atas — ${topic.title}`,
                topicSlug: topic.slug,
                score: benarAkhir,
                maxScore: 10,
                correctCount: benarAkhir,
                wrongCount: 10 - benarAkhir,
                startedAt: mulai,
                durationSec: Math.max(
                  1,
                  Math.round((Date.now() - new Date(mulai).getTime()) / 1000),
                ),
              });
              setSimpan("sukses");
            } catch {
              setSimpan("gagal");
            }
          }}
        />

        {simpan === "sukses" && (
          <Card className="border-emerald-300/50 bg-emerald-500/20">
            <p className="text-sm text-emerald-50">
              ✅ Hasil permainanmu sudah tersimpan dan dapat dilihat gurumu.
            </p>
          </Card>
        )}
        {simpan === "gagal" && (
          <Card className="border-amber-300/50 bg-amber-500/20">
            <p className="text-sm text-amber-50">
              ⚠️ Hasil belum tersimpan ke server. Selesaikan permainan sekali lagi saat koneksi
              membaik — skormu di layar tetap sah.
            </p>
          </Card>
        )}

        <div className="flex flex-wrap gap-2">
          <LinkButton href={`/subbab/${topic.slug}/galeri`}>← Galeri Budaya</LinkButton>
          <LinkButton href={`/subbab/${topic.slug}/tugas`} variant="yellow">
            Lanjut ke Tugas Rumah 🏠
          </LinkButton>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Card className="border-cyan-300/50 bg-gradient-to-br from-cyan-600/30 via-sky-700/25 to-indigo-800/25">
        <div className="flex flex-wrap items-center gap-4">
          <Animal id="ayam" mood="senang" size={86} />
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              🗺️ Petualangan Arena: {topic.title}
            </h1>
            <p className="mt-1 text-sm text-sky-50">
              Jelajahi peta Salatiga <strong>seorang diri</strong> di perangkatmu. Buka{" "}
              <strong>{total} lokasi misi</strong>, pecahkan soalnya, dan kumpulkan hadiah virtual!
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Pill tone="yellow">⭐ {state.xp} XP</Pill>
          <Pill tone="green">
            🎯 {selesai}/{total} misi
          </Pill>
          <div className="w-36">
            <ProgressBar value={total ? (100 * selesai) / total : 0} />
          </div>
          <div className="flex gap-1">
            {HADIAH.map((h, i) => (
              <span
                key={h.nama}
                title={h.nama}
                className={`grid h-9 w-9 place-items-center rounded-xl border-2 text-lg transition ${
                  i < selesai
                    ? "anim-bob border-yellow-300 bg-yellow-300/30"
                    : "border-white/15 bg-black/30 opacity-40"
                }`}
              >
                {i < selesai ? h.icon : "🔒"}
              </span>
            ))}
          </div>
        </div>
      </Card>

      {/* ============ PETA PETUALANGAN ============ */}
      <Card className="bg-gradient-to-br from-blue-800/60 to-violet-800/50">
        <SectionTitle
          icon="🧭"
          title="Peta Petualangan Salatiga"
          sub="Ketuk penanda lokasi untuk membuka misinya. Lokasi berikutnya terbuka setelah misi sebelumnya selesai."
        />
        <div className="relative h-64 w-full overflow-hidden rounded-2xl border-2 border-white/15 bg-[linear-gradient(160deg,#0e7490_0%,#155e75_35%,#1e3a8a_100%)] sm:h-72">
          <div className="anim-float absolute left-2 bottom-2 text-4xl opacity-70">🌊</div>
          <div className="anim-sway absolute right-4 top-3 text-3xl opacity-60">⛰️</div>
          <div className="anim-twinkle absolute left-1/3 top-2 text-2xl opacity-50">🌴</div>
          <span className="absolute bottom-2 left-14 rounded bg-black/40 px-2 py-0.5 text-[10px] text-cyan-100">
            Rawa Pening (ilustrasi)
          </span>

          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polyline
              points={misi.map((m) => `${m.x},${m.y}`).join(" ")}
              fill="none"
              stroke="rgba(253,224,71,0.75)"
              strokeWidth="0.9"
              strokeDasharray="2 2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {misi.map((m, i) => {
            const done = sudah(m);
            const open = terbuka(i);
            return (
              <button
                key={m.id}
                onClick={() => open && setAktif(m.id)}
                disabled={!open}
                style={{ left: `${m.x}%`, top: `${m.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl border-2 px-3 py-2 text-center text-xs transition ${
                  !open
                    ? "cursor-not-allowed border-white/10 bg-black/50 text-white/50"
                    : done
                      ? "border-emerald-300 bg-emerald-500/85 text-white"
                      : aktif === m.id
                        ? "border-yellow-300 bg-yellow-400 text-indigo-950"
                        : "anim-bob border-white/40 bg-blue-900/85 text-white hover:scale-110"
                }`}
              >
                <div className="text-xl">{open ? (done ? "✅" : m.emoji) : "🔒"}</div>
                <div className="max-w-[7rem] font-bold leading-tight">{m.nama}</div>
                <div className="text-[10px]">Misi {i + 1}</div>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[11px] text-sky-200/80">
          Peta ini adalah ilustrasi kartun di dalam website (bukan GPS atau peta geografis nyata).
          Angka pada cerita soal merupakan data ilustrasi untuk permainan.
        </p>
      </Card>

      {/* ============ MISI AKTIF ============ */}
      {misiAktif ? (
        <Card className="border-yellow-300/40">
          <SectionTitle
            icon={misiAktif.emoji}
            title={`Misi: ${misiAktif.nama}`}
            sub={misiAktif.desc}
          />
          <QuestionCard
            q={misiAktif.soal}
            topicSlug={topic.slug}
            postId={misiAktif.id}
            points={25}
            hideLevel
            onCorrect={() => {
              const baru = selesai + 1;
              setMenuProgress(topic.slug, "games", Math.round((100 * baru) / total));
              award("penakluk-pos");
              if (baru === total) award("juara-peta");
              log(`Menuntaskan misi ${misiAktif.nama} (${topic.title})`);
            }}
          />
          {sudah(misiAktif) && (
            <div className="mt-3 rounded-2xl border-2 border-yellow-300/50 bg-yellow-300/20 p-3 text-center">
              <p className="text-sm font-bold text-yellow-100">
                🎁 Kamu memperoleh{" "}
                {HADIAH[misi.findIndex((m) => m.id === misiAktif.id)]?.icon}{" "}
                {HADIAH[misi.findIndex((m) => m.id === misiAktif.id)]?.nama}!
              </p>
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => setAktif(null)}
              className="rounded-2xl bg-white/10 px-4 py-2 text-sm font-bold hover:bg-white/20"
            >
              🗺️ Kembali ke peta
            </button>
            {misi.map((m, i) =>
              terbuka(i) && m.id !== misiAktif.id ? (
                <button
                  key={m.id}
                  onClick={() => setAktif(m.id)}
                  className="rounded-2xl bg-white/10 px-4 py-2 text-sm font-bold hover:bg-white/20"
                >
                  {m.emoji} {m.nama}
                </button>
              ) : null,
            )}
          </div>
        </Card>
      ) : (
        !tuntas && (
          <Card>
            <p className="text-center text-sm text-sky-50">
              👆 Ketuk salah satu penanda lokasi pada peta untuk memulai misimu.
            </p>
          </Card>
        )
      )}

      {/* ============ HASIL AKHIR ============ */}
      {tuntas && (
        <Card className="border-emerald-300/50 bg-gradient-to-br from-emerald-500/30 to-sky-700/25">
          <div className="flex flex-wrap items-center gap-4">
            <Animal id="panda" mood="senang" size={110} />
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-2xl font-extrabold text-white">
                🏆 Petualangan Selesai!
              </h2>
              <p className="mt-1 text-sm text-emerald-50">
                Kamu menuntaskan seluruh {total} misi pada subbab {topic.title} dan mengumpulkan
                semua hadiah virtual. Yang terpenting: kamu sudah memakai konsepnya dengan tepat,
                bukan sekadar mengumpulkan poin. 🎉
              </p>
              <div className="mt-2 flex gap-2">
                {HADIAH.map((h) => (
                  <span key={h.nama} className="anim-bob text-2xl" title={h.nama}>
                    {h.icon}
                  </span>
                ))}
              </div>
            </div>
          </div>
          {/* Pencatatan hasil ke server agar muncul di dashboard guru. */}
          <div className="mt-3 rounded-xl bg-black/25 p-3">
            {simpan === "sukses" ? (
              <p className="text-xs text-emerald-200">
                ✅ Hasilmu berhasil dikirim ke guru dan tersimpan di server.
              </p>
            ) : (
              <>
                <p className="text-xs text-white/85">
                  Kirim hasil petualanganmu agar tercatat di dashboard gurumu.
                </p>
                <button
                  onClick={kirimHasil}
                  disabled={simpan === "proses"}
                  className="mt-2 rounded-xl bg-yellow-300 px-4 py-2 text-sm font-bold text-indigo-950 disabled:opacity-50"
                >
                  {simpan === "proses" ? "Mengirim…" : "📨 Kirim Hasil ke Guru"}
                </button>
                {simpan === "gagal" && (
                  <p className="mt-2 text-xs text-rose-200">
                    ⚠️ Gagal mengirim. Periksa koneksi lalu tekan tombol itu lagi — hasilmu tidak
                    akan tercatat dua kali.
                  </p>
                )}
              </>
            )}
            <p className="mt-2 text-[11px] text-white/70">
              💾 Progres peta (lokasi terbuka & XP) disimpan di browser ini; skor akhir dikirim ke
              server.
            </p>
          </div>
        </Card>
      )}

      <div className="flex flex-wrap gap-2">
        <LinkButton href={`/subbab/${topic.slug}/galeri`}>← Galeri Budaya</LinkButton>
        <LinkButton href={`/subbab/${topic.slug}/tugas`} variant="yellow">
          Lanjut ke Tugas Rumah 🏠
        </LinkButton>
      </div>
    </div>
  );
}
