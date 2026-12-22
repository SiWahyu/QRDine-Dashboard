"use server";

import { ApiError } from "@/lib/api-error";
import type { RestaurantType } from "@/types/restaurant";
import type { UpdateOwnRestaurantFormOutput } from "../schemas/restaurantSchema";
import {
  toUpdateOwnRestaurantPayload,
  updateRestaurant,
} from "../services/restaurant.service";

type RestaurantActionSuccess = {
  success: true;
  message: string;
  restaurant: RestaurantType;
};

type RestaurantActionFailure = {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
};

export async function updateOwnRestaurantAction(
  data: UpdateOwnRestaurantFormOutput,
): Promise<RestaurantActionSuccess | RestaurantActionFailure> {
  try {
    const res = await updateRestaurant(toUpdateOwnRestaurantPayload(data));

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
