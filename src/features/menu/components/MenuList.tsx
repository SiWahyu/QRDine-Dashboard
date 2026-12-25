"use client";

import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

import { DataTable } from "@/components/data-table/data-table";
import { updateMenuAvailabilityAction } from "@/features/menu/actions/menu-action";
import {
  createMenuColumns,
  type MenuListMode,
} from "@/features/menu/components/MenuColumns";
import type { MenuType } from "@/types/menu";

const MenuList = ({
  menus,
  mode = "admin",
}: {
  menus: MenuType[];
  mode?: MenuListMode;
}) => {
  const [items, setItems] = useState(menus);
  const [pendingIds, setPendingIds] = useState<Set<number>>(
    () => new Set<number>(),
  );

  const handleAvailabilityChange = useCallback(
    async (menu: MenuType, isAvailable: boolean) => {
      if (pendingIds.has(menu.id)) return;

      setPendingIds((prev) => new Set(prev).add(menu.id));

      try {
        const result = await updateMenuAvailabilityAction(
          menu.id,
          isAvailable,
        );

        if (!result.success) {
          toast.error(result.message, { position: "top-right" });
          return;
        }

        const updatedMenu = result.data ?? {
          ...menu,
          is_available: isAvailable,
        };

        setItems((prev) =>
          prev.map((item) => (item.id === menu.id ? updatedMenu : item)),
        );
        toast.success(result.message, { position: "top-right" });
      } catch {
        toast.error("Gagal memperbarui ketersediaan menu", {
          position: "top-right",
        });
      } finally {
        setPendingIds((prev) => {
          const next = new Set(prev);
          next.delete(menu.id);
          return next;
        });
      }
    },
    [pendingIds],
  );

  const columns = useMemo(
    () =>
      createMenuColumns({
        mode,
        pendingIds,
        onAvailabilityChange: handleAvailabilityChange,
      }),
    [mode, pendingIds, handleAvailabilityChange],
  );

  return (
    <DataTable
      data={items}
      columns={columns}
      getRowId={(menu) => String(menu.id)}
      searchKeys={["name", "category"]}
      searchPlaceholder="Cari menu, kategori..."
      resultLabel="menu"
      emptyMessage="Belum ada menu"
      emptyDescription="Menu yang ditambahkan akan muncul di sini."
      emptyFilteredMessage="Tidak ada menu yang cocok"
      emptyFilteredDescription="Coba sesuaikan pencarian atau filter."
      defaultPageSize={5}
    />
  );
};

export default MenuList;
