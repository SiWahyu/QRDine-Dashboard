"use server";

import { ApiError } from "@/lib/api-error";
import type { SuperAdminRestaurantType } from "@/types/superadmin";
import type {
  CreateRestaurantFormOutput,
  UpdateRestaurantFormOutput,
} from "../schemas/restaurantSchema";
import {
  createRestaurant,
  updateRestaurant,
  updateRestaurantStatus,
} from "../services/restaurant.service";

type RestaurantActionFailure = {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
};

type RestaurantActionSuccess = {
  success: true;
  message: string;
  restaurant: SuperAdminRestaurantType;
};

export async function createRestaurantAction(
  data: CreateRestaurantFormOutput,
): Promise<RestaurantActionSuccess | RestaurantActionFailure> {
  try {
    const res = await createRestaurant(data);

    return {
      success: true,
      message: res.message ?? "Restaurant created successfully.",
      restaurant: res.data,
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
      message: "Failed to create restaurant",
    };
  }
}

export async function updateRestaurantAction(
  id: number,
  data: UpdateRestaurantFormOutput,
): Promise<RestaurantActionSuccess | RestaurantActionFailure> {
  try {
    const res = await updateRestaurant(id, data);

    return {
      success: true,
      message: res.message ?? "Restaurant updated successfully.",
      restaurant: res.data,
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
      message: "Failed to update restaurant",
    };
  }
}

export async function updateRestaurantStatusAction(
  id: number,
  isActive: boolean,
): Promise<
  | RestaurantActionSuccess
  | { success: false; message: string }
> {
  try {
    const res = await updateRestaurantStatus(id, isActive);

    return {
      success: true,
      message: res.message ?? "Restaurant status updated successfully.",
      restaurant: res.data,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: false,
      message: "Failed to update restaurant status",
    };
  }
}
