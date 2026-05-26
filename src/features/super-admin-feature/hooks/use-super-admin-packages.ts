import { useQuery } from "@tanstack/react-query";
import { SUPER_ADMIN_QUERY_KEYS } from "../constants/super-admin.constants";

export interface SuperAdminPackagePlaceholder {
  id: string;
  name: string;
  status: string;
}

export function useSuperAdminPackages() {
  return useQuery<SuperAdminPackagePlaceholder[]>({
    queryKey: SUPER_ADMIN_QUERY_KEYS.packages,
    queryFn: async () => {
      throw new Error("Packages management API is not defined in the provided super admin reference yet.");
    },
    enabled: false,
  });
}