"use client";

import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Check,
  Globe,
  Loader2,
  MapPin,
  Percent,
  Phone,
  RotateCcw,
  Store,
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
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { SuperAdminRestaurantType } from "@/types/superadmin";
import { updateRestaurantAction } from "../actions/restaurant-action";
import {
  type UpdateRestaurantFormInput,
  type UpdateRestaurantFormOutput,
  updateRestaurantSchema,
} from "../schemas/restaurantSchema";

export function FormEditRestaurant({
  restaurant,
}: {
  restaurant: SuperAdminRestaurantType;
}) {
  const router = useRouter();

  const form = useForm<UpdateRestaurantFormInput, unknown, UpdateRestaurantFormOutput>({
    resolver: zodResolver(updateRestaurantSchema),
    values: {
      name: restaurant.name,
      tax_percentage: String(restaurant.tax_percentage),
      service_charge: String(restaurant.service_charge),
      phone: restaurant.phone ?? "",
      address: restaurant.address ?? "",
      timezone: restaurant.timezone,
    },
  });

  const onSubmit = async (data: UpdateRestaurantFormOutput) => {
    const result = await updateRestaurantAction(restaurant.id, data);

    if (!result.success) {
      toast.error(result.message, { position: "top-right" });

      if (result.errors) {
        for (const [field, messages] of Object.entries(result.errors)) {
          if (field in form.getValues() && messages[0]) {
            form.setError(field as keyof UpdateRestaurantFormInput, {
              type: "server",
              message: messages[0],
            });
          }
        }
      }

      return;
    }

    toast.success(result.message, { position: "top-right" });
    router.refresh();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Edit restoran</CardTitle>
        <CardDescription>
          Perbarui data dasar restoran. Status aktif diatur terpisah.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="update-restaurant-form"
          className="flex flex-col gap-6"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <FieldGroup>
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="name">
                      Nama restoran{" "}
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <Store className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        id="name"
                        type="text"
                        aria-invalid={fieldState.invalid}
                        placeholder="Nama restoran"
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
                name="phone"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="phone">Telepon</FieldLabel>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        id="phone"
                        type="text"
                        aria-invalid={fieldState.invalid}
                        placeholder="Nomor telepon"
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
                name="tax_percentage"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="tax_percentage">
                      Pajak (%){" "}
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <Percent className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        id="tax_percentage"
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        aria-invalid={fieldState.invalid}
                        placeholder="10"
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
                name="service_charge"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="service_charge">
                      Service charge (%){" "}
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <Percent className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        id="service_charge"
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        aria-invalid={fieldState.invalid}
                        placeholder="5"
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
                name="timezone"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="timezone">
                      Timezone <span className="text-destructive">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <Globe className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        id="timezone"
                        type="text"
                        aria-invalid={fieldState.invalid}
                        placeholder="Asia/Jakarta"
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

            <div className="sm:col-span-2">
              <FieldGroup>
                <Controller
                  name="address"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="address">Alamat</FieldLabel>
                      <div className="relative">
                        <MapPin className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          {...field}
                          id="address"
                          type="text"
                          aria-invalid={fieldState.invalid}
                          placeholder="Alamat restoran"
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
            </div>
          </div>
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
          form="update-restaurant-form"
          disabled={form.formState.isSubmitting}
          className="px-6"
        >
          {form.formState.isSubmitting ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Check />
          )}
          {form.formState.isSubmitting ? "Menyimpan..." : "Simpan perubahan"}
        </Button>
      </CardFooter>
    </Card>
  );
}
