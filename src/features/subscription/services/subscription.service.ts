import { cache } from "react";

import { apiFetch } from "@/lib/client";
import type {
  AdminSubscriptionResponse,
  SubscriptionSummary,
} from "@/types/subscription";

export const getAdminSubscription = cache(
  async (): Promise<SubscriptionSummary> => {
    const res = await apiFetch<AdminSubscriptionResponse>(
      "/admin/subscription",
      { cache: "no-store" },
    );

    return res.data;
  },
);
