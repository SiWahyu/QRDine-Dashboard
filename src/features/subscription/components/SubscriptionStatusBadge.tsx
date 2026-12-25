import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { SubscriptionStatus } from "@/types/subscription";

const STATUS_CONFIG: Record<
  SubscriptionStatus,
  { label: string; className: string; dotClassName: string }
> = {
  trial: {
    label: "Trial",
    className:
      "border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400",
    dotClassName: "bg-sky-500",
  },
  active: {
    label: "Aktif",
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    dotClassName: "bg-emerald-500",
  },
  grace: {
    label: "Masa tenggang",
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    dotClassName: "bg-amber-500",
  },
  expired: {
    label: "Kedaluwarsa",
    className:
      "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400",
    dotClassName: "bg-red-500",
  },
};

export function SubscriptionStatusBadge({
  status,
  className,
}: {
  status: SubscriptionStatus;
  className?: string;
}) {
  const config = STATUS_CONFIG[status];

  return (
    <Badge variant="outline" className={cn("gap-1.5", config.className, className)}>
      <span className={cn("size-1.5 rounded-full", config.dotClassName)} />
      {config.label}
    </Badge>
  );
}

export function getSubscriptionStatusLabel(status: SubscriptionStatus) {
  return STATUS_CONFIG[status].label;
}
