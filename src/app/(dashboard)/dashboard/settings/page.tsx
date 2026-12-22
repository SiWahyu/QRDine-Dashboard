import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ApiError } from "@/lib/api-error";
import { FormRestaurantSettings } from "@/features/restaurant/components/FormRestaurantSettings";
import { getRestaurant } from "@/features/restaurant/services/restaurant.service";
import type { RestaurantType } from "@/types/restaurant";

export default async function Page() {
  let restaurant: RestaurantType | null = null;
  let loadErrorMessage: string | null = null;

  try {
    restaurant = await getRestaurant();
  } catch (error) {
    if (error instanceof ApiError) {
      loadErrorMessage = error.message;
    } else {
      throw error;
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Pengaturan Restoran
          </h1>
          <p className="text-sm text-muted-foreground">
            Kelola informasi restoran yang tampil untuk pelanggan.
          </p>
        </div>
      </div>

      {restaurant ? (
        <FormRestaurantSettings restaurant={restaurant} />
      ) : (
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Pengaturan restoran belum dapat dimuat</CardTitle>
            <CardDescription>
              {loadErrorMessage ?? "Terjadi kesalahan saat memuat data."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Halaman ini membutuhkan endpoint{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                GET /api/admin/restaurant
              </code>{" "}
              untuk mengisi data awal. Coba muat ulang setelah endpoint
              tersebut tersedia.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
