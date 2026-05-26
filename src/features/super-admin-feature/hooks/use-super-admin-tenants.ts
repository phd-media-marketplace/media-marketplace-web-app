import { useQuery } from "@tanstack/react-query";
import { SUPER_ADMIN_QUERY_KEYS } from "../constants/super-admin.constants";
import { listTenants } from "../api/super-admin.api";
import type { ListTenantsParams } from "../types/super-admin.types";

export function useSuperAdminTenants(params: ListTenantsParams) {
  return useQuery({
    queryKey: [...SUPER_ADMIN_QUERY_KEYS.tenants, params],
    queryFn: () => listTenants(params),
    staleTime: 60 * 1000,
  });
}