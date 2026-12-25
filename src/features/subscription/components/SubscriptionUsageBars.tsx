import { cn } from "@/lib/utils";
import type {
  SubscriptionLimits,
  SubscriptionUsage,
} from "@/types/subscription";

const USAGE_ITEMS = [
  { key: "tables", limitKey: "max_tables", label: "Meja" },
  { key: "menus", limitKey: "max_menus", label: "Menu" },
  { key: "users", limitKey: "max_users", label: "Akun" },
] as const;

export function SubscriptionUsageBars({
  usage,
  limits,
}: {
  usage: SubscriptionUsage;
  limits: SubscriptionLimits;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {USAGE_ITEMS.map((item) => {
        const value = usage[item.key];
        const limit = limits[item.limitKey];
        const isUnlimited = limit === null;
        const percentage =
          limit === null
            ? 0
            : limit === 0
              ? value > 0
                ? 100
                : 0
              : Math.min(100, Math.round((value / limit) * 100));
        const isFull = !isUnlimited && value >= limit;
        const isNear = !isUnlimited && !isFull && percentage >= 80;

        return (
          <div key={item.key} className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-medium">{item.label}</span>
              <span className="text-sm text-muted-foreground">
                {isUnlimited ? `${value} / Tak terbatas` : `${value} / ${limit}`}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  isFull
                    ? "bg-red-500"
                    : isNear
                      ? "bg-amber-500"
                      : "bg-primary",
                )}
                style={{
                  width: isUnlimited ? "100%" : `${percentage}%`,
                  opacity: isUnlimited ? 0.25 : 1,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
