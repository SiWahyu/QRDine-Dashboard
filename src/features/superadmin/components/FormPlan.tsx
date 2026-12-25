"use client";

import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Armchair,
  Banknote,
  Check,
  HandPlatter,
  Link as LinkIcon,
  Loader2,
  RotateCcw,
  Tag,
  Users,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import type { PlanType } from "@/types/subscription";
import {
  createPlanAction,
  updatePlanAction,
} from "../actions/plan-action";
import {
  planFormSchema,
  type PlanFormInput,
  type PlanFormOutput,
} from "../schemas/planSchema";

function toLimitInput(value: number | null | undefined) {
  return value === null || value === undefined ? "" : String(value);
}

export function FormPlan({ plan }: { plan?: PlanType }) {
  const router = useRouter();
  const isEdit = Boolean(plan);

  const form = useForm<PlanFormInput, unknown, PlanFormOutput>({
    resolver: zodResolver(planFormSchema),
    values: {
      name: plan?.name ?? "",
      slug: plan?.slug ?? "",
      price_monthly: plan ? String(plan.price_monthly) : "",
      max_tables: toLimitInput(plan?.max_tables),
      max_menus: toLimitInput(plan?.max_menus),
      max_users: toLimitInput(plan?.max_users),
      is_public: plan?.is_public ?? true,
      is_active: plan?.is_active ?? true,
    },
  });

  const onSubmit = async (data: PlanFormOutput) => {
    if (isEdit && plan) {
      if (!data.slug) {
        form.setError("slug", {
          type: "manual",
          message: "Slug wajib diisi",
        });
        return;
      }

      const result = await updatePlanAction(plan.id, {
        name: data.name,
        slug: data.slug,
        price_monthly: data.price_monthly,
        max_tables: data.max_tables,
        max_menus: data.max_menus,
        max_users: data.max_users,
        is_public: data.is_public,
        is_active: data.is_active,
      });

      if (!result.success) {
        toast.error(result.message, { position: "top-right" });

        if (result.errors) {
          for (const [field, messages] of Object.entries(result.errors)) {
            if (field in form.getValues() && messages[0]) {
              form.setError(field as keyof PlanFormInput, {
                type: "server",
                message: messages[0],
              });
            }
          }
        }

        return;
      }

      toast.success(result.message, { position: "top-right" });
      router.push("/superadmin/plans");
      router.refresh();
      return;
    }

    const result = await createPlanAction(data);

    if (!result.success) {
      toast.error(result.message, { position: "top-right" });

      if (result.errors) {
        for (const [field, messages] of Object.entries(result.errors)) {
          if (field in form.getValues() && messages[0]) {
            form.setError(field as keyof PlanFormInput, {
              type: "server",
              message: messages[0],
            });
          }
        }
      }

      return;
    }

    toast.success(result.message, { position: "top-right" });
    router.push("/superadmin/plans");
    router.refresh();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{isEdit ? "Ubah paket" : "Buat paket"}</CardTitle>
        <CardDescription>
          Atur harga dan batas pemakaian paket. Batas kosong berarti tanpa
          batas.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="plan-form"
          className="flex flex-col gap-8"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <section className="flex flex-col gap-4">
            <div>
              <h2 className="text-sm font-semibold">Informasi paket</h2>
              <p className="text-sm text-muted-foreground">
                Nama, slug, dan harga bulanan paket.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <FieldGroup>
                <Controller
                  name="name"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="name">
                        Nama paket{" "}
                        <span className="text-destructive">*</span>
                      </FieldLabel>
                      <div className="relative">
                        <Tag className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          {...field}
                          id="name"
                          type="text"
                          aria-invalid={fieldState.invalid}
                          placeholder="Starter"
                          autoComplete="off"
                          className="h-10 pl-9"
                        />
                      </div>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>

              <FieldGroup>
                <Controller
                  name="slug"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="slug">
                        Slug{" "}
                        {isEdit && (
                          <span className="text-destructive">*</span>
                        )}
                      </FieldLabel>
                      <div className="relative">
                        <LinkIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          {...field}
                          value={field.value ?? ""}
                          id="slug"
                          type="text"
                          aria-invalid={fieldState.invalid}
                          placeholder="starter"
                          autoComplete="off"
                          className="h-10 pl-9"
                        />
                      </div>
                      {!isEdit && (
                        <FieldDescription>
                          Kosongkan untuk dibuat otomatis dari nama.
                        </FieldDescription>
                      )}
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>

              <FieldGroup>
                <Controller
                  name="price_monthly"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="price_monthly">
                        Harga bulanan{" "}
                        <span className="text-destructive">*</span>
                      </FieldLabel>
                      <div className="relative">
                        <Banknote className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          {...field}
                          id="price_monthly"
                          type="number"
                          min="0"
                          step="1"
                          aria-invalid={fieldState.invalid}
                          placeholder="99000"
                          autoComplete="off"
                          className="h-10 pl-9"
                        />
                      </div>
                      <FieldDescription>Dalam Rupiah (IDR).</FieldDescription>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <div>
              <h2 className="text-sm font-semibold">Batas pemakaian</h2>
              <p className="text-sm text-muted-foreground">
                Kosongkan field batas jika paket tidak memiliki batas.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {(
                [
                  {
                    name: "max_tables",
                    label: "Batas meja",
                    icon: <Armchair className="size-4" />,
                    placeholder: "5",
                  },
                  {
                    name: "max_menus",
                    label: "Batas menu",
                    icon: <HandPlatter className="size-4" />,
                    placeholder: "30",
                  },
                  {
                    name: "max_users",
                    label: "Batas pengguna",
                    icon: <Users className="size-4" />,
                    placeholder: "3",
                  },
                ] as const
              ).map((item) => (
                <FieldGroup key={item.name}>
                  <Controller
                    name={item.name}
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={item.name}>{item.label}</FieldLabel>
                        <div className="relative">
                          <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground">
                            {item.icon}
                          </span>
                          <Input
                            {...field}
                            id={item.name}
                            type="number"
                            min="0"
                            step="1"
                            aria-invalid={fieldState.invalid}
                            placeholder={item.placeholder}
                            autoComplete="off"
                            className="h-10 pl-9"
                          />
                        </div>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </FieldGroup>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <div>
              <h2 className="text-sm font-semibold">Visibilitas</h2>
              <p className="text-sm text-muted-foreground">
                Atur apakah paket tersedia untuk publik dan dapat digunakan.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Controller
                name="is_public"
                control={form.control}
                render={({ field }) => (
                  <Field
                    orientation="horizontal"
                    className="items-center justify-between rounded-lg border p-4"
                  >
                    <div className="flex flex-col gap-1">
                      <FieldTitle>Publik</FieldTitle>
                      <FieldDescription>
                        Tampilkan paket sebagai pilihan publik.
                      </FieldDescription>
                    </div>
                    <Switch
                      id="is_public"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      aria-label="Paket publik"
                    />
                  </Field>
                )}
              />
              <Controller
                name="is_active"
                control={form.control}
                render={({ field }) => (
                  <Field
                    orientation="horizontal"
                    className="items-center justify-between rounded-lg border p-4"
                  >
                    <div className="flex flex-col gap-1">
                      <FieldTitle>Aktif</FieldTitle>
                      <FieldDescription>
                        Izinkan paket digunakan oleh restoran.
                      </FieldDescription>
                    </div>
                    <Switch
                      id="is_active"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      aria-label="Paket aktif"
                    />
                  </Field>
                )}
              />
            </div>
          </section>
        </form>
      </CardContent>
      <CardFooter className="justify-start gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => form.reset()}
          disabled={form.formState.isSubmitting}
          className="px-6"
        >
          {form.formState.isSubmitting ? (
            <Loader2 className="animate-spin" />
          ) : (
            <RotateCcw />
          )}
          Reset
        </Button>
        <Button
          type="submit"
          form="plan-form"
          disabled={form.formState.isSubmitting}
          className="px-6"
        >
          {form.formState.isSubmitting ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Check />
          )}
          {form.formState.isSubmitting
            ? "Menyimpan..."
            : isEdit
              ? "Simpan Perubahan"
              : "Buat Paket"}
        </Button>
      </CardFooter>
    </Card>
  );
}
