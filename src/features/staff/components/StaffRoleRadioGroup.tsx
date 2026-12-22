"use client";

import { FieldLabel } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { STAFF_ROLES, type StaffRole } from "@/types/staff";

const ROLE_LABELS: Record<StaffRole, string> = {
  admin: "Admin",
  kitchen: "Kitchen",
  cashier: "Cashier",
};

export function StaffRoleRadioGroup({
  value,
  onChange,
  disabled = false,
  idPrefix = "staff-role",
}: {
  value: StaffRole;
  onChange: (value: StaffRole) => void;
  disabled?: boolean;
  idPrefix?: string;
}) {
  return (
    <RadioGroup
      value={value}
      onValueChange={(nextValue) => onChange(nextValue as StaffRole)}
      disabled={disabled}
      className={cn(
        "grid max-w-md grid-cols-3 gap-0 rounded-lg bg-muted p-1",
        disabled && "opacity-60",
      )}
    >
      {STAFF_ROLES.map((role) => (
        <FieldLabel
          key={role}
          htmlFor={`${idPrefix}-${role}`}
          className={cn(
            "w-full justify-center rounded-md py-1.5 text-sm font-normal text-muted-foreground transition-all has-data-checked:bg-background has-data-checked:font-medium has-data-checked:text-foreground has-data-checked:shadow-sm has-data-checked:ring-1 has-data-checked:ring-border has-[>[data-slot=radio-group-item]:focus-visible]:ring-2 has-[>[data-slot=radio-group-item]:focus-visible]:ring-ring/50",
            disabled ? "cursor-not-allowed" : "cursor-pointer",
          )}
        >
          {ROLE_LABELS[role]}
          <RadioGroupItem
            value={role}
            id={`${idPrefix}-${role}`}
            className="sr-only"
          />
        </FieldLabel>
      ))}
    </RadioGroup>
  );
}
