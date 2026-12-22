"use client";

import { useMemo, useState } from "react";
import { DataTable } from "@/components/data-table/data-table";
import { useCurrentUser } from "@/providers/UserProvider";
import type { StaffType } from "@/types/staff";
import { createStaffColumns } from "./StaffColumns";
import { DeleteStaffDialog } from "./DeleteStaffDialog";

export function StaffList({ staff }: { staff: StaffType[] }) {
  const currentUser = useCurrentUser();
  const [deleteTarget, setDeleteTarget] = useState<StaffType | null>(null);

  const columns = useMemo(
    () =>
      createStaffColumns({
        currentUserId: currentUser.id,
        onDelete: setDeleteTarget,
      }),
    [currentUser.id],
  );

  return (
    <>
      <DataTable
        data={staff}
        columns={columns}
        getRowId={(member) => String(member.id)}
        searchKeys={["name", "email"]}
        searchPlaceholder="Search staff..."
        resultLabel="staff"
        emptyMessage="No staff yet"
        emptyDescription="Staff accounts will appear here."
        emptyFilteredMessage="No staff match your filters"
        emptyFilteredDescription="Try adjusting your search."
        defaultPageSize={10}
      />

      <DeleteStaffDialog
        staff={deleteTarget}
        onClose={() => setDeleteTarget(null)}
      />
    </>
  );
}
