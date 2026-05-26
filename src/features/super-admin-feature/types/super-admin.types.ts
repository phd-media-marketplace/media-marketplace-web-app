export type TenantStatus = "ACTIVE" | "SUSPENDED" | "CANCELLED";

export type TenantPlan = "FREE" | "STARTER" | "PROFESSIONAL" | "ENTERPRISE";

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
}

export interface TenantSettings {
  timezone?: string;
  currency?: string;
  features?: Record<string, boolean>;
  [key: string]: unknown;
}

export interface TenantCountSummary {
  users: number;
  clients: number;
  campaigns: number;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  domain: string | null;
  status: TenantStatus;
  plan: TenantPlan;
  settings: TenantSettings;
  createdAt: string;
  updatedAt: string;
  _count?: Partial<TenantCountSummary>;
}

export interface TenantStats {
  userCount: number;
  clientCount: number;
  campaignCount: number;
  activeCampaigns: number;
  totalInvoiceAmount: number;
}

export interface TenantsResponse extends PaginationMeta {
  tenants: Tenant[];
}

export interface ListTenantsParams {
  search?: string;
  status?: TenantStatus | "";
  plan?: TenantPlan | "";
  page?: number;
  limit?: number;
  sortBy?: "name" | "createdAt" | "status" | "plan";
  sortOrder?: "asc" | "desc";
}

export interface CreateTenantPayload {
  name: string;
  slug: string;
  domain?: string;
  status?: TenantStatus;
  plan?: TenantPlan;
  settings?: TenantSettings;
}

export interface UpdateTenantPayload {
  name?: string;
  domain?: string | null;
  status?: TenantStatus;
  plan?: TenantPlan;
  settings?: TenantSettings;
}

export interface PlatformSetting {
  id: string;
  key: string;
  value: string;
  description: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdatePlatformSettingPayload {
  value: string;
}

export interface SuperAdminDashboardData {
  tenantOverview: {
    totalTenants: number;
    activeTenants: number;
    suspendedTenants: number;
    cancelledTenants: number;
  };
  platformOverview: {
    totalSettings: number;
    platformFeeRate: string;
    taxRate: string;
    defaultCurrency: string;
  };
  recentTenants: Tenant[];
  platformSettings: PlatformSetting[];
}

export interface FeaturePlaceholderItem {
  id: string;
  title: string;
  description: string;
}