import { FormCreateRestaurant } from "@/features/superadmin/components/FormCreateRestaurant";

export default function Page() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Buat restoran
        </h1>
        <p className="text-sm text-muted-foreground">
          Buat restoran baru beserta akun pemiliknya.
        </p>
      </div>

      <FormCreateRestaurant />
    </div>
  );
}
