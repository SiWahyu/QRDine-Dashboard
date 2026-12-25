import { z } from "zod";

const dateInputSchema = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || /^\d{4}-\d{2}-\d{2}$/.test(value),
    "Format tanggal tidak valid",
  );

export const updateSubscriptionSchema = z
  .object({
    plan_id: z
      .string()
      .trim()
      .min(1, "Paket wajib dipilih")
      .refine((value) => /^\d+$/.test(value), "Paket tidak valid")
      .transform(Number),
    status: z.enum(["active", "trial", "canceled"]),
    trial_ends_at: dateInputSchema,
    current_period_end: dateInputSchema,
    notes: z
      .string()
      .trim()
      .max(2000, "Catatan maksimal 2000 karakter"),
  })
  .superRefine((data, ctx) => {
    if (data.status === "trial" && !data.trial_ends_at) {
      ctx.addIssue({
        code: "custom",
        path: ["trial_ends_at"],
        message: "Tanggal berakhir trial wajib diisi",
      });
    }
  });

export const recordSubscriptionPaymentSchema = z.object({
  amount: z
    .string()
    .trim()
    .min(1, "Jumlah wajib diisi")
    .refine(
      (value) => /^\d+$/.test(value),
      "Jumlah harus bilangan bulat minimal 0",
    )
    .transform(Number)
    .pipe(z.number().int().min(0, "Jumlah minimal 0")),
  months: z
    .string()
    .trim()
    .min(1, "Jumlah bulan wajib diisi")
    .refine(
      (value) => /^\d+$/.test(value),
      "Jumlah bulan harus bilangan bulat",
    )
    .transform(Number)
    .pipe(
      z
        .number()
        .int()
        .min(1, "Jumlah bulan minimal 1")
        .max(120, "Jumlah bulan maksimal 120"),
    ),
  method: z
    .string()
    .trim()
    .min(1, "Metode pembayaran wajib diisi")
    .max(50, "Metode pembayaran maksimal 50 karakter"),
  paid_at: dateInputSchema,
  reference: z
    .string()
    .trim()
    .max(255, "Referensi maksimal 255 karakter"),
  notes: z
    .string()
    .trim()
    .max(2000, "Catatan maksimal 2000 karakter"),
});

export type UpdateSubscriptionFormInput = z.input<
  typeof updateSubscriptionSchema
>;
export type UpdateSubscriptionFormOutput = z.output<
  typeof updateSubscriptionSchema
>;
export type RecordSubscriptionPaymentFormInput = z.input<
  typeof recordSubscriptionPaymentSchema
>;
export type RecordSubscriptionPaymentFormOutput = z.output<
  typeof recordSubscriptionPaymentSchema
>;
