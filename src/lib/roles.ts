import type { UserType } from "@/types/user";

export const DASHBOARD_ROLES = ["admin", "kitchen", "cashier"] as const;
export const SUPER_ADMIN_ROLE = "super_admin" as const;

export type DashboardRole = (typeof DASHBOARD_ROLES)[number];
export type AppRole = DashboardRole | typeof SUPER_ADMIN_ROLE;

export function isDashboardRole(role: string): role is DashboardRole {
  return (DASHBOARD_ROLES as readonly string[]).includes(role);
}

export function isSuperAdmin(role: string): role is typeof SUPER_ADMIN_ROLE {
  return role === SUPER_ADMIN_ROLE;
}

export function isAppRole(role: string): role is AppRole {
  return isDashboardRole(role) || isSuperAdmin(role);
}

export function getRoleHomePath(role: AppRole) {
  if (role === "admin") return "/dashboard";
  if (role === "kitchen") return "/kitchen/order";
  if (role === "cashier") return "/cashier";
  return "/superadmin";
}

export function hasRestaurant(
  user: Pick<UserType, "restaurant_id">,
): boolean {
  return user.restaurant_id !== null && user.restaurant_id !== undefined;
}
