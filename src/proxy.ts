import { NextRequest, NextResponse } from "next/server";
import {
  isRestaurantInactiveResponse,
  isSubscriptionExpiredResponse,
} from "@/lib/api-error";
import {
  getRoleHomePath,
  hasRestaurant,
  isAppRole,
  isDashboardRole,
  type AppRole,
} from "@/lib/roles";

const ROLE_PREFIX: Record<AppRole, string> = {
  admin: "/dashboard",
  kitchen: "/kitchen",
  cashier: "/cashier",
  super_admin: "/superadmin",
};

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("auth_token")?.value;
  const pathname = request.nextUrl.pathname;

  if (!token) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/me`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));

      if (isRestaurantInactiveResponse(res.status, body)) {
        await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/logout`, {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }).catch(() => {});

        const response = NextResponse.redirect(
          new URL("/restaurant-inactive", request.url),
        );
        response.cookies.delete("auth_token");
        return response;
      }

      if (isSubscriptionExpiredResponse(res.status, body)) {
        await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/logout`, {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }).catch(() => {});

        const response = NextResponse.redirect(
          new URL("/auth/login?reason=subscription_expired", request.url),
        );
        response.cookies.delete("auth_token");
        return response;
      }

      const reason = res.status === 403 ? "forbidden" : "session_expired";
      const message =
        res.status === 403
          ? `&message=${encodeURIComponent(body.message ?? "Akses ditolak")}`
          : "";

      const response = NextResponse.redirect(
        new URL(`/auth/login?reason=${reason}${message}`, request.url),
      );
      response.cookies.delete("auth_token");
      return response;
    }

    const body = await res.json();
    const user = body.user ?? body.data ?? body;
    const role = user?.role;

    if (typeof role !== "string" || !isAppRole(role)) {
      const response = NextResponse.redirect(
        new URL("/auth/login?reason=invalid_role", request.url),
      );
      response.cookies.delete("auth_token");
      return response;
    }

    if (isDashboardRole(role) && !hasRestaurant(user)) {
      const response = NextResponse.redirect(
        new URL("/auth/login?reason=no_restaurant", request.url),
      );
      response.cookies.delete("auth_token");
      return response;
    }

    if (pathname.startsWith(ROLE_PREFIX[role])) {
      return NextResponse.next();
    }

    return NextResponse.redirect(new URL(getRoleHomePath(role), request.url));
  } catch {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }
}

export const config = {
  matcher: [
    "/kitchen/:path*",
    "/dashboard/:path*",
    "/cashier/:path*",
    "/superadmin/:path*",
  ],
};
