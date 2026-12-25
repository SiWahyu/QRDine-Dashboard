export type SubscriptionStatus = "trial" | "active" | "grace" | "expired";

export type SubscriptionUpdateStatus = "active" | "trial" | "canceled";

export interface SubscriptionPlan {
  id: number;
  name: string;
  slug: string;
  price_monthly: number;
  max_tables: number | null;
  max_menus: number | null;
  max_users: number | null;
  is_public: boolean;
  is_active: boolean;
}

export type PlanType = SubscriptionPlan;

export interface SubscriptionUsage {
  tables: number;
  menus: number;
  users: number;
}

export interface SubscriptionLimits {
  max_tables: number | null;
  max_menus: number | null;
  max_users: number | null;
}

export interface SubscriptionSummary {
  plan: PlanType | null;
  status: SubscriptionStatus;
  period_end: string | null;
  days_remaining: number | null;
  usage: SubscriptionUsage;
  limits: SubscriptionLimits;
}

export interface SubscriptionPayment {
  id: number;
  amount: number;
  months: number;
  paid_at: string | null;
  method: string;
  reference: string | null;
  notes: string | null;
  recorded_by: {
    id: number;
    name: string;
  } | null;
  created_at: string | null;
}

export interface SuperAdminSubscriptionDetail extends SubscriptionSummary {
  restaurant: {
    id: number;
    name: string;
    slug: string;
    is_active: boolean;
  };
  payments: SubscriptionPayment[];
}

export interface PlanListResponse {
  data: PlanType[];
}

export interface PlanResponse {
  message?: string;
  data: PlanType;
}

export interface SuperAdminSubscriptionResponse {
  message?: string;
  data: SuperAdminSubscriptionDetail;
}

export interface AdminSubscriptionResponse {
  data: SubscriptionSummary;
}

export interface CreatePlanPayload {
  name: string;
  slug?: string | null;
  price_monthly: number;
  max_tables: number | null;
  max_menus: number | null;
  max_users: number | null;
  is_public: boolean;
  is_active: boolean;
}

export interface UpdatePlanPayload {
  name?: string;
  slug?: string;
  price_monthly?: number;
  max_tables?: number | null;
  max_menus?: number | null;
  max_users?: number | null;
  is_public?: boolean;
  is_active?: boolean;
}

export interface UpdateSubscriptionPayload {
  plan_id: number;
  status: SubscriptionUpdateStatus;
  trial_ends_at?: string;
  current_period_end?: string | null;
  notes?: string;
}

export interface RecordSubscriptionPaymentPayload {
  amount: number;
  months: number;
  method: string;
  paid_at?: string;
  reference?: string;
  notes?: string;
}
