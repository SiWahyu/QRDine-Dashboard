import { Inbox } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { PaymentMethod } from "@/types/order";
import type { SalesReportType } from "@/types/report";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { dateOnlyFormatter } from "@/utils/dateFormatter";

const EMPTY_REPORT_MESSAGE = "Belum ada penjualan pada periode ini";
const numberFormatter = new Intl.NumberFormat("id-ID");

function ReportEmptyState({ message = EMPTY_REPORT_MESSAGE }: { message?: string }) {
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
      <Inbox className="size-8 text-muted-foreground" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}

function ReportTableCard({
  title,
  description,
  isEmpty,
  children,
}: {
  title: string;
  description: string;
  isEmpty: boolean;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="px-0">
        {isEmpty ? <ReportEmptyState /> : children}
      </CardContent>
    </Card>
  );
}

function PaymentMethodLabel({ method }: { method: PaymentMethod }) {
  const isCash = method === "cash";

  return (
    <Badge
      variant="secondary"
      className={cn(
        "gap-1.5",
        isCash
          ? "bg-muted text-muted-foreground"
          : "bg-blue-500/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          isCash ? "bg-muted-foreground" : "bg-blue-500",
        )}
      />
      {isCash ? "Tunai" : "Online"}
    </Badge>
  );
}

export function ReportTables({ report }: { report: SalesReportType }) {
  const hasSales = report.summary.orders_count > 0;

  if (!hasSales) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-2 py-16 text-center">
          <Inbox className="size-10 text-muted-foreground" />
          <p className="text-sm font-medium">{EMPTY_REPORT_MESSAGE}</p>
          <p className="text-sm text-muted-foreground">
            Coba pilih rentang tanggal lain.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 xl:grid-cols-2">
        <ReportTableCard
          title="Penjualan per Hari"
          description="Jumlah order lunas dan total penjualan setiap tanggal dalam periode."
          isEmpty={report.by_day.length === 0}
        >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-4">Tanggal</TableHead>
                <TableHead className="px-4 text-right">Jumlah Order</TableHead>
                <TableHead className="px-4 text-right">Total Penjualan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {report.by_day.map((day) => (
                <TableRow key={day.date}>
                  <TableCell className="px-4 font-medium">
                    {dateOnlyFormatter(day.date)}
                  </TableCell>
                  <TableCell className="px-4 text-right">
                    {numberFormatter.format(day.orders_count)}
                  </TableCell>
                  <TableCell className="px-4 text-right font-semibold">
                    {currencyFormatter(day.total)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ReportTableCard>

        <ReportTableCard
          title="Metode Pembayaran"
          description="Kontribusi penjualan berdasarkan metode pembayaran."
          isEmpty={report.by_payment_method.length === 0}
        >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-4">Metode</TableHead>
                <TableHead className="px-4 text-right">Jumlah Order</TableHead>
                <TableHead className="px-4 text-right">Total Penjualan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {report.by_payment_method.map((method) => (
                <TableRow key={method.payment_method}>
                  <TableCell className="px-4">
                    <PaymentMethodLabel method={method.payment_method} />
                  </TableCell>
                  <TableCell className="px-4 text-right">
                    {numberFormatter.format(method.orders_count)}
                  </TableCell>
                  <TableCell className="px-4 text-right font-semibold">
                    {currencyFormatter(method.total)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ReportTableCard>
      </div>

      <ReportTableCard
        title="Menu Terlaris"
        description="10 menu dengan jumlah terjual terbanyak pada periode ini."
        isEmpty={report.top_menus.length === 0}
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12 px-4">#</TableHead>
              <TableHead className="px-4">Menu</TableHead>
              <TableHead className="px-4 text-right">Terjual</TableHead>
              <TableHead className="px-4 text-right">Pendapatan</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {report.top_menus.map((menu, index) => (
              <TableRow key={menu.menu_id}>
                <TableCell className="px-4 text-muted-foreground">
                  {index + 1}
                </TableCell>
                <TableCell className="px-4 font-medium">
                  {menu.name}
                </TableCell>
                <TableCell className="px-4 text-right">
                  {numberFormatter.format(menu.quantity)}
                </TableCell>
                <TableCell className="px-4 text-right font-semibold">
                  {currencyFormatter(menu.revenue)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ReportTableCard>
    </div>
  );
}
