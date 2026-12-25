"use client";

import { logoutAction } from "@/features/auth/actions/auth-action";

export async function redirectToSubscriptionExpired() {
  try {
    await logoutAction();
  } catch {}

  if (typeof window !== "undefined") {
    window.location.replace("/auth/login?reason=subscription_expired");
  }
}
