import Link from "next/link";
import { Plus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { RestaurantList } from "@/features/superadmin/components/RestaurantList";
import { getRestaurants } from "@/features/superadmin/services/restaurant.service";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    search?: string;
    is_active?: string;
  }>;
}) {
  const params = await searchParams;

  const parsedPage = Number(params.page);
  const page =
    Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const search = typeof params.search === "string" ? params.search.trim() : "";
  const is_active =
    params.is_active === "1"
      ? true
      : params.is_active === "0"
        ? false
        : undefined;

  const res = await getRestaurants({
    page,
    search,
    is_active,
    per_page: 10,
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Restaurants</h1>
          <p className="text-sm text-muted-foreground">
            Kelola restoran tenant di platform.
          </p>
        </div>

        <Link
          href="/superadmin/restaurants/create"
          className={buttonVariants()}
        >
          <Plus />
          Restoran baru
        </Link>
      </div>

      <RestaurantList
        restaurants={res.data}
        meta={res.meta}
        filters={{ search, is_active }}
      />
    </div>
  );
}
