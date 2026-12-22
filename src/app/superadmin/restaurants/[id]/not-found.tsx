import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <h1 className="text-xl font-semibold">Data tidak ditemukan</h1>
      <p className="text-sm text-muted-foreground">
        Restoran yang Anda cari tidak ditemukan.
      </p>
      <Link href="/superadmin" className={buttonVariants()}>
        Kembali ke daftar
      </Link>
    </div>
  );
}
