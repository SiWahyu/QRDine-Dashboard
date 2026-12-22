export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(
    status: number,
    message: string,
    errors?: Record<string, string[]>,
  ) {
    super(message);
    this.status = status;
    this.errors = errors;
    this.name = "ApiError";
  }
}

interface ApiErrorBody {
  message?: string;
  errors?: Record<string, string[] | string>;
}

export function resolveApiErrorMessage(
  status: number,
  body?: ApiErrorBody,
): string {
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
