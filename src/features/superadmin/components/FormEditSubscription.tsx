"use client";

import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2, RotateCcw } from "lucide-react";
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
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type {
  PlanType,
  SubscriptionUpdateStatus,
  SuperAdminSubscriptionDetail,
  UpdateSubscriptionPayload,
} from "@/types/subscription";
import { updateSubscriptionAction } from "../actions/subscription-action";
import {
  updateSubscriptionSchema,
  type UpdateSubscriptionFormInput,
  type UpdateSubscriptionFormOutput,
} from "../schemas/subscriptionSchema";

const STATUS_OPTIONS: { value: SubscriptionUpdateStatus; label: string }[] = [
  { value: "active", label: "Aktif" },
  { value: "trial", label: "Trial" },
  { value: "canceled", label: "Batalkan" },
];

function toDateInput(value: string | null) {
  return value ? value.slice(0, 10) : "";
}

function getInitialStatus(
  subscription: SuperAdminSubscriptionDetail,
): SubscriptionUpdateStatus {
  if (!subscription.plan) return "active";
  if (subscription.status === "trial") return "trial";
  if (subscription.status === "expired") return "canceled";
  return "active";
}

export function FormEditSubscription({
  restaurantId,
  plans,
  subscription,
}: {
  restaurantId: number;
  plans: PlanType[];
  subscription: SuperAdminSubscriptionDetail;
}) {
  const router = useRouter();
  const periodDate = toDateInput(subscription.period_end);
  const status = getInitialStatus(subscription);

  const form = useForm<
    UpdateSubscriptionFormInput,
    unknown,
    UpdateSubscriptionFormOutput
  >({
    resolver: zodResolver(updateSubscriptionSchema),
    values: {
      plan_id: subscription.plan ? String(subscription.plan.id) : "",
      status,
      trial_ends_at: periodDate,
      current_period_end: periodDate,
      notes: "",
    },
  });

  const currentStatus = useWatch({
    control: form.control,
    name: "status",
    defaultValue: status,
  });

  const onSubmit = async (data: UpdateSubscriptionFormOutput) => {
    const payload: UpdateSubscriptionPayload = {
      plan_id: data.plan_id,
      status: data.status,
    };

    if (data.status === "trial") {
      payload.trial_ends_at = data.trial_ends_at;
    } else if (data.status === "active") {
      payload.current_period_end = data.current_period_end || null;
    }

    if (data.notes) {
      payload.notes = data.notes;
    }

    const result = await updateSubscriptionAction(restaurantId, payload);

    if (!result.success) {
      toast.error(result.message, { position: "top-right" });

      if (result.errors) {
        for (const [field, messages] of Object.entries(result.errors)) {
          if (field in form.getValues() && messages[0]) {
            form.setError(field as keyof UpdateSubscriptionFormInput, {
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
    <Card>
      <CardHeader>
        <CardTitle>Perbarui langganan</CardTitle>
        <CardDescription>
          Pilih paket, status, dan masa berlaku langganan restoran.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="update-subscription-form"
          className="flex flex-col gap-6"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldGroup>
            <Controller
              name="plan_id"
              control={form.control}
              render={({ field, fieldState }) => {
                const selectedPlan =
                  plans.find((plan) => String(plan.id) === field.value) ?? null;

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="subscription-plan">
                      Paket <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Combobox
                      items={plans}
                      value={selectedPlan}
                      onValueChange={(plan) => {
                        field.onChange(plan ? String(plan.id) : "");
                      }}
                      itemToStringLabel={(item) => item.name}
                    >
                      <ComboboxInput
                        id="subscription-plan"
                        placeholder="Pilih paket"
                        disabled={form.formState.isSubmitting}
                        showTrigger
                        showClear={false}
                      />
                      <ComboboxContent>
                        <ComboboxEmpty>Belum ada paket.</ComboboxEmpty>
                        <ComboboxList>
                          {(item: PlanType) => (
                            <ComboboxItem key={item.id} value={item}>
                              {item.name}
                              {!item.is_active && " (nonaktif)"}
                            </ComboboxItem>
                          )}
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                    {plans.length === 0 && (
                      <FieldDescription>
                        Belum ada paket. Buat paket terlebih dahulu di menu
                        Paket.
                      </FieldDescription>
                    )}
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                );
              }}
            />
          </FieldGroup>

          <FieldGroup>
            <Controller
              name="status"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Status</FieldLabel>
                  <RadioGroup
                    value={field.value}
                    onValueChange={(nextValue) => {
                      field.onChange(nextValue as SubscriptionUpdateStatus);
                    }}
                    disabled={form.formState.isSubmitting}
                    className={cn(
                      "grid max-w-md grid-cols-3 gap-0 rounded-lg bg-muted p-1",
                    )}
                  >
                    {STATUS_OPTIONS.map((option) => (
                      <FieldLabel
                        key={option.value}
                        htmlFor={`subscription-status-${option.value}`}
                        className="w-full cursor-pointer justify-center rounded-md py-1.5 text-sm font-normal text-muted-foreground transition-all has-data-checked:bg-background has-data-checked:font-medium has-data-checked:text-foreground has-data-checked:shadow-sm has-data-checked:ring-1 has-data-checked:ring-border"
                      >
                        {option.label}
                        <RadioGroupItem
                          value={option.value}
                          id={`subscription-status-${option.value}`}
                          className="sr-only"
                        />
                      </FieldLabel>
                    ))}
                  </RadioGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          {currentStatus === "trial" && (
            <FieldGroup>
              <Controller
                name="trial_ends_at"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="trial_ends_at">
                      Tanggal berakhir trial{" "}
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      {...field}
                      id="trial_ends_at"
                      type="date"
                      aria-invalid={fieldState.invalid}
                      disabled={form.formState.isSubmitting}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          )}

          {currentStatus === "active" && (
            <FieldGroup>
              <Controller
                name="current_period_end"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="current_period_end">
                      Tanggal berakhir periode
                    </FieldLabel>
                    <Input
                      {...field}
                      id="current_period_end"
                      type="date"
                      aria-invalid={fieldState.invalid}
                      disabled={form.formState.isSubmitting}
                    />
                    <FieldDescription>
                      Kosongkan jika langganan tidak memiliki tanggal berakhir.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          )}

          {currentStatus === "canceled" && (
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-300">
              Status dibatalkan akan membuat langganan langsung tidak aktif.
            </div>
          )}

          <FieldGroup>
            <Controller
              name="notes"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="subscription-notes">
                    Catatan internal
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="subscription-notes"
                    rows={3}
                    maxLength={2000}
                    placeholder="Catatan internal untuk pengelola platform"
                    aria-invalid={fieldState.invalid}
                    disabled={form.formState.isSubmitting}
                  />
                  <FieldDescription>
                    Isi untuk menambahkan atau mengganti catatan internal.
                    Kosongkan untuk mempertahankan catatan saat ini.
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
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
          form="update-subscription-form"
          disabled={form.formState.isSubmitting || plans.length === 0}
          className="px-6"
        >
          {form.formState.isSubmitting ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Check />
          )}
          {form.formState.isSubmitting
            ? "Menyimpan..."
            : "Simpan Langganan"}
        </Button>
      </CardFooter>
    </Card>
  );
}
