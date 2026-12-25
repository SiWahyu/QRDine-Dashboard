import Link from "next/link";
import { Plus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PlanList } from "@/features/superadmin/components/PlanList";
import { getPlans } from "@/features/superadmin/services/plan.service";

export default async function Page() {
  const plans = await getPlans();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Paket</h1>
          <p className="text-sm text-muted-foreground">
            Kelola paket langganan dan batas pemakaian.
          </p>
        </div>

        <Link href="/superadmin/plans/create" className={buttonVariants()}>
          <Plus />
          Paket baru
        </Link>
      </div>

      <PlanList plans={plans} />
    </div>
  );
}
