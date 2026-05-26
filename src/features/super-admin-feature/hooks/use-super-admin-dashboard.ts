import { useQuery } from "@tanstack/react-query";
import { DEFAULT_TENANT_PAGE_SIZE, SUPER_ADMIN_QUERY_KEYS } from "../constants/super-admin.constants";
import { listPlatformSettings, listTenants } from "../api/super-admin.api";
import type { SuperAdminDashboardData } from "../types/super-admin.types";

export function useSuperAdminDashboard() {
  return useQuery<SuperAdminDashboardData>({
    queryKey: SUPER_ADMIN_QUERY_KEYS.dashboard,
    queryFn: async () => {
      const [tenantsResponse, platformSettings] = await Promise.all([
        listTenants({ page: 1, limit: DEFAULT_TENANT_PAGE_SIZE, sortBy: "createdAt", sortOrder: "desc" }),
        listPlatformSettings(),
      ]);

      const tenants = tenantsResponse.tenants ?? [];
      const activeTenants = tenants.filter((tenant) => tenant.status === "ACTIVE").length;
      const suspendedTenants = tenants.filter((tenant) => tenant.status === "SUSPENDED").length;
      const cancelledTenants = tenants.filter((tenant) => tenant.status === "CANCELLED").length;

      const platformFeeRate = platformSettings.find((setting) => setting.key === "platform_fee_rate")?.value ?? "0";
      const taxRate = platformSettings.find((setting) => setting.key === "tax_rate")?.value ?? "0";
      const defaultCurrency = platformSettings.find((setting) => setting.key === "default_currency")?.value ?? "GHS";

      return {
        tenantOverview: {
          totalTenants: tenantsResponse.total,
          activeTenants,
          suspendedTenants,
          cancelledTenants,
        },
        platformOverview: {
          totalSettings: platformSettings.length,
          platformFeeRate,
          taxRate,
          defaultCurrency,
        },
        recentTenants: tenants.slice(0, 5),
        platformSettings,
      };
    },
    staleTime: 5 * 60 * 1000,
  });
}