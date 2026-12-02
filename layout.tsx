import { getSessionUser } from "@/lib/auth";
import GuruShell from "@/components/guru/GuruShell";
import LoginGuru from "@/components/guru/LoginGuru";

export const dynamic = "force-dynamic";

export default async function GuruLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();

  // Penjagaan di sisi server: bukan sekadar menyembunyikan tombol.
  if (!user || user.role !== "teacher") {
    return <LoginGuru />;
  }

  return <GuruShell nama={user.fullName}>{children}</GuruShell>;
}
