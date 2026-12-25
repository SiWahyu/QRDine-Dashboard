"use server";

import { ApiError } from "@/lib/api-error";
import type { PlanType, UpdatePlanPayload } from "@/types/subscription";
import {
  createPlan,
  updatePlan,
} from "../services/plan.service";
import type { PlanFormOutput } from "../schemas/planSchema";

type PlanActionResult =
  | {
      success: true;
      message: string;
      plan: PlanType;
    }
  | {
      success: false;
      message: string;
      errors?: Record<string, string[]>;
    };

export async function createPlanAction(
  data: PlanFormOutput,
): Promise<PlanActionResult> {
  try {
    const res = await createPlan(data);

    return {
      success: true,
      message: res.message ?? "Paket berhasil dibuat.",
      plan: res.data,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        message: error.message,
        errors: error.errors,
      };
    }

    return {
      success: false,
      message: "Gagal membuat paket",
    };
  }
}

export async function updatePlanAction(
  id: number,
  data: UpdatePlanPayload,
): Promise<PlanActionResult> {
  try {
    const res = await updatePlan(id, data);

    return {
      success: true,
      message: res.message ?? "Paket berhasil diperbarui.",
      plan: res.data,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        message: error.message,
        errors: error.errors,
      };
    }

    return {
      success: false,
      message: "Gagal memperbarui paket",
    };
  }
}
