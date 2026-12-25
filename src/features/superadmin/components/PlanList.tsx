import Link from "next/link";
import { InboxIcon, Pencil } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { PlanType } from "@/types/subscription";
import { currencyFormatter } from "@/utils/currencyFormatter";

function formatLimit(value: number | null) {
  return value === null ? "Tak terbatas" : String(value);
}

export function PlanList({ plans }: { plans: PlanType[] }) {
  if (plans.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-xl bg-card px-4 py-16 text-center ring-1 ring-foreground/10">
        <InboxIcon className="size-10 text-muted-foreground" />
        <p className="text-sm font-medium">Belum ada paket</p>
        <p className="text-sm text-muted-foreground">
          Paket yang dibuat akan muncul di sini.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
      <div className="w-full min-w-0 overflow-x-auto">
        <Table className="min-w-max">
          <TableHeader>
            <TableRow>
              <TableHead className="px-4">Nama</TableHead>
              <TableHead className="px-4">Slug</TableHead>
              <TableHead className="px-4 text-right">Harga/bulan</TableHead>
              <TableHead className="px-4 text-right">Meja</TableHead>
              <TableHead className="px-4 text-right">Menu</TableHead>
              <TableHead className="px-4 text-right">Pengguna</TableHead>
              <TableHead className="px-4">Publik</TableHead>
              <TableHead className="px-4">Status</TableHead>
              <TableHead className="px-4 text-right">
                <span className="sr-only">Aksi</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {plans.map((plan) => (
              <TableRow key={plan.id}>
                <TableCell className="px-4 font-medium">{plan.name}</TableCell>
                <TableCell className="px-4 text-muted-foreground">
                  {plan.slug}
                </TableCell>
                <TableCell className="px-4 text-right">
                  {currencyFormatter(plan.price_monthly)}
                </TableCell>
                <TableCell className="px-4 text-right">
                  {formatLimit(plan.max_tables)}
                </TableCell>
                <TableCell className="px-4 text-right">
                  {formatLimit(plan.max_menus)}
                </TableCell>
                <TableCell className="px-4 text-right">
                  {formatLimit(plan.max_users)}
                </TableCell>
                <TableCell className="px-4">
                  <Badge
                    variant="outline"
                    className={
                      plan.is_public
                        ? "border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400"
                        : "text-muted-foreground"
                    }
                  >
                    {plan.is_public ? "Publik" : "Internal"}
                  </Badge>
                </TableCell>
                <TableCell className="px-4">
                  <Badge
                    variant="outline"
                    className={
                      plan.is_active
                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400"
                    }
                  >
                    {plan.is_active ? "Aktif" : "Nonaktif"}
                  </Badge>
                </TableCell>
                <TableCell className="px-4">
                  <div className="flex justify-end">
                    <Link
                      href={`/superadmin/plans/${plan.id}/edit`}
                      className={buttonVariants({
                        variant: "ghost",
                        size: "sm",
                      })}
                    >
                      <Pencil />
                      Ubah
                    </Link>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
