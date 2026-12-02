export type Level = "penguatan" | "mandiri" | "tantangan";

export const LEVELS: { id: Level; name: string; icon: string; desc: string }[] = [
  {
    id: "penguatan",
    name: "Penguatan Konsep",
    icon: "🌱",
    desc: "Contoh konkret, tabel pola, dan langkah demi langkah sebelum memakai rumus.",
  },
  {
    id: "mandiri",
    name: "Pengembangan Pemahaman",
    icon: "🚀",
    desc: "Menentukan sendiri rumus yang sesuai dan memakainya dengan petunjuk terbatas.",
  },
  {
    id: "tantangan",
    name: "Tantangan Lanjutan",
    icon: "🏆",
    desc: "Analisis informasi, suku yang belum diketahui, dan penalaran strategi.",
  },
];

export type Question = {
  id: string;
  level: Level;
  story?: string;
  prompt: string;
  choices?: string[];
  answer: string;
  hints: string[];
  explain: string;
};

export type Post = {
  id: string;
  name: string;
  emoji: string;
  desc: string;
  x: number; // posisi pada peta (persen)
  y: number;
  questions: Question[];
};

/** Materi khusus "Jenis-Jenis Pola Bilangan": penemuan rumus lewat tabel. */
export type JenisPola = {
  id: string;
  nama: string;
  emoji: string;
  warna: string;
  pengertian: string;
  sukuAwal: number[];
  ilustrasi: string[];
  ilustrasiKet: string;
  tabel: { n: string; un: string; hubungan: string }[];
  pengamatan: string[];
  penyusunan: string[];
  rumus: string;
  rumusKet: string;
  contoh: { soal: string; langkah: string[]; jawab: string };
};

/** Lima sintaks Problem Based Learning (khusus subbab deret). */
export type PblSintaks = {
  no: number;
  nama: string;
  icon: string;
  warna: string;
  tujuan: string;
  guru: string[];
  siswa: string[];
  pemantik: string[];
  /** Aktivitas nyata di website yang mewujudkan sintaks ini. */
  diWebsite: string;
};

export type PblMasalah = {
  judul: string;
  cerita: string;
  gambarKet: string[];
  diketahui: string[];
  ditanya: string;
  perluDicari: string[];
};

/** Refleksi khusus mengikuti proses PBL. */
export type RefleksiPbl = {
  intro: string;
  pertanyaan: { q: string; placeholder: string }[];
};

/** Galeri Budaya Salatiga yang dikaitkan dengan konsep matematika. */
export type GaleriItem = {
  id: string;
  nama: string;
  emoji: string;
  warna: string;
  /** Visual pola berbasis teks/emoji (tanpa bergantung berkas gambar). */
  visual: string[];
  visualKet: string;
  /** Informasi faktual; tandai bila merupakan ilustrasi pembelajaran. */
  info: string;
  ciri: string[];
  kaitan: string;
  eksplorasi: { tanya: string; petunjuk: string }[];
  /** Latihan soal kontekstual berbasis budaya (dijawab & diperiksa sistem). */
  latihan?: Question[];
};

/** Aktivitas penemuan rumus Un secara bertahap (interaktif). */
export type Penemuan = {
  id: string;
  judul: string;
  warna: string;
  barisan: number[];
  pengertian: string;
  ciri: string[];
  contohLain: string[];
  langkah: {
    tanya: string;
    petunjuk: string;
    kunci: string;
    pembahasan: string;
  }[];
  tabel: { n: string; un: string; pola: string }[];
  polaSuku: string[];
  kesimpulan: string;
  rumus: string;
  simbol: { sym: string; arti: string }[];
  contohSoal: { soal: string; langkah: string[]; jawab: string };
};

export type Perbedaan = {
  baris: { aspek: string; aritmatika: string; geometri: string }[];
  contoh: { teks: string; jenis: string; alasan: string }[];
  catatan: string;
};

export type LkpdVariant = {
  fokus: string;
  masalah: string;
  ilustrasi: string[];
  tahapan: { title: string; instruction: string; hint: string; placeholder: string }[];
  penalaran: string[];
  cek: Question[];
};

export type Topic = {
  slug: string;
  title: string;
  short: string;
  emoji: string;
  accent: string; // tailwind gradient classes
  ringkasan: string;
  tujuan: string[];
  pemantik: { question: string; context: string };
  konsep: { title: string; body: string; extra?: string[] }[];
  rumus: { formula: string; symbols: { sym: string; mean: string }[] };
  contoh: { soal: string; langkah: string[]; jawab: string }[];
  latihan: Question[];
  video: { id: string; title: string };
  /** Galeri Budaya Salatiga — wajib ada di setiap subbab. */
  galeri?: GaleriItem[];
  /** Hanya diisi pada subbab Jenis-Jenis Pola Bilangan. */
  jenisPola?: JenisPola[];
  /** Aktivitas penemuan rumus (subbab Barisan Aritmatika & Geometri). */
  penemuan?: Penemuan[];
  /** Tabel pembeda dua jenis barisan. */
  perbedaan?: Perbedaan;
  /** Soal cek pembeda (terpisah dari latihan utama). */
  cekPembeda?: Question[];
  /** Hanya diisi pada subbab Deret Aritmatika & Deret Geometri (model PBL). */
  pbl?: {
    masalah: PblMasalah;
    sintaks: PblSintaks[];
    penyelidikan: {
      judul: string;
      instruksi: string;
      tabel: { kolom: string[]; baris: string[][] };
      temuan: string[];
      penurunan: string[];
      rumusAkhir: string;
      kasusKhusus?: string;
    };
    presentasi: string[];
    evaluasi: string[];
    /** Opsional: hanya dipakai subbab deret. */
    mathTrails?: { intro: string; penutup: string[] };
    refleksi?: RefleksiPbl;
  };
  posts: Post[];
  lkpd: {
    tujuan: string[];
    petunjuk: string[];
    masalah: string;
    ilustrasi: string[];
    tahapan: { title: string; instruction: string; hint: string; placeholder: string }[];
    penalaran: string[];
    cek: Question[];
  };
  tugas: Record<Level, Question[]>;
  exitTicket: Question[];
};
