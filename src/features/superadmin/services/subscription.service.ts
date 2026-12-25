import { apiFetch } from "@/lib/client";
import type {
  RecordSubscriptionPaymentPayload,
  SuperAdminSubscriptionDetail,
  SuperAdminSubscriptionResponse,
  UpdateSubscriptionPayload,
} from "@/types/subscription";

export async function getRestaurantSubscription(
  restaurantId: string | number,
): Promise<SuperAdminSubscriptionDetail> {
  const res = await apiFetch<SuperAdminSubscriptionResponse>(
    `/superadmin/restaurants/${restaurantId}/subscription`,
    { cache: "no-store" },
  );

  return res.data;
}

export async function updateRestaurantSubscription(
  restaurantId: string | number,
  data: UpdateSubscriptionPayload,
) {
  return apiFetch<SuperAdminSubscriptionResponse>(
    `/superadmin/restaurants/${restaurantId}/subscription`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
  );
}

export async function recordSubscriptionPayment(
  restaurantId: string | number,
  data: RecordSubscriptionPaymentPayload,
) {
  return apiFetch<SuperAdminSubscriptionResponse>(
    `/superadmin/restaurants/${restaurantId}/subscription/payments`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
  );
}
