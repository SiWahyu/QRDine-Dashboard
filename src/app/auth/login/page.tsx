import { LoginForm } from "@/features/auth/components/LoginForm";
import { SUBSCRIPTION_EXPIRED_MESSAGE } from "@/lib/api-error";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string; message?: string }>;
}) {
  const { reason, message } = await searchParams;

  let initialError: string | null = null;

  if (reason === "no_restaurant") {
    initialError = "Akun tidak terhubung ke restoran";
  } else if (reason === "invalid_role") {
    initialError = "Role akun ini tidak dapat mengakses dashboard.";
  } else if (reason === "session_expired") {
    initialError = "Sesi telah berakhir. Silakan login kembali.";
  } else if (reason === "subscription_expired") {
    initialError = SUBSCRIPTION_EXPIRED_MESSAGE;
  } else if (reason === "forbidden") {
    initialError = message || "Akses ditolak";
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <LoginForm initialError={initialError} />
      </div>
    </div>
  );
}
