"use client";

import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import type { UserType } from "@/types/user";
import { isSuperAdmin } from "@/lib/roles";

const SEGMENT_LABELS: Record<string, string> = {
  settings: "Pengaturan Restoran",
  staff: "Staf",
};

export function AppHeader({ user }: { user: UserType }) {
  const pathname = usePathname();
  const isSuper = isSuperAdmin(user.role);

  const segments = pathname
    .split("/")
    .filter(Boolean)
    .filter((segment) => !/^\d+$/.test(segment));

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
      <div className="flex items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1" />

        <Separator
          orientation="vertical"
          className="mr-2 data-vertical:h-4 data-vertical:self-auto"
        />

        <Breadcrumb>
          <BreadcrumbList>
            {segments.map((segment, index) => {
              const isLast = index === segments.length - 1;

              const href = "/" + segments.slice(0, index + 1).join("/");

              const title =
                SEGMENT_LABELS[segment] ??
                segment.charAt(0).toUpperCase() + segment.slice(1);

              return (
                <div key={href} className="flex items-center gap-2">
                  {index > 0 && <BreadcrumbSeparator />}

                  <BreadcrumbItem>
                    {isLast ? (
                      <BreadcrumbPage>{title}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink href={href}>{title}</BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                </div>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="ml-auto mr-6 flex min-w-0 items-center gap-4 lg:mr-17">
        <div className="min-w-0 text-right">
          {isSuper ? (
            <>
              <p className="truncate text-sm font-medium leading-tight">
                {user.name}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                Super Admin
              </p>
            </>
          ) : (
            <>
              <p className="truncate text-sm font-medium leading-tight">
                {user.restaurant_name ?? "-"}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {user.name} <span aria-hidden="true">·</span>{" "}
                <span className="capitalize">{user.role}</span>
              </p>
            </>
          )}
        </div>
        <ThemeToggle variant="outline" size="icon" className="shrink-0" />
      </div>
    </header>
  );
}
