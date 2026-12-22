import { z } from "zod";

const percentageSchema = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .refine(
      (value) => /^\d+(\.\d+)?$/.test(value),
      `${label} must be a valid number`,
    )
    .transform(Number)
    .pipe(
      z
        .number()
        .min(0, `${label} must be at least 0`)
        .max(100, `${label} must be at most 100`),
    );

export const updateOwnRestaurantSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Restaurant name is required")
    .max(100, "Restaurant name must be at most 100 characters"),
  tax_percentage: percentageSchema("Tax percentage"),
  service_charge: percentageSchema("Service charge"),
  phone: z
    .string()
    .trim()
    .max(30, "Phone must be at most 30 characters")
    .optional(),
  address: z
    .string()
    .trim()
    .max(255, "Address must be at most 255 characters")
    .optional(),
});

export type UpdateOwnRestaurantFormInput = z.input<
  typeof updateOwnRestaurantSchema
>;
export type UpdateOwnRestaurantFormOutput = z.output<
  typeof updateOwnRestaurantSchema
>;
