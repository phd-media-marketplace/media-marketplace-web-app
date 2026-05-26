import type { ReactNode } from "react";
import {
  Dashboard,
  UsersManagement,
  TenantsManagement,
  MarketplaceManagement,
  PackagesManagement,
  Reports,
  Settings,
} from "../pages";

export interface SuperAdminRouteConfig {
  path: string;
  element: ReactNode;
}

export const superAdminRouteDefinitions: SuperAdminRouteConfig[] = [
  { path: "/super-admin/dashboard", element: <Dashboard /> },
  { path: "/super-admin/tenants", element: <TenantsManagement /> },
  { path: "/super-admin/users", element: <UsersManagement /> },
  { path: "/super-admin/marketplace", element: <MarketplaceManagement /> },
  { path: "/super-admin/packages", element: <PackagesManagement /> },
  { path: "/super-admin/reports", element: <Reports /> },
  { path: "/super-admin/settings", element: <Settings /> },
];