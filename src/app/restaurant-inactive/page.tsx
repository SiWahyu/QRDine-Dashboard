import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ClearInactiveSession } from "@/features/auth/components/ClearInactiveSession";
import {
  RESTAURANT_INACTIVE_DESCRIPTION,
  RESTAURANT_INACTIVE_MESSAGE,
} from "@/lib/api-error";

export default function RestaurantInactivePage() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-muted p-6">
      <ClearInactiveSession />
      <div className="w-full max-w-md rounded-xl border bg-background p-8 text-center shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">
          Restoran Dinonaktifkan
        </h1>

        <p className="mt-3 text-sm text-muted-foreground">
          {RESTAURANT_INACTIVE_MESSAGE}. {RESTAURANT_INACTIVE_DESCRIPTION}
        </p>

        <Link
          href="/auth/login"
          className={`${buttonVariants({ size: "lg" })} mt-6 w-full`}
        >
          Kembali ke Login
        </Link>
      </div>
    </div>
  );
}
