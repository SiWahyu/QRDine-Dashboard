import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import {
  ApiErrorBody,
  isRestaurantInactiveResponse,
  isSubscriptionExpiredResponse,
} from "@/lib/api-error";
import { clearAuthSession } from "@/lib/auth-session";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ orderNumber: string }> },
) {
  const { orderNumber } = await params;

  const token = (await cookies()).get("auth_token")?.value;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/cashier/orders/${encodeURIComponent(orderNumber)}`,
    {
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    },
  );

  const body = await res.json().catch(() => ({}));

  if (
    isRestaurantInactiveResponse(res.status, body as ApiErrorBody) ||
    isSubscriptionExpiredResponse(res.status, body as ApiErrorBody)
  ) {
    await clearAuthSession();

    const response = NextResponse.json(body, {
      status: 403,
    });

    response.cookies.delete("auth_token");

    return response;
  }

  if (res.status === 401) {
    const response = NextResponse.json(body, {
      status: 401,
    });

    response.cookies.delete("auth_token");

    return response;
  }

  return NextResponse.json(body, {
    status: res.status,
  });
}
