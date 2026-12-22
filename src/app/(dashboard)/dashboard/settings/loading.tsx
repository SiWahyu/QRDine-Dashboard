import { FormSkeleton } from "@/components/skeletons/form-skeleton";

export default function Loading() {
  return (
    <FormSkeleton
      pageTitle="Pengaturan Restoran"
      pageDescription="Kelola informasi restoran"
      cardTitle="w-40 h-6"
      cardDescription="w-72 h-4"
      fields={5}
    />
  );
}
