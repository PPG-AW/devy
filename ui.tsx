"use client";

import Link from "next/link";
import type { ReactNode } from "react";

export function ProgressBar({ value, className = "" }: { value: number; className?: string }) {
  return (
    <div className={`h-3 w-full overflow-hidden rounded-full border border-white/20 bg-black/30 ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-emerald-300 via-yellow-300 to-pink-400 transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`anim-pop rounded-[1.5rem] border-2 border-white/15 bg-white/8 p-5 shadow-xl backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ icon, title, sub }: { icon: string; title: string; sub?: string }) {
  return (
    <div className="mb-4">
      <h2 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
        <span>{icon}</span>
        {title}
      </h2>
      {sub && <p className="mt-1 text-sm text-sky-200/80">{sub}</p>}
    </div>
  );
}

export function Pill({ children, tone = "sky" }: { children: ReactNode; tone?: string }) {
  const tones: Record<string, string> = {
    sky: "bg-sky-400/15 text-sky-200 border-sky-300/30",
    yellow: "bg-yellow-400/15 text-yellow-200 border-yellow-300/30",
    violet: "bg-violet-400/15 text-violet-200 border-violet-300/30",
    green: "bg-emerald-400/15 text-emerald-200 border-emerald-300/30",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${tones[tone] ?? tones.sky}`}>
      {children}
    </span>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  disabled,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "yellow";
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  const styles = {
    primary: "bg-gradient-to-r from-sky-500 to-indigo-500 hover:brightness-110 text-white",
    yellow:
      "bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 hover:brightness-110 text-indigo-950",
    ghost: "bg-white/10 hover:bg-white/20 text-white border-2 border-white/20",
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-2xl px-4 py-2 text-sm font-bold shadow-md transition hover:scale-[1.03] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  href,
  children,
  variant = "ghost",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "yellow";
}) {
  const styles = {
    primary: "bg-gradient-to-r from-sky-500 to-indigo-500 hover:brightness-110 text-white",
    yellow:
      "bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 hover:brightness-110 text-indigo-950",
    ghost: "bg-white/10 hover:bg-white/20 text-white border-2 border-white/20",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-block rounded-2xl px-4 py-2 text-sm font-bold shadow-md transition hover:scale-[1.03] ${styles}`}
    >
      {children}
    </Link>
  );
}
