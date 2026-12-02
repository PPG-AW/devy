import type { GaleriItem } from "./types";

/**
 * Galeri Budaya Salatiga & sekitarnya.
 * Informasi budaya ditulis seadanya dan faktual. Angka yang dipakai untuk
 * latihan matematika ditandai sebagai "data ilustrasi pembelajaran" agar
 * tidak disalahpahami sebagai data nyata.
 */

const W = {
  sky: "from-sky-500/40 to-blue-700/25 border-sky-300/50",
  violet: "from-violet-500/40 to-purple-700/25 border-violet-300/50",
  emerald: "from-emerald-500/40 to-teal-700/25 border-emerald-300/50",
  amber: "from-amber-400/40 to-orange-600/25 border-amber-300/50",
  rose: "from-rose-500/40 to-pink-700/25 border-rose-300/50",
};

/* ========== A. POLA BILANGAN ========== */
export const galeriPolaBilangan: GaleriItem[] = [
  {
    id: "enting",
    nama: "Enting-enting Gepuk",
    emoji: "🥜",
    warna: W.amber,
    visual: [
      "        🔺            baris 1 → 1",
      "      🔺 🔺          baris 2 → 2",
      "    🔺 🔺 🔺        baris 3 → 3",
      "  🔺 🔺 🔺 🔺      baris 4 → 4",
      "",
      "Total : 1, 3, 6, 10, …",
    ],
    visualKet: "Susunan bungkus berbentuk segitiga di atas nampan penjual.",
    info:
      "Enting-enting gepuk adalah jajanan khas Salatiga yang dibuat dari kacang tanah sangrai yang ditumbuk bersama gula. Kata 'gepuk' dalam bahasa Jawa berarti dipukul atau ditumbuk, merujuk pada cara pembuatannya. Jajanan ini dibungkus kertas kecil berbentuk limas segitiga dan menjadi oleh-oleh yang mudah dijumpai di Salatiga.",
    ciri: [
      "Bahan utama kacang tanah sangrai dan gula.",
      "Dibungkus kertas berbentuk limas segitiga.",
      "Rasanya manis dan gurih, bertekstur renyah.",
    ],
    kaitan:
      "Bungkusnya yang berbentuk segitiga sering ditata bertumpuk membentuk segitiga pula. Banyak bungkus pada tiap baris membentuk pola bilangan asli (1, 2, 3, 4, …), sedangkan TOTAL bungkus membentuk pola bilangan segitiga (1, 3, 6, 10, …) dengan rumus Un = n(n + 1)/2.",
    eksplorasi: [
      {
        tanya:
          "Jika penjual menata sampai baris ke-6, berapa total bungkus yang dipajang?",
        petunjuk: "Gunakan n(n + 1)/2 dengan n = 6, yaitu 6 × 7 ÷ 2 = 21 bungkus.",
      },
      {
        tanya:
          "Mengapa selisih antar total (2, 3, 4, 5) selalu bertambah satu, bukan tetap?",
        petunjuk:
          "Karena setiap baris baru menambah bungkus sebanyak nomor barisnya, jadi tambahannya ikut membesar.",
      },
    ],
    latihan: [
      {
        id: "gb-pb-enting-1",
        level: "penguatan",
        story:
          "Penjual menata enting-enting gepuk membentuk segitiga: baris 1 ada 1 bungkus, baris 2 ada 2, baris 3 ada 3. (Data ilustrasi pembelajaran.)",
        prompt: "Berapa bungkus pada baris ke-8?",
        answer: "8",
        hints: ["Banyak bungkus tiap baris sama dengan nomor barisnya."],
        explain: "Baris ke-8 berisi 8 bungkus, mengikuti pola bilangan asli 1, 2, 3, …",
      },
      {
        id: "gb-pb-enting-2",
        level: "mandiri",
        prompt: "Berapa TOTAL bungkus bila disusun sampai baris ke-9?",
        answer: "45",
        hints: ["Pola bilangan segitiga: Un = n(n + 1)/2.", "9 × 10 = 90, lalu bagi 2."],
        explain: "U9 = 90 ÷ 2 = 45 bungkus.",
      },
      {
        id: "gb-pb-enting-3",
        level: "tantangan",
        prompt:
          "Deretan total bungkus adalah 1, 3, 6, 10, … Berapakah suku berikutnya setelah 10?",
        answer: "15",
        hints: ["Selisihnya bertambah satu: 2, 3, 4, lalu 5.", "10 + 5 = ?"],
        explain: "Suku berikutnya 15, karena pertambahannya bertambah satu demi satu.",
      },
    ],
  },
  {
    id: "batik-plumpungan",
    nama: "Batik Plumpungan",
    emoji: "🎨",
    warna: W.violet,
    visual: [
      "◆ ◇ ◆ ◇ ◆ ◇ ◆ ◇",
      "◇ ◆ ◇ ◆ ◇ ◆ ◇ ◆",
      "◆ ◇ ◆ ◇ ◆ ◇ ◆ ◇",
      "",
      "Motif berulang selang-seling",
    ],
    visualKet: "Pengulangan motif pada kain membentuk pola yang teratur.",
    info:
      "Batik Plumpungan adalah batik khas Kota Salatiga. Motifnya terinspirasi dari Prasasti Plumpungan, sebuah batu bertulis yang terletak di Dusun Plumpungan, Kelurahan Kauman Kidul. Prasasti tersebut menjadi penanda sejarah lahirnya Salatiga dan isinya menetapkan daerah Hampra sebagai wilayah perdikan atau bebas pajak.",
    ciri: [
      "Motif utama menyerupai bentuk batu prasasti.",
      "Dikembangkan sebagai identitas budaya Kota Salatiga.",
      "Motifnya disusun berulang secara teratur di seluruh kain.",
    ],
    kaitan:
      "Pengulangan motif pada kain memperlihatkan pola yang dapat dihitung. Jika motif disusun membentuk persegi, banyaknya motif mengikuti pola bilangan persegi (1, 4, 9, 16, …) dengan Un = n². Jika disusun selang-seling, posisinya mengikuti pola bilangan ganjil dan genap.",
    eksplorasi: [
      {
        tanya:
          "Sebuah blok motif berbentuk persegi berukuran 7 × 7. Berapa banyak motifnya?",
        petunjuk: "Pola bilangan persegi: Un = n², jadi 7² = 49 motif.",
      },
      {
        tanya:
          "Pada baris selang-seling, motif ◆ menempati urutan ke-1, 3, 5, 7. Pola bilangan apa itu?",
        petunjuk: "Itu pola bilangan ganjil dengan rumus Un = 2n − 1.",
      },
    ],
    latihan: [
      {
        id: "gb-pb-batik-1",
        level: "penguatan",
        story: "Motif Batik Plumpungan disusun membentuk persegi. (Data ilustrasi pembelajaran.)",
        prompt: "Berapa banyak motif pada blok persegi berukuran 6 × 6?",
        answer: "36",
        hints: ["Pola bilangan persegi: Un = n².", "Hitung 6 × 6."],
        explain: "U6 = 36 motif.",
      },
      {
        id: "gb-pb-batik-2",
        level: "mandiri",
        prompt:
          "Pada baris selang-seling, motif ◆ menempati urutan 1, 3, 5, 7, … Urutan ke berapa motif ◆ yang ke-9?",
        answer: "17",
        hints: ["Pola bilangan ganjil: Un = 2n − 1.", "2 × 9 − 1 = ?"],
        explain: "U9 = 18 − 1 = 17.",
      },
      {
        id: "gb-pb-batik-3",
        level: "tantangan",
        prompt: "Sebuah blok motif berisi 121 motif dan berbentuk persegi. Berapa motif pada satu sisinya?",
        answer: "11",
        hints: ["n² = 121.", "Cari bilangan yang dikuadratkan menghasilkan 121."],
        explain: "11 × 11 = 121, jadi satu sisinya berisi 11 motif.",
      },
    ],
  },
  {
    id: "anyaman",
    nama: "Anyaman Eceng Gondok Rawa Pening",
    emoji: "🧺",
    warna: W.emerald,
    visual: [
      "│─│─│─│─│─│─│",
      "─│─│─│─│─│─│─",
      "│─│─│─│─│─│─│",
      "",
      "Pola anyam atas–bawah berulang",
    ],
    visualKet: "Helai yang dianyam bergantian membentuk pengulangan teratur.",
    info:
      "Rawa Pening adalah danau alami di Kabupaten Semarang yang berbatasan dengan wilayah Salatiga. Eceng gondok yang tumbuh melimpah di danau ini semula dianggap gulma karena menutupi permukaan air. Warga sekitar kemudian mengolah batang eceng gondok yang telah dikeringkan menjadi kerajinan anyaman seperti tas, tikar, dan alas duduk.",
    ciri: [
      "Bahan dari batang eceng gondok yang dikeringkan.",
      "Dianyam dengan pola atas–bawah secara bergantian.",
      "Menjadi usaha kerajinan warga di sekitar Rawa Pening.",
    ],
    kaitan:
      "Teknik anyam memakai pengulangan tetap: helai ke-1 di atas, ke-2 di bawah, ke-3 di atas, dan seterusnya. Posisi helai yang berada di atas membentuk pola bilangan ganjil (1, 3, 5, 7, …), sedangkan yang di bawah membentuk pola bilangan genap (2, 4, 6, 8, …).",
    eksplorasi: [
      {
        tanya: "Helai ke-20 berada di posisi atas atau bawah?",
        petunjuk:
          "20 adalah bilangan genap, jadi helai ke-20 berada di posisi bawah.",
      },
      {
        tanya: "Helai di posisi atas yang ke-12 adalah helai nomor berapa?",
        petunjuk: "Pola ganjil Un = 2n − 1, jadi 2(12) − 1 = helai ke-23.",
      },
    ],
    latihan: [
      {
        id: "gb-pb-anyam-1",
        level: "penguatan",
        prompt:
          "Pada anyaman, helai posisi atas menempati urutan 1, 3, 5, 7, … Helai ke-6 pada posisi atas adalah helai nomor berapa?",
        answer: "11",
        hints: ["Pola ganjil Un = 2n − 1.", "2 × 6 − 1 = ?"],
        explain: "U6 = 12 − 1 = 11.",
      },
      {
        id: "gb-pb-anyam-2",
        level: "mandiri",
        prompt: "Helai ke-30 berada di posisi atas atau bawah? Jawab: atas atau bawah.",
        answer: "bawah",
        hints: ["Posisi bawah selalu ditempati helai bernomor genap."],
        explain: "30 bilangan genap, jadi helai ke-30 berada di posisi bawah.",
      },
      {
        id: "gb-pb-anyam-3",
        level: "tantangan",
        prompt:
          "Jika satu alas duduk memakai 25 helai, ada berapa helai yang berada di posisi atas?",
        answer: "13",
        hints: ["Posisi atas = bilangan ganjil: 1, 3, 5, …, 25.", "Banyaknya = (25 + 1) ÷ 2."],
        explain: "Ada 13 helai di posisi atas (1, 3, 5, …, 25).",
      },
    ],
  },
  {
    id: "tugu-jam",
    nama: "Tugu Jam Tamansari",
    emoji: "🕰️",
    warna: W.sky,
    visual: [
      "        🦅          puncak",
      "       ▭▭▭         rangka",
      "    ┌───────┐",
      "    │ 🕐 🕐 │      kotak jam persegi",
      "    └───────┘",
      "       ║║║",
    ],
    visualKet: "Bagian jam berbentuk kubus dengan wajah jam persegi di tiap sisi.",
    info:
      "Tugu Jam Tamansari, yang juga dikenal sebagai Bundaran Tamansari, merupakan titik sentral Kota Salatiga sejak masa pemerintahan gemeente pada era kolonial. Monumen ini berdiri di pertemuan jalan utama dan hingga kini menjadi pusat keramaian sekaligus ikon kota.",
    ciri: [
      "Berdiri di bundaran pertemuan beberapa jalan utama.",
      "Bagian jam berbentuk kubus dengan wajah jam persegi.",
      "Dipuncaki patung burung garuda dengan sayap terbentang.",
    ],
    kaitan:
      "Wajah jam berbentuk persegi mengingatkan pada pola bilangan persegi (n²). Angka pada jam juga membentuk pola: jika kita melihat angka 12, 3, 6, 9 yang menandai setiap seperempat putaran, kita menemukan pola kelipatan 3.",
    eksplorasi: [
      {
        tanya:
          "Jarum panjang bergerak 5 menit setiap melewati satu angka. Setelah melewati 7 angka, berapa menit telah berlalu?",
        petunjuk: "Pola kelipatan 5: 5 × 7 = 35 menit.",
      },
      {
        tanya:
          "Jika kotak jam dilapisi ubin kecil berukuran 8 × 8, berapa banyak ubin pada satu sisinya?",
        petunjuk: "Pola bilangan persegi: 8² = 64 ubin.",
      },
    ],
    latihan: [
      {
        id: "gb-pb-tugu-1",
        level: "penguatan",
        prompt:
          "Jarum panjang bergerak 5 menit setiap melewati satu angka. Setelah melewati 9 angka, berapa menit berlalu?",
        answer: "45",
        hints: ["Pola kelipatan 5.", "5 × 9 = ?"],
        explain: "5 × 9 = 45 menit.",
      },
      {
        id: "gb-pb-tugu-2",
        level: "mandiri",
        prompt: "Kotak jam dilapisi ubin persegi 9 × 9 pada satu sisi. Berapa banyak ubinnya?",
        answer: "81",
        hints: ["Pola bilangan persegi: 9²."],
        explain: "9² = 81 ubin.",
      },
      {
        id: "gb-pb-tugu-3",
        level: "tantangan",
        prompt:
          "Angka penanda seperempat putaran adalah 3, 6, 9, 12. Jika pola kelipatan 3 diteruskan, berapa suku ke-7?",
        answer: "21",
        hints: ["Pola kelipatan 3: Un = 3n.", "3 × 7 = ?"],
        explain: "U7 = 21.",
      },
    ],
  },
];

/* ========== B. BARISAN ARITMATIKA & GEOMETRI ========== */
export const galeriBarisan: GaleriItem[] = [
  {
    id: "anyaman-bertingkat",
    nama: "Alas Duduk Anyaman Eceng Gondok",
    emoji: "🧺",
    warna: W.sky,
    visual: [
      "Baris 1 : ▬▬▬▬▬            5 helai",
      "Baris 2 : ▬▬▬▬▬▬▬▬         8 helai   (+3)",
      "Baris 3 : ▬▬▬▬▬▬▬▬▬▬▬      11 helai  (+3)",
      "Baris 4 : ▬▬▬▬▬▬▬▬▬▬▬▬▬▬   14 helai  (+3)",
    ],
    visualKet: "Setiap baris bertambah dengan jumlah helai yang SELALU SAMA.",
    info:
      "Perajin di sekitar Rawa Pening membuat alas duduk dari eceng gondok kering. Anyaman dibuat melebar secara bertahap sehingga setiap baris memerlukan lebih banyak helai daripada baris sebelumnya. (Angka pada contoh ini adalah data ilustrasi pembelajaran.)",
    ciri: [
      "Bentuk melebar teratur dari baris ke baris.",
      "Penambahan helai dibuat konsisten agar anyaman rapi.",
      "Perajin dapat memperkirakan kebutuhan bahan sejak awal.",
    ],
    kaitan:
      "Pertambahan helai yang selalu tetap (3 helai) adalah ciri BARISAN ARITMATIKA. Suku pertama a = 5 dan beda b = 3, sehingga banyak helai pada baris ke-n adalah Un = 5 + (n − 1) × 3.",
    eksplorasi: [
      {
        tanya: "Berapa helai yang diperlukan pada baris ke-12?",
        petunjuk: "U12 = 5 + 11 × 3 = 5 + 33 = 38 helai.",
      },
      {
        tanya:
          "Perajin menemukan satu baris memakai 50 helai. Bagaimana cara mengetahui itu baris ke berapa?",
        petunjuk:
          "Selesaikan 50 = 5 + (n − 1)3 → 45 = 3(n − 1) → n − 1 = 15, jadi baris ke-16.",
      },
    ],
    latihan: [
      {
        id: "gb-br-anyam-1",
        level: "penguatan",
        prompt: "Anyaman memakai 5, 8, 11, 14, … helai. Berapa beda (b) barisan ini?",
        answer: "3",
        hints: ["Kurangkan 8 − 5."],
        explain: "b = 3 helai setiap baris.",
      },
      {
        id: "gb-br-anyam-2",
        level: "mandiri",
        prompt: "Berapa helai yang diperlukan pada baris ke-15?",
        answer: "47",
        hints: ["Un = a + (n − 1)b dengan a = 5, b = 3.", "5 + 14 × 3 = ?"],
        explain: "U15 = 5 + 42 = 47 helai.",
      },
      {
        id: "gb-br-anyam-3",
        level: "tantangan",
        prompt: "Suatu baris memakai 59 helai. Itu baris ke berapa?",
        answer: "19",
        hints: ["59 = 5 + (n − 1)3 → 54 = 3(n − 1)."],
        explain: "n − 1 = 18, sehingga baris ke-19.",
      },
    ],
  },
  {
    id: "getuk-nampan",
    nama: "Getuk Kethek di Nampan Bertingkat",
    emoji: "🟫",
    warna: W.amber,
    visual: [
      "Tingkat 1 : 🟫🟫🟫🟫🟫🟫        6 potong",
      "Tingkat 2 : 🟫🟫🟫🟫🟫🟫🟫🟫🟫    10 potong  (+4)",
      "Tingkat 3 : (14 potong)          (+4)",
      "Tingkat 4 : (18 potong)          (+4)",
    ],
    visualKet: "Pertambahan antar tingkat selalu 4 potong.",
    info:
      "Getuk kethek adalah getuk singkong khas Salatiga. Nama 'kethek' yang berarti monyet dalam bahasa Jawa dikaitkan dengan kisah penjual terdahulu yang memelihara monyet di tempat usahanya. Getuk ini biasa dijual dalam potongan kecil dan ditata di nampan. (Angka susunan merupakan data ilustrasi pembelajaran.)",
    ciri: [
      "Terbuat dari singkong yang ditumbuk halus.",
      "Dipotong kecil-kecil dan ditata rapi di nampan.",
      "Menjadi jajanan tradisional yang masih bertahan di Salatiga.",
    ],
    kaitan:
      "Susunan bertingkat dengan pertambahan tetap 4 potong adalah BARISAN ARITMATIKA dengan a = 6 dan b = 4. Rumusnya Un = 6 + (n − 1) × 4.",
    eksplorasi: [
      {
        tanya: "Berapa potong getuk pada tingkat ke-9?",
        petunjuk: "U9 = 6 + 8 × 4 = 6 + 32 = 38 potong.",
      },
      {
        tanya:
          "Apa yang membedakan susunan ini dengan susunan yang jumlahnya dikali dua setiap tingkat?",
        petunjuk:
          "Yang ini DITAMBAH tetap (aritmatika), sedangkan yang dikali dua DIKALIKAN tetap (geometri).",
      },
    ],
    latihan: [
      {
        id: "gb-br-getuk-1",
        level: "penguatan",
        prompt: "Susunan getuk 6, 10, 14, 18, … Berapa bedanya?",
        answer: "4",
        hints: ["10 − 6 = ?"],
        explain: "b = 4 potong tiap tingkat.",
      },
      {
        id: "gb-br-getuk-2",
        level: "mandiri",
        prompt: "Berapa potong getuk pada tingkat ke-12?",
        answer: "50",
        hints: ["a = 6, b = 4.", "U12 = 6 + 11 × 4."],
        explain: "U12 = 6 + 44 = 50 potong.",
      },
      {
        id: "gb-br-getuk-3",
        level: "tantangan",
        prompt:
          "Rumus suku ke-n susunan ini berbentuk Un = 4n + c. Berapakah nilai c?",
        answer: "2",
        hints: ["Un = 6 + (n − 1)4 = 6 + 4n − 4."],
        explain: "Un = 4n + 2, sehingga c = 2.",
      },
    ],
  },
  {
    id: "lipat-batik",
    nama: "Melipat Kain Batik Plumpungan",
    emoji: "🧵",
    warna: W.violet,
    visual: [
      "Lipatan 1 : ▤▤                2 bagian",
      "Lipatan 2 : ▤▤▤▤              4 bagian  (×2)",
      "Lipatan 3 : ▤▤▤▤▤▤▤▤          8 bagian  (×2)",
      "Lipatan 4 : ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤  16 bagian (×2)",
    ],
    visualKet: "Setiap lipatan MENGGANDAKAN banyak bagian kain.",
    info:
      "Dalam proses produksi dan pengemasan kain batik, kain sering dilipat berulang kali agar rapi dan mudah disimpan. Setiap kali kain dilipat menjadi dua, banyak lapisan atau bagian kain bertambah menjadi dua kali lipat.",
    ciri: [
      "Setiap lipatan membagi kain menjadi dua bagian sama besar.",
      "Banyak bagian tumbuh sangat cepat setelah beberapa lipatan.",
      "Jumlah lipatan terbatas karena ketebalan kain bertambah.",
    ],
    kaitan:
      "Karena banyak bagian selalu DIKALIKAN 2, susunan ini adalah BARISAN GEOMETRI dengan a = 2 dan rasio r = 2. Rumusnya Un = 2 × 2^(n−1).",
    eksplorasi: [
      {
        tanya: "Berapa bagian kain setelah lipatan ke-7?",
        petunjuk: "U7 = 2 × 2⁶ = 2 × 64 = 128 bagian.",
      },
      {
        tanya:
          "Mengapa selisih antar suku (2, 4, 8) tidak tetap, padahal polanya teratur?",
        petunjuk:
          "Karena keteraturannya bukan pada selisih, melainkan pada hasil bagi yang selalu 2.",
      },
    ],
    latihan: [
      {
        id: "gb-br-lipat-1",
        level: "penguatan",
        prompt: "Lipatan kain menghasilkan 2, 4, 8, 16, … bagian. Berapa rasionya?",
        answer: "2",
        hints: ["Bagi 4 dengan 2."],
        explain: "r = 2, setiap lipatan menggandakan bagian kain.",
      },
      {
        id: "gb-br-lipat-2",
        level: "mandiri",
        prompt: "Berapa bagian kain setelah lipatan ke-9?",
        answer: "512",
        hints: ["Un = 2 × 2^(n−1).", "U9 = 2 × 2⁸ dan 2⁸ = 256."],
        explain: "U9 = 2 × 256 = 512 bagian.",
      },
      {
        id: "gb-br-lipat-3",
        level: "tantangan",
        prompt: "Pada lipatan ke berapa kain terbagi menjadi 128 bagian?",
        answer: "7",
        hints: ["2 × 2^(n−1) = 128 → 2^(n−1) = 64.", "64 = 2⁶."],
        explain: "n − 1 = 6, jadi lipatan ke-7.",
      },
    ],
  },
  {
    id: "kabar-kirab",
    nama: "Kabar Kirab Budaya Menyebar",
    emoji: "📣",
    warna: W.rose,
    visual: [
      "Jam 1 :  👤                        3 orang",
      "Jam 2 :  👤👤👤                    9 orang  (×3)",
      "Jam 3 :  👤👤👤👤👤👤👤👤👤        27 orang (×3)",
      "Jam 4 :  …                         81 orang (×3)",
    ],
    visualKet: "Setiap orang memberi tahu 2 orang lain, jadi jumlahnya 3 kali lipat.",
    info:
      "Salatiga rutin menggelar kirab budaya yang menampilkan arak-arakan, gunungan hasil bumi, serta kesenian tradisional. Informasi tentang jadwal kirab biasanya menyebar cepat dari mulut ke mulut dan melalui pesan berantai di antara warga. (Angka penyebaran di sini adalah SIMULASI untuk pembelajaran, bukan data penyebaran yang sebenarnya.)",
    ciri: [
      "Kirab menampilkan arak-arakan dan kesenian tradisional.",
      "Informasi menyebar cepat melalui pesan berantai antarwarga.",
      "Melibatkan banyak kelompok masyarakat.",
    ],
    kaitan:
      "Jika setiap orang menyampaikan kabar kepada 2 orang baru, jumlah orang yang tahu menjadi 3 kali lipat setiap tahap. Ini BARISAN GEOMETRI dengan a = 3 dan r = 3, sehingga Un = 3 × 3^(n−1) atau 3ⁿ.",
    eksplorasi: [
      {
        tanya: "Berapa orang yang mengetahui kabar pada jam ke-5?",
        petunjuk: "U5 = 3 × 3⁴ = 3 × 81 = 243 orang.",
      },
      {
        tanya:
          "Mengapa pola seperti ini tidak bisa berlangsung terus-menerus di dunia nyata?",
        petunjuk:
          "Karena jumlah penduduk terbatas, sehingga pertumbuhannya pasti berhenti pada suatu titik.",
      },
    ],
    latihan: [
      {
        id: "gb-br-kabar-1",
        level: "penguatan",
        prompt: "Kabar menyebar 3, 9, 27, … orang. Berapa rasionya?",
        answer: "3",
        hints: ["Bagi 9 dengan 3."],
        explain: "r = 3, jumlahnya menjadi tiga kali lipat tiap jam.",
      },
      {
        id: "gb-br-kabar-2",
        level: "mandiri",
        prompt: "Berapa orang yang mengetahui kabar pada jam ke-6?",
        answer: "729",
        hints: ["Un = 3 × 3^(n−1) = 3ⁿ.", "3⁶ = ?"],
        explain: "U6 = 3⁶ = 729 orang.",
      },
      {
        id: "gb-br-kabar-3",
        level: "tantangan",
        prompt: "Pada jam ke berapa jumlah orang mencapai 2.187?",
        answer: "7",
        hints: ["3ⁿ = 2187.", "3⁶ = 729, lalu kalikan 3 lagi."],
        explain: "3⁷ = 2.187, jadi pada jam ke-7.",
      },
    ],
  },
];

/* ========== C. DERET ARITMATIKA ========== */
export const galeriDeretAritmatika: GaleriItem[] = [
  {
    id: "tumpukan-getuk",
    nama: "Etalase Getuk Berbentuk Trapesium",
    emoji: "🟫",
    warna: W.amber,
    visual: [
      "Baris 1 : 🟫🟫🟫🟫                    4",
      "Baris 2 : 🟫🟫🟫🟫🟫🟫🟫                7",
      "Baris 3 : 🟫🟫🟫🟫🟫🟫🟫🟫🟫🟫          10",
      "Baris 4 : 🟫🟫🟫🟫🟫🟫🟫🟫🟫🟫🟫🟫🟫     13",
      "",
      "TOTAL = 4 + 7 + 10 + 13 = 34",
    ],
    visualKet: "Yang dihitung bukan satu baris, melainkan JUMLAH SELURUH baris.",
    info:
      "Pedagang getuk kethek di Salatiga biasa menata dagangannya di etalase kaca agar menarik perhatian pembeli. Susunan bertingkat membuat semua baris terlihat sekaligus. (Angka susunan merupakan data ilustrasi pembelajaran.)",
    ciri: [
      "Ditata bertingkat agar seluruh baris tampak dari depan.",
      "Baris bawah dibuat lebih panjang daripada baris atas.",
      "Pedagang perlu mengetahui total dagangan untuk pembukuan.",
    ],
    kaitan:
      "Menjumlahkan seluruh baris adalah DERET ARITMATIKA. Dengan a = 4, b = 3, jumlah n baris pertama dihitung memakai Sn = n/2 × (2a + (n − 1)b) atau Sn = n/2 × (a + Un).",
    eksplorasi: [
      {
        tanya: "Berapa TOTAL potong getuk jika ditata sampai 6 baris?",
        petunjuk: "U6 = 4 + 5(3) = 19, lalu S6 = 6/2 × (4 + 19) = 3 × 23 = 69 potong.",
      },
      {
        tanya:
          "Apa bedanya pertanyaan 'berapa potong pada baris ke-6' dengan 'berapa totalnya'?",
        petunjuk:
          "Yang pertama memakai Un (hasilnya 19), yang kedua memakai Sn (hasilnya 69).",
      },
    ],
    latihan: [
      {
        id: "gb-da-getuk-1",
        level: "penguatan",
        prompt: "Etalase berisi 4 + 7 + 10 + 13 potong getuk. Berapa totalnya?",
        answer: "34",
        hints: ["Jumlahkan berurutan: 4+7=11, 11+10=21."],
        explain: "Totalnya 34 potong.",
      },
      {
        id: "gb-da-getuk-2",
        level: "mandiri",
        prompt: "Berapa TOTAL potong getuk bila ditata sampai 7 baris? (a = 4, b = 3)",
        answer: "91",
        hints: ["U7 = 4 + 6 × 3 = 22.", "S7 = 7/2 × (4 + 22) = 3,5 × 26."],
        explain: "S7 = 91 potong.",
      },
      {
        id: "gb-da-getuk-3",
        level: "tantangan",
        prompt: "Berapa potong getuk PADA baris ke-7 saja (bukan totalnya)?",
        answer: "22",
        hints: ["Gunakan Un, bukan Sn.", "U7 = 4 + 6 × 3."],
        explain: "U7 = 22 potong — berbeda jauh dari totalnya yang 91.",
      },
    ],
  },
  {
    id: "kursi-kirab",
    nama: "Kursi Tamu Kirab Budaya",
    emoji: "🪑",
    warna: W.rose,
    visual: [
      "Baris 1 : 12 kursi",
      "Baris 2 : 16 kursi   (+4)",
      "Baris 3 : 20 kursi   (+4)",
      "Baris 4 : 24 kursi   (+4)",
      "",
      "Panitia perlu TOTAL kursi yang disewa",
    ],
    visualKet: "Semakin ke belakang, barisan kursi dibuat semakin panjang.",
    info:
      "Pada penyelenggaraan kirab budaya, panitia menyiapkan kursi tamu di sepanjang jalur arak-arakan. Barisan kursi di belakang dibuat lebih panjang agar penonton tetap dapat melihat dengan jelas. (Angka kursi merupakan data ilustrasi pembelajaran.)",
    ciri: [
      "Disusun membentuk trapesium menghadap jalur kirab.",
      "Jumlah kursi tiap baris bertambah tetap.",
      "Panitia menghitung total untuk keperluan penyewaan.",
    ],
    kaitan:
      "Total kursi adalah jumlah deret aritmatika dengan a = 12 dan b = 4. Trik cepatnya: pasangkan baris pertama dengan baris terakhir, karena setiap pasangan bernilai sama.",
    eksplorasi: [
      {
        tanya: "Berapa total kursi jika dibuat 10 baris?",
        petunjuk: "U10 = 12 + 9(4) = 48, maka S10 = 10/2 × (12 + 48) = 5 × 60 = 300 kursi.",
      },
      {
        tanya:
          "Mengapa menjumlahkan pasangan depan–belakang mempercepat perhitungan?",
        petunjuk:
          "Karena setiap pasangan bernilai sama, sehingga cukup dikalikan banyak pasangan (n ÷ 2).",
      },
    ],
    latihan: [
      {
        id: "gb-da-kursi-1",
        level: "penguatan",
        prompt: "Kursi tiap baris: 12, 16, 20, 24. Berapa total kursi 4 baris itu?",
        answer: "72",
        hints: ["Jumlahkan 12 + 16 + 20 + 24."],
        explain: "Totalnya 72 kursi.",
      },
      {
        id: "gb-da-kursi-2",
        level: "mandiri",
        prompt: "Berapa total kursi bila dibuat 12 baris? (a = 12, b = 4)",
        answer: "408",
        hints: ["S12 = 12/2 × (2×12 + 11×4) = 6 × (24 + 44)."],
        explain: "S12 = 6 × 68 = 408 kursi.",
      },
      {
        id: "gb-da-kursi-3",
        level: "tantangan",
        prompt:
          "Panitia hanya punya 300 kursi. Berapa baris penuh maksimal yang dapat dibuat?",
        answer: "10",
        hints: ["S10 = 5 × (24 + 36) = 300 — tepat habis.", "S11 = 5,5 × 64 = 352 > 300."],
        explain: "Maksimal 10 baris, karena 11 baris memerlukan 352 kursi.",
      },
    ],
  },
  {
    id: "tabungan-pasar",
    nama: "Tabungan Harian Pedagang Pasar Raya",
    emoji: "🛒",
    warna: W.emerald,
    visual: [
      "Hari 1 : Rp 5.000",
      "Hari 2 : Rp 7.000   (+2.000)",
      "Hari 3 : Rp 9.000   (+2.000)",
      "Hari 4 : Rp 11.000  (+2.000)",
      "",
      "Berapa TOTAL setelah sebulan?",
    ],
    visualKet: "Setoran bertambah tetap, yang ditanyakan adalah akumulasinya.",
    info:
      "Pasar Raya Salatiga merupakan pusat perdagangan di tengah kota tempat warga membeli kebutuhan sehari-hari. Banyak pedagang menyisihkan sebagian hasil penjualan setiap hari sebagai tabungan. (Nominal pada contoh ini adalah data ilustrasi pembelajaran.)",
    ciri: [
      "Pasar menjadi pusat kegiatan ekonomi warga Salatiga.",
      "Pedagang terbiasa menabung dari hasil harian.",
      "Pencatatan sederhana membantu memantau perkembangan usaha.",
    ],
    kaitan:
      "Menghitung total tabungan selama beberapa hari adalah penerapan deret aritmatika. Dengan a = 5.000 dan b = 2.000, total n hari pertama = Sn = n/2 × (2a + (n − 1)b).",
    eksplorasi: [
      {
        tanya: "Berapa total tabungan selama 10 hari?",
        petunjuk:
          "S10 = 10/2 × (2×5.000 + 9×2.000) = 5 × (10.000 + 18.000) = Rp140.000.",
      },
      {
        tanya: "Berapa setoran pada hari ke-10 saja?",
        petunjuk: "U10 = 5.000 + 9(2.000) = Rp23.000 — jauh berbeda dari totalnya.",
      },
    ],
    latihan: [
      {
        id: "gb-da-tabung-1",
        level: "penguatan",
        prompt:
          "Tabungan harian pedagang (dalam ribuan rupiah): 5, 7, 9, 11. Berapa totalnya?",
        answer: "32",
        hints: ["Jumlahkan 5 + 7 + 9 + 11."],
        explain: "Totalnya 32 (ribu rupiah) atau Rp32.000.",
      },
      {
        id: "gb-da-tabung-2",
        level: "mandiri",
        prompt:
          "Berapa total tabungan selama 12 hari dalam ribuan rupiah? (a = 5, b = 2)",
        answer: "192",
        hints: ["S12 = 12/2 × (2×5 + 11×2) = 6 × (10 + 22)."],
        explain: "S12 = 6 × 32 = 192 (ribu rupiah) atau Rp192.000.",
      },
      {
        id: "gb-da-tabung-3",
        level: "tantangan",
        prompt:
          "Berapa setoran pada hari ke-12 saja, dalam ribuan rupiah?",
        answer: "27",
        hints: ["Ini menanyakan satu suku, pakai Un.", "U12 = 5 + 11 × 2."],
        explain: "U12 = 27 (ribu rupiah) — bandingkan dengan totalnya yang 192.",
      },
    ],
  },
];

/* ========== D. DERET GEOMETRI ========== */
export const galeriDeretGeometri: GaleriItem[] = [
  {
    id: "lapisan-batik",
    nama: "Total Lapisan Kain Batik",
    emoji: "🧵",
    warna: W.violet,
    visual: [
      "Tahap 1 :  2 lapis",
      "Tahap 2 :  4 lapis   (×2)",
      "Tahap 3 :  8 lapis   (×2)",
      "Tahap 4 : 16 lapis   (×2)",
      "",
      "TOTAL = 2 + 4 + 8 + 16 = 30 lapis",
    ],
    visualKet: "Yang dijumlahkan adalah lapisan dari SELURUH tahap.",
    info:
      "Perajin Batik Plumpungan melipat kain berulang kali saat proses penyelesaian dan pengemasan. Untuk memperkirakan kebutuhan benang jahit pada setiap tahap, perajin menjumlahkan lapisan yang terbentuk di seluruh tahap. (Angka lapisan merupakan data ilustrasi pembelajaran.)",
    ciri: [
      "Setiap lipatan menggandakan jumlah lapisan.",
      "Perhitungan bahan dilakukan secara bertahap.",
      "Batik Plumpungan merupakan identitas budaya Kota Salatiga.",
    ],
    kaitan:
      "Menjumlahkan lapisan dari semua tahap adalah DERET GEOMETRI dengan a = 2 dan r = 2. Rumusnya Sn = a(rⁿ − 1)/(r − 1) untuk r ≠ 1.",
    eksplorasi: [
      {
        tanya: "Berapa total lapisan setelah 6 tahap?",
        petunjuk: "S6 = 2(2⁶ − 1)/(2 − 1) = 2 × 63 = 126 lapis.",
      },
      {
        tanya: "Mengapa rumus ini tidak bisa dipakai jika rasionya r = 1?",
        petunjuk:
          "Karena penyebut (r − 1) menjadi nol. Saat r = 1 semua suku sama, jadi cukup Sn = n × a.",
      },
    ],
    latihan: [
      {
        id: "gb-dg-lapis-1",
        level: "penguatan",
        prompt: "Lapisan tiap tahap: 2 + 4 + 8 + 16. Berapa totalnya?",
        answer: "30",
        hints: ["Jumlahkan berurutan."],
        explain: "Totalnya 30 lapis.",
      },
      {
        id: "gb-dg-lapis-2",
        level: "mandiri",
        prompt: "Berapa total lapisan setelah 7 tahap? (a = 2, r = 2)",
        answer: "254",
        hints: ["S7 = 2(2⁷ − 1)/(2 − 1).", "2⁷ = 128, jadi 2 × 127."],
        explain: "S7 = 254 lapis.",
      },
      {
        id: "gb-dg-lapis-3",
        level: "tantangan",
        prompt:
          "Jika rasionya r = 1 dan tiap tahap tetap 4 lapis selama 6 tahap, berapa totalnya?",
        answer: "24",
        hints: ["Saat r = 1 rumus pembagian tidak berlaku.", "Gunakan Sn = n × a = 6 × 4."],
        explain: "Sn = 6 × 4 = 24 lapis.",
      },
    ],
  },
  {
    id: "donasi-kirab",
    nama: "Penggalangan Dana Berantai Kirab",
    emoji: "🤝",
    warna: W.rose,
    visual: [
      "Hari 1 : Rp  3.000",
      "Hari 2 : Rp  9.000   (×3)",
      "Hari 3 : Rp 27.000   (×3)",
      "Hari 4 : Rp 81.000   (×3)",
      "",
      "TOTAL 4 hari = Rp120.000",
    ],
    visualKet: "Yang dihitung adalah akumulasi dana dari seluruh hari.",
    info:
      "Masyarakat Jawa memiliki tradisi gotong royong dalam membiayai kegiatan bersama, termasuk perayaan budaya. Dana kegiatan sering dikumpulkan dari sumbangan warga secara bertahap. (Angka penggandaan dana di sini adalah SIMULASI pembelajaran, bukan catatan penggalangan dana yang sebenarnya.)",
    ciri: [
      "Pembiayaan kegiatan dilakukan secara gotong royong.",
      "Sumbangan terkumpul bertahap dari banyak warga.",
      "Panitia mencatat akumulasi dana setiap hari.",
    ],
    kaitan:
      "Jika dana yang masuk menjadi 3 kali lipat setiap hari, total dana adalah jumlah deret geometri dengan a = 3.000 dan r = 3.",
    eksplorasi: [
      {
        tanya: "Berapa total dana setelah 5 hari?",
        petunjuk:
          "S5 = 3.000(3⁵ − 1)/(3 − 1) = 3.000 × 242 ÷ 2 = Rp363.000.",
      },
      {
        tanya:
          "Mengapa tebakan awal orang sering jauh lebih kecil daripada hasil sebenarnya?",
        petunjuk:
          "Karena manusia cenderung membayangkan pertambahan tetap, padahal pola berlipat tumbuh jauh lebih cepat.",
      },
    ],
    latihan: [
      {
        id: "gb-dg-donasi-1",
        level: "penguatan",
        prompt: "Dana terkumpul (ribuan rupiah): 3 + 9 + 27. Berapa totalnya?",
        answer: "39",
        hints: ["Jumlahkan 3 + 9 + 27."],
        explain: "Totalnya 39 (ribu rupiah).",
      },
      {
        id: "gb-dg-donasi-2",
        level: "mandiri",
        prompt: "Berapa total dana selama 5 hari dalam ribuan rupiah? (a = 3, r = 3)",
        answer: "363",
        hints: ["S5 = 3(3⁵ − 1)/(3 − 1).", "3⁵ = 243, jadi 3 × 242 ÷ 2."],
        explain: "S5 = 363 (ribu rupiah) atau Rp363.000.",
      },
      {
        id: "gb-dg-donasi-3",
        level: "tantangan",
        prompt:
          "Berapa hari diperlukan agar total dana mencapai 120 (ribu rupiah)?",
        answer: "4",
        hints: ["Sn = 3(3ⁿ − 1)/2 = 120 → 3ⁿ − 1 = 80.", "3ⁿ = 81."],
        explain: "3⁴ = 81, sehingga diperlukan 4 hari.",
      },
    ],
  },
  {
    id: "eceng-rawa",
    nama: "Pertumbuhan Eceng Gondok Rawa Pening",
    emoji: "🌿",
    warna: W.emerald,
    visual: [
      "Pekan 1 :  5 rumpun",
      "Pekan 2 : 10 rumpun  (×2)",
      "Pekan 3 : 20 rumpun  (×2)",
      "Pekan 4 : 40 rumpun  (×2)",
      "",
      "TOTAL rumpun baru 4 pekan = 75",
    ],
    visualKet: "Penjumlahan rumpun baru dari seluruh pekan.",
    info:
      "Eceng gondok di Rawa Pening dikenal tumbuh dan menyebar dengan sangat cepat sehingga kerap menutupi permukaan danau dan menjadi tantangan bagi nelayan setempat. Warga menanganinya antara lain dengan memanen dan mengolahnya menjadi kerajinan. (Angka pelipatan per pekan merupakan SIMULASI pembelajaran, bukan hasil pengukuran ilmiah.)",
    ciri: [
      "Tumbuhan air yang menyebar cepat di permukaan danau.",
      "Dapat mengganggu aktivitas perahu dan nelayan.",
      "Dimanfaatkan warga menjadi bahan baku kerajinan anyaman.",
    ],
    kaitan:
      "Pertumbuhan berlipat seperti ini dimodelkan dengan barisan geometri, sedangkan TOTAL rumpun baru selama beberapa pekan dihitung memakai deret geometri Sn = a(rⁿ − 1)/(r − 1).",
    eksplorasi: [
      {
        tanya: "Berapa total rumpun baru selama 6 pekan?",
        petunjuk: "S6 = 5(2⁶ − 1)/(2 − 1) = 5 × 63 = 315 rumpun.",
      },
      {
        tanya:
          "Bagaimana matematika membantu warga merencanakan panen eceng gondok?",
        petunjuk:
          "Dengan memperkirakan pertumbuhan, warga dapat menentukan jadwal panen sebelum danau tertutup terlalu rapat.",
      },
    ],
    latihan: [
      {
        id: "gb-dg-eceng-1",
        level: "penguatan",
        prompt: "Rumpun baru tiap pekan: 5 + 10 + 20 + 40. Berapa totalnya?",
        answer: "75",
        hints: ["Jumlahkan berurutan."],
        explain: "Totalnya 75 rumpun.",
      },
      {
        id: "gb-dg-eceng-2",
        level: "mandiri",
        prompt: "Berapa total rumpun baru selama 7 pekan? (a = 5, r = 2)",
        answer: "635",
        hints: ["S7 = 5(2⁷ − 1)/(2 − 1).", "2⁷ = 128, jadi 5 × 127."],
        explain: "S7 = 635 rumpun.",
      },
      {
        id: "gb-dg-eceng-3",
        level: "tantangan",
        prompt:
          "Berapa banyak rumpun baru PADA pekan ke-7 saja (bukan totalnya)?",
        answer: "320",
        hints: ["Gunakan Un = a·r^(n−1).", "U7 = 5 × 2⁶ = 5 × 64."],
        explain: "U7 = 320 rumpun — bandingkan dengan totalnya yang 635.",
      },
    ],
  },
];
