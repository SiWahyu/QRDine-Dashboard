import { StaffList } from "@/features/staff/components/StaffList";
import { getStaff } from "@/features/staff/services/staff.service";

export default async function Page() {
  const staff = await getStaff();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Staf</h1>
          <p className="text-sm text-muted-foreground">
            Kelola akun staf restoran.
          </p>
        </div>
      </div>

      <StaffList staff={staff} />
    </div>
  );
}
