import type { SubscriptionSummary } from "./subscription";

export interface SuperAdminRestaurantOwner {
  id: number;
  name: string;
  email: string;
}

export interface SuperAdminRestaurantType {
  id: number;
  name: string;
  slug: string;
  logo: string | null;
  tax_percentage: number;
  service_charge: number;
  phone: string | null;
  address: string | null;
  is_active: boolean;
  timezone: string;
  owner_id: number | null;
  owner?: SuperAdminRestaurantOwner | null;
  tables_count: number;
  menus_count: number;
  users_count: number;
  orders_count: number;
  subscription?: SubscriptionSummary | null;
  created_at: string | null;
  last_order_at?: string | null;
}

export interface SuperAdminPaginationLink {
  url: string | null;
  label: string | null;
  active: boolean;
}

export interface SuperAdminPaginationMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  links: SuperAdminPaginationLink[];
  path: string;
  per_page: number;
  to: number | null;
  total: number;
}

export interface SuperAdminPaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

export interface SuperAdminRestaurantListResponse {
  data: SuperAdminRestaurantType[];
  links: SuperAdminPaginationLinks;
  meta: SuperAdminPaginationMeta;
}

export interface SuperAdminRestaurantResponse {
  message?: string;
  data: SuperAdminRestaurantType;
}

export interface CreateRestaurantPayload {
  name: string;
  tax_percentage: number;
  service_charge: number;
  phone?: string;
  address?: string;
  owner_name: string;
  owner_email: string;
  owner_password: string;
}

export interface UpdateRestaurantPayload {
  name?: string;
  tax_percentage?: number;
  service_charge?: number;
  phone?: string;
  address?: string;
  timezone?: string;
}
