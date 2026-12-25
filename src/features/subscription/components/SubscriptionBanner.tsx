import { AlertTriangle } from "lucide-react";

import { cn } from "@/lib/utils";
import type { SubscriptionSummary } from "@/types/subscription";
import { addDaysToDate, dateOnlyFormatter } from "@/utils/dateFormatter";

export function SubscriptionBanner({
  subscription,
}: {
  subscription: SubscriptionSummary;
}) {
  const isGrace =
    subscription.status === "grace" && subscription.period_end !== null;
  const isTrialExpiring =
    subscription.status === "trial" &&
    subscription.days_remaining !== null &&
    subscription.days_remaining <= 3;

  if (!isGrace && !isTrialExpiring) {
    return null;
  }

  const periodEnd = subscription.period_end
    ? dateOnlyFormatter(subscription.period_end)
    : null;

  const message = isGrace
    ? `Langganan sudah berakhir pada ${periodEnd}. Akses akan ditutup pada ${dateOnlyFormatter(addDaysToDate(subscription.period_end as string, 3))}. Hubungi pengelola platform.`
    : `Masa trial akan berakhir dalam ${subscription.days_remaining} hari pada ${periodEnd}. Hubungi pengelola platform.`;

  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-lg border px-4 py-3 text-sm",
        isGrace
          ? "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
          : "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300",
      )}
    >
      <AlertTriangle className="mt-0.5 size-4 shrink-0" />
      <p>{message}</p>
    </div>
  );
}
