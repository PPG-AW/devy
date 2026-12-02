import type { PblSintaks } from "./types";

/** Warna konsisten untuk lima sintaks PBL. */
const W = [
  "from-rose-500/40 to-pink-700/25 border-rose-300/50",
  "from-amber-400/40 to-orange-600/25 border-amber-300/50",
  "from-sky-500/40 to-blue-700/25 border-sky-300/50",
  "from-emerald-500/40 to-teal-700/25 border-emerald-300/50",
  "from-violet-500/40 to-fuchsia-700/25 border-violet-300/50",
];

export const sintaksAritmatika: PblSintaks[] = [
  {
    no: 1,
    nama: "Orientasi pada Masalah",
    icon: "🧐",
    warna: W[0],
    tujuan: "Siswa memahami masalah nyata yang harus dipecahkan.",
    guru: [
      "Menayangkan masalah kursi Kirab Budaya dan membacakannya bersama.",
      "Memastikan setiap siswa memahami situasi, bukan langsung menghitung.",
      "Menegaskan bahwa angka pada cerita adalah data simulasi untuk pembelajaran.",
    ],
    siswa: [
      "Membaca dan mencermati masalah panitia kirab.",
      "Menuliskan hal yang membuat masalah ini sulit diselesaikan dengan cara biasa.",
      "Mengajukan pertanyaan tentang bagian yang belum dipahami.",
    ],
    pemantik: [
      "Mengapa menghitung satu per satu menjadi tidak praktis bila barisnya sangat banyak?",
      "Apa bedanya pertanyaan 'berapa kursi di baris ke-10' dengan 'berapa total kursi'?",
    ],
    diWebsite: "Kartu masalah di awal menu Materi — dibaca sebelum rumus apa pun ditampilkan.",
  },
  {
    no: 2,
    nama: "Mengorganisasikan Siswa untuk Belajar",
    icon: "👥",
    warna: W[1],
    tujuan: "Siswa mengidentifikasi informasi dan merencanakan strategi dalam kelompok.",
    guru: [
      "Membagi siswa ke dalam kelompok dan menetapkan level LKPD (TaRL).",
      "Meminta tiap kelompok mengisi kolom Diketahui–Ditanya–Perlu dicari.",
      "Berkeliling memastikan pembagian peran dalam kelompok berjalan.",
    ],
    siswa: [
      "Mengisi tabel Diketahui, Ditanya, dan Perlu dicari pada LKPD cetak.",
      "Membagi peran: pencatat, penghitung, penyaji, dan pemeriksa.",
      "Menyusun rencana langkah penyelesaian bersama kelompok.",
    ],
    pemantik: [
      "Informasi apa saja yang sudah kita punya dari cerita tersebut?",
      "Informasi apa yang belum ada tetapi kita butuhkan?",
    ],
    diWebsite: "Panel Diketahui–Ditanya–Perlu dicari, serta menu LKPD yang otomatis sesuai level kelompok.",
  },
  {
    no: 3,
    nama: "Membimbing Penyelidikan",
    icon: "🔍",
    warna: W[2],
    tujuan: "Siswa menemukan sendiri rumus Sn melalui pengamatan dan percobaan.",
    guru: [
      "Membimbing kelompok mencoba strategi pasangan bilangan (teknik Gauss).",
      "Memberi petunjuk bertahap, bukan langsung memberi rumus jadi.",
      "Mendorong kelompok menguji dugaannya dengan data yang berbeda.",
    ],
    siswa: [
      "Mengisi tabel penyelidikan dan menjumlahkan pasangan suku depan–belakang.",
      "Menemukan bahwa setiap pasangan bernilai sama, lalu menghitung banyak pasangan.",
      "Menyusun dugaan rumus dan mengujinya pada kasus lain.",
    ],
    pemantik: [
      "Apa yang terjadi bila suku pertama dijumlahkan dengan suku terakhir?",
      "Berapa banyak pasangan yang terbentuk dari n suku?",
      "Bagaimana jika banyak sukunya ganjil — apakah caranya masih berlaku?",
    ],
    diWebsite: "Lab Penyelidikan interaktif: tabel pasangan + penurunan rumus bertahap, dan misi MathTrails di menu Games.",
  },
  {
    no: 4,
    nama: "Mengembangkan & Menyajikan Hasil",
    icon: "🗣️",
    warna: W[3],
    tujuan: "Siswa mengomunikasikan temuan dan strategi kelompoknya.",
    guru: [
      "Meminta 2–3 kelompok mempresentasikan cara menemukan rumus.",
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
    diWebsite: "Panel Sajikan Hasil berisi panduan presentasi dan kolom catatan tanggapan kelompok lain.",
  },
  {
    no: 5,
    nama: "Menganalisis & Mengevaluasi",
    icon: "🧩",
    warna: W[4],
    tujuan: "Siswa memeriksa kembali, membandingkan strategi, dan menguji pemahaman individu.",
    guru: [
      "Membimbing siswa membandingkan dua bentuk rumus Sn.",
      "Mengajak siswa memeriksa kembali jawaban masalah awal.",
      "Memberikan Tugas Rumah dan Exit Ticket sebagai pengecekan individu.",
    ],
    siswa: [
      "Memeriksa kembali jawaban masalah kursi kirab di awal pembelajaran.",
      "Membandingkan rumus Sn bentuk pertama dan kedua, lalu menyimpulkan kapan dipakai.",
      "Mengerjakan Tugas Rumah, Exit Ticket, dan mengisi Refleksi secara mandiri.",
    ],
    pemantik: [
      "Apakah jawaban kita masuk akal untuk situasi nyata tersebut?",
      "Kapan sebaiknya memakai Sn = n/2 (a + Un) dan kapan Sn = n/2 (2a + (n−1)b)?",
    ],
    diWebsite: "Panel Evaluasi, menu Tugas Rumah, Exit Ticket, dan Refleksi berbasis proses PBL.",
  },
];

export const sintaksGeometri: PblSintaks[] = [
  {
    no: 1,
    nama: "Orientasi pada Masalah",
    icon: "🧐",
    warna: W[0],
    tujuan: "Siswa memahami masalah penggalangan dana yang tumbuh berlipat.",
    guru: [
      "Menayangkan masalah donasi berantai Kirab Budaya dan membacakannya bersama.",
      "Meminta siswa menebak dulu total dana sebelum menghitung.",
      "Menegaskan bahwa angka pada cerita adalah data simulasi untuk pembelajaran.",
    ],
    siswa: [
      "Membaca masalah donasi yang berlipat tiga setiap hari.",
      "Menuliskan tebakan awal total dana selama 6 hari.",
      "Mencermati apa yang membuat masalah ini berbeda dari pertemuan sebelumnya.",
    ],
    pemantik: [
      "Apakah dana bertambah dengan selisih tetap, atau dikalikan bilangan tetap?",
      "Mengapa tebakan kita sering meleset jauh pada pertumbuhan berlipat?",
    ],
    diWebsite: "Kartu masalah di awal menu Materi, lengkap dengan perbandingan tebakan dan hasil hitung.",
  },
  {
    no: 2,
    nama: "Mengorganisasikan Siswa untuk Belajar",
    icon: "👥",
    warna: W[1],
    tujuan: "Siswa mengidentifikasi rasio dan merencanakan strategi dalam kelompok.",
    guru: [
      "Membagi kelompok dan menetapkan level LKPD sesuai TaRL.",
      "Meminta kelompok membuktikan bahwa pola ini geometri, bukan aritmatika.",
      "Memastikan setiap anggota memiliki peran yang jelas.",
    ],
    siswa: [
      "Menghitung selisih dan hasil bagi antar suku untuk menentukan jenis polanya.",
      "Mengisi kolom Diketahui, Ditanya, dan Perlu dicari.",
      "Menyusun rencana penyelesaian bersama kelompok.",
    ],
    pemantik: [
      "Bagaimana cara membuktikan pola ini benar-benar geometri?",
      "Apa yang terjadi jika kita keliru memakai rumus deret aritmatika di sini?",
    ],
    diWebsite: "Panel Diketahui–Ditanya–Perlu dicari dan LKPD otomatis sesuai level kelompok.",
  },
  {
    no: 3,
    nama: "Membimbing Penyelidikan",
    icon: "🔍",
    warna: W[2],
    tujuan: "Siswa menurunkan sendiri rumus Sn deret geometri.",
    guru: [
      "Membimbing kelompok menuliskan Sn, lalu mengalikannya dengan r.",
      "Mengarahkan siswa mengurangkan rSn − Sn dan mengamati suku yang saling hapus.",
      "Mengingatkan syarat r ≠ 1 dan membahas kasus khusus r = 1.",
    ],
    siswa: [
      "Menulis Sn = a + ar + ar² + … + arⁿ⁻¹.",
      "Mengalikan dengan r, menyusun ke bawah, lalu mengurangkan.",
      "Menemukan Sn(r − 1) = a(rⁿ − 1) dan menyimpulkan rumusnya.",
    ],
    pemantik: [
      "Suku-suku mana yang saling menghapus ketika rSn dikurangi Sn?",
      "Mengapa rumus ini tidak berlaku saat r = 1? Apa yang terjadi pada penyebutnya?",
    ],
    diWebsite: "Lab Penyelidikan interaktif berisi penurunan aljabar bertahap dan misi MathTrails di menu Games.",
  },
  {
    no: 4,
    nama: "Mengembangkan & Menyajikan Hasil",
    icon: "🗣️",
    warna: W[3],
    tujuan: "Siswa mengomunikasikan penurunan rumus dan strateginya.",
    guru: [
      "Meminta kelompok menuliskan penurunan rumus di papan dan menjelaskannya.",
      "Meminta satu kelompok membandingkan deret geometri dengan deret aritmatika.",
      "Memfasilitasi tanya jawab antar kelompok.",
    ],
    siswa: [
      "Mempresentasikan langkah penurunan rumus kelompoknya.",
      "Menjelaskan mengapa pertumbuhan geometri jauh lebih cepat.",
      "Menanggapi presentasi kelompok lain dengan santun.",
    ],
    pemantik: [
      "Bagaimana kalian menjelaskan langkah 'dikali r lalu dikurangkan' kepada teman?",
      "Apa bukti paling meyakinkan bahwa rumus kalian benar?",
    ],
    diWebsite: "Panel Sajikan Hasil berisi panduan presentasi dan kolom catatan tanggapan.",
  },
  {
    no: 5,
    nama: "Menganalisis & Mengevaluasi",
    icon: "🧩",
    warna: W[4],
    tujuan: "Siswa memeriksa hasil, membandingkan dua jenis deret, dan menguji pemahaman individu.",
    guru: [
      "Membimbing siswa memeriksa kembali jawaban masalah donasi awal.",
      "Mengajak membandingkan hasil deret aritmatika dan geometri pada n yang sama.",
      "Memberikan Tugas Rumah dan Exit Ticket sebagai asesmen individu.",
    ],
    siswa: [
      "Mencocokkan hasil hitung dengan tebakan awal pada tahap orientasi.",
      "Membandingkan strategi penyelesaian deret aritmatika dan geometri.",
      "Mengerjakan Tugas Rumah, Exit Ticket, dan Refleksi secara mandiri.",
    ],
    pemantik: [
      "Seberapa jauh tebakan awalmu meleset? Mengapa bisa begitu?",
      "Kapan kita memakai rumus deret aritmatika dan kapan deret geometri?",
    ],
    diWebsite: "Panel Evaluasi, menu Tugas Rumah, Exit Ticket, dan Refleksi berbasis proses PBL.",
  },
];
