import { notFound } from "next/navigation";
import { FormEditStaff } from "@/features/staff/components/FormEditStaff";
import { getStaff } from "@/features/staff/services/staff.service";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const staff = await getStaff();
  const member = staff.find((item) => String(item.id) === id);

  if (!member) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Ubah Staf
          </h1>
          <p className="text-sm text-muted-foreground">
            Perbarui akun staf restoran.
          </p>
        </div>
      </div>

      <FormEditStaff staff={member} />
    </div>
  );
}
