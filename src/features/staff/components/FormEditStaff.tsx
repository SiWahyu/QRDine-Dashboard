"use client";

import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Check,
  Loader2,
  Lock,
  Mail,
  RotateCcw,
  User,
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
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCurrentUser } from "@/providers/UserProvider";
import type { StaffType } from "@/types/staff";
import {
  updateStaffSchema,
  type UpdateStaffFormValues,
} from "../schemas/staffSchema";
import { updateStaffAction } from "../actions/staff-action";
import { StaffRoleRadioGroup } from "./StaffRoleRadioGroup";

export function FormEditStaff({ staff }: { staff: StaffType }) {
  const router = useRouter();
  const currentUser = useCurrentUser();
  const isSelf = currentUser.id === staff.id;

  const form = useForm<UpdateStaffFormValues>({
    resolver: zodResolver(updateStaffSchema),
    values: {
      name: staff.name,
      email: staff.email,
      role: staff.role,
      password: "",
      password_confirmation: "",
    },
  });

  const onSubmit = async (data: UpdateStaffFormValues) => {
    const result = await updateStaffAction(staff.id, data);

    form.setValue("password", "");
    form.setValue("password_confirmation", "");

    if (!result.success) {
      toast.error(result.message, { position: "top-right" });

      if (result.errors) {
        for (const [field, messages] of Object.entries(result.errors)) {
          if (field in form.getValues() && messages[0]) {
            form.setError(field as keyof UpdateStaffFormValues, {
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
        <CardTitle>Ubah staf</CardTitle>
        <CardDescription>
          Perbarui informasi akun staf. Kosongkan password jika tidak diubah.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="update-staff-form"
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
                  disabled={isSelf}
                  idPrefix="edit-staff-role"
                />
                {isSelf && (
                  <FieldDescription>
                    Anda tidak dapat mengubah role akun sendiri.
                  </FieldDescription>
                )}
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
                      Password baru
                    </FieldLabel>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        id="password"
                        type="password"
                        aria-invalid={fieldState.invalid}
                        placeholder="Kosongkan jika tidak diubah"
                        autoComplete="new-password"
                        className="h-10 pl-9"
                      />
                    </div>
                    <FieldDescription>
                      Kosongkan jika tidak diubah.
                    </FieldDescription>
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
                      Konfirmasi password baru
                    </FieldLabel>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        id="password_confirmation"
                        type="password"
                        aria-invalid={fieldState.invalid}
                        placeholder="Ulangi password baru"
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
          form="update-staff-form"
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
