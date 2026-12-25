import { Receipt, ShoppingBag, Wallet } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import type { SalesReportSummary } from "@/types/report";
import { currencyFormatter } from "@/utils/currencyFormatter";

const numberFormatter = new Intl.NumberFormat("id-ID");

export function ReportSummaryCards({
  summary,
}: {
  summary: SalesReportSummary;
}) {
  const items = [
    {
      label: "Jumlah Order",
      value: numberFormatter.format(summary.orders_count),
      icon: <ShoppingBag className="size-4" />,
    },
    {
      label: "Total Penjualan",
      value: currencyFormatter(summary.total_sales),
      icon: <Wallet className="size-4" />,
    },
    {
      label: "Rata-rata Order",
      value: currencyFormatter(summary.average_order_value),
      icon: <Receipt className="size-4" />,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <Card key={item.label} size="sm">
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardDescription>{item.label}</CardDescription>
              <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                {item.icon}
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-2xl font-semibold tracking-tight">
              {item.value}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
