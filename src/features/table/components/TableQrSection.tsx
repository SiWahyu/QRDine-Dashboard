"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Loader2, Printer, RefreshCw } from "lucide-react";
import { ReactQRCode } from "@lglab/react-qr-code";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCustomerAppBaseUrl, getTableQrUrl } from "@/lib/table-qr";
import { useCurrentUser } from "@/providers/UserProvider";
import type { TableType } from "@/types/table";
import { regenerateTableTokenAction } from "../actions/table-action";

type PrintScope = "all" | number | null;

function QrPrintCard({
  table,
  restaurantName,
}: {
  table: TableType;
  restaurantName: string;
}) {
  const qrValue = getTableQrUrl(table.token);

  return (
    <div className="qr-print-card">
      <p className="text-sm font-medium uppercase tracking-wide">
        {restaurantName}
      </p>
      <p className="mt-2 text-4xl font-bold">Meja {table.number}</p>
      {qrValue ? (
        <div className="mt-5 flex justify-center">
          <ReactQRCode
            value={qrValue}
            size={220}
            background="#ffffff"
            dataModulesSettings={{ color: "#000000" }}
          />
        </div>
      ) : (
        <p className="mt-5 text-sm">QR belum dikonfigurasi.</p>
      )}
      <p className="mt-4 text-sm">Scan untuk melihat menu</p>
    </div>
  );
}

export function TableQrSection({ tables }: { tables: TableType[] }) {
  const router = useRouter();
  const user = useCurrentUser();
  const [printScope, setPrintScope] = useState<PrintScope>(null);
  const [resetTarget, setResetTarget] = useState<TableType | null>(null);
  const [isResetting, setIsResetting] = useState(false);

  const baseUrl = getCustomerAppBaseUrl();
  const restaurantName = user.restaurant_name ?? "QRDine";

  const printTables = useMemo(() => {
    if (!printScope) return [];
    if (printScope === "all") return tables;

    return tables.filter((table) => table.id === printScope);
  }, [printScope, tables]);

  useEffect(() => {
    if (!printScope) return;

    document.body.classList.add("qr-print-active");

    const frame = window.requestAnimationFrame(() => {
      window.print();
      document.body.classList.remove("qr-print-active");
      setPrintScope(null);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.classList.remove("qr-print-active");
    };
  }, [printScope]);

  const handleResetToken = async () => {
    if (!resetTarget) return;

    setIsResetting(true);
    const result = await regenerateTableTokenAction(resetTarget.id);
    setIsResetting(false);

    if (!result.success) {
      toast.error(result.message, { position: "top-right" });
      return;
    }

    toast.success(result.message, { position: "top-right" });
    setResetTarget(null);
    router.refresh();
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-4">
          <div>
            <CardTitle>QR Meja</CardTitle>
            <CardDescription>
              Tampilkan dan cetak QR untuk setiap meja. Cetak semua sekaligus
              untuk ditempel di meja.
            </CardDescription>
          </div>
          <Button
            type="button"
            onClick={() => setPrintScope("all")}
            disabled={tables.length === 0 || !baseUrl}
          >
            <Printer />
            Cetak Semua
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {!baseUrl && (
            <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm text-amber-700 dark:text-amber-400">
              Atur{" "}
              <code className="rounded bg-background/60 px-1 py-0.5 text-xs">
                NEXT_PUBLIC_CUSTOMER_APP_URL
              </code>{" "}
              untuk membuat QR meja.
            </p>
          )}

          {tables.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              Belum ada meja. Buat meja terlebih dahulu untuk membuat QR.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {tables.map((table) => {
                const qrValue = getTableQrUrl(table.token);

                return (
                  <div
                    key={table.id}
                    className="flex flex-col items-center gap-3 rounded-xl border bg-background p-4 text-center"
                  >
                    <p className="text-sm font-medium">Meja {table.number}</p>
                    {qrValue ? (
                      <div className="rounded-xl bg-white p-2">
                        <ReactQRCode
                          value={qrValue}
                          size={160}
                          background="#ffffff"
                          dataModulesSettings={{ color: "#000000" }}
                        />
                      </div>
                    ) : (
                      <div className="flex size-40 items-center justify-center rounded-xl border border-dashed text-xs text-muted-foreground">
                        QR belum tersedia
                      </div>
                    )}
                    <div className="flex w-full flex-col gap-2 sm:flex-row">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => setPrintScope(table.id)}
                        disabled={!qrValue}
                      >
                        <Printer />
                        Cetak
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="flex-1 text-destructive hover:text-destructive"
                        onClick={() => setResetTarget(table)}
                      >
                        <RefreshCw />
                        Reset Token
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog.Root
        open={resetTarget !== null}
        onOpenChange={(open) => {
          if (!open && !isResetting) setResetTarget(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-card p-6 text-card-foreground shadow-lg ring-1 ring-foreground/10 transition duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <Dialog.Title className="text-base font-semibold">
              Reset token meja?
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-sm text-muted-foreground">
              QR lama untuk meja {resetTarget?.number} akan langsung tidak
              berlaku. Cetak dan pasang QR baru setelah reset.
            </Dialog.Description>

            <div className="mt-6 flex justify-end gap-2">
              <Dialog.Close
                render={
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isResetting}
                  />
                }
              >
                Batal
              </Dialog.Close>
              <Button
                type="button"
                variant="destructive"
                onClick={handleResetToken}
                disabled={isResetting}
              >
                {isResetting && <Loader2 className="animate-spin" />}
                Reset Token
              </Button>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>

      {printScope &&
        createPortal(
          <div
            className={
              printTables.length === 1
                ? "qr-print-area qr-print-single"
                : "qr-print-area"
            }
          >
            {printTables.map((table) => (
              <QrPrintCard
                key={table.id}
                table={table}
                restaurantName={restaurantName}
              />
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}
