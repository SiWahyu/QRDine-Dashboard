import MenuList from "@/features/menu/components/MenuList";
import { getMenus } from "@/features/menu/services/menu.service";

export default async function Page() {
  const menus = await getMenus();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Menu</h1>
          <p className="text-sm text-muted-foreground">
            Daftar menu dan status ketersediaan. Perubahan status langsung
            diterapkan ke menu pelanggan.
          </p>
        </div>
      </div>

      <MenuList menus={menus} mode="kitchen" />
    </div>
  );
}
