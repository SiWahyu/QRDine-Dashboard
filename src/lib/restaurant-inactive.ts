"use client";

import { logoutAction } from "@/features/auth/actions/auth-action";

export async function redirectToRestaurantInactive() {
  try {
    await logoutAction();
  } catch {}

  if (typeof window !== "undefined") {
    window.location.replace("/restaurant-inactive");
  }
}
