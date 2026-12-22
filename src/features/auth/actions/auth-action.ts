"use server";

import { cookies } from "next/headers";
import { resolveApiErrorMessage } from "@/lib/api-error";
import { hasRestaurant, isAppRole, isDashboardRole } from "@/lib/roles";
import type { UserType } from "@/types/user";

async function revokeToken(token: string) {
  try {
    await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/logout`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
  } catch {}
}

export async function loginAction(credentials: {
  email: string;
  password: string;
}) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(credentials),
    },
  );

  const body = await res.json();

  if (!res.ok) {
    return {
      success: false,
      status: res.status,
      message: resolveApiErrorMessage(res.status, body),
      errors: body.errors,
    };
  }

  const { token } = body.data;

  const cookieStore = await cookies();

  const meRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/me`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const meBody = await meRes.json().catch(() => ({}));

  if (!meRes.ok) {
    await revokeToken(token);
    cookieStore.delete("auth_token");

    return {
      success: false,
      status: meRes.status,
      message:
        meRes.status === 403
          ? resolveApiErrorMessage(meRes.status, meBody)
          : meBody.message ?? "Gagal mengambil data akun",
    };
  }

  const user: UserType = meBody.user ?? meBody.data ?? meBody;

  if (!user?.role || !isAppRole(user.role)) {
    await revokeToken(token);
    cookieStore.delete("auth_token");

    return {
      success: false,
      status: 403,
      message: "Role akun ini tidak dapat mengakses dashboard.",
    };
  }

  if (isDashboardRole(user.role) && !hasRestaurant(user)) {
    await revokeToken(token);
    cookieStore.delete("auth_token");

    return {
      success: false,
      status: 403,
      message: "Akun tidak terhubung ke restoran",
    };
  }

  cookieStore.set("auth_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return {
    success: true,
    user,
  };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (token) {
    await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/logout`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
  }

  cookieStore.delete("auth_token");

  return {
    success: true,
  };
}
