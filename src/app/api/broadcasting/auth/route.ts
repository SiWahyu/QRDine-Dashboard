import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import {
  ApiErrorBody,
  isRestaurantInactiveResponse,
  isSubscriptionExpiredResponse,
} from "@/lib/api-error";
import { clearAuthSession } from "@/lib/auth-session";

export async function POST(request: NextRequest) {
  const token = (await cookies()).get("auth_token")?.value;

  if (!token) {
    return NextResponse.json({ message: "Unauthenticated." }, { status: 401 });
  }

  const contentType =
    request.headers.get("content-type") ??
    "application/x-www-form-urlencoded";

  const body = await request.text();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/broadcasting/auth`,
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": contentType,
        Authorization: `Bearer ${token}`,
      },
      body,
    },
  );

  const responseBody = await res.text();
  const responseContentType =
    res.headers.get("content-type") ?? "application/json";

  let parsedBody: ApiErrorBody | undefined;

  try {
    parsedBody = JSON.parse(responseBody) as ApiErrorBody;
  } catch {}

  if (
    isRestaurantInactiveResponse(res.status, parsedBody) ||
    isSubscriptionExpiredResponse(res.status, parsedBody)
  ) {
    await clearAuthSession();

    const response = new NextResponse(responseBody, {
      status: 403,
      headers: { "Content-Type": responseContentType },
    });

    response.cookies.delete("auth_token");

    return response;
  }

  if (res.status === 401) {
    const response = new NextResponse(responseBody, {
      status: 401,
      headers: { "Content-Type": responseContentType },
    });

    response.cookies.delete("auth_token");

    return response;
  }

  return new NextResponse(responseBody, {
    status: res.status,
    headers: { "Content-Type": responseContentType },
  });
}
