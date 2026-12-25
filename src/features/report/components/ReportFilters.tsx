"use client";

import { useTransition, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CalendarDays, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getPresetRange,
  REPORT_PRESETS,
  type ReportPreset,
} from "@/features/report/utils/date-range";

export function ReportFilters({ from, to }: { from: string; to: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const activePreset =
    REPORT_PRESETS.find((preset) => {
      const range = getPresetRange(preset.key);
      return range.from === from && range.to === to;
    })?.key ?? null;

  const navigate = (nextFrom: string, nextTo: string) => {
    const params = new URLSearchParams({ from: nextFrom, to: nextTo });
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    navigate(
      String(formData.get("from") ?? ""),
      String(formData.get("to") ?? ""),
    );
  };

  const handlePresetClick = (preset: ReportPreset) => {
    const range = getPresetRange(preset);
    navigate(range.from, range.to);
  };

  return (
    <section className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <CalendarDays className="size-4" />
          </div>
          <div>
            <p className="text-sm font-medium">Periode Laporan</p>
            <p className="text-xs text-muted-foreground">
              Pilih rentang tanggal, maksimal 366 hari.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {REPORT_PRESETS.map((preset) => (
            <Button
              key={preset.key}
              type="button"
              size="sm"
              variant={activePreset === preset.key ? "default" : "ghost"}
              aria-pressed={activePreset === preset.key}
              disabled={isPending}
              onClick={() => handlePresetClick(preset.key)}
            >
              {preset.label}
            </Button>
          ))}
        </div>
      </div>

      <form
        key={`${from}-${to}`}
        onSubmit={handleSubmit}
        className="mt-4 grid gap-3 border-t pt-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="report-from">Dari Tanggal</Label>
          <Input
            id="report-from"
            name="from"
            type="date"
            defaultValue={from}
            required
            className="h-9"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="report-to">Sampai Tanggal</Label>
          <Input
            id="report-to"
            name="to"
            type="date"
            defaultValue={to}
            required
            className="h-9"
          />
        </div>

        <Button type="submit" className="h-9 px-4" disabled={isPending}>
          {isPending && <Loader2 className="animate-spin" />}
          Terapkan
        </Button>
      </form>
    </section>
  );
}
