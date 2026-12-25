import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Armchair, HandPlatter, ShoppingBag, Users } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ApiError } from "@/lib/api-error";
import { FormEditRestaurant } from "@/features/superadmin/components/FormEditRestaurant";
import { RestaurantStatusBadge } from "@/features/superadmin/components/RestaurantStatusBadge";
import { RestaurantStatusToggle } from "@/features/superadmin/components/RestaurantStatusToggle";
import { RestaurantSubscriptionSection } from "@/features/superadmin/components/RestaurantSubscriptionSection";
import { getPlans } from "@/features/superadmin/services/plan.service";
import { getRestaurantById } from "@/features/superadmin/services/restaurant.service";
import { getRestaurantSubscription } from "@/features/superadmin/services/subscription.service";
import type { SuperAdminRestaurantType } from "@/types/superadmin";
import { dateFormatter } from "@/utils/dateFormatter";

function SummaryCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between gap-4 p-4">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-semibold tracking-tight">{value}</p>
        </div>
        <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let restaurant: SuperAdminRestaurantType;

  try {
    restaurant = await getRestaurantById(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }

  const [plans, subscription] = await Promise.all([
    getPlans(),
    getRestaurantSubscription(id),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Link
            href="/superadmin"
            className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Kembali ke daftar
          </Link>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              {restaurant.name}
            </h1>
            <p className="text-sm text-muted-foreground">{restaurant.slug}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <RestaurantStatusBadge isActive={restaurant.is_active} />
          <RestaurantStatusToggle
            restaurantId={restaurant.id}
            restaurantName={restaurant.name}
            isActive={restaurant.is_active}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          label="Meja"
          value={restaurant.tables_count}
          icon={<Armchair className="size-4" />}
        />
        <SummaryCard
          label="Menu"
          value={restaurant.menus_count}
          icon={<HandPlatter className="size-4" />}
        />
        <SummaryCard
          label="User"
          value={restaurant.users_count}
          icon={<Users className="size-4" />}
        />
        <SummaryCard
          label="Order"
          value={restaurant.orders_count}
          icon={<ShoppingBag className="size-4" />}
        />
      </div>

      <RestaurantSubscriptionSection
        restaurantId={restaurant.id}
        plans={plans}
        subscription={subscription}
      />

      <Card>
        <CardHeader>
          <CardTitle>Informasi restoran</CardTitle>
          <CardDescription>Data dasar dan status restoran.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <div className="mt-1">
              <RestaurantStatusBadge isActive={restaurant.is_active} />
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Pemilik</p>
            <p className="font-medium">
              {restaurant.owner?.name ?? "—"}
            </p>
            {restaurant.owner?.email && (
              <p className="text-sm text-muted-foreground break-all">
                {restaurant.owner.email}
              </p>
            )}
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Telepon</p>
            <p className="font-medium">{restaurant.phone || "—"}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Alamat</p>
            <p className="font-medium">{restaurant.address || "—"}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Pajak</p>
            <p className="font-medium">{restaurant.tax_percentage}%</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Service charge</p>
            <p className="font-medium">{restaurant.service_charge}%</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Timezone</p>
            <p className="font-medium">{restaurant.timezone}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Dibuat</p>
            <p className="font-medium">
              {restaurant.created_at
                ? dateFormatter(restaurant.created_at)
                : "—"}
            </p>
          </div>
        </CardContent>
      </Card>

      <FormEditRestaurant restaurant={restaurant} />

      <div>
        <Link
          href="/superadmin"
          className={buttonVariants({ variant: "outline" })}
        >
          <ArrowLeft />
          Kembali ke daftar
        </Link>
      </div>
    </div>
  );
}
