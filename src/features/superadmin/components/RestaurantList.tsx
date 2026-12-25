"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, InboxIcon, SearchIcon } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SubscriptionStatusBadge } from "@/features/subscription/components/SubscriptionStatusBadge";
import type {
  SuperAdminPaginationMeta,
  SuperAdminRestaurantType,
} from "@/types/superadmin";
import { dateFormatter, dateOnlyFormatter } from "@/utils/dateFormatter";
import { RestaurantStatusBadge } from "./RestaurantStatusBadge";
import { RestaurantStatusToggle } from "./RestaurantStatusToggle";

export interface RestaurantListFilters {
  search: string;
  is_active?: boolean;
}

const FILTER_OPTIONS: { label: string; value?: boolean }[] = [
  { label: "Semua" },
  { label: "Aktif", value: true },
  { label: "Nonaktif", value: false },
];

export function RestaurantList({
  restaurants,
  meta,
  filters,
}: {
  restaurants: SuperAdminRestaurantType[];
  meta: SuperAdminPaginationMeta;
  filters: RestaurantListFilters;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const navigate = (next: {
    search?: string;
    is_active?: boolean;
    page?: number;
  }) => {
    const searchParams = new URLSearchParams();
    const nextSearch = next.search ?? filters.search;
    const nextActive =
      "is_active" in next ? next.is_active : filters.is_active;
    const nextPage = next.page ?? 1;

    if (nextSearch) searchParams.set("search", nextSearch);
    if (nextActive !== undefined) {
      searchParams.set("is_active", nextActive ? "1" : "0");
    }
    if (nextPage > 1) searchParams.set("page", String(nextPage));

    const query = searchParams.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  const isFiltered =
    filters.search.length > 0 || filters.is_active !== undefined;

  return (
    <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
      <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
        <form
          key={filters.search}
          className="relative w-full sm:max-w-xs"
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            const value = String(formData.get("search") ?? "").trim();
            navigate({ search: value });
          }}
        >
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            name="search"
            defaultValue={filters.search}
            maxLength={100}
            placeholder="Cari nama restoran..."
            className="pl-8"
            aria-label="Cari nama restoran"
          />
        </form>

        <div className="flex flex-wrap items-center gap-1">
          {FILTER_OPTIONS.map((option) => {
            const isActive = filters.is_active === option.value;

            return (
              <Button
                key={option.label}
                type="button"
                variant={isActive ? "default" : "ghost"}
                size="sm"
                onClick={() => navigate({ is_active: option.value })}
              >
                {option.label}
              </Button>
            );
          })}
        </div>
      </div>

      {restaurants.length > 0 ? (
        <>
          <div className="w-full min-w-0 overflow-x-auto">
            <Table className="min-w-max">
              <TableHeader>
                <TableRow>
                  <TableHead className="px-4">Nama</TableHead>
                  <TableHead className="px-4">Slug</TableHead>
                  <TableHead className="px-4">Status</TableHead>
                  <TableHead className="px-4">Paket</TableHead>
                  <TableHead className="px-4">Langganan</TableHead>
                  <TableHead className="px-4">Berakhir</TableHead>
                  <TableHead className="px-4 text-right">Meja</TableHead>
                  <TableHead className="px-4 text-right">Menu</TableHead>
                  <TableHead className="px-4 text-right">User</TableHead>
                  <TableHead className="px-4 text-right">Order</TableHead>
                  <TableHead className="px-4">Order terakhir</TableHead>
                  <TableHead className="px-4 text-right">
                    <span className="sr-only">Aksi</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {restaurants.map((restaurant) => (
                  <TableRow key={restaurant.id}>
                    <TableCell className="px-4">
                      <div className="min-w-0">
                        <Link
                          href={`/superadmin/restaurants/${restaurant.id}`}
                          className="font-medium hover:underline"
                        >
                          {restaurant.name}
                        </Link>
                        {restaurant.owner?.email && (
                          <p className="text-xs text-muted-foreground">
                            {restaurant.owner.email}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="px-4 text-muted-foreground">
                      {restaurant.slug}
                    </TableCell>
                    <TableCell className="px-4">
                      <RestaurantStatusBadge isActive={restaurant.is_active} />
                    </TableCell>
                    <TableCell className="px-4">
                      {restaurant.subscription?.plan?.name ?? "—"}
                    </TableCell>
                    <TableCell className="px-4">
                      {restaurant.subscription ? (
                        <SubscriptionStatusBadge
                          status={restaurant.subscription.status}
                        />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="px-4 whitespace-nowrap text-muted-foreground">
                      {restaurant.subscription?.period_end
                        ? dateOnlyFormatter(restaurant.subscription.period_end)
                        : restaurant.subscription?.plan
                          ? "Tanpa batas"
                          : "—"}
                    </TableCell>
                    <TableCell className="px-4 text-right">
                      {restaurant.tables_count}
                    </TableCell>
                    <TableCell className="px-4 text-right">
                      {restaurant.menus_count}
                    </TableCell>
                    <TableCell className="px-4 text-right">
                      {restaurant.users_count}
                    </TableCell>
                    <TableCell className="px-4 text-right">
                      {restaurant.orders_count}
                    </TableCell>
                    <TableCell className="px-4 text-muted-foreground">
                      {restaurant.last_order_at
                        ? dateFormatter(restaurant.last_order_at)
                        : "—"}
                    </TableCell>
                    <TableCell className="px-4">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/superadmin/restaurants/${restaurant.id}`}
                          className={buttonVariants({
                            variant: "ghost",
                            size: "sm",
                          })}
                        >
                          <Eye />
                          Detail
                        </Link>
                        <RestaurantStatusToggle
                          restaurantId={restaurant.id}
                          restaurantName={restaurant.name}
                          isActive={restaurant.is_active}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3">
            <p className="text-sm text-muted-foreground">
              Menampilkan {meta.from ?? 0}-{meta.to ?? 0} dari {meta.total}{" "}
              restoran
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={meta.current_page <= 1}
                onClick={() => navigate({ page: meta.current_page - 1 })}
              >
                Sebelumnya
              </Button>
              <span className="text-sm text-muted-foreground">
                Halaman {meta.current_page} dari {meta.last_page}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={meta.current_page >= meta.last_page}
                onClick={() => navigate({ page: meta.current_page + 1 })}
              >
                Berikutnya
              </Button>
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center gap-2 px-4 py-16 text-center">
          <InboxIcon className="size-10 text-muted-foreground" />
          <p className="text-sm font-medium">
            {isFiltered
              ? "Tidak ada restoran yang cocok"
              : "Belum ada restoran"}
          </p>
          <p className="text-sm text-muted-foreground">
            {isFiltered
              ? "Coba ubah kata kunci atau filter status."
              : "Restoran yang dibuat akan muncul di sini."}
          </p>
        </div>
      )}
    </div>
  );
}
