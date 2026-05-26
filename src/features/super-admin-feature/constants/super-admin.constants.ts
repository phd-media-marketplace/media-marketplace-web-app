export const SUPER_ADMIN_QUERY_KEYS = {
  dashboard: ["super-admin", "dashboard"] as const,
  tenants: ["super-admin", "tenants"] as const,
  tenant: (id: string) => ["super-admin", "tenants", id] as const,
  tenantStats: (id: string) => ["super-admin", "tenants", id, "stats"] as const,
  users: ["super-admin", "users"] as const,
  marketplace: ["super-admin", "marketplace"] as const,
  packages: ["super-admin", "packages"] as const,
  reports: ["super-admin", "reports"] as const,
  platformSettings: ["super-admin", "platform-settings"] as const,
  platformSetting: (key: string) => ["super-admin", "platform-settings", key] as const,
} as const;

export const TENANT_STATUS_OPTIONS = ["ACTIVE", "SUSPENDED", "CANCELLED"] as const;
export const TENANT_PLAN_OPTIONS = ["FREE", "STARTER", "PROFESSIONAL", "ENTERPRISE"] as const;

export const DEFAULT_TENANT_PAGE_SIZE = 20;
export const MAX_TENANT_PAGE_SIZE = 100;

export const SUPER_ADMIN_ROUTE_PATHS = {
  dashboard: "/super-admin/dashboard",
  tenants: "/super-admin/tenants",
  users: "/super-admin/users",
  marketplace: "/super-admin/marketplace",
  packages: "/super-admin/packages",
  reports: "/super-admin/reports",
  settings: "/super-admin/settings",
} as const;