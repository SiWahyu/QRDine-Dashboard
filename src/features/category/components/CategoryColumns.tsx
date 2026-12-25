"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { Loader2, MoreHorizontalIcon, Pencil } from "lucide-react";
import Link from "next/link";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { type DataTableFeatures } from "@/components/data-table/data-table-features";

import type { CategoryType } from "@/types/category";
import { dateFormatter } from "@/utils/dateFormatter";

export interface CategoryColumnsOptions {
  pendingIds: Set<number>;
  onActiveChange: (category: CategoryType, isActive: boolean) => void;
}

const columnHelper = createColumnHelper<DataTableFeatures, CategoryType>();

const Actions = ({ row }: { row: { original: CategoryType } }) => {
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
              href={`/dashboard/category/${row.original.id}/edit`}
              className="flex w-full items-center justify-start gap-1.5"
            >
              <Pencil strokeWidth={1.5} />
              Edit
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export function createCategoryColumns({
  pendingIds,
  onActiveChange,
}: CategoryColumnsOptions) {
  return columnHelper.columns([
    columnHelper.accessor("name", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Category" />
      ),
      cell: ({ row }) => (
        <div className="min-w-0">
          <p className="font-medium">{row.original.name}</p>
        </div>
      ),
    }),
    columnHelper.accessor("is_active", {
      header: "Status",
      enableSorting: false,
      cell: ({ row }) => {
        const category = row.original;
        const pending = pendingIds.has(category.id);

        return (
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <Switch
                checked={category.is_active}
                disabled={pending}
                onCheckedChange={(checked) =>
                  onActiveChange(category, checked)
                }
                aria-label={`Status aktif kategori ${category.name}`}
              />
              {pending && (
                <Loader2
                  className="size-3.5 animate-spin text-muted-foreground"
                  aria-hidden="true"
                />
              )}
              <Badge
                variant="secondary"
                className={
                  category.is_active
                    ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
                    : "bg-muted text-muted-foreground"
                }
              >
                {category.is_active ? "Aktif" : "Nonaktif"}
              </Badge>
            </div>
            {!category.is_active && (
              <p className="text-xs text-muted-foreground">
                Tidak tampil di menu pelanggan
              </p>
            )}
          </div>
        );
      },
    }),
    columnHelper.accessor("created_at", {
      header: "Created at",
      enableSorting: false,
      cell: ({ row }) =>
        row.original.created_at ? (
          <span className="text-muted-foreground">
            {dateFormatter(row.original.created_at)}
          </span>
        ) : (
          <span className="text-muted-foreground">—</span>
        ),
    }),
    columnHelper.display({
      id: "actions",
      header: () => <span className="sr-only">Actions</span>,
      enableSorting: false,
      cell: ({ row }) => <Actions row={row} />,
    }),
  ]);
}
