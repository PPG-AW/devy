"use client";

const ITEMS = [
  { e: "⭐", top: "6%", left: "4%", d: "0s", cls: "anim-float", size: "text-3xl" },
  { e: "🎈", top: "18%", left: "92%", d: "0.6s", cls: "anim-float-slow", size: "text-4xl" },
  { e: "🪁", top: "40%", left: "3%", d: "1.2s", cls: "anim-sway", size: "text-3xl" },
  { e: "✨", top: "58%", left: "95%", d: "0.3s", cls: "anim-twinkle", size: "text-2xl" },
  { e: "🧮", top: "72%", left: "6%", d: "0.9s", cls: "anim-float", size: "text-3xl" },
  { e: "🔢", top: "88%", left: "90%", d: "1.5s", cls: "anim-sway", size: "text-3xl" },
  { e: "🌈", top: "30%", left: "50%", d: "0.4s", cls: "anim-twinkle", size: "text-2xl" },
  { e: "🥁", top: "80%", left: "46%", d: "1.1s", cls: "anim-float-slow", size: "text-2xl" },
];

export default function Ornaments() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="anim-blob absolute -left-24 top-10 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div className="anim-blob-2 absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="anim-blob absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl" />
      {ITEMS.map((i, k) => (
        <span
          key={k}
          className={`absolute opacity-40 ${i.cls} ${i.size}`}
          style={{ top: i.top, left: i.left, animationDelay: i.d }}
        >
          {i.e}
        </span>
      ))}
    </div>
  );
}
