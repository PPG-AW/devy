import type { Metadata, Viewport } from "next";
import "./globals.css";
import Ornaments from "@/components/Ornaments";
import Gate from "@/components/Gate";
import HeaderBar from "@/components/HeaderBar";



export const metadata: Metadata = {
  title: "RuangMatika — Math Learning Adventure",
  description:
    "Belajar Pola Bilangan kelas VIII lewat petualangan budaya Salatiga: Materi, Games peta misi, LKPD, Tugas Rumah, Refleksi, dan Exit Ticket.",
  applicationName: "RuangMatika",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/images/salatiga-hero.jpg",
  },
  openGraph: {
    title: "RuangMatika — Explore, Solve, and Level Up!",
    description:
      "Petualangan Matematika Pola Bilangan rasa Salatiga untuk siswa kelas VIII SMP.",
    images: ["/images/salatiga-hero.jpg"],
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: "#140a33",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="relative min-h-screen bg-[#140a33] bg-[radial-gradient(ellipse_at_top_left,_#2563eb_0%,_transparent_45%),radial-gradient(ellipse_at_top_right,_#7c3aed_0%,_transparent_45%),radial-gradient(ellipse_at_bottom,_#0891b2_0%,_transparent_50%),linear-gradient(180deg,#140a33,#0b1537)] bg-fixed text-white antialiased">
        <Ornaments />
        <Gate>
          <HeaderBar />
          <main className="relative z-10 mx-auto max-w-6xl px-4 py-6">{children}</main>
          <footer className="relative z-10 mx-auto max-w-6xl px-4 py-8 text-center text-xs text-sky-300/70">
            🤖 RuangMatika — prototipe pembelajaran Pola Bilangan kelas VIII · 🎏 Konteks budaya
            Salatiga · Angka pada cerita soal adalah data ilustrasi untuk pembelajaran.
          </footer>
        </Gate>
      </body>
    </html>
  );
}
