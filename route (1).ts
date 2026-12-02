import { NextResponse } from "next/server";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { eq } from "drizzle-orm";
import {
  hashPassword,
  verifyPassword,
  createSession,
  destroySession,
  getSessionUser,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Siapa yang sedang login. */
export async function GET() {
  const user = await getSessionUser();
  return NextResponse.json({ user });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const action = String(body.action ?? "");

  /* ---------- Keluar ---------- */
  if (action === "logout") {
    await destroySession();
    return NextResponse.json({ ok: true });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");

  /* ---------- Daftar akun guru ---------- */
  if (action === "register") {
    const fullName = String(body.fullName ?? "").trim();
    if (!fullName || !email || password.length < 6) {
      return NextResponse.json(
        { error: "Nama, email, dan kata sandi minimal 6 karakter wajib diisi." },
        { status: 400 },
      );
    }
    const ada = await db.select().from(profiles).where(eq(profiles.email, email)).limit(1);
    if (ada.length > 0) {
      return NextResponse.json({ error: "Email sudah terdaftar." }, { status: 409 });
    }
    // Peran "teacher" hanya ditetapkan server di jalur pendaftaran guru ini.
    // Klien tidak dapat mengirim role sendiri.
    const [baru] = await db
      .insert(profiles)
      .values({ role: "teacher", fullName, email, passwordHash: hashPassword(password) })
      .returning({ id: profiles.id, role: profiles.role, fullName: profiles.fullName });
    await createSession(baru.id);
    return NextResponse.json({ user: baru }, { status: 201 });
  }

  /* ---------- Masuk ---------- */
  if (action === "login") {
    const rows = await db.select().from(profiles).where(eq(profiles.email, email)).limit(1);
    const p = rows[0];
    if (!p || !p.passwordHash || !verifyPassword(password, p.passwordHash)) {
      return NextResponse.json({ error: "Email atau kata sandi salah." }, { status: 401 });
    }
    await createSession(p.id);
    return NextResponse.json({
      user: { id: p.id, role: p.role, fullName: p.fullName, email: p.email },
    });
  }

  return NextResponse.json({ error: "Aksi tidak dikenal." }, { status: 400 });
}
