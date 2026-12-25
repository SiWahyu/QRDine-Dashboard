export const RESTAURANT_INACTIVE_CODE = "restaurant_inactive";
export const RESTAURANT_INACTIVE_BACKEND_MESSAGE = "Restoran tidak aktif";
export const RESTAURANT_INACTIVE_MESSAGE =
  "Restoran Anda sedang dinonaktifkan";
export const RESTAURANT_INACTIVE_DESCRIPTION = "Hubungi pengelola platform.";
export const SUBSCRIPTION_EXPIRED_CODE = "subscription_expired";
export const SUBSCRIPTION_EXPIRED_BACKEND_MESSAGE =
  "Langganan restoran telah berakhir";
export const SUBSCRIPTION_EXPIRED_MESSAGE =
  "Langganan restoran telah berakhir. Hubungi pengelola platform.";
export const PLAN_LIMIT_REACHED_CODE = "plan_limit_reached";

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;
  code?: string;

  constructor(
    status: number,
    message: string,
    errors?: Record<string, string[]>,
    code?: string,
  ) {
    super(message);
    this.status = status;
    this.errors = errors;
    this.code = code;
    this.name = "ApiError";
  }
}

export interface ApiErrorBody {
  message?: string;
  code?: string;
  errors?: Record<string, string[] | string>;
}

export function isRestaurantInactiveResponse(
  status: number,
  body?: ApiErrorBody,
): boolean {
  if (status !== 403) return false;

  return (
    body?.code === RESTAURANT_INACTIVE_CODE ||
    (!body?.code && body?.message === RESTAURANT_INACTIVE_BACKEND_MESSAGE)
  );
}

export function isRestaurantInactive(error: unknown): boolean {
  if (!(error instanceof ApiError)) return false;

  return (
    error.code === RESTAURANT_INACTIVE_CODE ||
    (!error.code &&
      isRestaurantInactiveResponse(error.status, {
        message: error.message,
      }))
  );
}

export function isSubscriptionExpiredResponse(
  status: number,
  body?: ApiErrorBody,
): boolean {
  if (status !== 403) return false;

  return (
    body?.code === SUBSCRIPTION_EXPIRED_CODE ||
    (!body?.code &&
      body?.message === SUBSCRIPTION_EXPIRED_BACKEND_MESSAGE)
  );
}

export function isSubscriptionExpired(error: unknown): boolean {
  if (!(error instanceof ApiError)) return false;

  return (
    error.code === SUBSCRIPTION_EXPIRED_CODE ||
    (!error.code &&
      (isSubscriptionExpiredResponse(error.status, {
        message: error.message,
      }) ||
        error.message === SUBSCRIPTION_EXPIRED_MESSAGE))
  );
}

export function isPlanLimitReached(error: unknown): boolean {
  return error instanceof ApiError && error.code === PLAN_LIMIT_REACHED_CODE;
}

export function resolveApiErrorMessage(
  status: number,
  body?: ApiErrorBody,
): string {
  if (isRestaurantInactiveResponse(status, body)) {
    return RESTAURANT_INACTIVE_MESSAGE;
  }

  if (isSubscriptionExpiredResponse(status, body)) {
    return SUBSCRIPTION_EXPIRED_MESSAGE;
  }

  if (status === 404) return "Data tidak ditemukan";

  if (status === 403) return body?.message || "Akses ditolak";

  if (status === 422) {
    const firstError = body?.errors
      ? Object.values(body.errors)
          .flat()
          .find((value) => typeof value === "string" && value.length > 0)
      : undefined;

    return firstError || body?.message || "Data tidak valid";
  }

  if (status === 401) return body?.message || "Sesi telah berakhir";

  return body?.message || "Request failed";
}
