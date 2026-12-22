import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function RestaurantStatusBadge({ isActive }: { isActive: boolean }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5",
        isActive
          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          : "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400",
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          isActive ? "bg-emerald-500" : "bg-red-500",
        )}
      />
      {isActive ? "Aktif" : "Nonaktif"}
    </Badge>
  );
}
