"use client";

import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

import { DataTable } from "@/components/data-table/data-table";
import { updateCategoryActiveAction } from "@/features/category/actions/category-action";
import { createCategoryColumns } from "@/features/category/components/CategoryColumns";
import type { CategoryType } from "@/types/category";

const CategoryList = ({ categories }: { categories: CategoryType[] }) => {
  const [items, setItems] = useState(categories);
  const [pendingIds, setPendingIds] = useState<Set<number>>(
    () => new Set<number>(),
  );

  const handleActiveChange = useCallback(
    async (category: CategoryType, isActive: boolean) => {
      if (pendingIds.has(category.id)) return;

      setPendingIds((prev) => new Set(prev).add(category.id));

      try {
        const result = await updateCategoryActiveAction(category, isActive);

        if (!result.success) {
          toast.error(result.message, { position: "top-right" });
          return;
        }

        const updatedCategory = result.category ?? {
          ...category,
          is_active: isActive,
        };

        setItems((prev) =>
          prev.map((item) =>
            item.id === category.id ? updatedCategory : item,
          ),
        );
        toast.success(result.message, { position: "top-right" });
      } catch {
        toast.error("Gagal memperbarui status kategori", {
          position: "top-right",
        });
      } finally {
        setPendingIds((prev) => {
          const next = new Set(prev);
          next.delete(category.id);
          return next;
        });
      }
    },
    [pendingIds],
  );

  const columns = useMemo(
    () =>
      createCategoryColumns({
        pendingIds,
        onActiveChange: handleActiveChange,
      }),
    [pendingIds, handleActiveChange],
  );

  return (
    <DataTable
      data={items}
      columns={columns}
      getRowId={(category) => String(category.id)}
      searchKeys={["name"]}
      searchPlaceholder="Cari kategori..."
      resultLabel="kategori"
      emptyMessage="Belum ada kategori"
      emptyDescription="Kategori yang ditambahkan akan muncul di sini."
      emptyFilteredMessage="Tidak ada kategori yang cocok"
      emptyFilteredDescription="Coba sesuaikan pencarian atau filter."
      defaultPageSize={10}
    />
  );
};

export default CategoryList;
