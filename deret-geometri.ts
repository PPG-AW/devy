import type { Topic } from "./types";
import { galeriDeretGeometri } from "./galeri";
import { sintaksGeometri } from "./pbl-deret";

export const deretGeometri: Topic = {
  slug: "deret-geometri",
  title: "Deret Geometri",
  short: "Jumlah suku barisan geometri",
  emoji: "🔢",
  accent: "from-emerald-500 to-teal-700",
  ringkasan:
    "Menjumlahkan suku-suku barisan geometri dan menghitung jumlah n suku pertama (Sn) dengan rasio tetap.",
  tujuan: [
    "Menjelaskan hubungan barisan geometri dengan deret geometri.",
    "Menentukan Sn dengan rumus Sn = a(rⁿ − 1)/(r − 1) untuk r > 1.",
    "Menggunakan Sn = a(1 − rⁿ)/(1 − r) untuk 0 < r < 1.",
    "Menyelesaikan masalah kontekstual budaya Salatiga dengan deret geometri.",
  ],
  pemantik: {
    question:
      "Donasi untuk Kirab Budaya terkumpul berlipat: hari 1 Rp2.000, hari 2 Rp4.000, hari 3 Rp8.000. Berapa TOTAL donasi selama 6 hari?",
    context:
      "Apakah kamu akan menjumlahkan satu per satu, atau ada cara yang lebih cepat? (Angka adalah data ilustrasi.)",
  },
  konsep: [
    {
      title: "1. Dari barisan ke deret",
      body: "Barisan geometri 2, 4, 8, 16 menjadi deret geometri 2 + 4 + 8 + 16 = 30. Sn berarti jumlah n suku pertama.",
    },
    {
      title: "2. Menurunkan rumus",
      body: "Tulis Sn = a + ar + ar² + … + ar^(n−1). Kalikan dengan r lalu kurangkan: Sn(r − 1) = a(rⁿ − 1), sehingga Sn = a(rⁿ − 1)/(r − 1).",
    },
    {
      title: "3. Memilih bentuk rumus",
      body: "Jika r > 1 gunakan Sn = a(rⁿ − 1)/(r − 1). Jika 0 < r < 1 lebih mudah memakai Sn = a(1 − rⁿ)/(1 − r). Keduanya memberikan hasil sama.",
      extra: ["r = 3 → pakai bentuk pertama", "r = 1/2 → pakai bentuk kedua"],
    },
    {
      title: "4. Kasus khusus: bagaimana jika r = 1?",
      body: "Jika r = 1, penyebut (r − 1) bernilai 0 sehingga rumus tidak dapat dipakai (pembagian dengan nol tidak terdefinisi). Saat r = 1 semua sukunya sama dengan a, jadi jumlahnya cukup Sn = n × a.",
      extra: ["r = 1, a = 5, n = 4 → 5+5+5+5 = 20 = 4 × 5"],
    },
    {
      title: "5. Jangan tertukar",
      body: "Un = a·r^(n−1) menjawab 'berapa nilainya pada suku ke-n'. Sn menjawab 'berapa jumlah seluruhnya'.",
    },
  ],
  rumus: {
    formula:
      "Sn = a(rⁿ − 1)/(r − 1) untuk r ≠ 1   |   Sn = a(1 − rⁿ)/(1 − r) bila 0 < r < 1   |   Sn = n × a bila r = 1",
    symbols: [
      { sym: "Sn", mean: "jumlah n suku pertama" },
      { sym: "a", mean: "suku pertama" },
      { sym: "r", mean: "rasio" },
      { sym: "n", mean: "banyak suku yang dijumlahkan" },
    ],
  },
  contoh: [
    {
      soal: "Donasi kirab 2, 4, 8, … (ribuan rupiah). Berapa total 6 hari?",
      langkah: [
        "a = 2, r = 2, n = 6.",
        "Sn = a(rⁿ − 1)/(r − 1) = 2(2⁶ − 1)/(2 − 1).",
        "2⁶ = 64, maka 2 × 63 / 1.",
        "= 126.",
      ],
      jawab: "Total 126 ribu rupiah (Rp126.000).",
    },
    {
      soal: "Hitung 3 + 9 + 27 + 81 + 243.",
      langkah: [
        "a = 3, r = 3, n = 5.",
        "S5 = 3(3⁵ − 1)/(3 − 1) = 3(243 − 1)/2.",
        "= 3 × 242 / 2 = 726/2.",
        "= 363.",
      ],
      jawab: "Jumlahnya 363.",
    },
  ],
  latihan: [
    {
      id: "dg-l1",
      level: "penguatan",
      prompt: "Hitung 1 + 2 + 4 + 8 + 16 (S5).",
      choices: ["30", "31", "32", "63"],
      answer: "31",
      hints: ["Jumlahkan langsung.", "Atau S5 = 1(2⁵ − 1)/(2 − 1)."],
      explain: "S5 = 31.",
    },
    {
      id: "dg-l2",
      level: "mandiri",
      prompt: "Diketahui a = 5 dan r = 3. Berapa S4?",
      answer: "200",
      hints: ["S4 = 5(3⁴ − 1)/2.", "3⁴ = 81."],
      explain: "S4 = 5 × 80 / 2 = 200.",
    },
    {
      id: "dg-l3",
      level: "tantangan",
      prompt: "Deret geometri dengan a = 4 dan r = 1/2. Berapa S4?",
      answer: "7.5",
      hints: ["S4 = 4(1 − (1/2)⁴)/(1 − 1/2).", "(1/2)⁴ = 1/16."],
      explain: "S4 = 4 × (15/16) / (1/2) = 7,5. (4 + 2 + 1 + 0,5 = 7,5)",
    },
  ],
  video: { id: "6JVF0Pq0Q0s", title: "Deret Geometri — Jumlah n Suku Pertama" },
  pbl: {
    masalah: {
      judul: "Masalah Donasi Berantai Kirab Budaya",
      cerita:
        "Komunitas Kirab Budaya Salatiga menggalang dana lewat pesan berantai. Hari ke-1 terkumpul Rp3.000. Ternyata setiap hari dana yang masuk menjadi 3 kali lipat hari sebelumnya karena pesannya terus disebarkan. Panitia menargetkan penggalangan berlangsung 6 hari. Bendahara menebak totalnya 'sekitar Rp50.000'. Benarkah tebakan itu? Bantulah panitia menghitung total dana dengan cara yang cepat dan dapat dipertanggungjawabkan. (Angka pada cerita ini adalah data simulasi untuk pembelajaran, bukan data nyata.)",
      gambarKet: [
        "Hari 1 : Rp3.000",
        "Hari 2 : Rp9.000      (3.000 × 3)",
        "Hari 3 : Rp27.000     (9.000 × 3)",
        "…      : terus dikali 3, sampai hari ke-6",
      ],
      diketahui: [
        "Dana hari pertama (a) = 3 (dalam ribuan rupiah).",
        "Faktor pengali tiap hari (r) = 3.",
        "Lama penggalangan (n) = 6 hari.",
      ],
      ditanya: "Berapa TOTAL dana yang terkumpul selama 6 hari?",
      perluDicari: [
        "Bukti bahwa pola ini geometri (rasio tetap), bukan aritmatika (selisih tetap).",
        "Cara cepat menjumlahkan suku-suku yang terus dikali, tanpa menghitung satu per satu.",
        "Rumus umum jumlah n suku pertama deret geometri (Sn).",
      ],
    },
    sintaks: sintaksGeometri,
    penyelidikan: {
      judul: "Lab Penyelidikan: Teknik Kali-r lalu Kurangkan",
      instruksi:
        "Tulis jumlah enam suku, lalu kalikan seluruh barisnya dengan r = 3. Susun keduanya sejajar dan kurangkan. Amati suku-suku mana yang saling menghapus.",
      tabel: {
        kolom: ["Langkah", "Bentuk", "Keterangan"],
        baris: [
          ["Tulis Sn", "S = 3 + 9 + 27 + 81 + 243 + 729", "enam suku, a = 3"],
          ["Kalikan r", "3S = 9 + 27 + 81 + 243 + 729 + 2187", "semua suku bergeser satu tempat"],
          ["Kurangkan", "3S − S = 2187 − 3", "suku tengah saling hapus"],
          ["Sederhanakan", "2S = 2184", "tersisa suku terakhir ⋅ r dan suku pertama"],
          ["Bagi (r − 1)", "S = 2184 ÷ 2 = 1092", "total dana 6 hari"],
        ],
      },
      temuan: [
        "Saat 3S dikurangi S, hampir semua suku di tengah saling menghapus.",
        "Yang tersisa hanya suku 'baru' di ujung (a·rⁿ) dikurangi suku pertama (a).",
        "Ruas kiri menjadi S dikali (r − 1), sehingga S dapat langsung diisolasi.",
      ],
      penurunan: [
        "Tulis: Sn = a + ar + ar² + … + arⁿ⁻¹.",
        "Kalikan r: r·Sn = ar + ar² + … + arⁿ⁻¹ + arⁿ.",
        "Kurangkan: r·Sn − Sn = arⁿ − a (semua suku tengah habis).",
        "Faktorkan ruas kiri: Sn(r − 1) = a(rⁿ − 1).",
        "Bagi dengan (r − 1): Sn = a(rⁿ − 1)/(r − 1), dengan syarat r ≠ 1.",
      ],
      rumusAkhir: "Sn = a(rⁿ − 1) / (r − 1),  untuk r ≠ 1",
      kasusKhusus:
        "⚠️ Jika r = 1, penyebut (r − 1) menjadi 0 sehingga rumus TIDAK dapat dipakai. Saat r = 1 semua sukunya sama dengan a, maka jumlahnya cukup Sn = n × a. Untuk 0 < r < 1 lebih praktis memakai bentuk setara Sn = a(1 − rⁿ)/(1 − r).",
    },
    presentasi: [
      "Tuliskan langkah 'kali r lalu kurangkan' kelompokmu di papan.",
      "Tunjukkan dengan jelas suku-suku mana yang saling menghapus.",
      "Bandingkan hasil hitung (Rp1.092.000) dengan tebakan awal bendahara (Rp50.000).",
      "Jelaskan kepada kelas mengapa pertumbuhan berlipat jauh melampaui dugaan.",
      "Catat tanggapan atau pertanyaan dari kelompok lain.",
    ],
    evaluasi: [
      "Periksa kembali: a = 3, r = 3, n = 6 → S6 = 3(729 − 1)/2 = 1092 (ribu rupiah).",
      "Cocokkan dengan penjumlahan manual: 3 + 9 + 27 + 81 + 243 + 729 = 1092. ✔ Sama.",
      "Tebakan awal Rp50.000 meleset sangat jauh — diskusikan mengapa.",
      "Bandingkan dengan deret aritmatika a = 3, b = 30 selama 6 hari: S6 = 3 × (6 + 150) = 468. Geometri (1092) jauh lebih besar.",
      "Uji kasus khusus: jika r = 1 dan a = 3 selama 6 hari, maka Sn = 6 × 3 = 18, bukan memakai rumus pembagian.",
    ],
    mathTrails: {
      intro:
        "MathTrails adalah jejak penyelidikan di empat titik Salatiga. Setiap pos menyajikan MASALAH dengan pola perkalian tetap (rasio) yang harus dipecahkan memakai konsep jumlah deret geometri — bukan sekadar kuis hitung cepat.",
      penutup: [
        "Bagaimana kamu memastikan masalah di pos tadi berpola KALI (rasio), bukan TAMBAH (beda)?",
        "Tunjukkan bagian mana dari jawabanmu yang memakai rⁿ dan bagian mana yang dibagi (r − 1).",
        "Apa yang akan terjadi pada jawabanmu jika kamu keliru memakai rumus deret aritmatika?",
      ],
    },
    refleksi: {
      intro:
        "Refleksi ini mengikuti proses pemecahan masalah yang baru saja kamu lalui, dari masalah donasi berantai sampai menurunkan rumus Sn deret geometri.",
      pertanyaan: [
        {
          q: "Bagaimana kelompokmu mengenali rasio dalam masalah donasi tersebut?",
          placeholder: "Kami membagi suku … dengan suku … dan hasilnya selalu …",
        },
        {
          q: "Bagaimana proses kelompokmu menemukan atau memahami rumus jumlah deret geometri?",
          placeholder: "Kami mengalikan Sn dengan r, lalu …",
        },
        {
          q: "Apa perbedaan strategi penyelesaian deret geometri dan deret aritmatika?",
          placeholder: "Pada deret aritmatika kami …, sedangkan pada deret geometri kami …",
        },
        {
          q: "Kesulitan apa yang kamu hadapi dan bagaimana cara mengatasinya?",
          placeholder: "Kesulitan saya adalah …, saya mengatasinya dengan …",
        },
        {
          q: "Bagian mana yang perlu kamu pelajari kembali?",
          placeholder: "Saya perlu mempelajari kembali bagian …",
        },
      ],
    },
  },
  galeri: galeriDeretGeometri,
  posts: [
    {
      id: "pancasila",
      name: "Lapangan Pancasila",
      emoji: "🏟️",
      desc: "Misi total penonton pertunjukan.",
      x: 18,
      y: 26,
      questions: [
        {
          id: "dg-p1-1",
          level: "penguatan",
          story:
            "Penonton panggung di Lapangan Pancasila: jam 1 ada 5 orang, jam 2 ada 10, jam 3 ada 20. (Data ilustrasi permainan.)",
          prompt: "Berapa TOTAL penonton selama 3 jam pertama?",
          choices: ["30", "35", "40", "45"],
          answer: "35",
          hints: ["Jumlahkan 5 + 10 + 20.", "Ini deret, bukan suku ke-3."],
          explain: "S3 = 35 orang.",
        },
        {
          id: "dg-p1-2",
          level: "mandiri",
          prompt: "Berapa total penonton selama 6 jam?",
          answer: "315",
          hints: ["a = 5, r = 2, n = 6.", "S6 = 5(2⁶ − 1)/1 = 5 × 63."],
          explain: "S6 = 315 orang.",
        },
        {
          id: "dg-p1-3",
          level: "tantangan",
          prompt: "Pada jam ke berapa total penonton mencapai 155 orang?",
          answer: "5",
          hints: ["Sn = 5(2ⁿ − 1).", "155/5 = 31 = 2ⁿ − 1 → 2ⁿ = 32."],
          explain: "2⁵ = 32 sehingga n = 5.",
        },
      ],
    },
    {
      id: "pasarraya",
      name: "Pasar Raya Salatiga",
      emoji: "🛒",
      desc: "Misi total pesanan berlipat.",
      x: 44,
      y: 62,
      questions: [
        {
          id: "dg-p2-1",
          level: "penguatan",
          story:
            "Pesanan keripik di Pasar Raya: hari 1 sebanyak 3 paket, lalu 9, lalu 27. (Data ilustrasi permainan.)",
          prompt: "Berapa total paket selama 3 hari?",
          answer: "39",
          hints: ["3 + 9 + 27."],
          explain: "S3 = 39 paket.",
        },
        {
          id: "dg-p2-2",
          level: "mandiri",
          prompt: "Berapa total paket selama 5 hari?",
          answer: "363",
          hints: ["a = 3, r = 3, n = 5.", "S5 = 3(243 − 1)/2."],
          explain: "S5 = 363 paket.",
        },
        {
          id: "dg-p2-3",
          level: "tantangan",
          story: "Pedagang lain punya stok 160 kg dan setiap hari sisa stok menjadi setengahnya.",
          prompt: "Berapa kg total yang terjual selama 3 hari pertama (80 + 40 + 20)?",
          answer: "140",
          hints: ["Penjualan membentuk deret 80 + 40 + 20.", "S3 = 80(1 − (1/2)³)/(1/2)."],
          explain: "S3 = 80 × (7/8) × 2 = 140 kg.",
        },
      ],
    },
    {
      id: "batik",
      name: "Galeri Batik",
      emoji: "🎨",
      desc: "Misi total kain pada pameran berlipat.",
      x: 70,
      y: 30,
      questions: [
        {
          id: "dg-p3-1",
          level: "penguatan",
          story:
            "Galeri memajang kain batik bertahap: tahap 1 ada 2 kain, tahap 2 ada 6, tahap 3 ada 18. (Data ilustrasi permainan.)",
          prompt: "Berapa total kain yang terpajang setelah 3 tahap?",
          choices: ["24", "26", "28", "30"],
          answer: "26",
          hints: ["2 + 6 + 18."],
          explain: "S3 = 26 kain.",
        },
        {
          id: "dg-p3-2",
          level: "mandiri",
          prompt: "Berapa total kain setelah 5 tahap?",
          answer: "242",
          hints: ["a = 2, r = 3, n = 5.", "S5 = 2(243 − 1)/2."],
          explain: "S5 = 242 kain.",
        },
        {
          id: "dg-p3-3",
          level: "tantangan",
          prompt:
            "Jika total setelah n tahap adalah 80 kain, berapakah n?",
          answer: "4",
          hints: ["Sn = 2(3ⁿ − 1)/2 = 3ⁿ − 1.", "3ⁿ = 81."],
          explain: "3⁴ = 81 sehingga n = 4.",
        },
      ],
    },
    {
      id: "kirab",
      name: "Kirab Budaya",
      emoji: "🥁",
      desc: "Misi total donasi dan peserta kirab.",
      x: 86,
      y: 68,
      questions: [
        {
          id: "dg-p4-1",
          level: "mandiri",
          story:
            "Donasi kirab (ribuan rupiah): 4, 8, 16, … selama 7 hari. (Data ilustrasi permainan.)",
          prompt: "Berapa total donasi dalam ribuan rupiah?",
          answer: "508",
          hints: ["a = 4, r = 2, n = 7.", "S7 = 4(2⁷ − 1) = 4 × 127."],
          explain: "S7 = 508 (ribu rupiah).",
        },
        {
          id: "dg-p4-2",
          level: "tantangan",
          prompt:
            "Deret geometri a = 6, r = 2. Berapa jumlah suku ke-4 sampai ke-6 (S6 − S3)?",
          answer: "336",
          hints: ["S6 = 6(64 − 1) = 378.", "S3 = 6(8 − 1) = 42."],
          explain: "378 − 42 = 336.",
        },
        {
          id: "dg-p4-3",
          level: "tantangan",
          prompt:
            "Seorang siswa menghitung total donasi dengan rumus Un. Apa saran terbaik untuknya?",
          choices: [
            "Gunakan Sn karena yang ditanya jumlah seluruh donasi",
            "Gunakan beda, bukan rasio",
            "Bagi hasilnya dengan n",
            "Cukup tambahkan suku pertama dan terakhir",
          ],
          answer: "Gunakan Sn karena yang ditanya jumlah seluruh donasi",
          hints: ["Perhatikan kata 'total'."],
          explain: "Un hanya memberi nilai satu suku; total memerlukan Sn.",
        },
      ],
    },
  ],
  lkpd: {
    tujuan: [
      "Menemukan rumus jumlah n suku pertama deret geometri.",
      "Membandingkan strategi menjumlah manual dan memakai rumus.",
    ],
    petunjuk: [
      "Catat seluruh hasil diskusi pada LKPD cetak kelompok.",
      "LKPD digital ini menyediakan ilustrasi, tahapan, dan petunjuk.",
      "Diskusikan dulu sebelum membuka petunjuk.",
    ],
    masalah:
      "Komunitas Kirab Budaya menggalang dana secara berantai. Hari ke-1 terkumpul Rp3.000, dan tiap hari jumlah yang masuk menjadi 3 kali lipat hari sebelumnya. Bendahara ingin tahu total dana selama 6 hari. (Data ilustrasi pembelajaran, dalam ribuan rupiah.)",
    ilustrasi: [
      "Hari : 1   2   3    4",
      "Dana : 3   9   27   81  (ribuan rupiah)",
      "Total 4 hari = 3 + 9 + 27 + 81",
    ],
    tahapan: [
      {
        title: "Mengamati",
        instruction: "Tentukan a dan r, lalu tuliskan dana hari ke-5 dan ke-6.",
        hint: "a = 3, r = 3, U5 = 3 × 3⁴ = 243.",
        placeholder: "a = …, r = …, U5 = …, U6 = …",
      },
      {
        title: "Menjumlah manual",
        instruction: "Jumlahkan keenam suku satu per satu. Catat berapa lama waktu yang kelompokmu butuhkan.",
        hint: "3 + 9 + 27 + 81 + 243 + 729.",
        placeholder: "Total = …",
      },
      {
        title: "Menemukan rumus",
        instruction:
          "Kalikan Sn dengan r, kurangkan dari Sn, lalu tuliskan rumus yang kelompokmu peroleh.",
        hint: "rSn − Sn = arⁿ − a → Sn = a(rⁿ − 1)/(r − 1).",
        placeholder: "Sn = …",
      },
      {
        title: "Menerapkan",
        instruction: "Hitung total 6 hari dengan rumus dan bandingkan dengan hasil manual.",
        hint: "S6 = 3(3⁶ − 1)/2 dengan 3⁶ = 729.",
        placeholder: "Hasil rumus = …",
      },
      {
        title: "Menyimpulkan",
        instruction: "Tuliskan kapan rumus lebih menguntungkan daripada menjumlah manual.",
        hint: "Pikirkan jika n = 20.",
        placeholder: "Kesimpulan kami: …",
      },
    ],
    penalaran: [
      "Mengapa hasil menjumlah manual harus sama dengan hasil rumus? Jelaskan alasannya.",
      "Apa yang terjadi pada Sn jika rasionya pecahan (misal 1/2)? Diskusikan.",
      "Buat satu soal deret geometri bertema Rawa Pening dan tukarkan dengan kelompok lain.",
    ],
    cek: [
      {
        id: "dg-lk1",
        level: "mandiri",
        prompt: "Dari masalah penggalangan dana, berapa total dana 6 hari (ribuan rupiah)?",
        answer: "1092",
        hints: ["S6 = 3(729 − 1)/2.", "3 × 728 = 2184."],
        explain: "S6 = 2184/2 = 1092 (ribu rupiah).",
      },
      {
        id: "dg-lk2",
        level: "tantangan",
        prompt: "Berapa total dana pada hari ke-5 dan ke-6 saja?",
        answer: "972",
        hints: ["U5 = 243, U6 = 729."],
        explain: "243 + 729 = 972 (ribu rupiah).",
      },
    ],
  },
  tugas: {
    penguatan: [
      {
        id: "dg-t-p1",
        level: "penguatan",
        prompt: "Hitung 2 + 6 + 18 + 54.",
        answer: "80",
        hints: ["Jumlahkan berurutan."],
        explain: "S4 = 80.",
      },
      {
        id: "dg-t-p2",
        level: "penguatan",
        prompt: "Manakah DERET geometri?",
        choices: ["3, 6, 12, 24", "3 + 6 + 12 + 24", "3 + 6 + 9 + 12", "r = 2"],
        answer: "3 + 6 + 12 + 24",
        hints: ["Deret memakai tanda tambah dan rasionya tetap."],
        explain: "3 + 6 + 12 + 24 adalah penjumlahan suku barisan geometri (r = 2).",
      },
      {
        id: "dg-t-p3",
        level: "penguatan",
        prompt: "Diketahui a = 1, r = 2, n = 6. Berapa S6?",
        answer: "63",
        hints: ["S6 = (2⁶ − 1)/1."],
        explain: "S6 = 63.",
      },
      {
        id: "dg-t-p4",
        level: "penguatan",
        prompt: "Hitung 5 + 10 + 20 + 40.",
        answer: "75",
        hints: ["Jumlahkan berurutan: 5 + 10 = 15."],
        explain: "S4 = 75.",
      },
      {
        id: "dg-t-p5",
        level: "penguatan",
        prompt: "Diketahui a = 4 dan r = 2. Gunakan Sn = a(rⁿ − 1)/(r − 1). Berapakah S5?",
        answer: "124",
        hints: ["S5 = 4(2⁵ − 1)/1.", "2⁵ = 32, jadi 4 × 31."],
        explain: "S5 = 4 × 31 = 124.",
      },
    ],
    mandiri: [
      {
        id: "dg-t-m1",
        level: "mandiri",
        story: "Penjualan kaos bertema Rawa Pening naik 2 kali lipat tiap pekan, pekan 1 terjual 7 kaos. (Data ilustrasi.)",
        prompt: "Berapa total kaos terjual selama 6 pekan?",
        answer: "441",
        hints: ["S6 = 7(2⁶ − 1)/1.", "2⁶ − 1 = 63."],
        explain: "S6 = 7 × 63 = 441 kaos.",
      },
      {
        id: "dg-t-m2",
        level: "mandiri",
        prompt: "Hitung S5 dari deret 4 + 12 + 36 + …",
        answer: "484",
        hints: ["a = 4, r = 3.", "S5 = 4(243 − 1)/2."],
        explain: "S5 = 4 × 121 = 484.",
      },
      {
        id: "dg-t-m3",
        level: "mandiri",
        prompt: "Deret 64 + 32 + 16 + 8 + 4. Berapa jumlahnya?",
        answer: "124",
        hints: ["r = 1/2.", "Jumlahkan langsung bila lebih mudah."],
        explain: "S5 = 124.",
      },
      {
        id: "dg-t-m4",
        level: "mandiri",
        story:
          "Pembagian brosur Kirab Budaya: hari 1 sebanyak 2 lembar, dan menjadi 3 kali lipat tiap hari. (Data ilustrasi.)",
        prompt: "Berapa TOTAL brosur yang dibagikan selama 5 hari?",
        answer: "242",
        hints: ["a = 2, r = 3, n = 5.", "S5 = 2(243 − 1)/2."],
        explain: "S5 = 2 × 242 / 2 = 242 lembar.",
      },
      {
        id: "dg-t-m5",
        level: "mandiri",
        prompt: "Suatu deret geometri memiliki a = 6 dan r = 1. Berapakah jumlah 7 suku pertamanya?",
        answer: "42",
        hints: [
          "Perhatikan: r = 1, sehingga rumus pembagian tidak dapat dipakai (penyebut nol).",
          "Jika r = 1 semua sukunya sama, jadi Sn = n × a.",
        ],
        explain: "Karena r = 1, maka S7 = 7 × 6 = 42.",
      },
    ],
    tantangan: [
      {
        id: "dg-t-c1",
        level: "tantangan",
        prompt: "Diketahui a = 2, r = 3, dan Sn = 242. Tentukan n.",
        answer: "5",
        hints: ["242 = 2(3ⁿ − 1)/2 = 3ⁿ − 1.", "3ⁿ = 243."],
        explain: "3⁵ = 243 sehingga n = 5.",
      },
      {
        id: "dg-t-c2",
        level: "tantangan",
        prompt:
          "Suatu deret geometri memiliki S3 = 21 dan a = 3. Jika r bilangan bulat positif, tentukan r.",
        answer: "2",
        hints: ["3 + 3r + 3r² = 21 → 1 + r + r² = 7.", "Coba r = 2."],
        explain: "r² + r − 6 = 0 → r = 2 (3 + 6 + 12 = 21).",
      },
      {
        id: "dg-t-c3",
        level: "tantangan",
        prompt:
          "Bandingkan: deret aritmatika a = 5, b = 5 (S6) dan deret geometri a = 5, r = 2 (S6). Berapa selisih keduanya (geometri − aritmatika)?",
        answer: "210",
        hints: ["Sn aritmatika = 6/2 (10 + 25) = 105.", "Sn geometri = 5 × 63 = 315."],
        explain: "315 − 105 = 210.",
      },
      {
        id: "dg-t-c4",
        level: "tantangan",
        prompt:
          "Seorang siswa menghitung total 4 suku pertama dari 2, 6, 18, … dengan rumus deret aritmatika dan memperoleh 8 + 6×3 = 26. Berapakah jawaban yang BENAR?",
        answer: "80",
        hints: [
          "Periksa dulu jenis deretnya: 6 : 2 = 3 dan 18 : 6 = 3, berarti GEOMETRI.",
          "S4 = 2(3⁴ − 1)/(3 − 1) = 2 × 80/2.",
        ],
        explain:
          "Deret ini geometri (r = 3), bukan aritmatika. S4 = 2 + 6 + 18 + 54 = 80.",
      },
      {
        id: "dg-t-c5",
        level: "tantangan",
        story:
          "Dana kebersihan Rawa Pening terkumpul berlipat: 4, 8, 16, … (ribuan rupiah). (Data ilustrasi.)",
        prompt:
          "Berapa hari diperlukan agar total dana mencapai 252 (ribu rupiah)?",
        answer: "6",
        hints: [
          "Sn = 4(2ⁿ − 1)/(2 − 1) = 4(2ⁿ − 1).",
          "252 : 4 = 63, sehingga 2ⁿ − 1 = 63 dan 2ⁿ = 64.",
        ],
        explain: "2⁶ = 64, sehingga n = 6 hari.",
      },
    ],
  },
  exitTicket: [
    {
      id: "dg-x1",
      level: "mandiri",
      prompt: "Pertanyaan 'berapa total dana terkumpul selama 5 hari' pada pola berlipat dijawab dengan …",
      choices: ["Un geometri", "Sn geometri", "Un aritmatika", "Sn aritmatika"],
      answer: "Sn geometri",
      hints: ["Kata kunci: total dan pola berlipat."],
      explain: "Total pada pola rasio tetap memakai Sn deret geometri.",
    },
    {
      id: "dg-x2",
      level: "mandiri",
      story: "Pembagian brosur kirab: hari 1 sebanyak 6 lembar dan menjadi 3 kali lipat tiap hari. (Data ilustrasi.)",
      prompt: "Berapa total brosur selama 4 hari?",
      answer: "240",
      hints: ["S4 = 6(3⁴ − 1)/2.", "3⁴ = 81."],
      explain: "S4 = 6 × 80 / 2 = 240 lembar.",
    },
    {
      id: "dg-x3",
      level: "tantangan",
      prompt:
        "Mengapa rumus Sn deret geometri memakai pembagian (r − 1)? Pilih penjelasan paling tepat.",
      choices: [
        "Karena rumus diperoleh dari pengurangan rSn − Sn = Sn(r − 1)",
        "Karena r selalu lebih besar dari 1",
        "Karena harus dibagi agar hasilnya kecil",
        "Karena n selalu genap",
      ],
      answer: "Karena rumus diperoleh dari pengurangan rSn − Sn = Sn(r − 1)",
      hints: ["Ingat langkah penurunan rumus di menu Materi."],
      explain:
        "rSn − Sn = a(rⁿ − 1) dan ruas kiri sama dengan Sn(r − 1), sehingga Sn = a(rⁿ − 1)/(r − 1).",
    },
  ],
};
