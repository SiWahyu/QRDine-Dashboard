"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { Loader2, MoreHorizontalIcon, Pencil } from "lucide-react";
import Image from "next/image";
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

import type { MenuType } from "@/types/menu";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { dateFormatter } from "@/utils/dateFormatter";
import { getImageUrl } from "@/utils/getImageUrl";

export type MenuListMode = "admin" | "kitchen";

export interface MenuColumnsOptions {
  mode: MenuListMode;
  pendingIds: Set<number>;
  onAvailabilityChange: (menu: MenuType, isAvailable: boolean) => void;
}

const columnHelper = createColumnHelper<DataTableFeatures, MenuType>();

const Actions = ({ row }: { row: { original: MenuType } }) => {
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
              href={`/dashboard/menu/${row.original.id}/edit`}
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

export function createMenuColumns({
  mode,
  pendingIds,
  onAvailabilityChange,
}: MenuColumnsOptions) {
  const isAdmin = mode === "admin";

  const nameColumn = columnHelper.accessor("name", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Menu" />
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <Image
          src={getImageUrl(row.original.image)}
          alt={row.original.name}
          width={40}
          height={40}
          className="size-10 rounded-md object-cover ring-1 ring-foreground/10"
        />
        <div className="min-w-0">
          <p className="font-medium">{row.original.name}</p>
          <p className="line-clamp-1 text-xs text-muted-foreground">
            {row.original.description}
          </p>
        </div>
      </div>
    ),
  });

  const categoryColumn = columnHelper.accessor("category", {
    header: "Category",
    cell: ({ row }) => (
      <span className="font-medium">{row.original.category}</span>
    ),
  });

  const slugColumn = columnHelper.accessor("slug", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Slug" />
    ),
    cell: ({ row }) => (
      <div className="min-w-0">
        <p className="font-medium">{row.original.slug}</p>
      </div>
    ),
  });

  const priceColumn = columnHelper.accessor("price", {
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Price"
        className="justify-end"
      />
    ),
    cell: ({ row }) => (
      <div className="text-right font-semibold">
        {currencyFormatter(row.original.price)}
      </div>
    ),
  });

  const availabilityColumn = columnHelper.accessor("is_available", {
    header: "Tersedia",
    enableSorting: false,
    cell: ({ row }) => {
      const menu = row.original;
      const pending = pendingIds.has(menu.id);

      return (
        <div className="flex items-center gap-2">
          <Switch
            checked={menu.is_available}
            disabled={pending}
            onCheckedChange={(checked) =>
              onAvailabilityChange(menu, checked)
            }
            aria-label={`Tersedia untuk ${menu.name}`}
          />
          {pending && (
            <Loader2
              className="size-3.5 animate-spin text-muted-foreground"
              aria-hidden="true"
            />
          )}
          {!menu.is_available && (
            <Badge
              variant="secondary"
              className="bg-red-500/10 text-red-600 dark:bg-red-500/15 dark:text-red-400"
            >
              Habis
            </Badge>
          )}
        </div>
      );
    },
  });

  const createdAtColumn = columnHelper.accessor("created_at", {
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
  });

  const actionsColumn = columnHelper.display({
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    enableSorting: false,
    cell: ({ row }) => <Actions row={row} />,
  });

  return columnHelper.columns([
    nameColumn,
    categoryColumn,
    ...(isAdmin ? [slugColumn] : []),
    priceColumn,
    availabilityColumn,
    ...(isAdmin ? [createdAtColumn, actionsColumn] : []),
  ]);
}
