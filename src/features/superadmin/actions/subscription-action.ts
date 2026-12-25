"use server";

import { ApiError } from "@/lib/api-error";
import type {
  RecordSubscriptionPaymentPayload,
  SuperAdminSubscriptionDetail,
  UpdateSubscriptionPayload,
} from "@/types/subscription";
import {
  recordSubscriptionPayment,
  updateRestaurantSubscription,
} from "../services/subscription.service";

type SubscriptionActionResult =
  | {
      success: true;
      message: string;
      subscription: SuperAdminSubscriptionDetail;
    }
  | {
      success: false;
      message: string;
      errors?: Record<string, string[]>;
    };

export async function updateSubscriptionAction(
  restaurantId: string | number,
  data: UpdateSubscriptionPayload,
): Promise<SubscriptionActionResult> {
  try {
    const res = await updateRestaurantSubscription(restaurantId, data);

    return {
      success: true,
      message: res.message ?? "Langganan berhasil diperbarui.",
      subscription: res.data,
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
      message: "Gagal memperbarui langganan",
    };
  }
}

export async function recordSubscriptionPaymentAction(
  restaurantId: string | number,
  data: RecordSubscriptionPaymentPayload,
): Promise<SubscriptionActionResult> {
  try {
    const res = await recordSubscriptionPayment(restaurantId, data);

    return {
      success: true,
      message: res.message ?? "Pembayaran berhasil dicatat.",
      subscription: res.data,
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
      message: "Gagal mencatat pembayaran",
    };
  }
}
