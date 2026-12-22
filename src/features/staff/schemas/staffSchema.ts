import { z } from "zod";
import { STAFF_ROLES } from "@/types/staff";

const nameSchema = z
  .string()
  .trim()
  .min(1, "Name is required")
  .max(100, "Name must be at most 100 characters");

const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required")
  .email("Invalid email format");

const roleSchema = z.enum(STAFF_ROLES);

export const createStaffSchema = z
  .object({
    name: nameSchema,
    email: emailSchema,
    role: roleSchema,
    password: z
      .string()
      .min(8, "Password must be at least 8 characters"),
    password_confirmation: z
      .string()
      .min(1, "Password confirmation is required"),
  })
  .refine((data) => data.password === data.password_confirmation, {
    path: ["password_confirmation"],
    message: "Passwords do not match",
  });

export const updateStaffSchema = z
  .object({
    name: nameSchema,
    email: emailSchema,
    role: roleSchema,
    password: z.string().optional(),
    password_confirmation: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const password = data.password ?? "";
    const confirmation = data.password_confirmation ?? "";

    if (!password && !confirmation) return;

    if (!password) {
      ctx.addIssue({
        code: "custom",
        path: ["password"],
        message: "Password is required when confirmation is filled",
      });
      return;
    }

    if (password.length < 8) {
      ctx.addIssue({
        code: "custom",
        path: ["password"],
        message: "Password must be at least 8 characters",
      });
    }

    if (password !== confirmation) {
      ctx.addIssue({
        code: "custom",
        path: ["password_confirmation"],
        message: "Passwords do not match",
      });
    }
  });

export type CreateStaffFormValues = z.infer<typeof createStaffSchema>;
export type UpdateStaffFormValues = z.infer<typeof updateStaffSchema>;
