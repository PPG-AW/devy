import type { PblSintaks } from "./types";

/**
 * Lima sintaks Problem Based Learning untuk subbab
 * "Jenis-Jenis Pola Bilangan" dan "Barisan Aritmatika & Geometri".
 * Melengkapi sintaks subbab deret yang sudah ada di pbl-deret.ts,
 * sehingga PBL diterapkan konsisten di SELURUH subbab.
 */

const W = [
  "from-rose-500/40 to-pink-700/25 border-rose-300/50",
  "from-amber-400/40 to-orange-600/25 border-amber-300/50",
  "from-sky-500/40 to-blue-700/25 border-sky-300/50",
  "from-emerald-500/40 to-teal-700/25 border-emerald-300/50",
  "from-violet-500/40 to-fuchsia-700/25 border-violet-300/50",
];

export const sintaksPolaBilangan: PblSintaks[] = [
  {
    no: 1,
    nama: "Orientasi pada Masalah",
    icon: "🧐",
    warna: W[0],
    tujuan: "Siswa memahami masalah nyata penjual enting-enting gepuk.",
    guru: [
      "Menayangkan masalah susunan enting-enting gepuk dan membacakannya bersama.",
      "Memastikan siswa memahami situasinya sebelum menghitung apa pun.",
      "Menegaskan bahwa angka pada cerita adalah data ilustrasi pembelajaran.",
    ],
    siswa: [
      "Membaca masalah penjual enting-enting gepuk dengan cermat.",
      "Menuliskan bagian yang membuat masalah ini sulit diselesaikan dengan cara biasa.",
      "Mengajukan pertanyaan tentang hal yang belum dipahami.",
    ],
    pemantik: [
      "Mengapa menghitung bungkus satu per satu menjadi tidak praktis bila barisnya banyak?",
      "Apa bedanya 'berapa bungkus PADA baris ke-12' dengan 'berapa TOTAL bungkus'?",
    ],
    diWebsite: "Kartu masalah di awal menu Materi — dibaca sebelum rumus apa pun ditampilkan.",
  },
  {
    no: 2,
    nama: "Mengorganisasikan Siswa untuk Belajar",
    icon: "👥",
    warna: W[1],
    tujuan: "Siswa mengidentifikasi informasi dan merencanakan strategi bersama kelompok.",
    guru: [
      "Membagi siswa ke dalam kelompok diskusi.",
      "Meminta tiap kelompok mengisi kolom Diketahui–Ditanya–Perlu dicari.",
      "Berkeliling memastikan setiap anggota memperoleh peran.",
    ],
    siswa: [
      "Mengisi kolom Diketahui, Ditanya, dan Perlu dicari.",
      "Membagi peran: pencatat, penghitung, penyaji, dan pemeriksa.",
      "Menyusun rencana langkah penyelesaian bersama kelompok.",
    ],
    pemantik: [
      "Informasi apa saja yang sudah tersedia dari cerita tersebut?",
      "Informasi apa yang belum ada tetapi kita butuhkan untuk menjawab?",
    ],
    diWebsite: "Panel Diketahui–Ditanya–Perlu dicari pada sintaks ke-2.",
  },
  {
    no: 3,
    nama: "Membimbing Penyelidikan",
    icon: "🔍",
    warna: W[2],
    tujuan: "Siswa menemukan sendiri rumus pola bilangan segitiga.",
    guru: [
      "Membimbing kelompok mengamati tabel nomor baris dan total bungkus.",
      "Memberi petunjuk bertahap, bukan langsung memberikan rumus jadi.",
      "Mendorong kelompok menguji dugaannya pada baris yang berbeda.",
    ],
    siswa: [
      "Melengkapi tabel hubungan nomor baris dengan total bungkus.",
      "Memasangkan baris pertama dengan baris terakhir dan mengamati hasilnya.",
      "Menyusun dugaan rumus, lalu mengujinya pada kasus lain.",
    ],
    pemantik: [
      "Berapa selisih antar total: 1, 3, 6, 10? Apakah selisihnya tetap?",
      "Apa yang terjadi bila baris pertama dijumlahkan dengan baris terakhir?",
      "Berapa banyak pasangan yang terbentuk dari n baris?",
    ],
    diWebsite:
      "Lab Penyelidikan interaktif berisi tabel pengamatan dan penurunan rumus bertahap.",
  },
  {
    no: 4,
    nama: "Mengembangkan & Menyajikan Hasil",
    icon: "🗣️",
    warna: W[3],
    tujuan: "Siswa mengomunikasikan temuan dan strategi kelompoknya.",
    guru: [
      "Meminta 2–3 kelompok mempresentasikan cara menemukan rumusnya.",
      "Memfasilitasi kelompok lain untuk bertanya dan menanggapi.",
      "Menghargai strategi berbeda yang tetap menghasilkan jawaban benar.",
    ],
    siswa: [
      "Menyajikan temuan rumus beserta buktinya di depan kelas.",
      "Menjelaskan alasan memilih strategi tertentu.",
      "Menanggapi dan membandingkan dengan temuan kelompok lain.",
    ],
    pemantik: [
      "Bagaimana kelompokmu meyakinkan kelompok lain bahwa rumus kalian benar?",
      "Adakah kelompok yang memakai cara berbeda tetapi hasilnya sama?",
    ],
    diWebsite: "Panel Sajikan Hasil berisi panduan presentasi dan kolom catatan tanggapan.",
  },
  {
    no: 5,
    nama: "Menganalisis & Mengevaluasi",
    icon: "🧩",
    warna: W[4],
    tujuan: "Siswa memeriksa kembali jawaban dan menguji pemahaman individu.",
    guru: [
      "Membimbing siswa memeriksa kembali jawaban masalah awal.",
      "Mengajak siswa membandingkan pola segitiga dengan pola persegi dan ganjil.",
      "Memberikan latihan Galeri Budaya, Tugas Rumah, dan Exit Ticket.",
    ],
    siswa: [
      "Mencocokkan hasil hitung dengan dugaan awal pada sintaks ke-1.",
      "Membandingkan beberapa jenis pola bilangan dan ciri khasnya.",
      "Mengerjakan latihan budaya, Tugas Rumah, dan Exit Ticket secara mandiri.",
    ],
    pemantik: [
      "Apakah jawaban kita masuk akal untuk situasi nyata tersebut?",
      "Pola bilangan lain apa yang dapat diselesaikan dengan cara serupa?",
    ],
    diWebsite:
      "Panel Evaluasi, lalu lanjut ke Galeri Budaya, Games, Tugas Rumah, dan Exit Ticket.",
  },
];

export const sintaksBarisan: PblSintaks[] = [
  {
    no: 1,
    nama: "Orientasi pada Masalah",
    icon: "🧐",
    warna: W[0],
    tujuan: "Siswa memahami dua masalah perajin yang polanya berbeda.",
    guru: [
      "Menayangkan masalah anyaman eceng gondok dan lipatan kain batik.",
      "Meminta siswa menebak dulu kebutuhan bahan sebelum menghitung.",
      "Menegaskan bahwa angka pada cerita adalah data ilustrasi pembelajaran.",
    ],
    siswa: [
      "Membaca kedua masalah perajin dengan cermat.",
      "Menuliskan tebakan awal untuk baris ke-20 dan lipatan ke-10.",
      "Mencermati apa yang membedakan kedua susunan tersebut.",
    ],
    pemantik: [
      "Kedua susunan sama-sama bertambah. Apakah caranya juga sama?",
      "Mengapa tebakan kita sering meleset jauh pada susunan yang berlipat?",
    ],
    diWebsite: "Kartu masalah di awal menu Materi, lengkap dengan kolom dugaan awal.",
  },
  {
    no: 2,
    nama: "Mengorganisasikan Siswa untuk Belajar",
    icon: "👥",
    warna: W[1],
    tujuan: "Siswa mengidentifikasi beda dan rasio, lalu menyusun rencana.",
    guru: [
      "Membagi kelompok dan membagikan lembar kerja diskusi.",
      "Meminta kelompok membuktikan jenis masing-masing susunan.",
      "Memastikan setiap anggota memiliki peran yang jelas.",
    ],
    siswa: [
      "Menghitung selisih dan hasil bagi antar suku pada kedua susunan.",
      "Mengisi kolom Diketahui, Ditanya, dan Perlu dicari.",
      "Menyusun rencana penyelesaian bersama kelompok.",
    ],
    pemantik: [
      "Bagaimana cara membuktikan suatu susunan termasuk aritmatika atau geometri?",
      "Apa akibatnya bila kita keliru memilih rumus?",
    ],
    diWebsite: "Panel Diketahui–Ditanya–Perlu dicari pada sintaks ke-2.",
  },
  {
    no: 3,
    nama: "Membimbing Penyelidikan",
    icon: "🔍",
    warna: W[2],
    tujuan: "Siswa menurunkan sendiri rumus Un untuk kedua jenis barisan.",
    guru: [
      "Membimbing kelompok menuliskan U1, U2, U3 dalam bentuk a, b, dan r.",
      "Mengarahkan siswa menghitung berapa kali beda ditambahkan atau rasio dikalikan.",
      "Memberi petunjuk bertahap tanpa langsung memberikan rumus.",
    ],
    siswa: [
      "Melengkapi tabel pola pembentukan tiap suku.",
      "Menemukan bahwa banyaknya penambahan maupun perkalian selalu (n − 1).",
      "Menyusun dugaan rumus, lalu mengujinya pada suku yang lebih jauh.",
    ],
    pemantik: [
      "Berapa kali beda ditambahkan dari suku pertama menuju suku ke-n?",
      "Berapa pangkat rasio pada suku ke-n? Mengapa bukan n?",
      "Mengapa pertumbuhan berlipat melaju jauh lebih cepat?",
    ],
    diWebsite:
      "Lab Penyelidikan interaktif berisi tabel pola dan penurunan rumus bertahap.",
  },
  {
    no: 4,
    nama: "Mengembangkan & Menyajikan Hasil",
    icon: "🗣️",
    warna: W[3],
    tujuan: "Siswa mengomunikasikan kedua rumus temuannya.",
    guru: [
      "Meminta kelompok menuliskan kedua rumus di papan dan menjelaskannya.",
      "Meminta satu kelompok membandingkan pertumbuhan keduanya.",
      "Memfasilitasi tanya jawab antar kelompok.",
    ],
    siswa: [
      "Mempresentasikan langkah penurunan rumus kelompoknya.",
      "Menjelaskan cara membedakan barisan aritmatika dan geometri.",
      "Menanggapi presentasi kelompok lain dengan santun.",
    ],
    pemantik: [
      "Bagaimana kalian menjelaskan arti (n − 1) kepada teman?",
      "Apa bukti paling meyakinkan bahwa rumus kalian benar?",
    ],
    diWebsite: "Panel Sajikan Hasil berisi panduan presentasi dan kolom catatan tanggapan.",
  },
  {
    no: 5,
    nama: "Menganalisis & Mengevaluasi",
    icon: "🧩",
    warna: W[4],
    tujuan: "Siswa memeriksa hasil dan menguji pemahaman individu.",
    guru: [
      "Membimbing siswa mencocokkan hasil hitung dengan tebakan awalnya.",
      "Mengajak membandingkan hasil kedua rumus pada suku yang sama.",
      "Memberikan latihan Galeri Budaya, Tugas Rumah, dan Exit Ticket.",
    ],
    siswa: [
      "Memeriksa kembali jawaban masalah perajin di awal pembelajaran.",
      "Menyimpulkan kapan memakai beda dan kapan memakai rasio.",
      "Mengerjakan latihan budaya, Tugas Rumah, dan Exit Ticket secara mandiri.",
    ],
    pemantik: [
      "Seberapa jauh tebakan awalmu meleset? Mengapa bisa begitu?",
      "Langkah apa yang harus selalu dilakukan sebelum memilih rumus?",
    ],
    diWebsite:
      "Panel Evaluasi, lalu lanjut ke Galeri Budaya, Games, Tugas Rumah, dan Exit Ticket.",
  },
];
