"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { MoreHorizontalIcon, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { type DataTableFeatures } from "@/components/data-table/data-table-features";
import type { StaffType } from "@/types/staff";
import { StaffRoleBadge } from "./StaffRoleBadge";

const columnHelper = createColumnHelper<DataTableFeatures, StaffType>();

export function createStaffColumns({
  currentUserId,
  onDelete,
}: {
  currentUserId: number;
  onDelete: (staff: StaffType) => void;
}) {
  const Actions = ({ staff }: { staff: StaffType }) => {
    const isSelf = staff.id === currentUserId;

    return (
      <div className="flex justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon" className="size-8">
                <MoreHorizontalIcon />
                <span className="sr-only">Open menu</span>
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Link
                href={`/dashboard/staff/${staff.id}/edit`}
                className="flex w-full items-center justify-start gap-1.5"
              >
                <Pencil strokeWidth={1.5} />
                Ubah
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              disabled={isSelf}
              onClick={() => onDelete(staff)}
            >
              <Trash2 strokeWidth={1.5} />
              Hapus
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  };

  return columnHelper.columns([
    columnHelper.accessor("name", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Nama" />
      ),
      cell: ({ row }) => {
        const isSelf = row.original.id === currentUserId;

        return (
          <div className="flex min-w-0 items-center gap-2">
            <p className="font-medium">{row.original.name}</p>
            {isSelf && (
              <Badge variant="secondary" className="text-[10px]">
                Anda
              </Badge>
            )}
          </div>
        );
      },
    }),
    columnHelper.accessor("email", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Email" />
      ),
      cell: ({ row }) => (
        <span className="text-muted-foreground break-all">
          {row.original.email}
        </span>
      ),
    }),
    columnHelper.accessor("role", {
      header: "Role",
      cell: ({ row }) => <StaffRoleBadge role={row.original.role} />,
    }),
    columnHelper.display({
      id: "actions",
      header: () => <span className="sr-only">Actions</span>,
      enableSorting: false,
      cell: ({ row }) => <Actions staff={row.original} />,
    }),
  ]);
}
