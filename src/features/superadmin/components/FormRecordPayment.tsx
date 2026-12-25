"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog } from "@base-ui/react/dialog";
import { Check, Loader2, Receipt, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type {
  PlanType,
  RecordSubscriptionPaymentPayload,
} from "@/types/subscription";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { recordSubscriptionPaymentAction } from "../actions/subscription-action";
import {
  recordSubscriptionPaymentSchema,
  type RecordSubscriptionPaymentFormInput,
  type RecordSubscriptionPaymentFormOutput,
} from "../schemas/subscriptionSchema";

export function FormRecordPayment({
  restaurantId,
  plan,
}: {
  restaurantId: number;
  plan: PlanType | null;
}) {
  const router = useRouter();
  const [pendingData, setPendingData] =
    useState<RecordSubscriptionPaymentFormOutput | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const today = new Date().toISOString().slice(0, 10);

  const form = useForm<
    RecordSubscriptionPaymentFormInput,
    unknown,
    RecordSubscriptionPaymentFormOutput
  >({
    resolver: zodResolver(recordSubscriptionPaymentSchema),
    defaultValues: {
      amount: plan ? String(plan.price_monthly) : "",
      months: "1",
      method: "",
      paid_at: today,
      reference: "",
      notes: "",
    },
  });

  const onSubmit = (data: RecordSubscriptionPaymentFormOutput) => {
    setPendingData(data);
  };

  const handleConfirm = async () => {
    if (!pendingData) return;

    setIsSubmitting(true);

    const payload: RecordSubscriptionPaymentPayload = {
      amount: pendingData.amount,
      months: pendingData.months,
      method: pendingData.method,
      ...(pendingData.paid_at ? { paid_at: pendingData.paid_at } : {}),
      ...(pendingData.reference ? { reference: pendingData.reference } : {}),
      ...(pendingData.notes ? { notes: pendingData.notes } : {}),
    };

    const result = await recordSubscriptionPaymentAction(
      restaurantId,
      payload,
    );

    setIsSubmitting(false);
    setPendingData(null);

    if (!result.success) {
      toast.error(result.message, { position: "top-right" });

      if (result.errors) {
        for (const [field, messages] of Object.entries(result.errors)) {
          if (field in form.getValues() && messages[0]) {
            form.setError(
              field as keyof RecordSubscriptionPaymentFormInput,
              {
                type: "server",
                message: messages[0],
              },
            );
          }
        }
      }

      return;
    }

    form.reset();
    toast.success(result.message, { position: "top-right" });
    router.refresh();
  };

  if (!plan) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Catat pembayaran manual</CardTitle>
          <CardDescription>
            Catat pembayaran untuk memperpanjang masa aktif langganan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Perbarui langganan dan pilih paket terlebih dahulu sebelum mencatat
            pembayaran.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Catat pembayaran manual</CardTitle>
          <CardDescription>
            Pembayaran yang dicatat akan memperpanjang masa aktif langganan dan
            mengaktifkan status langganan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            id="record-payment-form"
            className="flex flex-col gap-6"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <FieldGroup>
                <Controller
                  name="amount"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="payment-amount">
                        Jumlah <span className="text-destructive">*</span>
                      </FieldLabel>
                      <Input
                        {...field}
                        id="payment-amount"
                        type="number"
                        min="0"
                        step="1"
                        aria-invalid={fieldState.invalid}
                        placeholder={String(plan.price_monthly)}
                        disabled={isSubmitting}
                      />
                      <FieldDescription>Dalam Rupiah (IDR).</FieldDescription>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>

              <FieldGroup>
                <Controller
                  name="months"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="payment-months">
                        Jumlah bulan{" "}
                        <span className="text-destructive">*</span>
                      </FieldLabel>
                      <Input
                        {...field}
                        id="payment-months"
                        type="number"
                        min="1"
                        max="120"
                        step="1"
                        aria-invalid={fieldState.invalid}
                        placeholder="1"
                        disabled={isSubmitting}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>

              <FieldGroup>
                <Controller
                  name="method"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="payment-method">
                        Metode <span className="text-destructive">*</span>
                      </FieldLabel>
                      <Input
                        {...field}
                        id="payment-method"
                        type="text"
                        maxLength={50}
                        aria-invalid={fieldState.invalid}
                        placeholder="Transfer bank, tunai, dll."
                        disabled={isSubmitting}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>

              <FieldGroup>
                <Controller
                  name="paid_at"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="payment-paid-at">
                        Tanggal bayar
                      </FieldLabel>
                      <Input
                        {...field}
                        id="payment-paid-at"
                        type="date"
                        aria-invalid={fieldState.invalid}
                        disabled={isSubmitting}
                      />
                      <FieldDescription>
                        Kosongkan untuk menggunakan waktu saat ini.
                      </FieldDescription>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>

              <FieldGroup className="sm:col-span-2">
                <Controller
                  name="reference"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="payment-reference">
                        Referensi
                      </FieldLabel>
                      <Input
                        {...field}
                        id="payment-reference"
                        type="text"
                        maxLength={255}
                        aria-invalid={fieldState.invalid}
                        placeholder="Nomor transaksi atau bukti bayar"
                        disabled={isSubmitting}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>

              <FieldGroup className="sm:col-span-2">
                <Controller
                  name="notes"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="payment-notes">Catatan</FieldLabel>
                      <Textarea
                        {...field}
                        id="payment-notes"
                        rows={3}
                        maxLength={2000}
                        aria-invalid={fieldState.invalid}
                        placeholder="Catatan tambahan pembayaran"
                        disabled={isSubmitting}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>
            </div>
          </form>
        </CardContent>
        <CardFooter className="justify-start gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
            disabled={isSubmitting}
            className="px-6"
          >
            {isSubmitting ? <Loader2 className="animate-spin" /> : <RotateCcw />}
            Reset
          </Button>
          <Button
            type="submit"
            form="record-payment-form"
            disabled={isSubmitting}
            className="px-6"
          >
            {isSubmitting ? <Loader2 className="animate-spin" /> : <Receipt />}
            {isSubmitting ? "Menyimpan..." : "Catat Pembayaran"}
          </Button>
        </CardFooter>
      </Card>

      <Dialog.Root
        open={pendingData !== null}
        onOpenChange={(open) => {
          if (!open && !isSubmitting) setPendingData(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-card p-6 text-card-foreground shadow-lg ring-1 ring-foreground/10 transition duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <Dialog.Title className="text-base font-semibold">
              Konfirmasi pembayaran
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-sm text-muted-foreground">
              {pendingData &&
                `Catat pembayaran ${currencyFormatter(pendingData.amount)} untuk ${pendingData.months} bulan via ${pendingData.method}? Masa aktif langganan akan diperpanjang sebanyak ${pendingData.months} bulan dan status langganan menjadi aktif.`}
            </Dialog.Description>

            <div className="mt-6 flex justify-end gap-2">
              <Dialog.Close
                render={
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isSubmitting}
                  />
                }
              >
                Batal
              </Dialog.Close>
              <Button
                type="button"
                onClick={handleConfirm}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <Check />
                )}
                Catat Pembayaran
              </Button>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
