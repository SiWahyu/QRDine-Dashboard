import { z } from "zod";

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const nameSchema = z
  .string()
  .trim()
  .min(1, "Nama paket wajib diisi")
  .max(100, "Nama paket maksimal 100 karakter");

const slugSchema = z
  .string()
  .trim()
  .max(100, "Slug maksimal 100 karakter")
  .refine(
    (value) => value === "" || SLUG_REGEX.test(value),
    "Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung",
  )
  .transform((value) => (value === "" ? null : value));

const priceSchema = z
  .string()
  .trim()
  .min(1, "Harga bulanan wajib diisi")
  .refine(
    (value) => /^\d+$/.test(value),
    "Harga bulanan harus bilangan bulat minimal 0",
  )
  .transform(Number)
  .pipe(z.number().int().min(0, "Harga bulanan minimal 0"));

const optionalLimitSchema = (label: string) =>
  z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^\d+$/.test(value),
      `${label} harus bilangan bulat minimal 0`,
    )
    .transform((value) => (value === "" ? null : Number(value)))
    .pipe(z.number().int().min(0, `${label} minimal 0`).nullable());

export const planFormSchema = z.object({
  name: nameSchema,
  slug: slugSchema,
  price_monthly: priceSchema,
  max_tables: optionalLimitSchema("Batas meja"),
  max_menus: optionalLimitSchema("Batas menu"),
  max_users: optionalLimitSchema("Batas pengguna"),
  is_public: z.boolean(),
  is_active: z.boolean(),
});

export type PlanFormInput = z.input<typeof planFormSchema>;
export type PlanFormOutput = z.output<typeof planFormSchema>;
