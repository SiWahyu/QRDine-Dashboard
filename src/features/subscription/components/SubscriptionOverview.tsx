import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { SubscriptionSummary } from "@/types/subscription";
import { dateOnlyFormatter } from "@/utils/dateFormatter";
import { SubscriptionStatusBadge } from "./SubscriptionStatusBadge";
import { SubscriptionUsageBars } from "./SubscriptionUsageBars";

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
      <div className="mt-1 font-medium">{children}</div>
    </div>
  );
}

export function SubscriptionOverview({
  subscription,
}: {
  subscription: SubscriptionSummary;
}) {
  const { plan, status, period_end, days_remaining, usage, limits } =
    subscription;

  const daysRemainingText =
    days_remaining === null
      ? plan
        ? "Tanpa batas"
        : "—"
      : `${days_remaining} hari`;

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <CardTitle>{plan?.name ?? "Belum ada paket"}</CardTitle>
          <CardDescription>
            Ringkasan paket dan pemakaian restoran Anda.
          </CardDescription>
        </div>
        <SubscriptionStatusBadge status={status} />
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <InfoItem label="Paket">
            {plan?.name ?? "—"}
          </InfoItem>
          <InfoItem label="Status">
            <SubscriptionStatusBadge status={status} />
          </InfoItem>
          <InfoItem label="Berlaku sampai">
            {period_end ? dateOnlyFormatter(period_end) : "Tanpa batas"}
          </InfoItem>
          <InfoItem label="Sisa hari">{daysRemainingText}</InfoItem>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <h2 className="text-sm font-semibold">Pemakaian</h2>
            <p className="text-sm text-muted-foreground">
              Jumlah meja, menu, dan akun yang digunakan dibanding batas paket.
            </p>
          </div>
          <SubscriptionUsageBars usage={usage} limits={limits} />
        </div>

        <p className="border-t pt-4 text-sm text-muted-foreground">
          Untuk perpanjangan atau ganti paket, hubungi pengelola platform.
        </p>
      </CardContent>
    </Card>
  );
}
