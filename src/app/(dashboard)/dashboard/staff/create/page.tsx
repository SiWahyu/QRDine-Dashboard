import { FormCreateStaff } from "@/features/staff/components/FormCreateStaff";
import { getAdminSubscription } from "@/features/subscription/services/subscription.service";

export default async function Page() {
  const subscription = await getAdminSubscription();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Tambah Staf
          </h1>
          <p className="text-sm text-muted-foreground">
            Buat akun staf baru untuk restoran.
          </p>
        </div>
      </div>

      <FormCreateStaff subscription={subscription} />
    </div>
  );
}
