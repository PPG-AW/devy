"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { getTopic } from "@/content";
import { useProgress } from "@/lib/progress";
import { sendSubmission } from "@/lib/api";
import { bankBernomor, MIN_SOAL, type SoalBernomor } from "@/lib/tugasBank";
import { Card, SectionTitle, LinkButton, Button, ProgressBar } from "@/components/ui";
import { Animal } from "@/components/Animals";
import FeedbackCard from "@/components/FeedbackCard";

/** Menyamakan bentuk jawaban yang secara matematis setara. */
function normalize(v: string) {
  const s = v
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/^rp\s*/, "")
    .replace(
      /\s*(kursi|orang|porsi|kain|motif|buah|titik|lampion|kotak|paket|kios|ubin|penari|kaos|bungkus|lembar|kg|baris|rumah|helai|potong|lapis|rumpun)\b/g,
      "",
    )
    .trim();
  let a = s.replace(/\s/g, "");
  if (a.includes(",")) a = a.replace(/\./g, "").replace(",", ".");
  else a = a.replace(/\.(?=\d{3}(\D|$))/g, "");
  const n = Number(a);
  if (!Number.isNaN(n) && a !== "") return String(n);
  const f = s.match(/^(-?\d+)\s*\/\s*(\d+)$/);
  if (f) return String(Number(f[1]) / Number(f[2]));
  return s;
}

/** Satu kartu soal bernomor. Tidak menampilkan kategori apa pun. */
function KartuSoal({
  q,
  dipilih,
  jawaban,
  onPilih,
  onJawab,
  terkunci,
}: {
  q: SoalBernomor;
  dipilih: boolean;
  jawaban: string;
  onPilih: () => void;
  onJawab: (v: string) => void;
  terkunci: boolean;
}) {
  const [hint, setHint] = useState(0);
  const terisi = jawaban.trim().length > 0;

  return (
    <div
      className={`rounded-2xl border-2 p-4 transition ${
        terisi
          ? "border-emerald-400/50 bg-emerald-400/10"
          : dipilih
            ? "border-yellow-300/50 bg-yellow-300/10"
            : "border-white/10 bg-white/5"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2">
          <span
            className={`grid h-8 w-8 place-items-center rounded-xl text-sm font-extrabold ${
              terisi
                ? "bg-emerald-400 text-emerald-950"
                : dipilih
                  ? "bg-yellow-300 text-indigo-950"
                  : "bg-white/15 text-sky-100"
            }`}
          >
            {q.nomor}
          </span>
          <span className="text-xs font-bold text-sky-200">Soal nomor {q.nomor}</span>
        </span>
        {!terkunci && (
          <Button variant={dipilih ? "ghost" : "yellow"} onClick={onPilih}>
            {dipilih ? "✕ Batal pilih" : "✓ Pilih soal ini"}
          </Button>
        )}
        {terisi && <span className="text-xs font-bold text-emerald-300">sudah dijawab</span>}
      </div>

      {dipilih && (
        <>
          {q.story && (
            <p className="mt-2 rounded-xl bg-indigo-950/50 p-3 text-sm italic text-sky-100/90">
              {q.story}
            </p>
          )}
          <p className="mt-2 font-medium text-white">{q.prompt}</p>

          {q.choices ? (
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {q.choices.map((c) => (
                <button
                  key={c}
                  disabled={terkunci}
                  onClick={() => onJawab(c)}
                  className={`rounded-xl border-2 px-3 py-2 text-left text-sm transition ${
                    jawaban === c
                      ? "border-yellow-300 bg-yellow-300/20 text-white"
                      : "border-white/15 bg-white/5 text-sky-100 hover:bg-white/10"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          ) : (
            <input
              value={jawaban}
              disabled={terkunci}
              onChange={(e) => onJawab(e.target.value)}
              placeholder="Tulis jawabanmu…"
              className="mt-2 w-full rounded-xl border-2 border-white/15 bg-indigo-950/60 px-3 py-2 text-white placeholder:text-sky-300/40 focus:border-yellow-300 focus:outline-none"
            />
          )}

          {!terkunci && (
            <div className="mt-2">
              <Button
                variant="ghost"
                onClick={() => setHint((h) => Math.min(q.hints.length, h + 1))}
              >
                💡 Petunjuk ({Math.min(hint, q.hints.length)}/{q.hints.length})
              </Button>
              {hint > 0 && (
                <ul className="mt-2 space-y-1 rounded-xl bg-violet-500/20 p-3 text-sm text-violet-50">
                  {q.hints.slice(0, hint).map((h, i) => (
                    <li key={i}>💡 {h}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function TugasPage() {
  const { slug } = useParams<{ slug: string }>();
  const topic = getTopic(slug);
  const { state, setMenuProgress, log, award } = useProgress();

  const [mulai] = useState(() => new Date().toISOString());
  const [dipilih, setDipilih] = useState<number[]>([]);
  const [jawaban, setJawaban] = useState<Record<number, string>>({});
  const [catatan, setCatatan] = useState("");
  const [periksa, setPeriksa] = useState(false);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [hasil, setHasil] = useState<{ benar: number; total: number } | null>(null);

  const bank = useMemo(() => (topic ? bankBernomor(topic) : []), [topic]);

  if (!topic) return <p>Subbab tidak ditemukan.</p>;

  // "Dipilih" dan "dikerjakan" adalah dua hal berbeda.
  const dikerjakan = dipilih.filter((n) => (jawaban[n] ?? "").trim().length > 0);
  const cukup = dikerjakan.length >= MIN_SOAL;

  const togglePilih = (n: number) =>
    setDipilih((d) => (d.includes(n) ? d.filter((x) => x !== n) : [...d, n]));

  const kumpulkan = async () => {
    if (!cukup || busy || sent) return; // cegah klik berulang
    setBusy(true);
    setError("");
    try {
      const rincian = dikerjakan
        .sort((a, b) => a - b)
        .map((n) => {
          const q = bank.find((x) => x.nomor === n)!;
          const jw = jawaban[n].trim();
          return {
            nomor: n,
            kategoriInternal: q.kategori, // metadata untuk guru
            soal: q.prompt,
            jawabanSiswa: jw,
            kunci: q.answer,
            benar: normalize(jw) === normalize(q.answer),
          };
        });
      const benar = rincian.filter((r) => r.benar).length;

      await sendSubmission({
        studentName: state.name || "Siswa",
        topicSlug: topic.slug,
        kind: "tugas",
        score: benar,
        maxScore: rincian.length,
        payload: {
          kelas: state.kelas,
          absen: state.absen,
          nomorDipilih: dikerjakan.sort((a, b) => a - b),
          jumlahDikerjakan: rincian.length,
          rincian,
          sebaranKategori: {
            Dasar: rincian.filter((r) => r.kategoriInternal === "Dasar").length,
            Cakap: rincian.filter((r) => r.kategoriInternal === "Cakap").length,
            Mahir: rincian.filter((r) => r.kategoriInternal === "Mahir").length,
          },
          catatan,
          waktuMulai: mulai,
          waktuKumpul: new Date().toISOString(),
          statusPenilaian: "belum dinilai",
        },
      });

      // Notifikasi berhasil HANYA setelah server mengonfirmasi.
      setHasil({ benar, total: rincian.length });
      setSent(true);
      setMenuProgress(topic.slug, "tugas", 100);
      award("rajin");
      dikerjakan.forEach(() => void 0);
      log(`Mengumpulkan Tugas Rumah ${topic.title} (${rincian.length} soal)`);
    } catch {
      setError(
        "Tugas belum tersimpan karena gangguan koneksi. Jawabanmu masih ada — tekan Kumpulkan Tugas sekali lagi.",
      );
    } finally {
      setBusy(false);
    }
  };

  /* ---------- Setelah terkirim ---------- */
  if (sent && hasil) {
    return (
      <div className="space-y-5">
        <Card className="border-emerald-300/50 bg-gradient-to-br from-emerald-500/30 to-sky-700/25">
          <div className="flex flex-wrap items-center gap-4">
            <Animal id="beruang" mood="senang" size={100} />
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-2xl font-extrabold text-white">
                ✅ Tugas Berhasil Dikumpulkan!
              </h2>
              <p className="mt-1 text-sm text-emerald-50">
                Kamu mengerjakan <strong>{hasil.total} soal</strong> dan{" "}
                <strong>{hasil.benar}</strong> di antaranya benar. Tugasmu sudah tersimpan di
                server dan dapat dilihat gurumu.
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <SectionTitle icon="📋" title="Pembahasan Jawabanmu" />
          <div className="space-y-3">
            {dikerjakan
              .sort((a, b) => a - b)
              .map((n) => {
                const q = bank.find((x) => x.nomor === n)!;
                const benar = normalize(jawaban[n]) === normalize(q.answer);
                return (
                  <div key={n} className="rounded-2xl border-2 border-white/10 bg-white/5 p-3">
                    <p className="text-sm font-bold text-sky-200">Soal nomor {n}</p>
                    <p className="mt-1 text-sm text-white">{q.prompt}</p>
                    <p className="mt-1 text-sm">
                      Jawabanmu:{" "}
                      <strong className={benar ? "text-emerald-300" : "text-amber-300"}>
                        {jawaban[n]}
                      </strong>
                    </p>
                    <FeedbackCard
                      benar={benar}
                      seed={q.id}
                      pesanIndex={n}
                      penjelasan={benar ? q.explain : undefined}
                    >
                      {!benar && (
                        <div className="mt-2 rounded-xl bg-black/25 px-3 py-2 text-sm text-white/95">
                          <strong className="text-yellow-200">Pembahasan: </strong>
                          {q.explain}
                        </div>
                      )}
                    </FeedbackCard>
                  </div>
                );
              })}
          </div>
        </Card>

        <div className="flex flex-wrap gap-2">
          <LinkButton href={`/subbab/${topic.slug}`}>← Menu subbab</LinkButton>
          <LinkButton href={`/subbab/${topic.slug}/exit-ticket`} variant="yellow">
            Lanjut ke Exit Ticket 🎫
          </LinkButton>
        </div>
      </div>
    );
  }

  /* ---------- Mode periksa sebelum kirim ---------- */
  if (periksa) {
    return (
      <div className="space-y-5">
        <Card className="border-yellow-300/40 bg-yellow-300/10">
          <SectionTitle
            icon="🔍"
            title="Periksa Kembali Jawabanmu"
            sub="Baca sekali lagi sebelum dikumpulkan. Kamu masih bisa kembali dan memperbaikinya."
          />
          <p className="text-sm text-white">
            Kamu mengerjakan <strong>{dikerjakan.length} soal</strong>:{" "}
            {dikerjakan.sort((a, b) => a - b).map((n) => `nomor ${n}`).join(", ")}.
          </p>
        </Card>

        <Card>
          <div className="space-y-2">
            {dikerjakan
              .sort((a, b) => a - b)
              .map((n) => {
                const q = bank.find((x) => x.nomor === n)!;
                return (
                  <div key={n} className="rounded-xl bg-white/5 p-3">
                    <p className="text-xs font-bold text-sky-200">Soal nomor {n}</p>
                    <p className="text-sm text-white">{q.prompt}</p>
                    <p className="mt-1 text-sm text-yellow-200">Jawabanmu: {jawaban[n]}</p>
                  </div>
                );
              })}
          </div>
          <textarea
            rows={2}
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
            placeholder="Catatan untuk guru (opsional)…"
            className="mt-3 w-full rounded-xl border-2 border-white/15 bg-indigo-950/60 px-3 py-2 text-sm text-white placeholder:text-sky-300/40 focus:border-yellow-300 focus:outline-none"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <Button variant="ghost" onClick={() => setPeriksa(false)}>
              ← Perbaiki jawaban
            </Button>
            <Button variant="yellow" onClick={kumpulkan} disabled={busy}>
              {busy ? "Mengirim…" : "📤 Kumpulkan Tugas"}
            </Button>
          </div>
          {error && (
            <p className="mt-3 rounded-xl bg-rose-500/25 px-3 py-2 text-sm text-rose-50">
              ⚠️ {error}
            </p>
          )}
        </Card>
      </div>
    );
  }

  /* ---------- Daftar 15 soal ---------- */
  return (
    <div className="space-y-5">
      <Card className="border-amber-300/40 bg-gradient-to-br from-amber-500/25 to-orange-700/20">
        <div className="flex flex-wrap items-center gap-4">
          <Animal id="beruang" mood="senang" size={84} />
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              🏠 Tugas Rumah — Pilih Soalmu Sendiri
            </h1>
            <p className="mt-1 text-sm text-amber-50">
              Tersedia <strong>15 soal</strong> tentang {topic.title}. Kamu bebas memilih soal mana
              pun, tetapi wajib mengerjakan <strong>minimal {MIN_SOAL} soal</strong>.
            </p>
          </div>
        </div>
        <div className="mt-3 rounded-2xl bg-black/30 p-3 text-sm text-white/95">
          <p className="font-bold text-yellow-200">📋 Petunjuk:</p>
          <ol className="mt-1 space-y-1">
            <li>1. Tekan <strong>Pilih soal ini</strong> pada nomor yang ingin kamu kerjakan.</li>
            <li>2. Isi jawabanmu. Soal dianggap selesai hanya jika jawabannya terisi.</li>
            <li>3. Boleh memilih nomor acak, misalnya 2, 7, 9, 12, dan 15.</li>
            <li>4. Setelah minimal {MIN_SOAL} soal terjawab, periksa lalu kumpulkan.</li>
          </ol>
        </div>
      </Card>

      {/* Indikator kemajuan */}
      <Card className="sticky top-16 z-20">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-bold text-white">
            {dikerjakan.length} dari minimal {MIN_SOAL} soal sudah dijawab
          </span>
          <div className="min-w-[8rem] flex-1">
            <ProgressBar value={Math.min(100, (dikerjakan.length / MIN_SOAL) * 100)} />
          </div>
          <span className="text-xs text-sky-200">
            dipilih: {dipilih.length} · terjawab: {dikerjakan.length}
          </span>
          <Button variant="yellow" onClick={() => setPeriksa(true)} disabled={!cukup}>
            {cukup ? "🔍 Periksa & Kumpulkan" : `Kurang ${MIN_SOAL - dikerjakan.length} soal lagi`}
          </Button>
        </div>
        {/* Peta nomor soal */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {bank.map((q) => {
            const jw = (jawaban[q.nomor] ?? "").trim().length > 0;
            const dp = dipilih.includes(q.nomor);
            return (
              <span
                key={q.nomor}
                title={`Soal nomor ${q.nomor}`}
                className={`grid h-7 w-7 place-items-center rounded-lg text-xs font-bold ${
                  jw
                    ? "bg-emerald-400 text-emerald-950"
                    : dp
                      ? "bg-yellow-300 text-indigo-950"
                      : "bg-white/10 text-sky-300"
                }`}
              >
                {q.nomor}
              </span>
            );
          })}
        </div>
      </Card>

      <div className="space-y-3">
        {bank.map((q) => (
          <KartuSoal
            key={q.id}
            q={q}
            dipilih={dipilih.includes(q.nomor)}
            jawaban={jawaban[q.nomor] ?? ""}
            terkunci={false}
            onPilih={() => togglePilih(q.nomor)}
            onJawab={(v) => setJawaban((j) => ({ ...j, [q.nomor]: v }))}
          />
        ))}
      </div>

      <Card>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="yellow" onClick={() => setPeriksa(true)} disabled={!cukup}>
            {cukup
              ? "🔍 Periksa & Kumpulkan Tugas"
              : `Jawab minimal ${MIN_SOAL} soal dulu (${dikerjakan.length}/${MIN_SOAL})`}
          </Button>
          <span className="text-xs text-sky-300/80">
            Mencentang soal saja belum cukup — jawabannya harus terisi.
          </span>
        </div>
      </Card>

      <div className="flex flex-wrap gap-2">
        <LinkButton href={`/subbab/${topic.slug}/games`}>← Games</LinkButton>
        <LinkButton href={`/subbab/${topic.slug}/exit-ticket`} variant="yellow">
          Lanjut ke Exit Ticket 🎫
        </LinkButton>
      </div>
    </div>
  );
}
