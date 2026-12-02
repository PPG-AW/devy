import type { Topic } from "./types";
import { galeriDeretAritmatika } from "./galeri";
import { sintaksAritmatika } from "./pbl-deret";

export const deretAritmatika: Topic = {
  slug: "deret-aritmatika",
  title: "Deret Aritmatika",
  short: "Jumlah suku barisan aritmatika",
  emoji: "➗",
  accent: "from-amber-400 to-orange-600",
  ringkasan:
    "Menjumlahkan suku-suku barisan aritmatika dan menghitung jumlah n suku pertama (Sn).",
  tujuan: [
    "Menjelaskan hubungan antara barisan aritmatika dan deret aritmatika.",
    "Menentukan jumlah n suku pertama dengan Sn = n/2 (2a + (n − 1)b).",
    "Menggunakan Sn = n/2 (a + Un) bila suku terakhir diketahui.",
    "Menyelesaikan masalah kontekstual budaya Salatiga menggunakan deret aritmatika.",
  ],
  pemantik: {
    question:
      "Panitia Nyadran menyiapkan nasi berkat: hari ke-1 sebanyak 20 porsi, bertambah 5 porsi tiap hari. Berapa TOTAL porsi selama 8 hari?",
    context:
      "Perhatikan bedanya: barisan menanyakan 'berapa pada hari ke-8', sedangkan deret menanyakan 'berapa seluruhnya'. (Angka adalah data ilustrasi.)",
  },
  konsep: [
    {
      title: "1. Barisan vs deret",
      body: "Barisan: 3, 6, 9, 12 (daftar bilangan). Deret: 3 + 6 + 9 + 12 (penjumlahan suku-sukunya). Sn berarti jumlah n suku pertama.",
      extra: ["S1 = U1", "S2 = U1 + U2", "S4 = U1 + U2 + U3 + U4"],
    },
    {
      title: "2. Ide pasangan Gauss",
      body: "Jumlahkan deret dari depan dan dari belakang. Setiap pasangan (a + Un) bernilai sama, dan banyaknya pasangan ada n/2 sehingga Sn = n/2 (a + Un).",
      extra: ["1+2+…+10: pasangan (1+10)=11 sebanyak 5 → 55"],
    },
    {
      title: "3. Bentuk kedua rumus",
      body: "Karena Un = a + (n − 1)b, maka Sn = n/2 (2a + (n − 1)b). Gunakan bentuk ini jika suku terakhir belum diketahui.",
    },
    {
      title: "4. Hubungan Sn dan Un",
      body: "Suku ke-n dapat dicari dari jumlahnya: Un = Sn − S(n−1).",
    },
  ],
  rumus: {
    formula: "Sn = n/2 × (2a + (n − 1)b)  atau  Sn = n/2 × (a + Un)",
    symbols: [
      { sym: "Sn", mean: "jumlah n suku pertama" },
      { sym: "a", mean: "suku pertama" },
      { sym: "b", mean: "beda" },
      { sym: "Un", mean: "suku ke-n (suku terakhir yang dijumlah)" },
      { sym: "n", mean: "banyak suku yang dijumlahkan" },
    ],
  },
  contoh: [
    {
      soal: "Nasi berkat Nyadran: 20, 25, 30, … Berapa total porsi selama 8 hari?",
      langkah: [
        "a = 20, b = 5, n = 8.",
        "Sn = n/2 (2a + (n − 1)b) = 8/2 (2×20 + 7×5).",
        "= 4 × (40 + 35) = 4 × 75.",
        "= 300.",
      ],
      jawab: "Total 300 porsi.",
    },
    {
      soal: "Hitung 7 + 11 + 15 + … + 43.",
      langkah: [
        "a = 7, b = 4, Un = 43.",
        "Cari n: 43 = 7 + (n − 1)4 → 36 = 4(n − 1) → n = 10.",
        "Sn = 10/2 (7 + 43) = 5 × 50.",
        "= 250.",
      ],
      jawab: "Jumlahnya 250.",
    },
  ],
  latihan: [
    {
      id: "da-l1",
      level: "penguatan",
      prompt: "Hitung jumlah 4 + 7 + 10 + 13 (S4).",
      choices: ["30", "34", "36", "40"],
      answer: "34",
      hints: ["Jumlahkan langsung satu per satu.", "4 + 7 = 11; 11 + 10 = 21; 21 + 13 = ?"],
      explain: "S4 = 34. Dengan rumus: 4/2 (4 + 13) = 2 × 17 = 34.",
    },
    {
      id: "da-l2",
      level: "mandiri",
      prompt: "Diketahui a = 5, b = 3. Berapa S10?",
      answer: "185",
      hints: ["S10 = 10/2 (2×5 + 9×3).", "= 5 × (10 + 27)."],
      explain: "S10 = 5 × 37 = 185.",
    },
    {
      id: "da-l3",
      level: "tantangan",
      prompt: "Jika Sn = 2n² + 3n, berapakah U5?",
      answer: "21",
      hints: ["U5 = S5 − S4.", "S5 = 50 + 15 = 65; S4 = 32 + 12 = 44."],
      explain: "U5 = 65 − 44 = 21.",
    },
  ],
  video: { id: "Kk8Ld6Cx5YE", title: "Deret Aritmatika — Rumus Jumlah n Suku Pertama" },
  pbl: {
    masalah: {
      judul: "Masalah Kursi Kirab Budaya Salatiga",
      cerita:
        "Panitia Kirab Budaya Salatiga menata kursi tamu berbentuk trapesium di sepanjang Jalan Jenderal Sudirman. Baris paling depan diisi 12 kursi, dan setiap baris di belakangnya selalu bertambah 4 kursi. Panitia berencana membuat 20 baris. Bendahara panik: ia harus melaporkan TOTAL kursi yang disewa hari ini juga, sedangkan menghitung satu per satu sampai baris ke-20 memakan waktu lama dan rawan keliru. Bantulah panitia menemukan cara cepat yang dapat dipertanggungjawabkan. (Angka pada cerita ini adalah data simulasi untuk pembelajaran, bukan data nyata.)",
      gambarKet: [
        "Baris 1 : ▪▪▪▪▪▪▪▪▪▪▪▪  (12 kursi)",
        "Baris 2 : ▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪  (16 kursi)",
        "Baris 3 : ▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪  (20 kursi)",
        "…       : bertambah 4 kursi tiap baris, sampai baris ke-20",
      ],
      diketahui: [
        "Banyak kursi baris pertama (a) = 12 kursi.",
        "Pertambahan tiap baris (b) = 4 kursi.",
        "Banyak baris yang direncanakan (n) = 20 baris.",
      ],
      ditanya: "Berapa TOTAL kursi yang harus disewa panitia untuk 20 baris?",
      perluDicari: [
        "Cara cepat menjumlahkan banyak suku tanpa menghitung satu per satu.",
        "Hubungan antara banyak baris, kursi pertama, dan kursi terakhir.",
        "Rumus umum jumlah n suku pertama (Sn) yang bisa dipakai untuk n berapa pun.",
      ],
    },
    sintaks: sintaksAritmatika,
    penyelidikan: {
      judul: "Lab Penyelidikan: Strategi Pasangan Bilangan",
      instruksi:
        "Ambil kasus kecil dulu: 6 baris pertama (12, 16, 20, 24, 28, 32). Pasangkan suku pertama dengan suku terakhir, suku kedua dengan suku kedua dari belakang, dan seterusnya. Amati nilai setiap pasangan.",
      tabel: {
        kolom: ["Pasangan", "Penjumlahan", "Hasil"],
        baris: [
          ["Suku ke-1 + suku ke-6", "12 + 32", "44"],
          ["Suku ke-2 + suku ke-5", "16 + 28", "44"],
          ["Suku ke-3 + suku ke-4", "20 + 24", "44"],
          ["Banyak pasangan", "6 ÷ 2", "3 pasang"],
          ["Total 6 baris", "3 × 44", "132 kursi"],
        ],
      },
      temuan: [
        "Setiap pasangan selalu bernilai SAMA, yaitu (a + Un) = 12 + 32 = 44.",
        "Banyak pasangan selalu setengah dari banyak suku, yaitu n ÷ 2.",
        "Maka total = banyak pasangan × nilai satu pasangan = (n ÷ 2) × (a + Un).",
      ],
      penurunan: [
        "Tulis jumlahnya maju:   Sn = a + (a+b) + … + Un.",
        "Tulis jumlahnya mundur: Sn = Un + (Un−b) + … + a.",
        "Jumlahkan keduanya: 2Sn = (a + Un) sebanyak n kali, sehingga 2Sn = n(a + Un).",
        "Bagi dua ruas dengan 2: Sn = n/2 × (a + Un).",
        "Karena Un = a + (n − 1)b, substitusikan: Sn = n/2 × (2a + (n − 1)b).",
      ],
      rumusAkhir: "Sn = n/2 × (a + Un)   atau   Sn = n/2 × (2a + (n − 1)b)",
      kasusKhusus:
        "Gunakan bentuk pertama bila suku terakhir (Un) sudah diketahui, dan bentuk kedua bila yang diketahui hanya a, b, dan n.",
    },
    presentasi: [
      "Tuliskan strategi pasangan kelompokmu di papan tulis atau kertas plano.",
      "Jelaskan mengapa setiap pasangan selalu bernilai sama — gunakan contoh angka.",
      "Tunjukkan hasil hitung total kursi 20 baris beserta langkahnya.",
      "Dengarkan kelompok lain, lalu catat: adakah strategi berbeda yang hasilnya sama?",
      "Sampaikan satu pertanyaan kepada kelompok penyaji.",
    ],
    evaluasi: [
      "Hitung kembali masalah awal: a = 12, b = 4, n = 20 → S20 = 10 × (24 + 76) = 1000 kursi.",
      "Periksa kewajaran: baris terakhir berisi 88 kursi, rata-rata 50 kursi × 20 baris = 1000. Masuk akal.",
      "Bandingkan: hitung juga dengan Sn = n/2 (a + Un) di mana U20 = 12 + 19(4) = 88.",
      "Simpulkan: kedua bentuk rumus memberi hasil sama, pilih yang datanya tersedia.",
      "Uji pemahamanmu sendiri lewat Tugas Rumah dan Exit Ticket.",
    ],
    mathTrails: {
      intro:
        "MathTrails adalah jejak penyelidikan di empat titik Salatiga. Setiap pos menyajikan MASALAH nyata yang harus kamu pecahkan memakai konsep jumlah deret aritmatika — bukan sekadar kuis hitung cepat.",
      penutup: [
        "Strategi apa yang kamu pakai di pos tadi: menjumlah satu per satu, memasangkan, atau langsung memakai rumus Sn?",
        "Tunjukkan bagian mana dari jawabanmu yang memakai (a + Un) dan bagian mana yang memakai n/2.",
        "Jika angka pada soal diubah menjadi 50 baris, apakah strategimu masih praktis? Jelaskan.",
      ],
    },
    refleksi: {
      intro:
        "Refleksi ini mengikuti proses pemecahan masalah yang baru saja kamu lalui, dari masalah kursi kirab sampai menemukan rumus Sn.",
      pertanyaan: [
        {
          q: "Bagaimana kelompokmu mengenali pola pertambahan dalam masalah kursi kirab?",
          placeholder: "Kami mengamati bahwa setiap baris … sehingga bedanya …",
        },
        {
          q: "Bagaimana proses kelompokmu menemukan rumus jumlah n suku pertama?",
          placeholder: "Mula-mula kami mencoba …, lalu kami menemukan bahwa …",
        },
        {
          q: "Strategi apa yang paling membantu menyelesaikan masalah tersebut?",
          placeholder: "Strategi yang paling membantu adalah … karena …",
        },
        {
          q: "Bagian mana yang masih membingungkan bagimu?",
          placeholder: "Saya masih bingung pada bagian …",
        },
        {
          q: "Bagaimana kamu akan menggunakan konsep ini untuk menyelesaikan masalah serupa?",
          placeholder: "Jika menemui masalah seperti …, saya akan …",
        },
      ],
    },
  },
  galeri: galeriDeretAritmatika,
  posts: [
    {
      id: "pancasila",
      name: "Lapangan Pancasila",
      emoji: "🏟️",
      desc: "Misi total peserta kegiatan.",
      x: 18,
      y: 26,
      questions: [
        {
          id: "da-p1-1",
          level: "penguatan",
          story:
            "Peserta kerja bakti di Lapangan Pancasila: hari 1 ada 10 orang, hari 2 ada 14, hari 3 ada 18. (Data ilustrasi permainan.)",
          prompt: "Berapa TOTAL kehadiran selama 3 hari?",
          choices: ["38", "40", "42", "44"],
          answer: "42",
          hints: ["Jumlahkan 10 + 14 + 18.", "Ini deret, bukan suku ke-3."],
          explain: "S3 = 42 orang.",
        },
        {
          id: "da-p1-2",
          level: "mandiri",
          prompt: "Dengan pola yang sama, berapa total kehadiran selama 8 hari?",
          answer: "192",
          hints: ["a = 10, b = 4, n = 8.", "S8 = 8/2 (20 + 28)."],
          explain: "S8 = 4 × 48 = 192 orang.",
        },
        {
          id: "da-p1-3",
          level: "tantangan",
          prompt:
            "Berapa hari diperlukan agar total kehadiran tepat 120 orang?",
          answer: "6",
          hints: ["Sn = n/2 (20 + (n−1)4) = 120.", "Coba n = 5 dan n = 6."],
          explain: "S6 = 3 × (20 + 20) = 120 orang, jadi 6 hari.",
        },
      ],
    },
    {
      id: "pasarraya",
      name: "Pasar Raya Salatiga",
      emoji: "🛒",
      desc: "Misi total penjualan harian.",
      x: 44,
      y: 62,
      questions: [
        {
          id: "da-p2-1",
          level: "penguatan",
          story:
            "Penjualan getuk di Pasar Raya: hari 1 sebanyak 12 kotak, bertambah 6 kotak tiap hari. (Data ilustrasi permainan.)",
          prompt: "Berapa total kotak terjual selama 5 hari?",
          answer: "120",
          hints: ["a = 12, b = 6, n = 5.", "S5 = 5/2 (24 + 24)."],
          explain: "S5 = 2,5 × 48 = 120 kotak.",
        },
        {
          id: "da-p2-2",
          level: "mandiri",
          prompt: "Berapa total kotak terjual selama 12 hari?",
          answer: "540",
          hints: ["S12 = 12/2 (2×12 + 11×6).", "= 6 × (24 + 66)."],
          explain: "S12 = 6 × 90 = 540 kotak.",
        },
        {
          id: "da-p2-3",
          level: "tantangan",
          prompt:
            "Pedagang lain mencatat total 7 hari = 182 kotak dengan a = 11. Berapa bedanya?",
          answer: "5",
          hints: ["182 = 7/2 (22 + 6b).", "52 = 22 + 6b."],
          explain: "6b = 30 sehingga b = 5.",
        },
      ],
    },
    {
      id: "batik",
      name: "Galeri Batik",
      emoji: "🎨",
      desc: "Misi menghitung total kain produksi.",
      x: 70,
      y: 30,
      questions: [
        {
          id: "da-p3-1",
          level: "penguatan",
          story:
            "Galeri batik memproduksi 8 kain pada pekan 1 dan bertambah 3 kain tiap pekan. (Data ilustrasi permainan.)",
          prompt: "Berapa total kain selama 4 pekan?",
          choices: ["42", "44", "46", "50"],
          answer: "50",
          hints: ["Tulis 8, 11, 14, 17 lalu jumlahkan."],
          explain: "8 + 11 + 14 + 17 = 50 kain.",
        },
        {
          id: "da-p3-2",
          level: "mandiri",
          prompt: "Berapa total kain selama 10 pekan?",
          answer: "215",
          hints: ["S10 = 10/2 (16 + 27)."],
          explain: "S10 = 5 × 43 = 215 kain.",
        },
        {
          id: "da-p3-3",
          level: "tantangan",
          prompt:
            "Hitung jumlah produksi pekan ke-5 sampai pekan ke-10 (S10 − S4).",
          answer: "165",
          hints: ["S4 = 50 dan S10 = 215.", "Kurangkan keduanya."],
          explain: "215 − 50 = 165 kain.",
        },
      ],
    },
    {
      id: "kirab",
      name: "Kirab Budaya",
      emoji: "🥁",
      desc: "Misi total anggota rombongan.",
      x: 86,
      y: 68,
      questions: [
        {
          id: "da-p4-1",
          level: "mandiri",
          story:
            "Rombongan Kirab Budaya: kelompok 1 berisi 15 orang, tiap kelompok berikutnya bertambah 5 orang, ada 9 kelompok. (Data ilustrasi permainan.)",
          prompt: "Berapa total peserta seluruh kelompok?",
          answer: "315",
          hints: ["S9 = 9/2 (30 + 8×5).", "= 4,5 × 70."],
          explain: "S9 = 315 orang.",
        },
        {
          id: "da-p4-2",
          level: "tantangan",
          prompt:
            "Deret 6 + 10 + 14 + … + 54. Berapa jumlahnya?",
          answer: "390",
          hints: ["Cari n dulu: 54 = 6 + (n−1)4 → n = 13.", "S13 = 13/2 (6 + 54)."],
          explain: "S13 = 6,5 × 60 = 390.",
        },
        {
          id: "da-p4-3",
          level: "tantangan",
          prompt:
            "Mengapa total peserta TIDAK sama dengan banyak peserta pada kelompok terakhir? Pilih alasan paling tepat.",
          choices: [
            "Karena deret menjumlahkan semua suku, sedangkan Un hanya satu suku",
            "Karena rumusnya memakai n/2",
            "Karena bedanya positif",
            "Karena kelompok terakhir paling besar",
          ],
          answer: "Karena deret menjumlahkan semua suku, sedangkan Un hanya satu suku",
          hints: ["Ingat perbedaan barisan dan deret."],
          explain: "Sn adalah jumlah seluruh suku; Un hanya nilai satu suku saja.",
        },
      ],
    },
  ],
  lkpd: {
    tujuan: [
      "Menemukan rumus Sn melalui strategi pasangan bilangan.",
      "Membedakan pertanyaan 'suku ke-n' dan 'jumlah n suku pertama'.",
    ],
    petunjuk: [
      "Tuliskan seluruh jawaban diskusi pada LKPD cetak kelompok.",
      "LKPD digital ini menyediakan ilustrasi dan petunjuk bertahap.",
      "Gunakan petunjuk hanya setelah kelompok mencoba.",
    ],
    masalah:
      "Panitia Nyadran membagikan berkat selama beberapa hari. Hari ke-1 sebanyak 20 porsi dan bertambah 5 porsi tiap hari. Bendahara perlu mengetahui TOTAL porsi selama 10 hari untuk menghitung anggaran. (Data ilustrasi pembelajaran.)",
    ilustrasi: [
      "Hari : 1   2   3   4   5",
      "Porsi: 20  25  30  35  40",
      "Total 5 hari = 20+25+30+35+40",
    ],
    tahapan: [
      {
        title: "Mengamati",
        instruction: "Tuliskan barisan porsi tiap hari untuk 10 hari dan tandai suku pertama serta bedanya.",
        hint: "a = 20 dan b = 5. Suku ke-10 = 20 + 9×5.",
        placeholder: "Barisan: …",
      },
      {
        title: "Strategi pasangan",
        instruction:
          "Jumlahkan suku pertama dengan suku terakhir, suku kedua dengan suku kedua dari belakang. Apa yang kamu temukan?",
        hint: "20 + 65 = 85; 25 + 60 = 85. Semua pasangan bernilai sama.",
        placeholder: "Temuan kami: …",
      },
      {
        title: "Menemukan rumus",
        instruction: "Berapa banyak pasangan untuk 10 suku? Tuliskan rumus Sn berdasarkan temuan itu.",
        hint: "Ada 10/2 = 5 pasangan, sehingga Sn = n/2 × (a + Un).",
        placeholder: "Sn = …",
      },
      {
        title: "Menerapkan",
        instruction: "Hitung total porsi selama 10 hari dengan rumus, lalu cek dengan menjumlahkan manual.",
        hint: "S10 = 10/2 (20 + 65).",
        placeholder: "Hasil: …",
      },
      {
        title: "Menyimpulkan",
        instruction: "Tuliskan kapan kita memakai Un dan kapan memakai Sn.",
        hint: "Kata kunci: 'pada hari ke-…' vs 'seluruhnya/total'.",
        placeholder: "Kesimpulan kami: …",
      },
    ],
    penalaran: [
      "Bagaimana kelompokmu menjelaskan rumus Sn kepada teman yang belum paham?",
      "Apa akibatnya jika kita salah memakai rumus Un padahal soal menanyakan total?",
      "Buat satu soal deret aritmatika bertema Pasar Raya dan tukarkan dengan kelompok lain.",
    ],
    cek: [
      {
        id: "da-lk1",
        level: "mandiri",
        prompt: "Dari masalah berkat Nyadran, berapa total porsi selama 10 hari?",
        answer: "425",
        hints: ["U10 = 65.", "S10 = 5 × (20 + 65)."],
        explain: "S10 = 5 × 85 = 425 porsi.",
      },
      {
        id: "da-lk2",
        level: "tantangan",
        prompt: "Berapa total porsi pada hari ke-6 sampai hari ke-10?",
        answer: "275",
        hints: ["S10 = 425.", "S5 = 5/2 (20 + 40) = 150."],
        explain: "S10 − S5 = 425 − 150 = 275 porsi.",
      },
    ],
  },
  tugas: {
    penguatan: [
      {
        id: "da-t-p1",
        level: "penguatan",
        prompt: "Hitung 3 + 6 + 9 + 12 + 15.",
        answer: "45",
        hints: ["Jumlahkan berurutan."],
        explain: "S5 = 45.",
      },
      {
        id: "da-t-p2",
        level: "penguatan",
        prompt: "Diketahui a = 4, b = 2, n = 6. Berapa S6?",
        answer: "54",
        hints: ["S6 = 6/2 (8 + 10)."],
        explain: "S6 = 3 × 18 = 54.",
      },
      {
        id: "da-t-p3",
        level: "penguatan",
        prompt: "Manakah yang merupakan DERET?",
        choices: ["2, 5, 8, 11", "2 + 5 + 8 + 11", "2, 4, 8, 16", "b = 3"],
        answer: "2 + 5 + 8 + 11",
        hints: ["Deret memakai tanda tambah."],
        explain: "Deret adalah penjumlahan suku-suku barisan.",
      },
      {
        id: "da-t-p4",
        level: "penguatan",
        prompt: "Hitung jumlah 10 + 12 + 14 + 16.",
        answer: "52",
        hints: ["Jumlahkan berurutan: 10 + 12 = 22."],
        explain: "S4 = 10 + 12 + 14 + 16 = 52.",
      },
      {
        id: "da-t-p5",
        level: "penguatan",
        prompt: "Diketahui a = 3, b = 5, n = 4. Gunakan Sn = n/2 (2a + (n−1)b). Berapakah S4?",
        answer: "42",
        hints: ["S4 = 4/2 × (6 + 15).", "2 × 21 = ?"],
        explain: "S4 = 2 × 21 = 42.",
      },
    ],
    mandiri: [
      {
        id: "da-t-m1",
        level: "mandiri",
        story: "Tiket perahu Rawa Pening terjual 25 lembar hari pertama dan bertambah 8 lembar tiap hari. (Data ilustrasi.)",
        prompt: "Berapa total tiket terjual selama 10 hari?",
        answer: "610",
        hints: ["S10 = 10/2 (50 + 72)."],
        explain: "S10 = 5 × 122 = 610 lembar.",
      },
      {
        id: "da-t-m2",
        level: "mandiri",
        prompt: "Hitung jumlah deret 9 + 13 + 17 + … + 61.",
        answer: "490",
        hints: ["n: 61 = 9 + (n−1)4 → n = 14.", "S14 = 7 × 70."],
        explain: "S14 = 490.",
      },
      {
        id: "da-t-m3",
        level: "mandiri",
        prompt: "Diketahui a = 6 dan S8 = 160. Berapa bedanya?",
        answer: "4",
        hints: ["160 = 8/2 (12 + 7b) → 40 = 12 + 7b."],
        explain: "7b = 28 sehingga b = 4.",
      },
      {
        id: "da-t-m4",
        level: "mandiri",
        story:
          "Panitia Nyadran menata kursi: baris pertama 14 kursi, bertambah 6 kursi tiap baris, sebanyak 9 baris. (Data ilustrasi.)",
        prompt: "Berapa TOTAL kursi yang disiapkan?",
        answer: "342",
        hints: ["a = 14, b = 6, n = 9.", "S9 = 9/2 × (28 + 48) = 4,5 × 76."],
        explain: "S9 = 4,5 × 76 = 342 kursi.",
      },
      {
        id: "da-t-m5",
        level: "mandiri",
        prompt:
          "Soal manakah yang diselesaikan dengan rumus Sn (deret), bukan Un (barisan)?",
        choices: [
          "Berapa kursi pada baris ke-8?",
          "Berapa TOTAL kursi dari baris 1 sampai baris 8?",
          "Berapa beda barisan itu?",
          "Berapa suku pertamanya?",
        ],
        answer: "Berapa TOTAL kursi dari baris 1 sampai baris 8?",
        hints: ["Cari kata kunci 'total' atau 'seluruhnya'."],
        explain:
          "Pertanyaan tentang jumlah seluruh suku memakai Sn, sedangkan satu suku tertentu memakai Un.",
      },
    ],
    tantangan: [
      {
        id: "da-t-c1",
        level: "tantangan",
        prompt: "Jika Sn = 3n² + 2n, tentukan U4.",
        answer: "23",
        hints: ["U4 = S4 − S3.", "S4 = 48 + 8 = 56; S3 = 27 + 6 = 33."],
        explain: "U4 = 56 − 33 = 23.",
      },
      {
        id: "da-t-c2",
        level: "tantangan",
        story: "Panitia kirab menata kursi: baris pertama 12 kursi dan bertambah 4 tiap baris. Tersedia 300 kursi.",
        prompt: "Berapa baris penuh maksimum yang dapat dibuat?",
        answer: "10",
        hints: ["Sn = n/2 (24 + 4(n−1)) ≤ 300.", "Coba n = 10 lalu n = 11."],
        explain: "S10 = 5 × (24 + 36) = 300 (tepat habis), sedangkan S11 = 5,5 × 64 = 352 > 300. Jadi maksimum 10 baris.",
      },
      {
        id: "da-t-c3",
        level: "tantangan",
        prompt:
          "Jumlah 20 suku pertama suatu deret aritmatika adalah 650 dan a = 4. Tentukan bedanya.",
        answer: "3",
        hints: ["650 = 20/2 (8 + 19b) → 65 = 8 + 19b."],
        explain: "19b = 57 sehingga b = 3.",
      },
      {
        id: "da-t-c4",
        level: "tantangan",
        story:
          "Dua panitia mencatat sumbangan. Panitia A: 20, 25, 30, … Panitia B: 40, 42, 44, … (Data ilustrasi.)",
        prompt: "Setelah 10 hari, berapa SELISIH total sumbangan B dikurangi A?",
        answer: "65",
        hints: [
          "A: S10 = 10/2 × (2×20 + 9×5) = 5 × 85 = 425.",
          "B: S10 = 10/2 × (2×40 + 9×2) = 5 × 98 = 490.",
        ],
        explain: "S10(B) − S10(A) = 490 − 425 = 65.",
      },
      {
        id: "da-t-c5",
        level: "tantangan",
        prompt:
          "Seorang siswa menghitung total 6 suku pertama dari 5, 9, 13, … dengan cara U6 = 5 + 5×4 = 25. Berapakah jawaban yang BENAR?",
        answer: "90",
        hints: [
          "Siswa itu menghitung Un, padahal yang diminta Sn (total).",
          "S6 = 6/2 × (2×5 + 5×4) = 3 × 30.",
        ],
        explain:
          "25 adalah nilai suku ke-6, bukan totalnya. S6 = 3 × 30 = 90.",
      },
    ],
  },
  exitTicket: [
    {
      id: "da-x1",
      level: "mandiri",
      prompt:
        "Soal 'Berapa banyak kursi pada baris ke-7?' diselesaikan dengan rumus …",
      choices: ["Un barisan aritmatika", "Sn deret aritmatika", "Un barisan geometri", "Sn deret geometri"],
      answer: "Un barisan aritmatika",
      hints: ["Perhatikan kata 'pada baris ke-7'."],
      explain: "Pertanyaan satu suku tertentu memakai Un, bukan Sn.",
    },
    {
      id: "da-x2",
      level: "mandiri",
      story: "Sumbangan warga untuk kirab: hari 1 Rp30.000 dan bertambah Rp10.000 tiap hari. (Data ilustrasi, dalam ribuan rupiah.)",
      prompt: "Berapa total sumbangan 6 hari (dalam ribuan rupiah)?",
      answer: "330",
      hints: ["a = 30, b = 10, n = 6.", "S6 = 3 × (60 + 50)."],
      explain: "S6 = 3 × 110 = 330 (ribu rupiah) atau Rp330.000.",
    },
    {
      id: "da-x3",
      level: "tantangan",
      prompt: "Jika S5 = 75 dan S4 = 56, berapakah U5?",
      answer: "19",
      hints: ["Un = Sn − S(n−1)."],
      explain: "U5 = 75 − 56 = 19.",
    },
  ],
};
