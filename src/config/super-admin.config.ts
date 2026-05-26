import type { NavigationItem } from "@/types/index";
import {
  superAdminNavigationItems,
  superAdminSettingsNavigationItems,
} from "./navigation/super-admin-navigation";

export interface SuperAdminBranding {
  workspaceName: string;
  logoColor: string;
  accentColor: string;
}

export interface SuperAdminConfig {
  navigation: NavigationItem[];
  settingsNavigation: NavigationItem[];
  branding: SuperAdminBranding;
}

const superAdminConfiguration: SuperAdminConfig = {
  navigation: superAdminNavigationItems,
  settingsNavigation: superAdminSettingsNavigationItems,
  branding: {
    workspaceName: "Super Admin Console",
    logoColor: "#2F0D68",
    accentColor: "#A6E559",
  },
};

export function getSuperAdminConfig(): SuperAdminConfig {
  return superAdminConfiguration;
}