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
    .pipe(z.number().min(0, `${label} must be at least 0`).max(100, `${label} must be at most 100`));

const baseRestaurantSchema = z.object({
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

export const createRestaurantSchema = baseRestaurantSchema.extend({
  owner_name: z
    .string()
    .trim()
    .min(1, "Owner name is required")
    .max(100, "Owner name must be at most 100 characters"),
  owner_email: z
    .string()
    .trim()
    .min(1, "Owner email is required")
    .email("Invalid email format"),
  owner_password: z
    .string()
    .min(8, "Owner password must be at least 8 characters"),
});

export const updateRestaurantSchema = baseRestaurantSchema.extend({
  timezone: z
    .string()
    .trim()
    .min(1, "Timezone is required")
    .max(100, "Timezone must be at most 100 characters"),
});

export type CreateRestaurantFormInput = z.input<
  typeof createRestaurantSchema
>;
export type CreateRestaurantFormOutput = z.output<
  typeof createRestaurantSchema
>;
export type UpdateRestaurantFormInput = z.input<
  typeof updateRestaurantSchema
>;
export type UpdateRestaurantFormOutput = z.output<
  typeof updateRestaurantSchema
>;
