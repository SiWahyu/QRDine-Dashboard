import { apiFetch } from "@/lib/client";
import type {
  PlanListResponse,
  PlanResponse,
  PlanType,
  UpdatePlanPayload,
} from "@/types/subscription";

export async function getPlans(): Promise<PlanType[]> {
  const res = await apiFetch<PlanListResponse>("/superadmin/plans", {
    cache: "no-store",
  });

  return res.data;
}

export async function getPlanById(id: string): Promise<PlanType> {
  const res = await apiFetch<PlanResponse>(`/superadmin/plans/${id}`, {
    cache: "no-store",
  });

  return res.data;
}

export async function createPlan(data: {
  name: string;
  slug?: string | null;
  price_monthly: number;
  max_tables: number | null;
  max_menus: number | null;
  max_users: number | null;
  is_public: boolean;
  is_active: boolean;
}) {
  return apiFetch<PlanResponse>("/superadmin/plans", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updatePlan(id: number, data: UpdatePlanPayload) {
  return apiFetch<PlanResponse>(`/superadmin/plans/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}
