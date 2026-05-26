import type { NavigationItem } from "@/types/index";
import {
  LayoutDashboard,
  Shield,
  Building2,
  Users,
  ShoppingBag,
  Package,
  BarChart3,
  Settings,
} from "lucide-react";

export const superAdminNavigationItems: NavigationItem[] = [
  {
    title: "Dashboard",
    url: "/super-admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Tenants",
    url: "/super-admin/tenants",
    icon: Building2,
  },
  {
    title: "Users",
    url: "/super-admin/users",
    icon: Users,
  },
  {
    title: "Marketplace",
    url: "/super-admin/marketplace",
    icon: ShoppingBag,
  },
  {
    title: "Packages",
    url: "/super-admin/packages",
    icon: Package,
  },
  {
    title: "Reports",
    url: "/super-admin/reports",
    icon: BarChart3,
  },
];

export const superAdminSettingsNavigationItems: NavigationItem[] = [
  {
    title: "Platform Settings",
    url: "/super-admin/settings",
    icon: Settings,
  },
  {
    title: "Admin Controls",
    url: "/super-admin/settings?tab=admin-controls",
    icon: Shield,
  },
];