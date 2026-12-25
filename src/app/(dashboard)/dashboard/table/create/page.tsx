import { getAdminSubscription } from "@/features/subscription/services/subscription.service";
import { FormCreateTable } from "@/features/table/components/FormCreateTable";

export default async function Page() {
  const subscription = await getAdminSubscription();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Create Table
          </h1>
          <p className="text-sm text-muted-foreground">Create a new table.</p>
        </div>
      </div>

      <FormCreateTable subscription={subscription} />
    </div>
  );
}
