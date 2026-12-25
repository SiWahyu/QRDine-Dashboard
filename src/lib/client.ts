import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { clearAuthSession } from "./auth-session";
import {
  ApiError,
  isRestaurantInactiveResponse,
  isSubscriptionExpiredResponse,
  resolveApiErrorMessage,
} from "./api-error";

export async function apiFetch<T>(
  path: string,
  options?: RequestInit & { next?: NextFetchRequestConfig },
): Promise<T> {
  const isFormData = options?.body instanceof FormData;

  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api${path}`,
    {
      ...options,
      headers: {
        Accept: "application/json",
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options?.headers,
      },
    },
  );

  if (res.status === 401) {
    try {
      cookieStore.delete("auth_token");
    } catch {}
    redirect("/auth/login?reason=session_expired");
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));

    if (isRestaurantInactiveResponse(res.status, body)) {
      await clearAuthSession();
      redirect("/restaurant-inactive");
    }

    if (isSubscriptionExpiredResponse(res.status, body)) {
      await clearAuthSession();
      redirect("/auth/login?reason=subscription_expired");
    }

    throw new ApiError(
      res.status,
      resolveApiErrorMessage(res.status, body),
      body.errors,
      body.code,
    );
  }

  return res.json() as Promise<T>;
}
