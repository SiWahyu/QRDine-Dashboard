import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SubscriptionStatusBadge } from "@/features/subscription/components/SubscriptionStatusBadge";
import { SubscriptionUsageBars } from "@/features/subscription/components/SubscriptionUsageBars";
import { currencyFormatter } from "@/utils/currencyFormatter";
import type {
  PlanType,
  SuperAdminSubscriptionDetail,
} from "@/types/subscription";
import { dateOnlyFormatter } from "@/utils/dateFormatter";
import { FormEditSubscription } from "./FormEditSubscription";
import { FormRecordPayment } from "./FormRecordPayment";
import { PaymentHistory } from "./PaymentHistory";

function InfoItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}

export function RestaurantSubscriptionSection({
  restaurantId,
  plans,
  subscription,
}: {
  restaurantId: number;
  plans: PlanType[];
  subscription: SuperAdminSubscriptionDetail;
}) {
  const { plan, status, period_end, days_remaining, usage, limits, payments } =
    subscription;

  const periodEndText = period_end
    ? dateOnlyFormatter(period_end)
    : plan
      ? "Tanpa batas"
      : "—";
  const daysRemainingText =
    days_remaining === null
      ? plan
        ? "Tanpa batas"
        : "—"
      : `${days_remaining} hari`;

  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Langganan</h2>
        <p className="text-sm text-muted-foreground">
          Informasi paket, masa aktif, dan pembayaran manual restoran.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle>{plan?.name ?? "Belum ada paket"}</CardTitle>
            <CardDescription>
              Ringkasan langganan dan pemakaian restoran.
            </CardDescription>
          </div>
          <SubscriptionStatusBadge status={status} />
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoItem label="Paket">
              <p className="font-medium">{plan?.name ?? "—"}</p>
              {plan && (
                <p className="text-xs text-muted-foreground">
                  {currencyFormatter(plan.price_monthly)}/bulan
                </p>
              )}
            </InfoItem>
            <InfoItem label="Status">
              <SubscriptionStatusBadge status={status} />
            </InfoItem>
            <InfoItem label="Berakhir">
              <p className="font-medium">{periodEndText}</p>
            </InfoItem>
            <InfoItem label="Sisa hari">
              <p className="font-medium">{daysRemainingText}</p>
            </InfoItem>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold">Pemakaian</h3>
            <SubscriptionUsageBars usage={usage} limits={limits} />
          </div>
        </CardContent>
      </Card>

      <FormEditSubscription
        restaurantId={restaurantId}
        plans={plans}
        subscription={subscription}
      />

      <FormRecordPayment
        key={plan?.id ?? "no-plan"}
        restaurantId={restaurantId}
        plan={plan}
      />

      <PaymentHistory payments={payments} />
    </section>
  );
}
