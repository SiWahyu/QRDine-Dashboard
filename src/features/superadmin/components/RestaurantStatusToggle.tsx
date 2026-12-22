"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Loader2, Power } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { updateRestaurantStatusAction } from "../actions/restaurant-action";

export function RestaurantStatusToggle({
  restaurantId,
  restaurantName,
  isActive,
  className,
}: {
  restaurantId: number;
  restaurantName: string;
  isActive: boolean;
  className?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nextActive = !isActive;

  const handleConfirm = async () => {
    setIsSubmitting(true);

    const result = await updateRestaurantStatusAction(
      restaurantId,
      nextActive,
    );

    setIsSubmitting(false);

    if (!result.success) {
      toast.error(result.message, { position: "top-right" });
      return;
    }

    toast.success(result.message, { position: "top-right" });
    setOpen(false);
    router.refresh();
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isSubmitting) setOpen(nextOpen);
      }}
    >
      <Dialog.Trigger
        render={
          <Button
            type="button"
            size="sm"
            variant={isActive ? "outline" : "default"}
            className={className}
          />
        }
      >
        <Power />
        {isActive ? "Nonaktifkan" : "Aktifkan"}
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-card p-6 text-card-foreground shadow-lg ring-1 ring-foreground/10 transition duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          <Dialog.Title className="text-base font-semibold">
            {nextActive ? "Aktifkan restoran?" : "Nonaktifkan restoran?"}
          </Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-muted-foreground">
            {nextActive
              ? `Aktifkan kembali ${restaurantName}? Staf dan QR restoran akan dapat diakses lagi.`
              : `Nonaktifkan ${restaurantName}? Menonaktifkan akan memblokir staf dan QR restoran ini.`}
          </Dialog.Description>

          <div className="mt-6 flex justify-end gap-2">
            <Dialog.Close
              render={
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitting}
                />
              }
            >
              Batal
            </Dialog.Close>
            <Button
              type="button"
              variant={nextActive ? "default" : "destructive"}
              onClick={handleConfirm}
              disabled={isSubmitting}
            >
              {isSubmitting && <Loader2 className="animate-spin" />}
              {nextActive ? "Aktifkan" : "Nonaktifkan"}
            </Button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
