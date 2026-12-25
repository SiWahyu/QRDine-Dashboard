export type ReportPreset = "today" | "last7" | "thisMonth";

export const REPORT_PRESETS: { key: ReportPreset; label: string }[] = [
  { key: "today", label: "Hari Ini" },
  { key: "last7", label: "7 Hari Terakhir" },
  { key: "thisMonth", label: "Bulan Ini" },
];

export function formatDateInput(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getPresetRange(
  preset: ReportPreset,
  baseDate: Date = new Date(),
) {
  const to = formatDateInput(baseDate);

  if (preset === "today") {
    return { from: to, to };
  }

  if (preset === "last7") {
    const fromDate = new Date(
      baseDate.getFullYear(),
      baseDate.getMonth(),
      baseDate.getDate() - 6,
    );

    return { from: formatDateInput(fromDate), to };
  }

  const fromDate = new Date(baseDate.getFullYear(), baseDate.getMonth(), 1);

  return { from: formatDateInput(fromDate), to };
}

export function resolveReportDateRange(params: {
  from?: string;
  to?: string;
}) {
  const fallback = getPresetRange("last7");

  return {
    from: params.from ?? fallback.from,
    to: params.to ?? fallback.to,
  };
}
