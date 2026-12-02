# Mode Guru AI Arena — Status Backend & Panduan Supabase

## Status saat ini (jujur, apa adanya)

Saat prompt ini dikerjakan, proyek **tidak memiliki konfigurasi Supabase sama sekali**:
tidak ada `NEXT_PUBLIC_SUPABASE_URL`, tidak ada anon key, dan tidak ada project Supabase
yang dapat saya akses (pembuatan project memerlukan akun Anda sendiri).

Karena itu Mode Guru **dibangun dan diuji di atas PostgreSQL** yang sudah terpasang pada
proyek ini (melalui Drizzle ORM), bukan di atas Supabase.

| Aspek | Implementasi sekarang | Setara di Supabase |
|---|---|---|
| Autentikasi | Sesi cookie `httpOnly` + kata sandi scrypt | Supabase Auth |
| Database | PostgreSQL (Drizzle ORM) | Supabase PostgreSQL |
| Keamanan data | Penyaringan `teacher_id` di setiap query sisi server | Row Level Security |
| Penyimpanan | Permanen, bertahan setelah logout | Sama |

**Yang sudah benar-benar berfungsi dan terverifikasi:** login/registrasi guru, pembuatan kelas,
penambahan siswa, pencatatan hasil game (idempoten), pembuatan & penerbitan tugas, pengumpulan
oleh siswa, penilaian + umpan balik, buku nilai, ekspor CSV, serta isolasi antar-guru.

**Yang BELUM berfungsi:** koneksi ke Supabase itu sendiri. Berkas migration di folder ini
**sudah siap pakai tetapi belum pernah dijalankan** pada instance Supabase mana pun.

---

## Cara memindahkan ke Supabase

### 1. Buat project
Buka [supabase.com](https://supabase.com) → **New Project** → catat Project URL dan anon key.

### 2. Jalankan migration
Buka **SQL Editor** di dashboard Supabase, tempel seluruh isi
`migrations/0001_ai_arena_teacher_mode.sql`, lalu **Run**.

Migration ini membuat 11 tabel (`profiles`, `classes`, `class_members`, `games`,
`game_sessions`, `game_answers`, `assignments`, `assignment_recipients`, `submissions`,
`grades`, `learning_activity_logs`) beserta indeks, constraint, dan **kebijakan RLS lengkap**.

### 3. Isi variabel lingkungan
Tambahkan ke `.env`:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

⚠️ **Jangan pernah** menaruh `service_role key` di frontend atau di variabel `NEXT_PUBLIC_*`.
Kunci itu melewati seluruh RLS. Simpan hanya di server bila benar-benar diperlukan.

### 4. Menjadikan seseorang guru
Peran default setiap pendaftar adalah `student`. Trigger `guard_role` **mencegah pengguna
menaikkan perannya sendiri**. Promosi hanya boleh dilakukan admin lewat SQL Editor:

```sql
update public.profiles set role = 'teacher' where email = 'guru@sekolah.sch.id';
```

### 5. Pasang klien Supabase
```bash
npm install @supabase/supabase-js @supabase/ssr
```

Lalu ganti lapisan data pada berkas berikut (logika bisnis tidak perlu diubah):

| Berkas | Perubahan |
|---|---|
| `src/lib/auth.ts` | Ganti sesi cookie dengan `supabase.auth` |
| `src/app/api/teacher/*` | Ganti query Drizzle dengan `supabase.from(...)` |
| `src/app/api/game-sessions/route.ts` | Idem (pertahankan `client_key` untuk idempotensi) |
| `src/app/api/assignments/route.ts` | Idem |

Karena RLS sudah menegakkan pembatasan di tingkat basis data, penyaringan manual
`teacher_id` pada query menjadi lapisan pertahanan kedua — keduanya boleh dipertahankan.

### 6. Uji ulang
Ulangi skenario berikut dengan dua akun guru dan satu akun siswa:
guru A tidak boleh melihat data guru B; siswa tidak boleh membaca pengumpulan siswa lain;
nilai hanya terlihat siswa setelah `returned = true`.
