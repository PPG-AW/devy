import { NextResponse } from "next/server";
import { db } from "@/db";
import { groups } from "@/db/schema";
import { asc } from "drizzle-orm";

export const dynamic = "force-dynamic";

const DEFAULTS = [
  "Kelompok 1",
  "Kelompok 2",
  "Kelompok 3",
  "Kelompok 4",
  "Kelompok 5",
  "Kelompok 6",
  "Kelompok 7",
  "Kelompok 8",
];
const CYCLE = ["penguatan", "mandiri", "tantangan"];

async function ensureSeed() {
  const rows = await db.select().from(groups);
  if (rows.length > 0) return;
  await db.insert(groups).values(
    DEFAULTS.map((name, i) => ({
      name,
      level: CYCLE[i % 3],
      orderNo: i,
    })),
  );
}

export async function GET() {
  try {
    await ensureSeed();
    const rows = await db.select().from(groups).orderBy(asc(groups.orderNo), asc(groups.id));
    return NextResponse.json({ data: rows });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ data: [] });
  }
}

// Mengganti seluruh daftar kelompok dengan daftar baru dari guru.
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const list: { name: string; level: string }[] = Array.isArray(body.groups) ? body.groups : [];
    const clean = list
      .map((g, i) => ({
        name: String(g.name ?? "").trim(),
        level: CYCLE.includes(String(g.level)) ? String(g.level) : "mandiri",
        orderNo: i,
      }))
      .filter((g) => g.name.length > 0);

    if (clean.length === 0) {
      return NextResponse.json({ error: "Daftar kelompok kosong" }, { status: 400 });
    }

    await db.delete(groups);
    await db.insert(groups).values(clean);
    const rows = await db.select().from(groups).orderBy(asc(groups.orderNo));
    return NextResponse.json({ data: rows });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Gagal menyimpan kelompok" }, { status: 500 });
  }
}
