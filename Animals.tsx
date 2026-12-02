"use client";

/**
 * Karakter hewan kawaii digambar sebagai SVG inline.
 * Alasan: tidak bergantung pada file gambar eksternal sehingga
 * tidak mungkin tampil sebagai gambar rusak, dan ukurannya sangat ringan.
 */

export type Mood = "senang" | "sedih";
export type AnimalId = "kucing" | "kelinci" | "panda" | "beruang" | "capybara" | "ayam";

export const ANIMALS: { id: AnimalId; nama: string }[] = [
  { id: "kucing", nama: "Kucing" },
  { id: "kelinci", nama: "Kelinci" },
  { id: "panda", nama: "Panda" },
  { id: "beruang", nama: "Beruang" },
  { id: "capybara", nama: "Kapibara" },
  { id: "ayam", nama: "Anak Ayam" },
];

/** Mata: melengkung bahagia (^^) atau bulat besar berkaca-kaca. */
function Eyes({ mood, cx1, cx2, cy }: { mood: Mood; cx1: number; cx2: number; cy: number }) {
  if (mood === "senang") {
    return (
      <>
        <path
          d={`M${cx1 - 7} ${cy + 2} q7 -10 14 0`}
          stroke="#1e1b4b"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M${cx2 - 7} ${cy + 2} q7 -10 14 0`}
          stroke="#1e1b4b"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
      </>
    );
  }
  return (
    <>
      {[cx1, cx2].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy={cy} rx="7.5" ry="8.5" fill="#1e1b4b" />
          <circle cx={cx + 2.5} cy={cy - 3} r="2.8" fill="#fff" />
          {/* air mata berkaca-kaca */}
          <ellipse cx={cx - 4} cy={cy + 8} rx="2.4" ry="3.4" fill="#7dd3fc" opacity="0.95">
            <animate
              attributeName="cy"
              values={`${cy + 6};${cy + 12};${cy + 6}`}
              dur="2.4s"
              repeatCount="indefinite"
            />
          </ellipse>
        </g>
      ))}
    </>
  );
}

/** Mulut: senyum lebar atau garis kecil melengkung ke bawah. */
function Mouth({ mood, cx, cy }: { mood: Mood; cx: number; cy: number }) {
  return mood === "senang" ? (
    <path
      d={`M${cx - 9} ${cy} q9 11 18 0`}
      stroke="#1e1b4b"
      strokeWidth="3"
      fill="#fb7185"
      strokeLinecap="round"
    />
  ) : (
    <path
      d={`M${cx - 6} ${cy + 4} q6 -6 12 0`}
      stroke="#1e1b4b"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  );
}

function Blush({ cx1, cx2, cy }: { cx1: number; cx2: number; cy: number }) {
  return (
    <>
      <ellipse cx={cx1} cy={cy} rx="7" ry="4.5" fill="#fb7185" opacity="0.5" />
      <ellipse cx={cx2} cy={cy} rx="7" ry="4.5" fill="#fb7185" opacity="0.5" />
    </>
  );
}

export function Animal({
  id,
  mood,
  size = 120,
}: {
  id: AnimalId;
  mood: Mood;
  size?: number;
}) {
  const anim = mood === "senang" ? "anim-hop" : "anim-tilt";

  const body: Record<AnimalId, React.ReactNode> = {
    kucing: (
      <>
        <path d="M30 42 L26 16 L50 30 Z" fill="#fbbf24" stroke="#1e1b4b" strokeWidth="3" />
        <path d="M90 42 L94 16 L70 30 Z" fill="#fbbf24" stroke="#1e1b4b" strokeWidth="3" />
        <path d="M33 40 L31 25 L45 33 Z" fill="#fb7185" />
        <path d="M87 40 L89 25 L75 33 Z" fill="#fb7185" />
        <circle cx="60" cy="62" r="34" fill="#fcd34d" stroke="#1e1b4b" strokeWidth="3.5" />
        <path d="M22 60 h14 M22 68 h14 M98 60 h-14 M98 68 h-14" stroke="#1e1b4b" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M56 66 h8 l-4 5 z" fill="#fb7185" stroke="#1e1b4b" strokeWidth="1.6" />
      </>
    ),
    kelinci: (
      <>
        <ellipse cx="44" cy="22" rx="9" ry="24" fill="#f5f3ff" stroke="#1e1b4b" strokeWidth="3" />
        <ellipse cx="76" cy="22" rx="9" ry="24" fill="#f5f3ff" stroke="#1e1b4b" strokeWidth="3" />
        <ellipse cx="44" cy="24" rx="4.5" ry="16" fill="#fbcfe8" />
        <ellipse cx="76" cy="24" rx="4.5" ry="16" fill="#fbcfe8" />
        <circle cx="60" cy="64" r="33" fill="#fdfdff" stroke="#1e1b4b" strokeWidth="3.5" />
        <ellipse cx="60" cy="68" rx="4.5" ry="3.5" fill="#fb7185" stroke="#1e1b4b" strokeWidth="1.5" />
      </>
    ),
    panda: (
      <>
        <circle cx="32" cy="34" r="13" fill="#1e1b4b" />
        <circle cx="88" cy="34" r="13" fill="#1e1b4b" />
        <circle cx="60" cy="64" r="34" fill="#ffffff" stroke="#1e1b4b" strokeWidth="3.5" />
        <ellipse cx="46" cy="58" rx="12" ry="13" fill="#1e1b4b" opacity="0.92" />
        <ellipse cx="74" cy="58" rx="12" ry="13" fill="#1e1b4b" opacity="0.92" />
        <ellipse cx="60" cy="70" rx="6" ry="4.5" fill="#1e1b4b" />
      </>
    ),
    beruang: (
      <>
        <circle cx="33" cy="34" r="13" fill="#c084fc" stroke="#1e1b4b" strokeWidth="3" />
        <circle cx="87" cy="34" r="13" fill="#c084fc" stroke="#1e1b4b" strokeWidth="3" />
        <circle cx="33" cy="34" r="6" fill="#f0abfc" />
        <circle cx="87" cy="34" r="6" fill="#f0abfc" />
        <circle cx="60" cy="64" r="34" fill="#d8b4fe" stroke="#1e1b4b" strokeWidth="3.5" />
        <ellipse cx="60" cy="72" rx="15" ry="11" fill="#f5e6ff" />
        <ellipse cx="60" cy="67" rx="5.5" ry="4" fill="#1e1b4b" />
      </>
    ),
    capybara: (
      <>
        <ellipse cx="36" cy="36" rx="8" ry="7" fill="#a16207" stroke="#1e1b4b" strokeWidth="2.5" />
        <ellipse cx="84" cy="36" rx="8" ry="7" fill="#a16207" stroke="#1e1b4b" strokeWidth="2.5" />
        <ellipse cx="60" cy="66" rx="36" ry="31" fill="#d6a456" stroke="#1e1b4b" strokeWidth="3.5" />
        <ellipse cx="60" cy="80" rx="19" ry="13" fill="#e8c489" />
        <ellipse cx="60" cy="74" rx="6" ry="4.5" fill="#1e1b4b" />
        <path d="M44 48 q6 -5 12 -1 M64 47 q6 -4 12 1" stroke="#a16207" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    ),
    ayam: (
      <>
        <path d="M52 28 q8 -14 16 0 q-8 -4 -16 0" fill="#fb923c" stroke="#1e1b4b" strokeWidth="2.5" />
        <circle cx="60" cy="64" r="33" fill="#fde68a" stroke="#1e1b4b" strokeWidth="3.5" />
        <path d="M54 68 l6 -5 l6 5 l-6 5 z" fill="#fb923c" stroke="#1e1b4b" strokeWidth="2" />
        <path d="M27 62 q-10 6 -2 14" stroke="#1e1b4b" strokeWidth="3" fill="#fde68a" />
        <path d="M93 62 q10 6 2 14" stroke="#1e1b4b" strokeWidth="3" fill="#fde68a" />
      </>
    ),
  };

  const eyeY = id === "capybara" ? 58 : id === "panda" ? 58 : 58;
  const mouthY = id === "capybara" ? 82 : id === "panda" ? 76 : 74;

  return (
    <svg
      viewBox="0 0 120 105"
      width={size}
      height={size * 0.875}
      className={anim}
      role="img"
      aria-label={`Karakter ${id} dengan ekspresi ${mood}`}
    >
      {body[id]}
      <Eyes mood={mood} cx1={46} cx2={74} cy={eyeY} />
      {mood === "senang" && <Blush cx1={34} cx2={86} cy={eyeY + 12} />}
      <Mouth mood={mood} cx={60} cy={mouthY} />
      {/* tangan mengacungkan jempol saat senang */}
      {mood === "senang" && (
        <g className="anim-wave">
          <circle cx="97" cy="82" r="9" fill="#fcd34d" stroke="#1e1b4b" strokeWidth="2.5" />
          <path d="M97 76 v-7" stroke="#1e1b4b" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

/** Konfeti ringan: 14 kepingan CSS, hanya muncul saat jawaban benar. */
export function Confetti() {
  const warna = ["#fde047", "#f472b6", "#38bdf8", "#a78bfa", "#34d399", "#fb923c"];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.5rem]">
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="anim-confetti absolute block h-2 w-2 rounded-[2px]"
          style={{
            left: `${6 + i * 6.6}%`,
            background: warna[i % warna.length],
            animationDelay: `${(i % 7) * 0.12}s`,
          }}
        />
      ))}
    </div>
  );
}

/** Bintang berkilau di sekeliling karakter. */
export function Sparkles() {
  return (
    <>
      <span className="anim-twinkle absolute -left-1 top-0 text-xl">✨</span>
      <span className="anim-twinkle absolute -right-1 top-4 text-lg" style={{ animationDelay: "0.5s" }}>
        ⭐
      </span>
      <span className="anim-twinkle absolute bottom-1 left-2 text-base" style={{ animationDelay: "1s" }}>
        ✨
      </span>
    </>
  );
}

/** Pilih hewan berbeda-beda berdasarkan id soal agar tidak monoton. */
export function pickAnimal(seed: string): AnimalId {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return ANIMALS[h % ANIMALS.length].id;
}

export const PESAN_BENAR = [
  "Horeee! Selamat, jawabanmu benar!",
  "Yeay! Kamu berhasil!",
  "Wah, hebat! Terus semangat belajar!",
  "Mantap! Kamu semakin memahami materi!",
];

export const PESAN_SALAH = [
  "Yuk, coba lagi! Kamu pasti bisa!",
  "Ups, jawabanmu belum tepat. Jangan menyerah, ya!",
  "Tidak apa-apa, belajar memang perlu proses!",
  "Ayo, periksa kembali langkahmu. Kamu pasti bisa!",
];
