import { apiFetch } from "@/lib/client";
import type {
  CreateRestaurantPayload,
  SuperAdminRestaurantListResponse,
  SuperAdminRestaurantResponse,
  UpdateRestaurantPayload,
} from "@/types/superadmin";

export interface GetRestaurantsParams {
  page?: number;
  search?: string;
  is_active?: boolean;
  per_page?: number;
}

export async function getRestaurants(params: GetRestaurantsParams = {}) {
  const searchParams = new URLSearchParams();

  if (params.page) searchParams.set("page", String(params.page));
  if (params.search) searchParams.set("search", params.search);
  if (params.is_active !== undefined) {
    searchParams.set("is_active", params.is_active ? "1" : "0");
  }
  if (params.per_page) searchParams.set("per_page", String(params.per_page));

  const query = searchParams.toString();

  return apiFetch<SuperAdminRestaurantListResponse>(
    `/superadmin/restaurants${query ? `?${query}` : ""}`,
    { cache: "no-store" },
  );
}

export async function getRestaurantById(id: string) {
  const res = await apiFetch<SuperAdminRestaurantResponse>(
    `/superadmin/restaurants/${id}`,
    { cache: "no-store" },
  );

  return res.data;
}

export async function createRestaurant(data: CreateRestaurantPayload) {
  return apiFetch<SuperAdminRestaurantResponse>("/superadmin/restaurants", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateRestaurant(
  id: number,
  data: UpdateRestaurantPayload,
) {
  return apiFetch<SuperAdminRestaurantResponse>(
    `/superadmin/restaurants/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(data),
    },
  );
}

export async function updateRestaurantStatus(
  id: number,
  isActive: boolean,
) {
  return apiFetch<SuperAdminRestaurantResponse>(
    `/superadmin/restaurants/${id}/status`,
    {
      method: "PATCH",
      body: JSON.stringify({ is_active: isActive }),
    },
  );
}
