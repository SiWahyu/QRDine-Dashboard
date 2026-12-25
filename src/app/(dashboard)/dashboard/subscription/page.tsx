import { SubscriptionOverview } from "@/features/subscription/components/SubscriptionOverview";
import { getAdminSubscription } from "@/features/subscription/services/subscription.service";

export default async function Page() {
  const subscription = await getAdminSubscription();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Langganan</h1>
        <p className="text-sm text-muted-foreground">
          Informasi paket aktif dan pemakaian restoran.
        </p>
      </div>

      <SubscriptionOverview subscription={subscription} />
    </div>
  );
}
