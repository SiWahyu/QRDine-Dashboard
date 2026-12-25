import { TriangleAlert } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { ReportFilters } from "@/features/report/components/ReportFilters";
import { ReportSummaryCards } from "@/features/report/components/ReportSummaryCards";
import { ReportTables } from "@/features/report/components/ReportTables";
import { getSalesReport } from "@/features/report/services/report.service";
import { resolveReportDateRange } from "@/features/report/utils/date-range";
import { ApiError } from "@/lib/api-error";
import type { SalesReportType } from "@/types/report";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  const params = await searchParams;
  const range = resolveReportDateRange(params);

  let report: SalesReportType | null = null;
  let errorMessage: string | null = null;

  try {
    report = await getSalesReport(range.from, range.to);
  } catch (error) {
    if (error instanceof ApiError) {
      errorMessage = error.message;
    } else {
      throw error;
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Laporan</h1>
          <p className="text-sm text-muted-foreground">
            Ringkasan penjualan restoran dari order yang sudah dibayar.
          </p>
        </div>
      </div>

      <ReportFilters from={range.from} to={range.to} />

      {errorMessage ? (
        <Card role="alert" className="ring-destructive/30">
          <CardContent className="flex items-start gap-3">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-destructive" />
            <div>
              <p className="font-medium">Gagal memuat laporan</p>
              <p className="text-sm text-muted-foreground">{errorMessage}</p>
            </div>
          </CardContent>
        </Card>
      ) : report ? (
        <div className="flex flex-col gap-6">
          <ReportSummaryCards summary={report.summary} />
          <ReportTables report={report} />
        </div>
      ) : null}
    </div>
  );
}
