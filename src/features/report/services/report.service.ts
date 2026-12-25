import { apiFetch } from "@/lib/client";
import type { SalesReportResponse, SalesReportType } from "@/types/report";

export async function getSalesReport(
  from: string,
  to: string,
): Promise<SalesReportType> {
  const params = new URLSearchParams({ from, to });
  const res = await apiFetch<SalesReportResponse>(
    `/admin/reports/sales?${params.toString()}`,
    { cache: "no-store" },
  );

  return res.data;
}
