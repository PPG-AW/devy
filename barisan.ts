import type { Topic, Penemuan, Perbedaan } from "./types";
import { sintaksBarisan } from "./pbl-materi";
import { galeriBarisan } from "./galeri";

/* ============ AKTIVITAS PENEMUAN RUMUS ============ */

const penemuanAritmatika: Penemuan = {
  id: "aritmatika",
  judul: "A. Barisan Aritmatika",
  warna: "from-sky-500/40 to-blue-700/25 border-sky-300/50",
  barisan: [3, 7, 11, 15, 19],
  pengertian:
    "Barisan aritmatika adalah barisan bilangan yang selisih antara dua suku berurutannya selalu tetap. Selisih tetap itu disebut beda (b).",
  ciri: [
    "Selisih dua suku yang berurutan selalu sama.",
    "Nilai suku bertambah (b positif) atau berkurang (b negatif) secara teratur.",
    "Jika dikurangkan: U2 − U1 = U3 − U2 = U4 − U3 = b.",
  ],
  contohLain: [
    "5, 8, 11, 14, … (b = 3)",
    "20, 17, 14, 11, … (b = −3)",
    "100, 125, 150, … (b = 25)",
  ],
  langkah: [
    {
      tanya: "Langkah 1 — Berapa suku pertama (a) dari barisan 3, 7, 11, 15, 19, …?",
      petunjuk: "Suku pertama adalah bilangan yang paling awal pada barisan.",
      kunci: "3",
      pembahasan: "Suku pertama a = 3, yaitu bilangan di urutan paling depan.",
    },
    {
      tanya: "Langkah 2 — Berapa selisih antarsuku (beda)? Hitung 7 − 3.",
      petunjuk: "Kurangkan suku kedua dengan suku pertama, lalu periksa 11 − 7 dan 15 − 11.",
      kunci: "4",
      pembahasan: "7 − 3 = 4, 11 − 7 = 4, 15 − 11 = 4. Karena selalu sama, maka b = 4.",
    },
    {
      tanya: "Langkah 3 — Suku ke-3 bernilai 11. Berapa kali beda ditambahkan dari suku pertama?",
      petunjuk: "Dari 3 menuju 11: 3 → 7 → 11. Hitung berapa kali melompat.",
      kunci: "2",
      pembahasan: "Dari suku ke-1 ke suku ke-3 ada 2 lompatan, jadi 11 = 3 + 2 × 4.",
    },
    {
      tanya: "Langkah 4 — Untuk suku ke-n, berapa kali beda ditambahkan? Tulis dalam bentuk n.",
      petunjuk: "Suku ke-2 → 1 kali, suku ke-3 → 2 kali, suku ke-4 → 3 kali. Perhatikan polanya.",
      kunci: "n-1",
      pembahasan:
        "Banyak penambahan selalu satu kurang dari nomor suku, yaitu (n − 1) kali. Tulis: n-1.",
    },
    {
      tanya: "Langkah 5 — Gunakan temuanmu: berapakah suku ke-10 (U10)?",
      petunjuk: "U10 = a + (10 − 1) × b = 3 + 9 × 4.",
      kunci: "39",
      pembahasan: "U10 = 3 + 9 × 4 = 3 + 36 = 39.",
    },
  ],
  tabel: [
    { n: "1", un: "3", pola: "3 + 0 × 4" },
    { n: "2", un: "7", pola: "3 + 1 × 4" },
    { n: "3", un: "11", pola: "3 + 2 × 4" },
    { n: "4", un: "15", pola: "3 + 3 × 4" },
    { n: "5", un: "19", pola: "3 + 4 × 4" },
    { n: "n", un: "?", pola: "3 + (n − 1) × 4" },
  ],
  polaSuku: [
    "U1 = a                     = 3 + 0 × 4 = 3",
    "U2 = a + b                 = 3 + 1 × 4 = 7",
    "U3 = a + b + b   = a + 2b  = 3 + 2 × 4 = 11",
    "U4 = a + 3b                = 3 + 3 × 4 = 15",
    "Un = a + (n − 1)b          ← bentuk umum",
  ],
  kesimpulan:
    "Angka pengali pada beda selalu satu kurang dari nomor sukunya. Karena itu untuk suku ke-n, beda ditambahkan sebanyak (n − 1) kali.",
  rumus: "Un = a + (n − 1) b",
  simbol: [
    { sym: "Un", arti: "suku ke-n (nilai yang dicari)" },
    { sym: "a", arti: "suku pertama" },
    { sym: "b", arti: "beda, yaitu selisih dua suku berurutan" },
    { sym: "n", arti: "nomor urut suku" },
  ],
  contohSoal: {
    soal: "Pedagang getuk di Pasar Raya Salatiga menjual 8 kotak pada hari pertama, dan penjualannya bertambah tetap 5 kotak setiap hari. Berapa kotak terjual pada hari ke-12? (Data ilustrasi pembelajaran.)",
    langkah: [
      "Tulis yang diketahui: a = 8 dan b = 5.",
      "Yang dicari adalah suku ke-12, jadi n = 12.",
      "Gunakan rumus: U12 = a + (12 − 1) × b = 8 + 11 × 5.",
      "Hitung: 11 × 5 = 55, lalu 8 + 55 = 63.",
    ],
    jawab: "Pada hari ke-12 terjual 63 kotak getuk.",
  },
};

const penemuanGeometri: Penemuan = {
  id: "geometri",
  judul: "B. Barisan Geometri",
  warna: "from-violet-500/40 to-purple-700/25 border-violet-300/50",
  barisan: [2, 6, 18, 54, 162],
  pengertian:
    "Barisan geometri adalah barisan bilangan yang perbandingan (hasil bagi) antara dua suku berurutannya selalu tetap. Perbandingan tetap itu disebut rasio (r).",
  ciri: [
    "Hasil bagi dua suku yang berurutan selalu sama.",
    "Nilai suku berubah dengan cara dikalikan, bukan ditambah.",
    "Jika dibagi: U2 : U1 = U3 : U2 = U4 : U3 = r.",
  ],
  contohLain: [
    "3, 6, 12, 24, … (r = 2)",
    "5, 15, 45, 135, … (r = 3)",
    "80, 40, 20, 10, … (r = ½)",
  ],
  langkah: [
    {
      tanya: "Langkah 1 — Berapa suku pertama (a) dari barisan 2, 6, 18, 54, 162, …?",
      petunjuk: "Suku pertama adalah bilangan yang paling awal pada barisan.",
      kunci: "2",
      pembahasan: "Suku pertama a = 2.",
    },
    {
      tanya: "Langkah 2 — Berapa perbandingan antarsuku (rasio)? Hitung 6 : 2.",
      petunjuk: "Bagi suku kedua dengan suku pertama, lalu periksa 18 : 6 dan 54 : 18.",
      kunci: "3",
      pembahasan: "6 : 2 = 3, 18 : 6 = 3, 54 : 18 = 3. Karena selalu sama, maka r = 3.",
    },
    {
      tanya: "Langkah 3 — Suku ke-3 bernilai 18. Berapa kali rasio dikalikan dari suku pertama?",
      petunjuk: "Dari 2 menuju 18: 2 → 6 → 18. Hitung berapa kali dikalikan 3.",
      kunci: "2",
      pembahasan: "Dari suku ke-1 ke suku ke-3 dikalikan 3 sebanyak 2 kali: 18 = 2 × 3².",
    },
    {
      tanya: "Langkah 4 — Untuk suku ke-n, berapa pangkat dari rasio? Tulis dalam bentuk n.",
      petunjuk: "Suku ke-2 → pangkat 1, suku ke-3 → pangkat 2, suku ke-4 → pangkat 3.",
      kunci: "n-1",
      pembahasan: "Pangkat rasio selalu satu kurang dari nomor suku, yaitu (n − 1). Tulis: n-1.",
    },
    {
      tanya: "Langkah 5 — Gunakan temuanmu: berapakah suku ke-6 (U6)?",
      petunjuk: "U6 = a × r^(6−1) = 2 × 3⁵, dan 3⁵ = 243.",
      kunci: "486",
      pembahasan: "U6 = 2 × 243 = 486.",
    },
  ],
  tabel: [
    { n: "1", un: "2", pola: "2 × 3⁰" },
    { n: "2", un: "6", pola: "2 × 3¹" },
    { n: "3", un: "18", pola: "2 × 3²" },
    { n: "4", un: "54", pola: "2 × 3³" },
    { n: "5", un: "162", pola: "2 × 3⁴" },
    { n: "n", un: "?", pola: "2 × 3⁽ⁿ⁻¹⁾" },
  ],
  polaSuku: [
    "U1 = a                      = 2 × 3⁰ = 2",
    "U2 = a × r                  = 2 × 3¹ = 6",
    "U3 = a × r × r = a × r²     = 2 × 3² = 18",
    "U4 = a × r³                 = 2 × 3³ = 54",
    "Un = a × r⁽ⁿ⁻¹⁾             ← bentuk umum",
  ],
  kesimpulan:
    "Banyaknya perkalian dengan rasio selalu satu kurang dari nomor sukunya. Karena itu pangkat r pada suku ke-n adalah (n − 1).",
  rumus: "Un = a · r^(n − 1)",
  simbol: [
    { sym: "Un", arti: "suku ke-n (nilai yang dicari)" },
    { sym: "a", arti: "suku pertama" },
    { sym: "r", arti: "rasio, yaitu perbandingan suatu suku dengan suku sebelumnya" },
    { sym: "n", arti: "nomor urut suku" },
  ],
  contohSoal: {
    soal: "Jumlah peserta sanggar tari persiapan Kirab Budaya menjadi 2 kali lipat setiap pekan. Pekan pertama ada 4 penari. Berapa penari pada pekan ke-7? (Data ilustrasi pembelajaran.)",
    langkah: [
      "Tulis yang diketahui: a = 4 dan r = 2.",
      "Yang dicari adalah suku ke-7, jadi n = 7.",
      "Gunakan rumus: U7 = a × r^(7−1) = 4 × 2⁶.",
      "Hitung: 2⁶ = 64, lalu 4 × 64 = 256.",
    ],
    jawab: "Pada pekan ke-7 ada 256 penari.",
  },
};

const perbedaan: Perbedaan = {
  baris: [
    {
      aspek: "Pola perubahan",
      aritmatika: "Bertambah atau berkurang dengan selisih tetap",
      geometri: "Dikalikan dengan rasio tetap",
    },
    {
      aspek: "Cara mengenali",
      aritmatika: "Selisih dua suku berurutan sama",
      geometri: "Perbandingan dua suku berurutan sama",
    },
    {
      aspek: "Nilai yang digunakan",
      aritmatika: "Beda (b)",
      geometri: "Rasio (r)",
    },
    {
      aspek: "Rumus Un",
      aritmatika: "Un = a + (n − 1)b",
      geometri: "Un = a · r^(n−1)",
    },
  ],
  contoh: [
    {
      teks: "2, 5, 8, 11, …",
      jenis: "Barisan Aritmatika",
      alasan: "Setiap suku BERTAMBAH 3 (5 − 2 = 3, 8 − 5 = 3).",
    },
    {
      teks: "2, 6, 18, 54, …",
      jenis: "Barisan Geometri",
      alasan: "Setiap suku DIKALIKAN 3 (6 : 2 = 3, 18 : 6 = 3).",
    },
  ],
  catatan:
    "Kenali dulu polanya sebelum memilih rumus! Jangan menebak rumus hanya dari bentuk soal atau karena angkanya terlihat besar. Caranya: coba KURANGKAN dua suku berurutan — jika hasilnya tetap, berarti aritmatika. Jika tidak tetap, coba BAGI dua suku berurutan — jika hasilnya tetap, berarti geometri.",
};

/* ============ SUBBAB GABUNGAN ============ */

export const barisan: Topic = {
  slug: "barisan",
  title: "Barisan Aritmatika dan Barisan Geometri",
  short: "Beda tetap & rasio tetap dalam satu subbab",
  emoji: "🔗",
  accent: "from-sky-500 to-violet-700",
  ringkasan:
    "Menemukan sendiri rumus suku ke-n pada barisan aritmatika (selisih tetap) dan barisan geometri (rasio tetap), serta membedakan kapan masing-masing rumus dipakai.",
  tujuan: [
    "Menjelaskan pengertian dan ciri-ciri barisan aritmatika serta barisan geometri.",
    "Menemukan rumus Un = a + (n − 1)b melalui pengamatan pola.",
    "Menemukan rumus Un = a·r^(n−1) melalui pengamatan pola.",
    "Membedakan barisan aritmatika dan geometri, lalu memilih rumus yang tepat.",
    "Menyelesaikan masalah kontekstual budaya Salatiga dengan kedua rumus tersebut.",
  ],
  pemantik: {
    question:
      "Dua pedagang di Pasar Raya Salatiga mencatat penjualannya. Pedagang A: 2, 5, 8, 11, … kotak. Pedagang B: 2, 6, 18, 54, … kotak. Keduanya sama-sama naik, tetapi apakah caranya sama?",
    context:
      "Coba kurangkan dua suku berurutan pada masing-masing barisan. Lalu coba bagi. Apa yang kamu temukan? (Angka pada cerita ini adalah data ilustrasi untuk pembelajaran.)",
  },
  konsep: [
    {
      title: "1. Dua cara bilangan berubah",
      body: "Pada barisan, bilangan dapat berubah dengan cara DITAMBAH bilangan tetap, atau DIKALIKAN bilangan tetap. Dua cara inilah yang membedakan barisan aritmatika dan geometri.",
      extra: ["+3, +3, +3 → aritmatika", "×3, ×3, ×3 → geometri"],
    },
    {
      title: "2. Mengapa perlu rumus suku ke-n?",
      body: "Menulis barisan satu per satu sampai suku ke-50 sangat melelahkan dan rawan keliru. Rumus Un membuat kita bisa langsung melompat ke suku mana pun.",
    },
    {
      title: "3. Cara menemukan rumus: amati tabel",
      body: "Buat tabel berisi nomor suku (n), nilai suku (Un), dan pola pembentukannya. Dari kolom pola itulah bentuk umum rumus akan terlihat.",
    },
  ],
  rumus: {
    formula: "Aritmatika: Un = a + (n − 1)b     |     Geometri: Un = a · r^(n − 1)",
    symbols: [
      { sym: "Un", mean: "suku ke-n (nilai yang dicari)" },
      { sym: "a", mean: "suku pertama" },
      { sym: "b", mean: "beda = selisih dua suku berurutan (aritmatika)" },
      { sym: "r", mean: "rasio = perbandingan dua suku berurutan (geometri)" },
      { sym: "n", mean: "nomor urut suku" },
    ],
  },
  contoh: [
    {
      soal: "Pedagang getuk menjual 8 kotak pada hari ke-1 dan bertambah tetap 5 kotak tiap hari. Berapa kotak pada hari ke-12?",
      langkah: [
        "Kenali polanya: selisih tetap → barisan aritmatika.",
        "Tulis a = 8, b = 5, n = 12.",
        "U12 = a + (n − 1)b = 8 + 11 × 5.",
        "Hitung: 8 + 55 = 63.",
      ],
      jawab: "Terjual 63 kotak pada hari ke-12.",
    },
    {
      soal: "Peserta sanggar tari menjadi 2 kali lipat tiap pekan, mulai 4 penari. Berapa penari pada pekan ke-7?",
      langkah: [
        "Kenali polanya: dikali tetap → barisan geometri.",
        "Tulis a = 4, r = 2, n = 7.",
        "U7 = a × r^(n−1) = 4 × 2⁶.",
        "Hitung: 2⁶ = 64, maka 4 × 64 = 256.",
      ],
      jawab: "Ada 256 penari pada pekan ke-7.",
    },
  ],
  /* 4 latihan: 2 aritmatika + 2 geometri */
  latihan: [
    {
      id: "br-lat-a1",
      level: "penguatan",
      story: "Latihan Barisan Aritmatika (1 dari 2).",
      prompt: "Diketahui barisan 6, 10, 14, 18, … Tentukan suku ke-9 (U9).",
      answer: "38",
      hints: ["Cari a dan b dulu: a = 6, b = 10 − 6 = 4.", "U9 = 6 + (9 − 1) × 4 = 6 + 32."],
      explain: "a = 6, b = 4, maka U9 = 6 + 8 × 4 = 6 + 32 = 38.",
    },
    {
      id: "br-lat-a2",
      level: "mandiri",
      story: "Latihan Barisan Aritmatika (2 dari 2).",
      prompt:
        "Kursi di aula disusun: baris ke-1 ada 15 kursi dan setiap baris bertambah 3 kursi. Pada baris ke berapa terdapat 45 kursi?",
      answer: "11",
      hints: ["Gunakan 45 = 15 + (n − 1) × 3.", "30 = (n − 1) × 3, jadi n − 1 = 10."],
      explain: "n − 1 = 30 : 3 = 10, sehingga n = 11. Baris ke-11 berisi 45 kursi.",
    },
    {
      id: "br-lat-g1",
      level: "penguatan",
      story: "Latihan Barisan Geometri (1 dari 2).",
      prompt: "Diketahui barisan 3, 6, 12, 24, … Tentukan suku ke-7 (U7).",
      answer: "192",
      hints: ["Cari a dan r: a = 3, r = 6 : 3 = 2.", "U7 = 3 × 2⁶ dan 2⁶ = 64."],
      explain: "U7 = 3 × 64 = 192.",
    },
    {
      id: "br-lat-g2",
      level: "mandiri",
      story: "Latihan Barisan Geometri (2 dari 2).",
      prompt:
        "Sehelai kain batik dilipat berulang. Setelah lipatan ke-1 terbentuk 2 bagian, lipatan ke-2 menjadi 4 bagian, lipatan ke-3 menjadi 8 bagian. Berapa bagian setelah lipatan ke-8?",
      answer: "256",
      hints: ["a = 2, r = 2.", "U8 = 2 × 2⁷ dan 2⁷ = 128."],
      explain: "U8 = 2 × 128 = 256 bagian.",
    },
  ],
  /* Tidak ada video: materi mengandalkan penjelasan, tabel, dan aktivitas di website. */
  video: { id: "", title: "" },
  penemuan: [penemuanAritmatika, penemuanGeometri],
  perbedaan,
  cekPembeda: [
    {
      id: "br-beda-1",
      level: "mandiri",
      prompt:
        "Perhatikan barisan 4, 12, 36, 108, … Termasuk jenis barisan apakah ini, dan mengapa?",
      choices: [
        "Aritmatika, karena selisihnya tetap",
        "Geometri, karena setiap suku dikalikan 3",
        "Aritmatika, karena bertambah terus",
        "Geometri, karena selisihnya 8",
      ],
      answer: "Geometri, karena setiap suku dikalikan 3",
      hints: [
        "Coba kurangkan: 12 − 4 = 8, tetapi 36 − 12 = 24. Tidak tetap.",
        "Coba bagi: 12 : 4 = 3 dan 36 : 12 = 3. Tetap!",
      ],
      explain:
        "Selisihnya tidak tetap (8, 24, 72), tetapi hasil baginya tetap 3. Jadi ini barisan geometri dengan r = 3.",
    },
    {
      id: "br-beda-2",
      level: "mandiri",
      prompt:
        "Barisan 7, 14, 21, 28, … hendak dicari suku ke-20. Rumus manakah yang tepat dipakai?",
      choices: [
        "Un = a · r^(n−1), karena 14 : 7 = 2",
        "Un = a + (n − 1)b, karena selisihnya selalu 7",
        "Un = n²",
        "Un = 2n − 1",
      ],
      answer: "Un = a + (n − 1)b, karena selisihnya selalu 7",
      hints: [
        "Periksa dulu: apakah selisihnya tetap? 14 − 7 = 7, 21 − 14 = 7, 28 − 21 = 7.",
        "Periksa hasil baginya: 14 : 7 = 2, tetapi 21 : 14 = 1,5. Tidak tetap.",
      ],
      explain:
        "Selisihnya tetap 7 sehingga ini aritmatika. Hasil baginya TIDAK tetap, jadi rumus geometri tidak tepat. U20 = 7 + 19 × 7 = 140.",
    },
  ],
  galeri: galeriBarisan,
  pbl: {
    masalah: {
      judul: "Masalah Dua Perajin Salatiga",
      cerita:
        "Dua perajin menghadapi persoalan serupa. Perajin PERTAMA menganyam alas duduk dari eceng gondok Rawa Pening: baris pertama memakai 5 helai, dan setiap baris berikutnya bertambah tetap 3 helai. Ia ingin tahu kebutuhan helai pada baris ke-20. Perajin KEDUA melipat kain Batik Plumpungan: sekali lipat menjadi 2 bagian, dua kali lipat menjadi 4 bagian, tiga kali lipat menjadi 8 bagian. Ia ingin tahu banyak bagian setelah lipatan ke-10. Keduanya tidak mungkin menulis seluruh sukunya satu per satu. (Angka pada cerita ini adalah data ilustrasi pembelajaran.)",
      gambarKet: [
        "ANYAMAN  →  5 , 8 , 11 , 14 , …   (helai per baris)",
        "              +3   +3   +3",
        "",
        "LIPATAN  →  2 , 4 ,  8 , 16 , …   (banyak bagian)",
        "              ×2   ×2   ×2",
      ],
      diketahui: [
        "Anyaman: baris pertama 5 helai, bertambah tetap 3 helai tiap baris.",
        "Lipatan kain: mulai 2 bagian, menjadi 2 kali lipat setiap lipatan.",
        "Yang dicari: baris ke-20 (anyaman) dan lipatan ke-10 (kain).",
      ],
      ditanya:
        "Berapa helai pada baris ke-20, dan berapa bagian kain setelah lipatan ke-10?",
      perluDicari: [
        "Bukti jenis masing-masing susunan: selisih tetap atau perbandingan tetap.",
        "Berapa kali beda ditambahkan, dan berapa kali rasio dikalikan, menuju suku ke-n.",
        "Rumus umum suku ke-n untuk kedua jenis barisan tersebut.",
      ],
    },
    sintaks: sintaksBarisan,
    penyelidikan: {
      judul: "Lab Penyelidikan: Menghitung Langkah Menuju Suku ke-n",
      instruksi:
        "Tuliskan tiap suku dalam bentuk suku pertamanya. Amati berapa kali beda ditambahkan pada anyaman, dan berapa kali rasio dikalikan pada lipatan kain.",
      tabel: {
        kolom: ["Suku ke-n", "Anyaman (bentuk)", "Lipatan (bentuk)"],
        baris: [
          ["1", "5 + 0 × 3 = 5", "2 × 2⁰ = 2"],
          ["2", "5 + 1 × 3 = 8", "2 × 2¹ = 4"],
          ["3", "5 + 2 × 3 = 11", "2 × 2² = 8"],
          ["4", "5 + 3 × 3 = 14", "2 × 2³ = 16"],
          ["n", "5 + (n − 1) × 3", "2 × 2⁽ⁿ⁻¹⁾"],
        ],
      },
      temuan: [
        "Pada anyaman, beda ditambahkan sebanyak (n − 1) kali, bukan n kali.",
        "Pada lipatan kain, rasio dikalikan juga sebanyak (n − 1) kali.",
        "Suku pertama belum mendapat tambahan maupun perkalian sama sekali.",
      ],
      penurunan: [
        "Anyaman: U1 = a, U2 = a + b, U3 = a + 2b, U4 = a + 3b.",
        "Angka pengali pada b selalu satu kurang dari nomor suku → Un = a + (n − 1)b.",
        "Lipatan: U1 = a, U2 = a × r, U3 = a × r², U4 = a × r³.",
        "Pangkat r juga selalu satu kurang dari nomor suku → Un = a × r⁽ⁿ⁻¹⁾.",
        "Keduanya memakai (n − 1) karena suku pertama menjadi titik awal.",
      ],
      rumusAkhir:
        "Aritmatika: Un = a + (n − 1)b     |     Geometri: Un = a · r⁽ⁿ⁻¹⁾",
      kasusKhusus:
        "⚠️ Kenali polanya DULU sebelum memilih rumus. Kurangkan dua suku berurutan: bila hasilnya tetap, berarti aritmatika. Bila tidak tetap, bagilah dua suku berurutan: bila hasilnya tetap, berarti geometri.",
    },
    presentasi: [
      "Tuliskan kedua rumus temuan kelompokmu di papan beserta langkah penurunannya.",
      "Jelaskan mengapa yang dipakai (n − 1), bukan n.",
      "Tunjukkan hasil hitung baris ke-20 anyaman dan lipatan ke-10 kain.",
      "Bandingkan keduanya: mana yang tumbuh jauh lebih cepat, dan mengapa?",
      "Catat tanggapan atau pertanyaan dari kelompok lain.",
    ],
    evaluasi: [
      "Anyaman: U20 = 5 + 19 × 3 = 5 + 57 = 62 helai.",
      "Lipatan kain: U10 = 2 × 2⁹ = 2 × 512 = 1.024 bagian.",
      "Bandingkan: pada suku ke-10, anyaman hanya 32 helai sedangkan kain 1.024 bagian.",
      "Simpulkan: pertumbuhan dengan rasio melaju jauh lebih cepat daripada dengan beda.",
      "Uji pemahamanmu lewat latihan Galeri Budaya, Tugas Rumah, dan Exit Ticket.",
    ],
  },
  posts: [
    {
      id: "pancasila",
      name: "Lapangan Pancasila",
      emoji: "🏟️",
      desc: "Misi formasi barisan senam pagi.",
      x: 18,
      y: 26,
      questions: [
        {
          id: "br-m1",
          level: "mandiri",
          story:
            "Peserta senam di Lapangan Pancasila berbaris: baris 1 ada 6 orang, baris 2 ada 10 orang, baris 3 ada 14 orang. (Data ilustrasi permainan.)",
          prompt: "Berapa orang pada baris ke-7?",
          answer: "30",
          hints: ["Selisihnya tetap 4 → barisan aritmatika, a = 6.", "U7 = 6 + (7 − 1) × 4."],
          explain: "U7 = 6 + 24 = 30 orang.",
        },
      ],
    },
    {
      id: "batik",
      name: "Galeri Batik",
      emoji: "🎨",
      desc: "Misi pelipatgandaan motif kain.",
      x: 52,
      y: 62,
      questions: [
        {
          id: "br-m2",
          level: "mandiri",
          story:
            "Motif batik dibuat berlapis: lapis 1 ada 5 motif, lapis 2 ada 15 motif, lapis 3 ada 45 motif. (Data ilustrasi permainan.)",
          prompt: "Berapa motif pada lapis ke-5?",
          answer: "405",
          hints: ["Hasil baginya tetap 3 → barisan geometri, a = 5.", "U5 = 5 × 3⁴ dan 3⁴ = 81."],
          explain: "U5 = 5 × 81 = 405 motif.",
        },
      ],
    },
    {
      id: "kirab",
      name: "Kirab Budaya",
      emoji: "🥁",
      desc: "Misi menentukan jenis barisan.",
      x: 84,
      y: 30,
      questions: [
        {
          id: "br-m3",
          level: "tantangan",
          story:
            "Panitia kirab mencatat rombongan: 8, 16, 32, 64, … orang. (Data ilustrasi permainan.)",
          prompt: "Berapa banyak orang pada rombongan ke-6?",
          answer: "256",
          hints: [
            "Periksa dulu: selisihnya 8, 16, 32 (tidak tetap); hasil baginya 2, 2, 2 (tetap).",
            "Berarti geometri: U6 = 8 × 2⁵ dan 2⁵ = 32.",
          ],
          explain: "U6 = 8 × 32 = 256 orang.",
        },
      ],
    },
  ],
  lkpd: {
    tujuan: [
      "Menemukan rumus suku ke-n barisan aritmatika melalui pengamatan pola.",
      "Menemukan rumus suku ke-n barisan geometri melalui pengamatan pola.",
      "Membedakan kedua jenis barisan dan memilih rumus yang tepat.",
    ],
    petunjuk: [
      "LKPD dibagikan guru dalam bentuk LEMBAR CETAK dan dikerjakan bersama kelompok.",
      "Tuliskan seluruh langkah penyelesaian dan hasil diskusi pada lembar cetak tersebut.",
      "Setelah selesai, presentasikan hasil diskusi kelompokmu di depan kelas.",
    ],
    masalah:
      "Panitia Kirab Budaya Salatiga menata dua jenis susunan: kursi tamu yang bertambah tetap setiap baris, dan rombongan penari yang berlipat setiap kelompok. Kelompokmu diminta menemukan rumus suku ke-n untuk kedua susunan tersebut.",
    ilustrasi: [
      "Kursi  : 10, 14, 18, 22, …  (bertambah tetap)",
      "Penari :  3,  9, 27, 81, …  (berlipat tetap)",
    ],
    tahapan: [
      {
        title: "Mengamati",
        instruction: "Tentukan jenis masing-masing barisan dan buktikan dengan perhitungan.",
        hint: "Kurangkan dua suku berurutan; jika tidak tetap, bagi dua suku berurutan.",
        placeholder: "Bukti kami: …",
      },
      {
        title: "Menemukan rumus",
        instruction: "Tuliskan rumus Un untuk kedua susunan tersebut.",
        hint: "Kursi: Un = 10 + (n − 1)4. Penari: Un = 3 × 3^(n−1).",
        placeholder: "Rumus kami: …",
      },
      {
        title: "Menyimpulkan",
        instruction: "Jelaskan cara membedakan kapan memakai beda dan kapan memakai rasio.",
        hint: "Kata kunci: selisih tetap vs perbandingan tetap.",
        placeholder: "Kesimpulan kami: …",
      },
    ],
    penalaran: [
      "Mengapa kita harus memeriksa pola dulu sebelum memilih rumus?",
      "Apa yang terjadi jika kita keliru memakai rumus aritmatika pada barisan geometri?",
    ],
    cek: [],
  },
  /* ====== 15 SOAL TUGAS RUMAH: 5 mudah, 5 medium, 5 hard ====== */
  tugas: {
    penguatan: [
      {
        id: "br-t-e1",
        level: "penguatan",
        prompt: "Tentukan beda (b) dari barisan 9, 13, 17, 21, …",
        choices: ["3", "4", "5", "9"],
        answer: "4",
        hints: ["Kurangkan 13 − 9."],
        explain: "b = 13 − 9 = 4.",
      },
      {
        id: "br-t-e2",
        level: "penguatan",
        prompt: "Tentukan rasio (r) dari barisan 4, 8, 16, 32, …",
        choices: ["2", "4", "6", "8"],
        answer: "2",
        hints: ["Bagi 8 : 4."],
        explain: "r = 8 : 4 = 2.",
      },
      {
        id: "br-t-e3",
        level: "penguatan",
        prompt: "Diketahui barisan aritmatika dengan a = 5 dan b = 3. Berapakah U6?",
        answer: "20",
        hints: ["U6 = 5 + (6 − 1) × 3.", "5 + 15 = ?"],
        explain: "U6 = 5 + 15 = 20.",
      },
      {
        id: "br-t-e4",
        level: "penguatan",
        prompt: "Diketahui barisan geometri dengan a = 2 dan r = 3. Berapakah U4?",
        answer: "54",
        hints: ["U4 = 2 × 3³.", "3³ = 27."],
        explain: "U4 = 2 × 27 = 54.",
      },
      {
        id: "br-t-e5",
        level: "penguatan",
        prompt: "Lengkapi barisan aritmatika berikut: 12, 19, 26, __, 40",
        answer: "33",
        hints: ["Bedanya 19 − 12 = 7.", "26 + 7 = ?"],
        explain: "Suku yang hilang = 26 + 7 = 33.",
      },
    ],
    mandiri: [
      {
        id: "br-t-m1",
        level: "mandiri",
        story:
          "Pengrajin Batik Salatiga menyelesaikan 14 kain pada bulan pertama dan bertambah tetap 9 kain tiap bulan. (Data ilustrasi.)",
        prompt: "Berapa kain yang diselesaikan pada bulan ke-8?",
        answer: "77",
        hints: ["Selisih tetap → aritmatika, a = 14, b = 9.", "U8 = 14 + 7 × 9."],
        explain: "U8 = 14 + 63 = 77 kain.",
      },
      {
        id: "br-t-m2",
        level: "mandiri",
        prompt: "Pada barisan aritmatika 100, 93, 86, … tentukan U10.",
        answer: "37",
        hints: ["Bedanya negatif: b = 93 − 100 = −7.", "U10 = 100 + 9 × (−7)."],
        explain: "U10 = 100 − 63 = 37.",
      },
      {
        id: "br-t-m3",
        level: "mandiri",
        story: "Pengunjung pameran batik naik 3 kali lipat tiap hari, hari pertama 6 orang.",
        prompt: "Berapa pengunjung pada hari ke-5?",
        answer: "486",
        hints: ["Geometri: a = 6, r = 3.", "U5 = 6 × 3⁴ dan 3⁴ = 81."],
        explain: "U5 = 6 × 81 = 486 orang.",
      },
      {
        id: "br-t-m4",
        level: "mandiri",
        story: "Perahu wisata Rawa Pening mengangkut 12 penumpang pada trip ke-1, bertambah 5 penumpang tiap trip.",
        prompt: "Trip ke berapa yang mengangkut 52 penumpang?",
        answer: "9",
        hints: ["52 = 12 + (n − 1) × 5.", "40 = (n − 1) × 5."],
        explain: "n − 1 = 8, sehingga trip ke-9.",
      },
      {
        id: "br-t-m5",
        level: "mandiri",
        prompt:
          "Manakah barisan berikut yang merupakan barisan GEOMETRI?",
        choices: ["5, 10, 15, 20", "1, 4, 9, 16", "2, 10, 50, 250", "3, 5, 8, 12"],
        answer: "2, 10, 50, 250",
        hints: ["Bagi dua suku berurutan pada tiap pilihan.", "10 : 2 = 5 dan 50 : 10 = 5."],
        explain: "2, 10, 50, 250 memiliki rasio tetap 5. Pilihan lain tidak berasio tetap.",
      },
    ],
    tantangan: [
      {
        id: "br-t-h1",
        level: "tantangan",
        prompt: "Pada barisan aritmatika diketahui U5 = 23 dan U12 = 65. Tentukan suku pertama (a).",
        answer: "-1",
        hints: ["b = (65 − 23) : (12 − 5) = 6.", "a = U5 − 4b = 23 − 24."],
        explain: "b = 6 dan a = 23 − 4 × 6 = −1.",
      },
      {
        id: "br-t-h2",
        level: "tantangan",
        prompt: "Pada barisan geometri diketahui U3 = 18 dan U6 = 486. Tentukan rasionya (r).",
        answer: "3",
        hints: ["U6 = U3 × r³ sehingga r³ = 486 : 18.", "r³ = 27."],
        explain: "r³ = 27, maka r = 3.",
      },
      {
        id: "br-t-h3",
        level: "tantangan",
        story:
          "Dua kios di Pasar Raya mencatat penjualan. Kios A: 10, 20, 30, 40, … Kios B: 10, 20, 40, 80, … (Data ilustrasi.)",
        prompt: "Berapa SELISIH penjualan kedua kios pada hari ke-6?",
        answer: "260",
        hints: [
          "Kios A aritmatika (b = 10): U6 = 10 + 5 × 10 = 60.",
          "Kios B geometri (r = 2): U6 = 10 × 2⁵ = 320.",
        ],
        explain: "320 − 60 = 260. Pertumbuhan geometri jauh melampaui aritmatika.",
      },
      {
        id: "br-t-h4",
        level: "tantangan",
        prompt:
          "Seorang siswa menghitung suku ke-5 barisan 3, 6, 12, 24, … dengan cara 3 + 4 × 3 = 15. Berapakah jawaban yang BENAR?",
        answer: "48",
        hints: [
          "Periksa dulu jenis barisannya: 6 : 3 = 2 dan 12 : 6 = 2, berarti geometri.",
          "Siswa itu keliru memakai rumus aritmatika. U5 = 3 × 2⁴.",
        ],
        explain:
          "Barisan ini geometri (r = 2), bukan aritmatika. U5 = 3 × 16 = 48, bukan 15.",
      },
      {
        id: "br-t-h5",
        level: "tantangan",
        prompt:
          "Suatu barisan aritmatika memiliki a = 4 dan b = 6. Suku ke berapakah yang bernilai 100?",
        answer: "17",
        hints: ["100 = 4 + (n − 1) × 6.", "96 = (n − 1) × 6."],
        explain: "n − 1 = 16, sehingga n = 17.",
      },
    ],
  },
  exitTicket: [],
};
