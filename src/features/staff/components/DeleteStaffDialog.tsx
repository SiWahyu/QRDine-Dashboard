"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { StaffType } from "@/types/staff";
import { deleteStaffAction } from "../actions/staff-action";

export function DeleteStaffDialog({
  staff,
  onClose,
}: {
  staff: StaffType | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!staff) return;

    setIsDeleting(true);
    const result = await deleteStaffAction(staff.id);
    setIsDeleting(false);

    if (!result.success) {
      toast.error(result.message, { position: "top-right" });
      return;
    }

    toast.success(result.message, { position: "top-right" });
    onClose();
    router.refresh();
  };

  return (
    <Dialog.Root
      open={staff !== null}
      onOpenChange={(open) => {
        if (!open && !isDeleting) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-card p-6 text-card-foreground shadow-lg ring-1 ring-foreground/10 transition duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          <Dialog.Title className="text-base font-semibold">
            Hapus staf?
          </Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-muted-foreground">
            Hapus akun {staff?.name}? Tindakan ini tidak dapat dibatalkan.
          </Dialog.Description>

          <div className="mt-6 flex justify-end gap-2">
            <Dialog.Close
              render={
                <Button
                  type="button"
                  variant="outline"
                  disabled={isDeleting}
                />
              }
            >
              Batal
            </Dialog.Close>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Trash2 />
              )}
              Hapus
            </Button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
