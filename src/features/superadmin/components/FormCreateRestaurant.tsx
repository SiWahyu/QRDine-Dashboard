"use client";

import Link from "next/link";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Check,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Percent,
  Phone,
  RotateCcw,
  Store,
  User,
} from "lucide-react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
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
import { createRestaurantAction } from "../actions/restaurant-action";
import {
  type CreateRestaurantFormInput,
  type CreateRestaurantFormOutput,
  createRestaurantSchema,
} from "../schemas/restaurantSchema";

interface CreatedRestaurantSummary {
  name: string;
  ownerEmail: string;
}

export function FormCreateRestaurant() {
  const [summary, setSummary] = useState<CreatedRestaurantSummary | null>(null);

  const form = useForm<CreateRestaurantFormInput, unknown, CreateRestaurantFormOutput>({
    resolver: zodResolver(createRestaurantSchema),
    defaultValues: {
      name: "",
      tax_percentage: "10",
      service_charge: "5",
      phone: "",
      address: "",
      owner_name: "",
      owner_email: "",
      owner_password: "",
    },
  });

  const onSubmit = async (data: CreateRestaurantFormOutput) => {
    const result = await createRestaurantAction(data);

    if (!result.success) {
      toast.error(result.message, { position: "top-right" });

      if (result.errors) {
        for (const [field, messages] of Object.entries(result.errors)) {
          if (field in form.getValues() && messages[0]) {
            form.setError(field as keyof CreateRestaurantFormInput, {
              type: "server",
              message: messages[0],
            });
          }
        }
      }

      return;
    }

    const createdSummary: CreatedRestaurantSummary = {
      name: result.restaurant.name,
      ownerEmail: result.restaurant.owner?.email ?? data.owner_email,
    };

    form.reset();
    setSummary(createdSummary);
    toast.success(result.message, { position: "top-right" });
  };

  if (summary) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Restoran berhasil dibuat</CardTitle>
          <CardDescription>
            Ringkasan akun restoran yang baru saja dibuat.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-muted-foreground">Nama restoran</p>
              <p className="font-medium">{summary.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email pemilik</p>
              <p className="font-medium break-all">{summary.ownerEmail}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-sm text-muted-foreground">
                Token meja pertama
              </p>
              <p className="text-sm text-muted-foreground">
                Tidak tersedia dari respons API saat ini.
              </p>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Link href="/superadmin" className={buttonVariants()}>
            Kembali ke daftar
          </Link>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Buat restoran</CardTitle>
        <CardDescription>
          Isi data restoran dan akun pemilik untuk membuat tenant baru.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="create-restaurant-form"
          className="flex flex-col gap-8"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <section className="flex flex-col gap-4">
            <div>
              <h2 className="text-sm font-semibold">Data restoran</h2>
              <p className="text-sm text-muted-foreground">
                Informasi dasar restoran.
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
          </section>

          <section className="flex flex-col gap-4">
            <div>
              <h2 className="text-sm font-semibold">Akun pemilik</h2>
              <p className="text-sm text-muted-foreground">
                Pemilik akan dibuat dengan role admin restoran.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <FieldGroup>
                <Controller
                  name="owner_name"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="owner_name">
                        Nama pemilik{" "}
                        <span className="text-destructive">*</span>
                      </FieldLabel>
                      <div className="relative">
                        <User className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          {...field}
                          id="owner_name"
                          type="text"
                          aria-invalid={fieldState.invalid}
                          placeholder="Nama pemilik"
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
                  name="owner_email"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="owner_email">
                        Email pemilik{" "}
                        <span className="text-destructive">*</span>
                      </FieldLabel>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          {...field}
                          id="owner_email"
                          type="email"
                          aria-invalid={fieldState.invalid}
                          placeholder="owner@example.com"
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
                  name="owner_password"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="owner_password">
                        Password pemilik{" "}
                        <span className="text-destructive">*</span>
                      </FieldLabel>
                      <div className="relative">
                        <Lock className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          {...field}
                          id="owner_password"
                          type="password"
                          aria-invalid={fieldState.invalid}
                          placeholder="Minimal 8 karakter"
                          autoComplete="new-password"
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
          form="create-restaurant-form"
          disabled={form.formState.isSubmitting}
          className="px-6"
        >
          {form.formState.isSubmitting ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Check />
          )}
          {form.formState.isSubmitting ? "Menyimpan..." : "Buat restoran"}
        </Button>
      </CardFooter>
    </Card>
  );
}
