/**
 * Bank soal permainan KATAK LONCAT KE ATAS.
 * Satu sesi = 10 pijakan. Bank berisi 16 soal unik agar tersedia
 * soal pengganti ketika siswa menjawab salah, tanpa membuat
 * jumlah soal unik kurang dari 10.
 */
export type KatakSoal = {
  id: string;
  soal: string;
  jawab: number;
  /** Tiga pengecoh yang mencerminkan kesalahan umum siswa. */
  salah: [number, number, number];
  bahas: string;
};

/* ===================== DERET ARITMATIKA ===================== */
export const katakDeretAritmatika: KatakSoal[] = [
  {
    id: "ka-1",
    soal: "Hitunglah 2 + 4 + 6 + 8",
    jawab: 20,
    salah: [18, 24, 16],
    bahas: "Jumlahkan berurutan: 2+4=6, 6+6=12, 12+8=20.",
  },
  {
    id: "ka-2",
    soal: "Deret 3 + 5 + 7 + … Berapa jumlah 5 suku pertama?",
    jawab: 35,
    salah: [11, 30, 40],
    bahas: "a=3, b=2, n=5 → S5 = 5/2 × (2·3 + 4·2) = 2,5 × 14 = 35.",
  },
  {
    id: "ka-3",
    soal: "Hitunglah 1 + 2 + 3 + … + 10",
    jawab: 55,
    salah: [45, 50, 100],
    bahas: "S10 = 10/2 × (1 + 10) = 5 × 11 = 55.",
  },
  {
    id: "ka-4",
    soal: "Diketahui a = 5 dan b = 5. Berapakah S6?",
    jawab: 105,
    salah: [30, 90, 120],
    bahas: "S6 = 6/2 × (2·5 + 5·5) = 3 × 35 = 105.",
  },
  {
    id: "ka-5",
    soal: "Deret 10 + 13 + 16 + 19. Berapa jumlahnya?",
    jawab: 58,
    salah: [19, 48, 62],
    bahas: "10+13=23, 23+16=39, 39+19=58.",
  },
  {
    id: "ka-6",
    soal: "Hitunglah 7 + 10 + 13 + 16",
    jawab: 46,
    salah: [16, 39, 52],
    bahas: "7+10=17, 17+13=30, 30+16=46.",
  },
  {
    id: "ka-7",
    soal: "Diketahui a = 2 dan b = 3. Berapakah S8?",
    jawab: 100,
    salah: [23, 88, 112],
    bahas: "S8 = 8/2 × (2·2 + 7·3) = 4 × 25 = 100.",
  },
  {
    id: "ka-8",
    soal: "Deret 100 + 90 + 80 + 70 + 60. Berapa jumlahnya?",
    jawab: 400,
    salah: [60, 350, 450],
    bahas: "Bedanya −10. S5 = 5/2 × (100 + 60) = 2,5 × 160 = 400.",
  },
  {
    id: "ka-9",
    soal: "Deret 4 + 10 + 16 + … Berapa jumlah 5 suku pertama?",
    jawab: 80,
    salah: [28, 70, 96],
    bahas: "a=4, b=6, n=5 → S5 = 5/2 × (8 + 24) = 2,5 × 32 = 80.",
  },
  {
    id: "ka-10",
    soal: "Hitunglah 6 + 9 + 12 + 15 + 18",
    jawab: 60,
    salah: [18, 54, 66],
    bahas: "6+9=15, +12=27, +15=42, +18=60.",
  },
  {
    id: "ka-11",
    soal: "Diketahui a = 1 dan b = 4. Berapakah S7?",
    jawab: 91,
    salah: [25, 84, 98],
    bahas: "S7 = 7/2 × (2·1 + 6·4) = 3,5 × 26 = 91.",
  },
  {
    id: "ka-12",
    soal: "Diketahui a = 20 dan b = 5. Berapakah S6?",
    jawab: 195,
    salah: [45, 150, 210],
    bahas: "S6 = 6/2 × (2·20 + 5·5) = 3 × 65 = 195.",
  },
  {
    id: "ka-13",
    soal: "Hitunglah 5 + 10 + 15 + 20 + 25 + 30",
    jawab: 105,
    salah: [30, 90, 120],
    bahas: "S6 = 6/2 × (5 + 30) = 3 × 35 = 105.",
  },
  {
    id: "ka-14",
    soal: "Diketahui a = 8 dan b = 2. Berapakah S10?",
    jawab: 170,
    salah: [26, 160, 180],
    bahas: "S10 = 10/2 × (2·8 + 9·2) = 5 × 34 = 170.",
  },
  {
    id: "ka-15",
    soal: "Deret 3 + 10 + 17 + … Berapa jumlah 5 suku pertama?",
    jawab: 85,
    salah: [31, 75, 95],
    bahas: "a=3, b=7, n=5 → S5 = 5/2 × (6 + 28) = 2,5 × 34 = 85.",
  },
  {
    id: "ka-16",
    soal: "Berapakah jumlah 12 bilangan genap pertama (2 + 4 + … + 24)?",
    jawab: 156,
    salah: [24, 144, 168],
    bahas: "S12 = 12/2 × (2 + 24) = 6 × 26 = 156.",
  },
];

/* ===================== DERET GEOMETRI ===================== */
export const katakDeretGeometri: KatakSoal[] = [
  {
    id: "kg-1",
    soal: "Hitunglah 1 + 2 + 4 + 8",
    jawab: 15,
    salah: [8, 16, 14],
    bahas: "1+2=3, 3+4=7, 7+8=15.",
  },
  {
    id: "kg-2",
    soal: "Diketahui a = 2 dan r = 3. Berapakah S4?",
    jawab: 80,
    salah: [54, 40, 162],
    bahas: "S4 = 2(3⁴ − 1)/(3 − 1) = 2 × 80 ÷ 2 = 80.",
  },
  {
    id: "kg-3",
    soal: "Hitunglah 3 + 6 + 12 + 24",
    jawab: 45,
    salah: [24, 48, 42],
    bahas: "3+6=9, 9+12=21, 21+24=45.",
  },
  {
    id: "kg-4",
    soal: "Diketahui a = 1 dan r = 2. Berapakah S6?",
    jawab: 63,
    salah: [32, 64, 62],
    bahas: "S6 = (2⁶ − 1)/(2 − 1) = 64 − 1 = 63.",
  },
  {
    id: "kg-5",
    soal: "Diketahui a = 5 dan r = 2. Berapakah S4?",
    jawab: 75,
    salah: [40, 80, 60],
    bahas: "S4 = 5(2⁴ − 1)/(2 − 1) = 5 × 15 = 75.",
  },
  {
    id: "kg-6",
    soal: "Hitunglah 2 + 6 + 18 + 54",
    jawab: 80,
    salah: [54, 72, 90],
    bahas: "2+6=8, 8+18=26, 26+54=80.",
  },
  {
    id: "kg-7",
    soal: "Diketahui a = 1 dan r = 3. Berapakah S4?",
    jawab: 40,
    salah: [27, 81, 36],
    bahas: "S4 = (3⁴ − 1)/(3 − 1) = 80 ÷ 2 = 40.",
  },
  {
    id: "kg-8",
    soal: "Diketahui a = 4 dan r = 2. Berapakah S5?",
    jawab: 124,
    salah: [64, 128, 120],
    bahas: "S5 = 4(2⁵ − 1)/(2 − 1) = 4 × 31 = 124.",
  },
  {
    id: "kg-9",
    soal: "Hitunglah 1 + 3 + 9 + 27 + 81",
    jawab: 121,
    salah: [81, 120, 130],
    bahas: "1+3=4, +9=13, +27=40, +81=121.",
  },
  {
    id: "kg-10",
    soal: "Diketahui a = 2 dan r = 2. Berapakah S7?",
    jawab: 254,
    salah: [128, 256, 252],
    bahas: "S7 = 2(2⁷ − 1)/(2 − 1) = 2 × 127 = 254.",
  },
  {
    id: "kg-11",
    soal: "Diketahui a = 3 dan r = 2. Berapakah S5?",
    jawab: 93,
    salah: [48, 96, 90],
    bahas: "S5 = 3(2⁵ − 1)/(2 − 1) = 3 × 31 = 93.",
  },
  {
    id: "kg-12",
    soal: "Hitunglah 64 + 32 + 16 + 8",
    jawab: 120,
    salah: [8, 128, 112],
    bahas: "Rasionya ½. 64+32=96, +16=112, +8=120.",
  },
  {
    id: "kg-13",
    soal: "Diketahui a = 1 dan r = 4. Berapakah S3?",
    jawab: 21,
    salah: [16, 20, 64],
    bahas: "S3 = (4³ − 1)/(4 − 1) = 63 ÷ 3 = 21.",
  },
  {
    id: "kg-14",
    soal: "Diketahui a = 6 dan r = 2. Berapakah S4?",
    jawab: 90,
    salah: [48, 96, 84],
    bahas: "S4 = 6(2⁴ − 1)/(2 − 1) = 6 × 15 = 90.",
  },
  {
    id: "kg-15",
    soal: "Diketahui a = 2 dan r = 4. Berapakah S3?",
    jawab: 42,
    salah: [32, 40, 128],
    bahas: "S3 = 2(4³ − 1)/(4 − 1) = 2 × 63 ÷ 3 = 42.",
  },
  {
    id: "kg-16",
    soal: "Diketahui a = 5 dan r = 3. Berapakah S3?",
    jawab: 65,
    salah: [45, 60, 135],
    bahas: "S3 = 5(3³ − 1)/(3 − 1) = 5 × 26 ÷ 2 = 65.",
  },
];
