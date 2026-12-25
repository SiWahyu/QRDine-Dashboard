import { InboxIcon } from "lucide-react";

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
import type { SubscriptionPayment } from "@/types/subscription";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { dateOnlyFormatter } from "@/utils/dateFormatter";

export function PaymentHistory({
  payments,
}: {
  payments: SubscriptionPayment[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Riwayat pembayaran</CardTitle>
        <CardDescription>
          Pembayaran manual yang tercatat untuk langganan restoran ini.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {payments.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed px-4 py-10 text-center">
            <InboxIcon className="size-8 text-muted-foreground" />
            <p className="text-sm font-medium">
              Belum ada pembayaran tercatat
            </p>
            <p className="text-sm text-muted-foreground">
              Pembayaran manual yang dicatat akan muncul di sini.
            </p>
          </div>
        ) : (
          <div className="w-full min-w-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tanggal</TableHead>
                  <TableHead className="text-right">Jumlah</TableHead>
                  <TableHead className="text-right">Bulan</TableHead>
                  <TableHead>Metode</TableHead>
                  <TableHead>Referensi</TableHead>
                  <TableHead>Catatan</TableHead>
                  <TableHead>Dicatat oleh</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="whitespace-nowrap">
                      {payment.paid_at
                        ? dateOnlyFormatter(payment.paid_at)
                        : "—"}
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      {currencyFormatter(payment.amount)}
                    </TableCell>
                    <TableCell className="text-right">
                      {payment.months}
                    </TableCell>
                    <TableCell>{payment.method}</TableCell>
                    <TableCell>{payment.reference || "—"}</TableCell>
                    <TableCell className="max-w-xs">
                      <span className="line-clamp-2" title={payment.notes ?? ""}>
                        {payment.notes || "—"}
                      </span>
                    </TableCell>
                    <TableCell>
                      {payment.recorded_by?.name ?? "—"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
