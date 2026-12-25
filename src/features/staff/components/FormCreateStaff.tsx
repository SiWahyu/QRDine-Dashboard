"use client";

import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertTriangle,
  Check,
  Loader2,
  Lock,
  Mail,
  RotateCcw,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PLAN_LIMIT_REACHED_CODE } from "@/lib/api-error";
import type { SubscriptionSummary } from "@/types/subscription";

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
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  createStaffSchema,
  type CreateStaffFormValues,
} from "../schemas/staffSchema";
import { createStaffAction } from "../actions/staff-action";
import { StaffRoleRadioGroup } from "./StaffRoleRadioGroup";

export function FormCreateStaff({
  subscription,
}: {
  subscription?: SubscriptionSummary | null;
}) {
  const router = useRouter();
  const [limitError, setLimitError] = useState<string | null>(null);
  const limit = subscription?.limits.max_users ?? null;
  const usage = subscription?.usage.users ?? 0;
  const isLimitReached = limit !== null && usage >= limit;

  const form = useForm<CreateStaffFormValues>({
    resolver: zodResolver(createStaffSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "cashier",
      password: "",
      password_confirmation: "",
    },
  });

  const onSubmit = async (data: CreateStaffFormValues) => {
    setLimitError(null);
    const result = await createStaffAction(data);

    form.setValue("password", "");
    form.setValue("password_confirmation", "");

    if (!result.success) {
      toast.error(result.message, { position: "top-right" });

      if ("code" in result && result.code === PLAN_LIMIT_REACHED_CODE) {
        setLimitError(result.message);
      }

      if (result.errors) {
        for (const [field, messages] of Object.entries(result.errors)) {
          if (field in form.getValues() && messages[0]) {
            form.setError(field as keyof CreateStaffFormValues, {
              type: "server",
              message: messages[0],
            });
          }
        }
      }

      return;
    }

    form.reset();
    toast.success(result.message, { position: "top-right" });
    router.push("/dashboard/staff");
    router.refresh();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Data staf</CardTitle>
        <CardDescription>
          Isi informasi akun staf baru.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {(isLimitReached || limitError) && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
          >
            <AlertTriangle className="mt-0.5 size-4 shrink-0" />
            {limitError ? (
              <p>{limitError}</p>
            ) : (
              <div>
                <p className="font-medium">Batas paket tercapai</p>
                <p>
                  Pemakaian akun pengguna sudah mencapai batas paket ({usage}{" "}
                  dari {limit}). Hubungi pengelola platform untuk menambah
                  batas.
                </p>
              </div>
            )}
          </div>
        )}
        <form
          id="create-staff-form"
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
                      Nama <span className="text-destructive">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <User className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        id="name"
                        type="text"
                        aria-invalid={fieldState.invalid}
                        placeholder="Nama staf"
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
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="email">
                      Email <span className="text-destructive">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        id="email"
                        type="email"
                        aria-invalid={fieldState.invalid}
                        placeholder="staf@example.com"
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

          <Controller
            name="role"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>
                  Role <span className="text-destructive">*</span>
                </FieldLabel>
                <StaffRoleRadioGroup
                  value={field.value}
                  onChange={field.onChange}
                  idPrefix="create-staff-role"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <FieldGroup>
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="password">
                      Password <span className="text-destructive">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        id="password"
                        type="password"
                        aria-invalid={fieldState.invalid}
                        placeholder="Minimal 8 karakter"
                        autoComplete="new-password"
                        className="h-10 pl-9"
                      />
                    </div>
                    <FieldDescription>Minimal 8 karakter.</FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>

            <FieldGroup>
              <Controller
                name="password_confirmation"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="password_confirmation">
                      Konfirmasi password{" "}
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        id="password_confirmation"
                        type="password"
                        aria-invalid={fieldState.invalid}
                        placeholder="Ulangi password"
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
          form="create-staff-form"
          disabled={form.formState.isSubmitting || isLimitReached}
          className="px-6"
        >
          {form.formState.isSubmitting ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Check />
          )}
          {form.formState.isSubmitting ? "Menyimpan..." : "Tambah Staf"}
        </Button>
      </CardFooter>
    </Card>
  );
}
