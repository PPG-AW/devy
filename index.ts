import type { Topic } from "./types";
import { jenisPolaBilangan } from "./jenis-pola";
import { barisan } from "./barisan";
import { deretAritmatika } from "./deret-aritmatika";
import { deretGeometri } from "./deret-geometri";

export const TOPICS: Topic[] = [
  jenisPolaBilangan,
  barisan,
  deretAritmatika,
  deretGeometri,
];

export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

/**
 * Urutan kegiatan baku setiap subbab:
 * Lima bagian utama: Materi → Galeri Budaya & Latihan Soal → Games → Tugas Rumah → Exit Ticket.
 */
export const MENUS = [
  { id: "materi", name: "Materi", icon: "📘", desc: "Konsep, penemuan rumus, contoh, latihan" },
  {
    id: "galeri",
    name: "Galeri Budaya & Latihan Soal",
    icon: "🏛️",
    desc: "Budaya Salatiga + latihan soal kontekstual",
  },
  { id: "games", name: "Games", icon: "🎮", desc: "Permainan interaktif sesuai materi" },
  { id: "tugas", name: "Tugas Rumah", icon: "🏠", desc: "15 soal: mudah, medium, hard" },
  {
    id: "exit-ticket",
    name: "Exit Ticket",
    icon: "🎫",
    desc: "Refleksi singkat: perasaan & pesanmu",
  },
] as const;

export type MenuId = (typeof MENUS)[number]["id"];

export * from "./types";
