import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/layouts/Sidebar/AppSidebar";
import { AppHeader } from "@/layouts/Header/AppHeader";
import { getCurrentUser } from "@/features/auth/services/user.service";
import { SubscriptionBanner } from "@/features/subscription/components/SubscriptionBanner";
import { getAdminSubscription } from "@/features/subscription/services/subscription.service";
import { UserProvider } from "@/providers/UserProvider";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  const subscription =
    user.role === "admin" ? await getAdminSubscription() : null;

  return (
    <UserProvider user={user}>
      <SidebarProvider>
        <AppSidebar user={user} />

        <SidebarInset className="min-w-0 overflow-hidden">
          <AppHeader user={user} />

          <main className="min-w-0 px-6 space-y-6 lg:px-17 no-scrollbar">
            {subscription && (
              <SubscriptionBanner subscription={subscription} />
            )}
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </UserProvider>
  );
}
