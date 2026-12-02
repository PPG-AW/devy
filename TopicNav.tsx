"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MENUS } from "@/content";
import { useProgress } from "@/lib/progress";
import { ProgressBar } from "./ui";

const MENU_IDS = MENUS.map((m) => m.id);

export default function TopicNav({
  slug,
  title,
  emoji,
  accent,
}: {
  slug: string;
  title: string;
  emoji: string;
  accent: string;
}) {
  const pathname = usePathname();
  const { topicPercent, topicProgress, state } = useProgress();
  const pct = topicPercent(slug, MENU_IDS);
  const tp = topicProgress(slug);

  return (
    <div className={`anim-pop mb-5 rounded-[1.75rem] border-2 border-yellow-300/30 bg-gradient-to-br ${accent} p-4 shadow-xl`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="anim-bob grid h-12 w-12 place-items-center rounded-2xl bg-white/25 text-2xl">
            {emoji}
          </span>
          <div>
            <Link href="/" className="text-[11px] text-sky-300 hover:underline">
              ← Dashboard
            </Link>
            <h1 className="text-xl font-extrabold leading-tight text-white sm:text-2xl">{title}</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-sky-200">⭐ {state.xp} XP</span>
          <div className="w-32">
            <ProgressBar value={pct} />
          </div>
          <span className="text-xs font-bold text-yellow-300">{pct}%</span>
        </div>
      </div>

      <nav className="mt-4 flex flex-wrap items-center gap-1.5">
        {MENUS.map((m, i) => {
          const href = `/subbab/${slug}/${m.id}`;
          const active = pathname === href;
          const done = (tp.menus[m.id] ?? 0) >= 100;
          return (
            <div key={m.id} className="flex items-center gap-1.5">
              <Link
                href={href}
                className={`rounded-xl px-3 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? "bg-yellow-400 text-blue-950"
                    : "bg-white/10 text-sky-100 hover:bg-white/20"
                }`}
              >
                <span className="opacity-70">{i + 1}.</span> {m.icon} {m.name}{" "}
                {done && !active ? "✓" : ""}
              </Link>
              {i < MENUS.length - 1 && (
                <span className="hidden text-xs text-yellow-300/70 sm:inline">→</span>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}
