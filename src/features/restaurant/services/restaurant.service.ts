import { apiFetch } from "@/lib/client";
import type {
  RestaurantGetResponse,
  RestaurantResponse,
  RestaurantType,
} from "@/types/restaurant";
import type { UpdateOwnRestaurantFormOutput } from "../schemas/restaurantSchema";

export interface UpdateOwnRestaurantPayload {
  name: string;
  tax_percentage: number;
  service_charge: number;
  phone: string | null;
  address: string | null;
}

export async function getRestaurant(): Promise<RestaurantType> {
  const res = await apiFetch<RestaurantGetResponse>("/admin/restaurant", {
    cache: "no-store",
  });

  return "data" in res ? res.data : res;
}

export async function updateRestaurant(data: UpdateOwnRestaurantPayload) {
  return apiFetch<RestaurantResponse>("/admin/restaurant", {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function toUpdateOwnRestaurantPayload(
  data: UpdateOwnRestaurantFormOutput,
): UpdateOwnRestaurantPayload {
  return {
    name: data.name,
    tax_percentage: data.tax_percentage,
    service_charge: data.service_charge,
    phone: data.phone || null,
    address: data.address || null,
  };
}
