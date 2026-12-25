import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { FormPlan } from "@/features/superadmin/components/FormPlan";

export default function Page() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Link
          href="/superadmin/plans"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Kembali ke daftar
        </Link>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Buat paket
          </h1>
          <p className="text-sm text-muted-foreground">
            Tambahkan paket langganan baru.
          </p>
        </div>
      </div>

      <FormPlan />
    </div>
  );
}
