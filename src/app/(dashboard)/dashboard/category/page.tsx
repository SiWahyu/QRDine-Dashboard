import CategoryList from "@/features/category/components/CategoryList";
import { getCategories } from "@/features/category/services/category.service";

export default async function Page() {
  const categories = await getCategories();
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Category</h1>
          <p className="text-sm text-muted-foreground">
            Kelola kategori menu. Kategori nonaktif tidak tampil di menu
            pelanggan.
          </p>
        </div>
      </div>

      <CategoryList categories={categories} />
    </div>
  );
}
