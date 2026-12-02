"use client";

import Link from "next/link";
import Image from "next/image";
import { TOPICS, MENUS } from "@/content";
import { useProgress, BADGES } from "@/lib/progress";
import { Card, ProgressBar, Pill, Button } from "@/components/ui";

const MENU_IDS = MENUS.map((m) => m.id);

export default function Dashboard() {
  const { state, topicPercent, reset } = useProgress();

  const totalMisi = Object.values(state.topics).reduce(
    (n, t) => n + Object.values(t.posts).reduce((a, b) => a + b, 0),
    0,
  );
  const overall = Math.round(
    TOPICS.reduce((sum, t) => sum + topicPercent(t.slug, MENU_IDS), 0) / TOPICS.length,
  );
  const lanjut =
    TOPICS.find((t) => topicPercent(t.slug, MENU_IDS) < 100) ?? TOPICS[0];

  return (
    <div className="space-y-6">
      <section className="anim-pop overflow-hidden rounded-[2rem] border-4 border-yellow-300/40 bg-gradient-to-br from-blue-700/70 via-indigo-700/60 to-fuchsia-700/50 shadow-[0_20px_60px_-25px_rgba(250,204,21,0.6)]">
        <div className="relative h-44 w-full sm:h-60">
          <Image
            src="/images/salatiga-hero.jpg"
            alt="Ilustrasi Salatiga: Tugu Jam Tamansari, Gunung Merbabu dan Merapi, Rawa Pening, Kirab Budaya, wayang, dan Pasar Raya"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-950 via-indigo-950/40 to-transparent" />
          <span className="anim-bob absolute right-4 top-4 text-4xl">🎏</span>
          <span className="anim-float absolute left-4 top-6 text-3xl">🪁</span>
          <div className="absolute inset-x-0 bottom-3 px-5">
            <Pill tone="yellow">⚔️ Pola Bilangan · Kelas VIII SMP</Pill>
            <h1 className="mt-2 text-2xl font-extrabold drop-shadow sm:text-4xl">
              Halo, <span className="rainbow-text">{state.name || "Petualang"}</span>! 👋
            </h1>
          </div>
        </div>

        <div className="p-5 sm:p-7">
        <p className="max-w-2xl text-sky-50/95">
          Selamat datang di <strong className="text-yellow-300">RuangMatika</strong> —{" "}
          <em>Explore, Solve, and Level Up!</em> Jelajahi pola bilangan lewat petualangan budaya
          Salatiga: 🥁 Kirab Budaya, 🎨 Batik, 🍚 Nyadran, 🛒 Pasar Raya, hingga 🛶 Rawa Pening.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          <StatBox label="Total XP" value={`${state.xp}`} icon="⭐" />
          <StatBox label="Misi selesai" value={`${totalMisi}`} icon="🎯" />
          <StatBox label="Lencana" value={`${state.badges.length}/${BADGES.length}`} icon="🏅" />
          <StatBox label="Progres total" value={`${overall}%`} icon="📈" />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link
            href={`/subbab/${lanjut.slug}`}
            className="rounded-xl bg-yellow-400 px-5 py-2.5 text-sm font-bold text-blue-950 hover:bg-yellow-300"
          >
            ▶ Lanjutkan Belajar: {lanjut.title}
          </Link>
          <ProgressBar value={overall} className="max-w-xs flex-1" />
        </div>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold text-white">📚 Pilih Subbab</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {TOPICS.map((t) => {
            const pct = topicPercent(t.slug, MENU_IDS);
            const tp = state.topics[t.slug];
            return (
              <Link key={t.slug} href={`/subbab/${t.slug}`} className="group">
                <div className={`card-glow h-full rounded-[1.5rem] border-2 border-sky-200 bg-gradient-to-br ${t.accent} p-5 text-white transition hover:-translate-y-1.5 hover:border-sky-400`}>
                  <div className="flex items-start gap-3">
                    <span
                      className="anim-bob grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/90 text-3xl shadow"
                    >
                      {t.emoji}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-white group-hover:text-amber-200">{t.title}</h3>
                      <p className="text-sm text-white/90">{t.short}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-white/85">{t.ringkasan}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <ProgressBar value={pct} />
                    <span className="text-xs font-bold text-yellow-300">{pct}%</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {MENUS.map((m) => (
                      <span
                        key={m.id}
                        className={`rounded-lg px-2 py-1 text-[11px] font-semibold ${
                          (tp?.menus?.[m.id] ?? 0) > 0
                            ? "bg-emerald-400/20 text-emerald-200"
                            : "bg-white/5 text-sky-300/60"
                        }`}
                      >
                        {m.icon} {m.name}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-lg font-bold">🏅 Lencana Pencapaian</h2>
          <div className="grid grid-cols-3 gap-2">
            {BADGES.map((b) => {
              const owned = state.badges.includes(b.id);
              return (
                <div
                  key={b.id}
                  title={b.desc}
                  className={`rounded-xl p-3 text-center text-xs ${
                    owned ? "bg-yellow-400/20 text-yellow-100" : "bg-white/5 text-sky-300/40"
                  }`}
                >
                  <div className="text-2xl">{owned ? b.icon : "🔒"}</div>
                  <div className="mt-1 font-semibold">{b.name}</div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <h2 className="mb-3 text-lg font-bold">🕘 Aktivitas Terakhir</h2>
          {state.activities.length === 0 ? (
            <p className="text-sm text-sky-700">
              Belum ada aktivitas. Mulailah dari menu Materi pada salah satu subbab.
            </p>
          ) : (
            <ul className="space-y-2 text-sm text-sky-100/90">
              {state.activities.map((a, i) => (
                <li key={i} className="flex justify-between gap-3 rounded-lg bg-white/5 px-3 py-2">
                  <span>{a.text}</span>
                  <span className="shrink-0 text-xs text-sky-300/60">
                    {new Date(a.at).toLocaleTimeString("id-ID", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 rounded-xl bg-blue-950/50 p-3 text-xs text-sky-200/80">
            ℹ️ Progres, XP, dan lencana disimpan <strong>secara lokal di browser ini</strong>{" "}
            (localStorage), jadi tidak otomatis terlihat di perangkat lain. Kiriman LKPD, Tugas
            Rumah, Refleksi, dan Exit Ticket <strong>dikirim ke server</strong> dan dapat dilihat
            guru pada halaman Panduan.
          </div>
          <div className="mt-3">
            <Button variant="ghost" onClick={reset}>
              🔄 Atur ulang progres lokal
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
}

const STAT_BG = [
  "from-pink-500/40 to-rose-500/20",
  "from-cyan-400/40 to-sky-500/20",
  "from-amber-400/40 to-orange-500/20",
  "from-violet-500/40 to-fuchsia-500/20",
];

function StatBox({ label, value, icon }: { label: string; value: string; icon: string }) {
  const idx = ["Total XP", "Misi selesai", "Lencana", "Progres total"].indexOf(label);
  return (
    <div
      className={`rounded-2xl border border-white/20 bg-gradient-to-br p-3 ${STAT_BG[idx < 0 ? 0 : idx]}`}
    >
      <div className="anim-bob text-2xl">{icon}</div>
      <div className="text-2xl font-extrabold text-yellow-200">{value}</div>
      <div className="text-xs font-semibold text-white/85">{label}</div>
    </div>
  );
}
