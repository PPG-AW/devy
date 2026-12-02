import type { Topic, JenisPola } from "./types";
import { sintaksPolaBilangan } from "./pbl-materi";
import { galeriPolaBilangan } from "./galeri";

export const JENIS_POLA: JenisPola[] = [
  {
    id: "genap",
    nama: "Pola Bilangan Genap",
    emoji: "👥",
    warna: "from-sky-500/40 to-blue-700/25 border-sky-300/50",
    pengertian:
      "Pola bilangan genap adalah susunan bilangan yang semua anggotanya habis dibagi 2. Bilangan genap selalu dapat dipasangkan dua-dua tanpa ada sisa.",
    sukuAwal: [2, 4, 6, 8, 10],
    ilustrasi: ["● ●", "● ● ● ●", "● ● ● ● ● ●", "● ● ● ● ● ● ● ●"],
    ilustrasiKet:
      "Setiap susunan terdiri atas dua baris yang sama panjang — itulah sebabnya tidak pernah ada titik yang tersisa sendirian.",
    tabel: [
      { n: "1", un: "2", hubungan: "2 × 1" },
      { n: "2", un: "4", hubungan: "2 × 2" },
      { n: "3", un: "6", hubungan: "2 × 3" },
      { n: "4", un: "8", hubungan: "2 × 4" },
      { n: "5", un: "10", hubungan: "2 × 5" },
      { n: "n", un: "?", hubungan: "2 × n" },
    ],
    pengamatan: [
      "Nilai suku selalu bertambah 2 dari suku sebelumnya.",
      "Setiap nilai suku tepat sama dengan 2 dikalikan nomor sukunya.",
      "Nomor suku ke-1 menghasilkan 2, ke-2 menghasilkan 4, dan seterusnya.",
    ],
    penyusunan: [
      "Perhatikan kolom hubungan: 2×1, 2×2, 2×3, 2×4, 2×5.",
      "Angka yang berubah hanyalah pengali kedua, dan angka itu sama dengan nomor suku (n).",
      "Maka untuk nomor suku n berlaku Un = 2 × n.",
    ],
    rumus: "Un = 2n",
    rumusKet: "Un = suku ke-n, n = nomor suku (n bilangan asli: 1, 2, 3, …)",
    contoh: {
      soal: "Tentukan bilangan genap ke-17.",
      langkah: [
        "Tulis rumusnya: Un = 2n.",
        "Masukkan n = 17, sehingga U17 = 2 × 17.",
        "Hitung hasilnya: 2 × 17 = 34.",
      ],
      jawab: "Bilangan genap ke-17 adalah 34.",
    },
  },
  {
    id: "ganjil",
    nama: "Pola Bilangan Ganjil",
    emoji: "🎯",
    warna: "from-violet-500/40 to-purple-700/25 border-violet-300/50",
    pengertian:
      "Pola bilangan ganjil adalah susunan bilangan yang bila dibagi 2 selalu bersisa 1. Bilangan ganjil selalu tersisa satu ketika dipasangkan dua-dua.",
    sukuAwal: [1, 3, 5, 7, 9],
    ilustrasi: ["●", "● ● ●", "● ● ● ● ●", "● ● ● ● ● ● ●"],
    ilustrasiKet:
      "Setiap susunan berupa dua baris sama panjang ditambah satu titik di tengah yang tidak punya pasangan.",
    tabel: [
      { n: "1", un: "1", hubungan: "2 × 1 − 1" },
      { n: "2", un: "3", hubungan: "2 × 2 − 1" },
      { n: "3", un: "5", hubungan: "2 × 3 − 1" },
      { n: "4", un: "7", hubungan: "2 × 4 − 1" },
      { n: "5", un: "9", hubungan: "2 × 5 − 1" },
      { n: "n", un: "?", hubungan: "2 × n − 1" },
    ],
    pengamatan: [
      "Nilai suku juga bertambah 2, sama seperti pola genap.",
      "Namun setiap nilainya selalu kurang 1 dari bilangan genap pada nomor yang sama.",
      "Contoh: genap ke-3 adalah 6, sedangkan ganjil ke-3 adalah 5.",
    ],
    penyusunan: [
      "Mulai dari pola genap yang sudah kita temukan, yaitu 2n.",
      "Bandingkan: 2n menghasilkan 2, 4, 6, 8 — sedangkan yang kita inginkan 1, 3, 5, 7.",
      "Selisihnya selalu 1, sehingga kita kurangi satu: Un = 2n − 1.",
    ],
    rumus: "Un = 2n − 1",
    rumusKet: "Un = suku ke-n, n = nomor suku (n bilangan asli)",
    contoh: {
      soal: "Tentukan bilangan ganjil ke-20.",
      langkah: [
        "Tulis rumusnya: Un = 2n − 1.",
        "Masukkan n = 20, sehingga U20 = 2 × 20 − 1.",
        "Hitung: 40 − 1 = 39.",
      ],
      jawab: "Bilangan ganjil ke-20 adalah 39.",
    },
  },
  {
    id: "persegi",
    nama: "Pola Bilangan Persegi",
    emoji: "🟦",
    warna: "from-emerald-500/40 to-teal-700/25 border-emerald-300/50",
    pengertian:
      "Pola bilangan persegi adalah pola yang titik-titiknya dapat disusun membentuk persegi penuh. Bilangan ini juga disebut bilangan kuadrat.",
    sukuAwal: [1, 4, 9, 16, 25],
    ilustrasi: ["■", "■ ■\n■ ■", "■ ■ ■\n■ ■ ■\n■ ■ ■", "■ ■ ■ ■\n■ ■ ■ ■\n■ ■ ■ ■\n■ ■ ■ ■"],
    ilustrasiKet:
      "Susunan ke-n berbentuk persegi dengan panjang sisi n satuan, sehingga banyak titiknya adalah n × n.",
    tabel: [
      { n: "1", un: "1", hubungan: "1 × 1 = 1²" },
      { n: "2", un: "4", hubungan: "2 × 2 = 2²" },
      { n: "3", un: "9", hubungan: "3 × 3 = 3²" },
      { n: "4", un: "16", hubungan: "4 × 4 = 4²" },
      { n: "5", un: "25", hubungan: "5 × 5 = 5²" },
      { n: "n", un: "?", hubungan: "n × n = n²" },
    ],
    pengamatan: [
      "Selisih antar suku TIDAK tetap: 3, 5, 7, 9 — jadi ini bukan barisan aritmatika.",
      "Menariknya, selisih itu justru membentuk pola bilangan ganjil.",
      "Setiap nilai suku merupakan hasil kali nomor suku dengan dirinya sendiri.",
    ],
    penyusunan: [
      "Perhatikan bentuk persegi: susunan ke-3 memiliki 3 baris dan 3 kolom.",
      "Banyak titik = banyak baris × banyak kolom = 3 × 3 = 9.",
      "Karena banyak baris dan kolom sama dengan nomor suku, maka Un = n × n = n².",
    ],
    rumus: "Un = n²",
    rumusKet: "Un = suku ke-n, n = nomor suku (sekaligus panjang sisi persegi)",
    contoh: {
      soal: "Tentukan bilangan persegi ke-12.",
      langkah: [
        "Tulis rumusnya: Un = n².",
        "Masukkan n = 12, sehingga U12 = 12².",
        "Hitung: 12 × 12 = 144.",
      ],
      jawab: "Bilangan persegi ke-12 adalah 144.",
    },
  },
  {
    id: "segitiga",
    nama: "Pola Bilangan Segitiga",
    emoji: "🔺",
    warna: "from-amber-400/40 to-orange-600/25 border-amber-300/50",
    pengertian:
      "Pola bilangan segitiga adalah pola yang titik-titiknya dapat disusun membentuk segitiga. Setiap susunan diperoleh dengan menambahkan satu baris baru di bawahnya.",
    sukuAwal: [1, 3, 6, 10, 15],
    ilustrasi: ["●", "●\n● ●", "●\n● ●\n● ● ●", "●\n● ●\n● ● ●\n● ● ● ●"],
    ilustrasiKet:
      "Susunan ke-n terdiri atas n baris, dengan baris paling bawah berisi n titik.",
    tabel: [
      { n: "1", un: "1", hubungan: "(1 × 2) ÷ 2" },
      { n: "2", un: "3", hubungan: "(2 × 3) ÷ 2" },
      { n: "3", un: "6", hubungan: "(3 × 4) ÷ 2" },
      { n: "4", un: "10", hubungan: "(4 × 5) ÷ 2" },
      { n: "5", un: "15", hubungan: "(5 × 6) ÷ 2" },
      { n: "n", un: "?", hubungan: "n(n + 1) ÷ 2" },
    ],
    pengamatan: [
      "Nilai suku diperoleh dari menjumlahkan 1 + 2 + 3 + … + n.",
      "Selisih antar suku bertambah satu demi satu: 2, 3, 4, 5.",
      "Setiap nilai suku selalu tepat setengah dari hasil kali n dengan (n + 1).",
    ],
    penyusunan: [
      "Ambil susunan segitiga ke-4 (10 titik), lalu salin dan putar 180°.",
      "Gabungkan keduanya sehingga membentuk persegi panjang berukuran 4 × 5 = 20 titik.",
      "Karena persegi panjang itu berisi DUA segitiga, maka satu segitiga = 20 ÷ 2 = 10 titik.",
      "Secara umum ukuran persegi panjangnya n × (n + 1), sehingga Un = n(n + 1) ÷ 2.",
    ],
    rumus: "Un = n(n + 1) / 2",
    rumusKet: "Un = suku ke-n, n = nomor suku (sekaligus banyak baris segitiga)",
    contoh: {
      soal: "Tentukan bilangan segitiga ke-10.",
      langkah: [
        "Tulis rumusnya: Un = n(n + 1) / 2.",
        "Masukkan n = 10, sehingga U10 = 10 × (10 + 1) / 2.",
        "Hitung pembilangnya: 10 × 11 = 110.",
        "Bagi dua: 110 ÷ 2 = 55.",
      ],
      jawab: "Bilangan segitiga ke-10 adalah 55.",
    },
  },
  {
    id: "fibonacci",
    nama: "Pola Bilangan Fibonacci",
    emoji: "🐚",
    warna: "from-rose-500/40 to-pink-700/25 border-rose-300/50",
    pengertian:
      "Pola Fibonacci adalah pola yang setiap sukunya diperoleh dengan menjumlahkan DUA suku sebelumnya. Dua suku pertamanya ditetapkan bernilai 1 dan 1.",
    sukuAwal: [1, 1, 2, 3, 5, 8, 13],
    ilustrasi: ["1 + 1 = 2", "1 + 2 = 3", "2 + 3 = 5", "3 + 5 = 8", "5 + 8 = 13"],
    ilustrasiKet:
      "Pola ini banyak dijumpai di alam, misalnya pada susunan kelopak bunga dan lingkar cangkang keong di tepian Rawa Pening.",
    tabel: [
      { n: "1", un: "1", hubungan: "ditetapkan = 1" },
      { n: "2", un: "1", hubungan: "ditetapkan = 1" },
      { n: "3", un: "2", hubungan: "F1 + F2 = 1 + 1" },
      { n: "4", un: "3", hubungan: "F2 + F3 = 1 + 2" },
      { n: "5", un: "5", hubungan: "F3 + F4 = 2 + 3" },
      { n: "6", un: "8", hubungan: "F4 + F5 = 3 + 5" },
      { n: "n", un: "?", hubungan: "F(n−1) + F(n−2)" },
    ],
    pengamatan: [
      "Selisih antar suku TIDAK tetap dan hasil baginya juga tidak tetap.",
      "Jadi pola ini bukan barisan aritmatika maupun barisan geometri.",
      "Namun setiap suku selalu sama dengan jumlah dua suku tepat sebelumnya.",
    ],
    penyusunan: [
      "Coba uji: apakah 2n cocok? Untuk n = 3 hasilnya 6, padahal seharusnya 2. Tidak cocok.",
      "Coba uji n²: untuk n = 3 hasilnya 9, padahal seharusnya 2. Tidak cocok juga.",
      "Ternyata pola ini tidak dapat dinyatakan dengan rumus sederhana seperti 2n atau n².",
      "Aturannya bersifat rekursif: untuk mencari suatu suku, kita perlu dua suku sebelumnya.",
    ],
    rumus: "F₁ = 1, F₂ = 1, dan Fₙ = Fₙ₋₁ + Fₙ₋₂ untuk n ≥ 3",
    rumusKet:
      "Fₙ = suku ke-n, Fₙ₋₁ = satu suku sebelumnya, Fₙ₋₂ = dua suku sebelumnya. Aturan seperti ini disebut aturan rekursif.",
    contoh: {
      soal: "Tentukan suku ke-9 pada pola Fibonacci.",
      langkah: [
        "Tulis suku-suku yang sudah diketahui: 1, 1, 2, 3, 5, 8, 13, …",
        "F8 = F7 + F6 = 13 + 8 = 21.",
        "F9 = F8 + F7 = 21 + 13 = 34.",
      ],
      jawab: "Suku ke-9 pada pola Fibonacci adalah 34.",
    },
  },
];

export const jenisPolaBilangan: Topic = {
  slug: "jenis-pola-bilangan",
  title: "Jenis-Jenis Pola Bilangan",
  short: "Genap, ganjil, persegi, segitiga, Fibonacci",
  emoji: "🔷",
  accent: "from-pink-500 to-rose-700",
  ringkasan:
    "Mengenali lima jenis pola bilangan dan menemukan sendiri rumus suku ke-n melalui tabel pengamatan.",
  tujuan: [
    "Mengidentifikasi pola bilangan genap, ganjil, persegi, segitiga, dan Fibonacci.",
    "Menemukan rumus suku ke-n melalui tabel hubungan nomor suku dan nilai suku.",
    "Menggunakan rumus Un untuk menentukan suku tertentu maupun nomor suku.",
    "Menjelaskan alasan pemilihan rumus dan memeriksa kesalahan penggunaan rumus.",
    "Menerapkan aturan rekursif Fibonacci untuk menentukan suku berikutnya.",
  ],
  pemantik: {
    question:
      "Panitia Kirab Budaya Salatiga menyusun lampion berbentuk segitiga: baris 1 ada 1 lampion, baris 2 ada 2, baris 3 ada 3. Berapa TOTAL lampion jika disusun sampai 10 baris? Adakah cara cepat selain menjumlahkan satu per satu?",
    context:
      "Di sekitar kita banyak susunan berpola: ubin persegi di Lapangan Pancasila, nomor rumah ganjil-genap, hingga lingkar cangkang keong di Rawa Pening. (Angka pada cerita ini adalah data ilustrasi untuk pembelajaran.)",
  },
  konsep: [
    {
      title: "1. Apa itu pola bilangan?",
      body: "Pola bilangan adalah susunan bilangan yang dibentuk menurut aturan tertentu. Jika kita menemukan aturannya, kita dapat menentukan suku mana pun tanpa harus menulis semua sukunya.",
      extra: ["2, 4, 6, 8, … → aturan: kelipatan 2", "1, 4, 9, 16, … → aturan: kuadrat"],
    },
    {
      title: "2. Mengapa perlu rumus suku ke-n?",
      body: "Melanjutkan barisan satu per satu akan melelahkan bila yang ditanya suku ke-100. Rumus Un membuat kita bisa langsung melompat ke suku mana pun.",
      extra: ["Tanpa rumus: tulis 100 bilangan", "Dengan rumus: 1 langkah hitung"],
    },
    {
      title: "3. Cara menemukan rumus: gunakan tabel",
      body: "Buat tabel berisi nomor suku (n), nilai suku (Un), dan hubungan antara keduanya. Dari kolom hubungan itulah rumus akan terlihat.",
      extra: ["n | Un | hubungan", "3 | 6  | 2 × 3", "4 | 8  | 2 × 4"],
    },
    {
      title: "4. Tidak semua pola punya rumus sederhana",
      body: "Pola Fibonacci tidak dapat dinyatakan dengan rumus seperti 2n atau n². Pola ini memakai aturan rekursif, yaitu menjumlahkan dua suku sebelumnya.",
    },
  ],
  rumus: {
    formula:
      "Genap: Un = 2n  ·  Ganjil: Un = 2n − 1  ·  Persegi: Un = n²  ·  Segitiga: Un = n(n+1)/2  ·  Fibonacci: Fₙ = Fₙ₋₁ + Fₙ₋₂",
    symbols: [
      { sym: "Un", mean: "suku ke-n (nilai yang dicari)" },
      { sym: "n", mean: "nomor suku, berupa bilangan asli 1, 2, 3, …" },
      { sym: "n²", mean: "n dikali dirinya sendiri (n × n)" },
      { sym: "Fₙ₋₁", mean: "satu suku sebelum suku ke-n" },
      { sym: "Fₙ₋₂", mean: "dua suku sebelum suku ke-n" },
    ],
  },
  contoh: [
    {
      soal: "Nomor rumah di sisi kanan Jalan Diponegoro memakai bilangan ganjil. Rumah ke-15 bernomor berapa?",
      langkah: [
        "Kenali jenis polanya: bilangan ganjil, sehingga Un = 2n − 1.",
        "Masukkan n = 15: U15 = 2 × 15 − 1.",
        "Hitung: 30 − 1 = 29.",
      ],
      jawab: "Rumah ke-15 bernomor 29.",
    },
    {
      soal: "Lampion kirab disusun segitiga sampai 10 baris. Berapa total lampionnya?",
      langkah: [
        "Susunan segitiga, sehingga Un = n(n + 1) / 2.",
        "Masukkan n = 10: U10 = 10 × 11 / 2.",
        "Hitung pembilang: 110. Lalu bagi 2: 55.",
      ],
      jawab: "Totalnya 55 lampion.",
    },
    {
      soal: "Sebuah pola Fibonacci dimulai 1, 1, 2, 3, 5, … Tentukan suku ke-8.",
      langkah: [
        "Gunakan aturan Fₙ = Fₙ₋₁ + Fₙ₋₂.",
        "F6 = 5 + 3 = 8.",
        "F7 = 8 + 5 = 13.",
        "F8 = 13 + 8 = 21.",
      ],
      jawab: "Suku ke-8 adalah 21.",
    },
  ],
  latihan: [
    {
      id: "jp-l1",
      level: "penguatan",
      prompt: "Tentukan bilangan genap ke-9 menggunakan rumus Un = 2n.",
      choices: ["16", "18", "19", "20"],
      answer: "18",
      hints: ["Masukkan n = 9 ke rumus Un = 2n.", "Hitung 2 × 9."],
      explain: "U9 = 2 × 9 = 18.",
    },
    {
      id: "jp-l2",
      level: "mandiri",
      prompt: "Tentukan bilangan segitiga ke-7 dengan rumus Un = n(n + 1)/2.",
      answer: "28",
      hints: ["Masukkan n = 7: U7 = 7 × 8 / 2.", "7 × 8 = 56, lalu bagi 2."],
      explain: "U7 = 56 / 2 = 28.",
    },
    {
      id: "jp-l3",
      level: "tantangan",
      prompt: "Bilangan persegi bernilai 196. Itu adalah bilangan persegi ke berapa?",
      answer: "14",
      hints: ["Gunakan n² = 196.", "Cari bilangan yang dikalikan dirinya menghasilkan 196."],
      explain: "14 × 14 = 196, sehingga n = 14.",
    },
  ],
  video: { id: "8QrBjQ3XJ7o", title: "Jenis-Jenis Pola Bilangan — Genap, Ganjil, Persegi, Segitiga, Fibonacci" },
  jenisPola: JENIS_POLA,
  galeri: galeriPolaBilangan,
  pbl: {
    masalah: {
      judul: "Masalah Penjual Enting-enting Gepuk",
      cerita:
        "Seorang penjual enting-enting gepuk di Salatiga menata dagangannya di nampan berbentuk segitiga: baris paling atas 1 bungkus, baris kedua 2 bungkus, baris ketiga 3 bungkus, dan seterusnya. Untuk pameran oleh-oleh, ia ingin menyusun sampai 12 baris. Masalahnya, ia harus melaporkan TOTAL bungkus yang disiapkan hari ini juga, sedangkan menghitung satu per satu memakan waktu dan rawan keliru. Bantulah penjual menemukan cara cepat yang dapat dipertanggungjawabkan. (Angka pada cerita ini adalah data ilustrasi pembelajaran.)",
      gambarKet: [
        "Baris 1 :        🔺                 (1 bungkus)",
        "Baris 2 :      🔺 🔺               (2 bungkus)",
        "Baris 3 :    🔺 🔺 🔺             (3 bungkus)",
        "Baris 4 :  🔺 🔺 🔺 🔺           (4 bungkus)",
        "…        : bertambah 1 bungkus tiap baris, sampai baris ke-12",
      ],
      diketahui: [
        "Baris pertama berisi 1 bungkus.",
        "Setiap baris berikutnya bertambah 1 bungkus.",
        "Susunan direncanakan sampai 12 baris.",
      ],
      ditanya: "Berapa TOTAL bungkus enting-enting yang harus disiapkan?",
      perluDicari: [
        "Cara cepat menjumlahkan 1 + 2 + 3 + … tanpa menghitung satu per satu.",
        "Hubungan antara nomor baris dengan total bungkus sampai baris itu.",
        "Rumus umum yang berlaku untuk berapa pun banyaknya baris.",
      ],
    },
    sintaks: sintaksPolaBilangan,
    penyelidikan: {
      judul: "Lab Penyelidikan: Memasangkan Baris Depan dan Belakang",
      instruksi:
        "Ambil kasus kecil dulu: 6 baris pertama (1, 2, 3, 4, 5, 6). Pasangkan baris pertama dengan baris terakhir, baris kedua dengan baris kelima, dan seterusnya. Amati nilai setiap pasangan.",
      tabel: {
        kolom: ["Pasangan", "Penjumlahan", "Hasil"],
        baris: [
          ["Baris ke-1 + baris ke-6", "1 + 6", "7"],
          ["Baris ke-2 + baris ke-5", "2 + 5", "7"],
          ["Baris ke-3 + baris ke-4", "3 + 4", "7"],
          ["Banyak pasangan", "6 ÷ 2", "3 pasang"],
          ["Total 6 baris", "3 × 7", "21 bungkus"],
        ],
      },
      temuan: [
        "Setiap pasangan selalu bernilai SAMA, yaitu (1 + 6) = 7.",
        "Banyak pasangan selalu setengah dari banyak baris, yaitu n ÷ 2.",
        "Maka total = (n ÷ 2) × (1 + n), atau n(n + 1) ÷ 2.",
      ],
      penurunan: [
        "Tulis jumlahnya maju:   S = 1 + 2 + 3 + … + n.",
        "Tulis jumlahnya mundur: S = n + (n−1) + … + 2 + 1.",
        "Jumlahkan keduanya: setiap pasangan bernilai (n + 1), sebanyak n pasang.",
        "Maka 2S = n(n + 1).",
        "Bagi dua ruas dengan 2: S = n(n + 1) ÷ 2.",
      ],
      rumusAkhir: "Un = n(n + 1) / 2   (pola bilangan segitiga)",
      kasusKhusus:
        "Cara berpikir yang sama dipakai untuk pola lain: bilangan genap Un = 2n, bilangan ganjil Un = 2n − 1, dan bilangan persegi Un = n². Pola Fibonacci berbeda karena memakai aturan rekursif Fₙ = Fₙ₋₁ + Fₙ₋₂.",
    },
    presentasi: [
      "Tuliskan strategi pasangan kelompokmu di papan tulis atau kertas plano.",
      "Jelaskan mengapa setiap pasangan selalu bernilai sama — gunakan contoh angka.",
      "Tunjukkan hasil hitung total bungkus untuk 12 baris beserta langkahnya.",
      "Dengarkan kelompok lain, lalu catat: adakah strategi berbeda yang hasilnya sama?",
      "Sampaikan satu pertanyaan kepada kelompok penyaji.",
    ],
    evaluasi: [
      "Hitung kembali masalah awal: n = 12 → S = 12 × 13 ÷ 2 = 78 bungkus.",
      "Periksa kewajaran: baris terakhir berisi 12 bungkus, rata-rata 6,5 × 12 baris = 78. Masuk akal.",
      "Bandingkan dengan pola persegi: 12² = 144 — jauh berbeda, jadi jangan tertukar.",
      "Simpulkan: rumus n(n + 1)/2 berlaku untuk berapa pun banyaknya baris.",
      "Uji pemahamanmu lewat latihan Galeri Budaya, Tugas Rumah, dan Exit Ticket.",
    ],
  },
  posts: [
    {
      id: "pancasila",
      name: "Lapangan Pancasila",
      emoji: "🏟️",
      desc: "Misi ubin persegi dan barisan ganjil-genap.",
      x: 18,
      y: 26,
      questions: [
        {
          id: "jp-p1-1",
          level: "penguatan",
          story:
            "Lantai panggung di Lapangan Pancasila dipasang ubin membentuk persegi: susunan 1 memakai 1 ubin, susunan 2 memakai 4 ubin, susunan 3 memakai 9 ubin. (Data ilustrasi permainan.)",
          prompt: "Berapa ubin yang dibutuhkan pada susunan ke-6?",
          choices: ["24", "30", "36", "42"],
          answer: "36",
          hints: ["Ini pola bilangan persegi, Un = n².", "Hitung 6 × 6."],
          explain: "U6 = 6² = 36 ubin.",
        },
        {
          id: "jp-p1-2",
          level: "mandiri",
          story: "Nomor dada peserta lomba di sisi timur memakai bilangan ganjil: 1, 3, 5, 7, …",
          prompt: "Berapa nomor dada peserta ke-25?",
          answer: "49",
          hints: ["Gunakan Un = 2n − 1.", "2 × 25 = 50, lalu kurangi 1."],
          explain: "U25 = 50 − 1 = 49.",
        },
        {
          id: "jp-p1-3",
          level: "tantangan",
          prompt:
            "Seorang siswa menghitung bilangan genap ke-12 dengan cara 2 × 12 − 1 = 23. Di mana letak kesalahannya?",
          choices: [
            "Ia memakai rumus bilangan ganjil untuk pola genap",
            "Ia salah mengalikan 2 × 12",
            "Seharusnya memakai n²",
            "Tidak ada kesalahan",
          ],
          answer: "Ia memakai rumus bilangan ganjil untuk pola genap",
          hints: ["Rumus genap adalah 2n, rumus ganjil adalah 2n − 1."],
          explain: "Seharusnya U12 = 2 × 12 = 24, bukan 23.",
        },
      ],
    },
    {
      id: "pasarraya",
      name: "Pasar Raya Salatiga",
      emoji: "🛒",
      desc: "Misi tumpukan dagangan berbentuk segitiga.",
      x: 44,
      y: 62,
      questions: [
        {
          id: "jp-p2-1",
          level: "penguatan",
          story:
            "Pedagang jeruk di Pasar Raya menumpuk dagangan berbentuk segitiga: baris atas 1 buah, baris kedua 2 buah, baris ketiga 3 buah, dan seterusnya. (Data ilustrasi permainan.)",
          prompt: "Berapa TOTAL jeruk jika ditumpuk sampai 5 baris?",
          choices: ["10", "12", "15", "20"],
          answer: "15",
          hints: ["Jumlahkan 1 + 2 + 3 + 4 + 5.", "Atau gunakan Un = n(n+1)/2 dengan n = 5."],
          explain: "U5 = 5 × 6 / 2 = 15 buah.",
        },
        {
          id: "jp-p2-2",
          level: "mandiri",
          prompt: "Berapa total jeruk jika ditumpuk sampai 12 baris?",
          answer: "78",
          hints: ["Un = n(n + 1)/2 dengan n = 12.", "12 × 13 = 156, lalu bagi 2."],
          explain: "U12 = 156 / 2 = 78 buah.",
        },
        {
          id: "jp-p2-3",
          level: "tantangan",
          prompt:
            "Pedagang lain memiliki tepat 45 buah dan menumpuknya membentuk segitiga sempurna. Berapa baris yang terbentuk?",
          answer: "9",
          hints: ["n(n + 1)/2 = 45, berarti n(n + 1) = 90.", "Cari dua bilangan berurutan yang hasil kalinya 90."],
          explain: "9 × 10 = 90, sehingga n = 9 baris.",
        },
      ],
    },
    {
      id: "batik",
      name: "Galeri Batik",
      emoji: "🎨",
      desc: "Misi motif persegi dan deret ganjil pada kain.",
      x: 70,
      y: 30,
      questions: [
        {
          id: "jp-p3-1",
          level: "penguatan",
          story:
            "Motif batik Salatiga dibuat dalam blok persegi: blok 1 berisi 1 motif, blok 2 berisi 4 motif, blok 3 berisi 9 motif. (Data ilustrasi permainan.)",
          prompt: "Berapa motif pada blok ke-8?",
          answer: "64",
          hints: ["Pola bilangan persegi: Un = n².", "Hitung 8 × 8."],
          explain: "U8 = 64 motif.",
        },
        {
          id: "jp-p3-2",
          level: "mandiri",
          prompt:
            "Sebuah blok berisi 121 motif. Blok itu adalah blok ke berapa?",
          answer: "11",
          hints: ["n² = 121.", "Cari bilangan yang dikuadratkan menghasilkan 121."],
          explain: "11 × 11 = 121, jadi blok ke-11.",
        },
        {
          id: "jp-p3-3",
          level: "tantangan",
          prompt:
            "Perajin menyusun motif dengan jumlah mengikuti pola 1, 3, 5, 7, … Jika blok terakhir berisi 41 motif, itu blok ke berapa?",
          answer: "21",
          hints: ["Pola ganjil: 2n − 1 = 41.", "2n = 42."],
          explain: "n = 21, jadi blok ke-21.",
        },
      ],
    },
    {
      id: "kirab",
      name: "Kirab Budaya",
      emoji: "🥁",
      desc: "Misi lampion segitiga dan pola Fibonacci.",
      x: 86,
      y: 68,
      questions: [
        {
          id: "jp-p4-1",
          level: "penguatan",
          story:
            "Peserta kirab membawa lampion dengan jumlah mengikuti pola Fibonacci: 1, 1, 2, 3, 5, … (Data ilustrasi permainan.)",
          prompt: "Berapa lampion pada kelompok ke-6?",
          choices: ["6", "7", "8", "10"],
          answer: "8",
          hints: ["Jumlahkan dua suku sebelumnya.", "3 + 5 = ?"],
          explain: "F6 = F5 + F4 = 5 + 3 = 8 lampion.",
        },
        {
          id: "jp-p4-2",
          level: "mandiri",
          prompt: "Lanjutkan pola tersebut. Berapa lampion pada kelompok ke-9?",
          answer: "34",
          hints: ["F7 = 8 + 5 = 13; F8 = 13 + 8 = 21.", "F9 = F8 + F7."],
          explain: "F9 = 21 + 13 = 34 lampion.",
        },
        {
          id: "jp-p4-3",
          level: "tantangan",
          prompt:
            "Mengapa pola Fibonacci tidak bisa memakai rumus Un = 2n? Pilih alasan paling tepat.",
          choices: [
            "Karena setiap suku bergantung pada dua suku sebelumnya, bukan pada nomor sukunya saja",
            "Karena angkanya terlalu besar",
            "Karena Fibonacci selalu ganjil",
            "Karena rumus 2n hanya untuk bilangan persegi",
          ],
          answer:
            "Karena setiap suku bergantung pada dua suku sebelumnya, bukan pada nomor sukunya saja",
          hints: ["Uji 2n untuk n = 3: hasilnya 6, padahal F3 = 2."],
          explain:
            "Fibonacci memakai aturan rekursif Fₙ = Fₙ₋₁ + Fₙ₋₂, sehingga nilainya tidak ditentukan langsung oleh n.",
        },
      ],
    },
  ],
  lkpd: {
    tujuan: [
      "Menemukan sendiri rumus suku ke-n melalui tabel pengamatan.",
      "Menjelaskan alasan pemilihan rumus untuk tiap jenis pola.",
    ],
    petunjuk: [
      "LKPD cetak tetap menjadi tempat utama menuliskan hasil diskusi kelompok.",
      "LKPD digital ini membantu dengan ilustrasi, tabel, dan petunjuk bertahap.",
      "Diskusikan setiap tahap sebelum membuka petunjuk.",
    ],
    masalah:
      "Panitia Kirab Budaya Salatiga memasang lampion di sepanjang jalan. Di sisi kiri, lampion disusun membentuk persegi (1, 4, 9, …). Di sisi kanan, lampion disusun membentuk segitiga (1, 3, 6, …). Kelompokmu diminta menemukan rumus banyak lampion pada susunan ke-n untuk KEDUA sisi tersebut. (Data ilustrasi pembelajaran.)",
    ilustrasi: [
      "Persegi  → n=1: 1   n=2: 4   n=3: 9   n=4: 16",
      "Segitiga → n=1: 1   n=2: 3   n=3: 6   n=4: 10",
      "Petunjuk: isi kolom 'hubungan' pada tabel!",
    ],
    tahapan: [
      {
        title: "Mengamati",
        instruction:
          "Tuliskan 5 suku pertama kedua pola, lalu hitung selisih antar sukunya. Apakah selisihnya tetap?",
        hint: "Persegi: selisihnya 3, 5, 7 (tidak tetap). Segitiga: selisihnya 2, 3, 4 (tidak tetap juga).",
        placeholder: "Persegi: … ; Segitiga: …",
      },
      {
        title: "Mengisi tabel hubungan",
        instruction:
          "Buat tabel n, Un, dan hubungan. Untuk persegi tulis dalam bentuk n × n. Untuk segitiga tulis dalam bentuk (n × (n+1)) ÷ 2.",
        hint: "Persegi n=4 → 4 × 4 = 16. Segitiga n=4 → (4 × 5) ÷ 2 = 10.",
        placeholder: "Tabel persegi: … ; Tabel segitiga: …",
      },
      {
        title: "Menemukan rumus",
        instruction: "Berdasarkan kolom hubungan, tuliskan rumus Un untuk kedua pola.",
        hint: "Persegi: Un = n². Segitiga: Un = n(n + 1)/2.",
        placeholder: "Rumus persegi: Un = … ; Rumus segitiga: Un = …",
      },
      {
        title: "Menguji rumus",
        instruction:
          "Uji rumus yang kelompokmu temukan dengan n = 6 dan n = 7. Cocokkan dengan hasil menghitung manual.",
        hint: "Persegi n=6 → 36; Segitiga n=6 → 21.",
        placeholder: "Hasil uji: …",
      },
      {
        title: "Menyimpulkan",
        instruction:
          "Tuliskan kesimpulan kelompok: bagaimana cara menemukan rumus suku ke-n dari sebuah pola?",
        hint: "Kata kunci: buat tabel, amati hubungan n dengan Un, tulis dalam bentuk umum, lalu uji.",
        placeholder: "Kesimpulan kami: …",
      },
    ],
    penalaran: [
      "Mengapa pola persegi dan segitiga TIDAK bisa diselesaikan dengan rumus barisan aritmatika?",
      "Bagaimana kelompokmu meyakinkan teman bahwa rumus yang ditemukan sudah benar?",
      "Jika panitia ingin memasang 100 lampion membentuk segitiga sempurna, apakah bisa? Jelaskan.",
    ],
    cek: [
      {
        id: "jp-lk1",
        level: "mandiri",
        prompt: "Berapa banyak lampion pada susunan persegi ke-9?",
        answer: "81",
        hints: ["Un = n² dengan n = 9."],
        explain: "U9 = 81 lampion.",
      },
      {
        id: "jp-lk2",
        level: "mandiri",
        prompt: "Berapa banyak lampion pada susunan segitiga ke-11?",
        answer: "66",
        hints: ["Un = n(n+1)/2 dengan n = 11.", "11 × 12 = 132."],
        explain: "U11 = 132 / 2 = 66 lampion.",
      },
    ],
  },
  tugas: {
    penguatan: [
      {
        id: "jp-t-p1",
        level: "penguatan",
        prompt: "Gunakan rumus Un = 2n. Berapakah bilangan genap ke-14?",
        choices: ["24", "26", "28", "30"],
        answer: "28",
        hints: ["Masukkan n = 14.", "2 × 14 = ?"],
        explain: "U14 = 2 × 14 = 28.",
      },
      {
        id: "jp-t-p2",
        level: "penguatan",
        prompt: "Gunakan rumus Un = 2n − 1. Berapakah bilangan ganjil ke-11?",
        answer: "21",
        hints: ["2 × 11 = 22.", "Kurangi 1."],
        explain: "U11 = 22 − 1 = 21.",
      },
      {
        id: "jp-t-p3",
        level: "penguatan",
        prompt: "Lengkapi tabel pola persegi: n = 1 → 1, n = 2 → 4, n = 3 → 9, n = 4 → ?",
        choices: ["12", "14", "16", "18"],
        answer: "16",
        hints: ["Un = n², jadi hitung 4 × 4."],
        explain: "U4 = 4² = 16.",
      },
      {
        id: "jp-t-p4",
        level: "penguatan",
        prompt: "Pola segitiga: 1, 3, 6, 10, … Berapakah suku ke-6?",
        answer: "21",
        hints: ["Un = n(n+1)/2 dengan n = 6.", "6 × 7 = 42, lalu bagi 2."],
        explain: "U6 = 42 / 2 = 21.",
      },
      {
        id: "jp-t-p5",
        level: "penguatan",
        prompt: "Pola Fibonacci: 1, 1, 2, 3, 5, 8, … Berapakah suku berikutnya?",
        choices: ["11", "12", "13", "16"],
        answer: "13",
        hints: ["Jumlahkan dua suku terakhir.", "5 + 8 = ?"],
        explain: "Suku berikutnya = 5 + 8 = 13.",
      },
    ],
    mandiri: [
      {
        id: "jp-t-m1",
        level: "mandiri",
        story:
          "Kursi di aula sekolah diberi nomor genap di sisi kiri: 2, 4, 6, … (Data ilustrasi.)",
        prompt: "Berapa nomor kursi ke-23 di sisi kiri?",
        answer: "46",
        hints: ["Kenali jenis polanya dulu: genap → Un = 2n."],
        explain: "U23 = 2 × 23 = 46.",
      },
      {
        id: "jp-t-m2",
        level: "mandiri",
        prompt: "Sebuah bilangan ganjil bernilai 57. Itu adalah bilangan ganjil ke berapa?",
        answer: "29",
        hints: ["2n − 1 = 57.", "2n = 58."],
        explain: "n = 29, jadi bilangan ganjil ke-29.",
      },
      {
        id: "jp-t-m3",
        level: "mandiri",
        story: "Taman Kota Salatiga dipasangi paving berbentuk persegi bertingkat. (Data ilustrasi.)",
        prompt: "Jika susunan ke-n memakai n² paving, berapa paving pada susunan ke-15?",
        answer: "225",
        hints: ["Hitung 15 × 15."],
        explain: "U15 = 225 paving.",
      },
      {
        id: "jp-t-m4",
        level: "mandiri",
        prompt:
          "Manakah rumus yang TEPAT untuk pola 1, 3, 6, 10, 15, …?",
        choices: ["Un = 2n − 1", "Un = n²", "Un = n(n + 1)/2", "Un = 2n"],
        answer: "Un = n(n + 1)/2",
        hints: ["Uji tiap rumus dengan n = 3; hasil yang benar harus 6."],
        explain: "Pola segitiga memakai Un = n(n+1)/2. Uji n = 3: 3 × 4/2 = 6. ✔",
      },
      {
        id: "jp-t-m5",
        level: "mandiri",
        prompt:
          "Pola Fibonacci dimulai 1, 1, 2, 3, 5, 8, 13, 21, … Berapakah suku ke-10?",
        answer: "55",
        hints: ["F9 = 21 + 13 = 34.", "F10 = F9 + F8 = 34 + 21."],
        explain: "F10 = 55.",
      },
    ],
    tantangan: [
      {
        id: "jp-t-c0",
        level: "tantangan",
        story:
          "Nomor kios genap di Pasar Raya Salatiga: 2, 4, 6, 8, … Kios terakhir di lorong itu bernomor 86. (Data ilustrasi.)",
        prompt:
          "Ada berapa kios di lorong tersebut, dan jelaskan mengapa kamu memilih rumus Un = 2n?",
        answer: "43",
        hints: [
          "Polanya genap, sehingga Un = 2n.",
          "Nilai sukunya diketahui (86), yang dicari nomor sukunya: 2n = 86.",
        ],
        explain:
          "Karena setiap nomor kios habis dibagi 2 dan bertambah 2, polanya adalah bilangan genap (Un = 2n). Dari 2n = 86 diperoleh n = 43, jadi ada 43 kios.",
      },
      {
        id: "jp-t-c1",
        level: "tantangan",
        prompt:
          "Seorang siswa menghitung bilangan segitiga ke-8 dengan cara 8 × 9 = 72. Perbaiki kesalahannya: berapa jawaban yang benar?",
        answer: "36",
        hints: ["Rumusnya n(n+1)/2 — ia lupa membagi 2.", "72 ÷ 2 = ?"],
        explain: "U8 = 8 × 9 / 2 = 36. Siswa itu lupa membagi dua.",
      },
      {
        id: "jp-t-c2",
        level: "tantangan",
        prompt: "Bilangan persegi manakah yang nilainya 324? Tuliskan nomor sukunya.",
        answer: "18",
        hints: ["n² = 324.", "Coba 17 × 17 = 289, lalu 18 × 18."],
        explain: "18 × 18 = 324, sehingga n = 18.",
      },
      {
        id: "jp-t-c4",
        level: "tantangan",
        story: "Dua suku berurutan pada pola Fibonacci bernilai 34 dan 55.",
        prompt: "Berapa dua suku berikutnya? Tuliskan suku kedua berikutnya saja.",
        answer: "144",
        hints: ["Suku berikutnya = 34 + 55 = 89.", "Lalu 55 + 89 = ?"],
        explain: "Suku berikutnya 89, kemudian 55 + 89 = 144.",
      },
      {
        id: "jp-t-c5",
        level: "tantangan",
        prompt:
          "Mengapa jumlah bilangan ganjil pertama (1 + 3 + 5 + 7) selalu menghasilkan bilangan persegi? Pilih penjelasan paling tepat.",
        choices: [
          "Karena setiap bilangan ganjil menambah satu lapisan L pada susunan persegi",
          "Karena bilangan ganjil selalu kelipatan 2",
          "Karena rumus ganjil adalah n²",
          "Karena kebetulan saja",
        ],
        answer: "Karena setiap bilangan ganjil menambah satu lapisan L pada susunan persegi",
        hints: ["Gambarkan persegi 2×2 lalu tambahkan 5 titik membentuk huruf L menjadi 3×3."],
        explain:
          "1 + 3 = 4 = 2², 1 + 3 + 5 = 9 = 3², 1 + 3 + 5 + 7 = 16 = 4². Setiap bilangan ganjil menambah satu lapisan berbentuk L sehingga persegi membesar satu tingkat.",
      },
    ],
  },
  exitTicket: [
    {
      id: "jp-x1",
      level: "mandiri",
      prompt: "Manakah pasangan pola dan rumus yang BENAR?",
      choices: [
        "Pola segitiga → Un = n²",
        "Pola ganjil → Un = 2n − 1",
        "Pola genap → Un = 2n − 1",
        "Pola persegi → Un = n(n+1)/2",
      ],
      answer: "Pola ganjil → Un = 2n − 1",
      hints: ["Uji dengan n = 3 pada tiap pilihan."],
      explain: "Pola ganjil: U3 = 2(3) − 1 = 5. ✔ Benar.",
    },
    {
      id: "jp-x2",
      level: "mandiri",
      story: "Lampion kirab disusun membentuk segitiga sampai 9 baris. (Data ilustrasi.)",
      prompt: "Berapa total lampion yang dibutuhkan?",
      answer: "45",
      hints: ["Un = n(n+1)/2 dengan n = 9.", "9 × 10 = 90."],
      explain: "U9 = 90 / 2 = 45 lampion.",
    },
    {
      id: "jp-x3",
      level: "tantangan",
      prompt:
        "Teman kamu berkata: 'Suku ke-7 Fibonacci bisa dihitung langsung dengan 2 × 7 = 14.' Apakah pernyataan itu benar, dan mengapa?",
      choices: [
        "Salah, karena Fibonacci dihitung dari jumlah dua suku sebelumnya; F7 = 13",
        "Benar, karena 14 mendekati 13",
        "Salah, karena seharusnya memakai n² sehingga hasilnya 49",
        "Benar, karena semua pola memakai rumus 2n",
      ],
      answer: "Salah, karena Fibonacci dihitung dari jumlah dua suku sebelumnya; F7 = 13",
      hints: ["Tulis dulu barisannya: 1, 1, 2, 3, 5, 8, …"],
      explain:
        "F7 = F6 + F5 = 8 + 5 = 13. Fibonacci memakai aturan rekursif, bukan rumus langsung seperti 2n.",
    },
  ],
};
