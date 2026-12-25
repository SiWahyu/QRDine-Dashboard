import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { FormPlan } from "@/features/superadmin/components/FormPlan";
import { getPlanById } from "@/features/superadmin/services/plan.service";
import { ApiError } from "@/lib/api-error";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let plan;

  try {
    plan = await getPlanById(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }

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
            Ubah paket
          </h1>
          <p className="text-sm text-muted-foreground">{plan.name}</p>
        </div>
      </div>

      <FormPlan plan={plan} />
    </div>
  );
}
