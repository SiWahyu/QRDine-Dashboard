import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { StaffRole } from "@/types/staff";

const ROLE_LABELS: Record<StaffRole, string> = {
  admin: "Admin",
  kitchen: "Kitchen",
  cashier: "Cashier",
};

const ROLE_STYLES: Record<StaffRole, string> = {
  admin: "border-primary/20 bg-primary/10 text-primary",
  kitchen: "border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400",
  cashier:
    "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

export function StaffRoleBadge({ role }: { role: StaffRole }) {
  return (
    <Badge variant="outline" className={cn("gap-1.5", ROLE_STYLES[role])}>
      <span className="size-1.5 rounded-full bg-current" />
      {ROLE_LABELS[role]}
    </Badge>
  );
}
