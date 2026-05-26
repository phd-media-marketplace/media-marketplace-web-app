import { useQuery } from "@tanstack/react-query";
import { SUPER_ADMIN_QUERY_KEYS } from "../constants/super-admin.constants";

export interface SuperAdminUserPlaceholder {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function useSuperAdminUsers() {
  return useQuery<SuperAdminUserPlaceholder[]>({
    queryKey: SUPER_ADMIN_QUERY_KEYS.users,
    queryFn: async () => {
      throw new Error("Users management API is not defined in the provided super admin reference yet.");
    },
    enabled: false,
  });
}