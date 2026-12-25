"use client";

import * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  LayoutGrid,
  ShoppingBag,
  HandPlatter,
  Armchair,
  HandCoins,
  Building2,
  ChartNoAxesColumn,
  CreditCard,
  Package,
  Settings,
  Users,
} from "lucide-react";
import { NavUser } from "./NavUser";
import { NavMain } from "./NavMain";
import { usePathname } from "next/navigation";
import { UserType } from "@/types/user";
import { isAppRole, type AppRole } from "@/lib/roles";

type SidebarNavItem = {
  title: string;
  url: string;
  icon: React.ReactNode;
  items?: { title: string; url: string }[];
  exact?: boolean;
  activePaths?: string[];
};

const adminNavItems: SidebarNavItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: <LayoutDashboard />,
    exact: true,
  },
  {
    title: "Order",
    url: "/dashboard/order",
    icon: <ShoppingBag />,
  },
  {
    title: "Laporan",
    url: "/dashboard/reports",
    icon: <ChartNoAxesColumn />,
  },
  {
    title: "Category",
    url: "/dashboard/category",
    icon: <LayoutGrid />,
    items: [
      {
        title: "All Category",
        url: "/dashboard/category",
      },
      {
        title: "Create Category",
        url: "/dashboard/category/create",
      },
    ],
  },
  {
    title: "Menu",
    url: "/dashboard/menu",
    icon: <HandPlatter />,
    items: [
      {
        title: "All Menu",
        url: "/dashboard/menu",
      },
      {
        title: "Create Menu",
        url: "/dashboard/menu/create",
      },
    ],
  },
  {
    title: "Table",
    url: "/dashboard/table",
    icon: <Armchair />,
    items: [
      {
        title: "All Table",
        url: "/dashboard/table",
      },
      {
        title: "Create Table",
        url: "/dashboard/table/create",
      },
    ],
  },
  {
    title: "Staf",
    url: "/dashboard/staff",
    icon: <Users />,
    items: [
      {
        title: "Semua Staf",
        url: "/dashboard/staff",
      },
      {
        title: "Tambah Staf",
        url: "/dashboard/staff/create",
      },
    ],
  },
  {
    title: "Langganan",
    url: "/dashboard/subscription",
    icon: <CreditCard />,
  },
  {
    title: "Pengaturan Restoran",
    url: "/dashboard/settings",
    icon: <Settings />,
  },
];

const kitchenNavItems: SidebarNavItem[] = [
  {
    title: "Order",
    url: "/kitchen/order",
    icon: <ShoppingBag />,
  },
  {
    title: "Menu",
    url: "/kitchen/menu",
    icon: <HandPlatter />,
  },
];

const cashierNavItems: SidebarNavItem[] = [
  {
    title: "Cashier",
    url: "/cashier",
    icon: <HandCoins />,
  },
];

const superAdminNavItems: SidebarNavItem[] = [
  {
    title: "Restaurants",
    url: "/superadmin",
    icon: <Building2 />,
    exact: true,
    activePaths: ["/superadmin/restaurants"],
  },
  {
    title: "Paket",
    url: "/superadmin/plans",
    icon: <Package />,
  },
];

export function AppSidebar({
  user,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  user: UserType;
}) {
  const pathname = usePathname();
  const role = user.role;

  const navConfig: Record<AppRole, { items: SidebarNavItem[]; label: string }> =
    {
      admin: {
        items: adminNavItems,
        label: "Dashboard",
      },
      kitchen: {
        items: kitchenNavItems,
        label: "Kitchen",
      },
      cashier: {
        items: cashierNavItems,
        label: "Cashier",
      },
      super_admin: {
        items: superAdminNavItems,
        label: "Super Admin",
      },
    };

  const { items: navItems, label: navLabel } = isAppRole(role)
    ? navConfig[role]
    : { items: [], label: "" };

  const activeNavItems = navItems.map((item) => ({
    ...item,
    isActive: item.exact
      ? pathname === item.url ||
        (item.activePaths ?? []).some((path) => pathname.startsWith(path))
      : pathname.startsWith(item.url),
  }));

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <a href="#">
                <span className="text-lg font-semibold">QRDine</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={activeNavItems} label={navLabel} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser
          user={{
            ...user,
            avatar: "/avatar.webp",
          }}
        />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
