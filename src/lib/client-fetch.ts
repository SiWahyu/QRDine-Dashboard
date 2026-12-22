import { ApiError, resolveApiErrorMessage } from "./api-error";

export async function clientFetch<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const isFormData = options?.body instanceof FormData;

  const res = await fetch(`/api${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));

    if (res.status === 401 && typeof window !== "undefined") {
      window.location.replace("/auth/login?reason=session_expired");
    }

    throw new ApiError(
      res.status,
      resolveApiErrorMessage(res.status, body),
      body.errors,
    );
  }

  return res.json();
}
