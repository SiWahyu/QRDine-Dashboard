"use client";

import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, Check, Hash, Loader2, RotateCcw } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PLAN_LIMIT_REACHED_CODE } from "@/lib/api-error";
import type { SubscriptionSummary } from "@/types/subscription";
import { TableFormValues, tableSchema } from "../schemas/tableSchema";
import { useRouter } from "next/navigation";
import { createTableAction } from "../actions/table-action";

export function FormCreateTable({
  subscription,
}: {
  subscription?: SubscriptionSummary | null;
}) {
  const router = useRouter();
  const [limitError, setLimitError] = useState<string | null>(null);
  const limit = subscription?.limits.max_tables ?? null;
  const usage = subscription?.usage.tables ?? 0;
  const isLimitReached = limit !== null && usage >= limit;

  const form = useForm<TableFormValues>({
    resolver: zodResolver(tableSchema),
    defaultValues: {
      number: "",
    },
  });

  const onsubmit = async (data: TableFormValues) => {
    setLimitError(null);
    const result = await createTableAction(data);

    if (!result.success) {
      toast.error(result.message, {
        position: "top-right",
      });

      if ("code" in result && result.code === PLAN_LIMIT_REACHED_CODE) {
        setLimitError(result.message);
      }

      return;
    }

    toast.success(result.message, {
      position: "top-right",
    });
    router.push("/dashboard/table");
    router.refresh();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Table details</CardTitle>
        <CardDescription>
          Fill in the information below to create a new table.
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
                  Pemakaian meja sudah mencapai batas paket ({usage} dari{" "}
                  {limit}). Hubungi pengelola platform untuk menambah batas.
                </p>
              </div>
            )}
          </div>
        )}
        <form
          id="create-table-form"
          className="flex flex-col gap-6"
          onSubmit={form.handleSubmit(onsubmit)}
        >
          <div className="grid sm:grid-cols-2">
            <FieldGroup>
              <Controller
                name="number"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="number">
                      Number <span className="text-destructive">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <Hash className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        id="number"
                        type="text"
                        aria-invalid={fieldState.invalid}
                        placeholder="Table number"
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
          form="create-table-form"
          disabled={form.formState.isSubmitting || isLimitReached}
          className="px-6"
        >
          {form.formState.isSubmitting ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Check />
          )}
          {form.formState.isSubmitting ? "Submitting..." : "Submit"}
        </Button>
      </CardFooter>
    </Card>
  );
}
