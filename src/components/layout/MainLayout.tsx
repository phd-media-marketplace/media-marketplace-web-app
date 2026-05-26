import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { Separator } from "@/components/ui/separator";
import { Bell } from "lucide-react";
import  { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useMe } from "@/features/auth/hooks/useMe";
import { useAuthStore } from "@/features/auth/store/auth-store";
import { useEffect, useMemo } from "react";
import { getTenantConfig } from "@/config/tenant.config";
import { getSuperAdminConfig } from "@/config/super-admin.config";

export function MainLayout() {
  const user = useAuthStore((state) => state.user);
  const { data: userData, isLoading, error } = useMe();
  const isSuperAdmin = !!user?.roles?.includes("SUPER_ADMIN");

  // Get tenant-specific configuration
  const tenantConfig = useMemo(() => {
    return isSuperAdmin ? getSuperAdminConfig() : getTenantConfig(user?.tenantType);
  }, [isSuperAdmin, user?.tenantType]);

  // Debug logs (disabled in production)
  useEffect(() => {
    if (import.meta.env.DEV && import.meta.env.VITE_DEBUG === 'true') {
      console.log('MainLayout - User from store:', user);
      console.log('MainLayout - User from query:', userData);
      console.log('MainLayout - Loading:', isLoading);
      console.log('MainLayout - Error:', error);
      console.log('MainLayout - Tenant Config:', tenantConfig);
    }
  }, [user, userData, isLoading, error, tenantConfig]);

  // Get user display name
  const getUserName = () => {
    if (!user) return "User";
    return `${user.firstName?.split('@')[0] || ""} ${user.lastName?.split('@')[0] || ""}`.trim() || "User";
  };

  // Get user initials
  const getUserInitials = () => {
    if (!user?.email) return "U";
    const name = getUserName();
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <SidebarProvider>
      <AppSidebar 
        navigationItems={tenantConfig.navigation}
        settingsNavigationItems={tenantConfig.settingsNavigation}
        branding={tenantConfig.branding}
      />
      <SidebarInset className="bg-gray-50/10">
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-2 border-none bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/80">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-6" />
          <div className="w-full flex items-center justify-between">
            <div className="flex items-center gap-2">
                <h1 className="text-lg font-semibold text-primary">
                  Welcome, {getUserName()} 👋
                </h1>
            </div>
            <div className="flex items-center gap-4">
                <div>
                    <Bell className="w-5 h-5 text-primary text-shadow-accent" />
                </div>
                <div className="flex items-center gap-1">
                    <Avatar className="bg-primary/50 w-10 h-10">
                        <AvatarImage src="/path/to/avatar.jpg" alt="User Avatar" />
                        <AvatarFallback className="text-white font-semibold">
                          {getUserInitials()}
                        </AvatarFallback>
                    </Avatar>
                    <p className="hidden md:block lg:block font-semibold">
                      {user ? getUserName() : 'Loading...'}
                    </p>
                </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4">
          <div className="mx-auto w-full max-w-6xl">
            <Outlet />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
