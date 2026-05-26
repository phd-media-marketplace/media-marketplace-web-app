import { apiClient } from "@/services/https";
import type {
  CreateTenantPayload,
  ListTenantsParams,
  PlatformSetting,
  Tenant,
  TenantStats,
  TenantsResponse,
  UpdatePlatformSettingPayload,
  UpdateTenantPayload,
} from "../types/super-admin.types";

function buildQueryParams(params?: ListTenantsParams): URLSearchParams {
  const queryParams = new URLSearchParams();

  if (!params) {
    return queryParams;
  }

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      queryParams.set(key, String(value));
    }
  });

  return queryParams;
}

export async function listTenants(params?: ListTenantsParams): Promise<TenantsResponse> {
  const queryParams = buildQueryParams(params);
  const response = await apiClient.get<TenantsResponse>("/tenants", {
    params: queryParams,
  });
  return response.data;
}

export async function getTenantById(id: string): Promise<Tenant> {
  const response = await apiClient.get<Tenant>(`/tenants/${id}`);
  return response.data;
}

export async function getTenantStats(id: string): Promise<TenantStats> {
  const response = await apiClient.get<TenantStats>(`/tenants/${id}/stats`);
  return response.data;
}

export async function createTenant(payload: CreateTenantPayload): Promise<Tenant> {
  const response = await apiClient.post<Tenant>("/tenants", payload);
  return response.data;
}

export async function updateTenant(id: string, payload: UpdateTenantPayload): Promise<Tenant> {
  const response = await apiClient.put<Tenant>(`/tenants/${id}`, payload);
  return response.data;
}

export async function suspendTenant(id: string): Promise<Tenant> {
  const response = await apiClient.post<Tenant>(`/tenants/${id}/suspend`);
  return response.data;
}

export async function activateTenant(id: string): Promise<Tenant> {
  const response = await apiClient.post<Tenant>(`/tenants/${id}/activate`);
  return response.data;
}

export async function deleteTenant(id: string): Promise<void> {
  await apiClient.delete(`/tenants/${id}`);
}

export async function listPlatformSettings(): Promise<PlatformSetting[]> {
  const response = await apiClient.get<PlatformSetting[]>("/platform-settings");
  return response.data;
}

export async function getPlatformSettingByKey(key: string): Promise<PlatformSetting> {
  const response = await apiClient.get<PlatformSetting>(`/platform-settings/${key}`);
  return response.data;
}

export async function updatePlatformSetting(
  key: string,
  payload: UpdatePlatformSettingPayload,
): Promise<PlatformSetting> {
  const response = await apiClient.patch<PlatformSetting>(`/platform-settings/${key}`, payload);
  return response.data;
}

export const superAdminApi = {
  listTenants,
  getTenantById,
  getTenantStats,
  createTenant,
  updateTenant,
  suspendTenant,
  activateTenant,
  deleteTenant,
  listPlatformSettings,
  getPlatformSettingByKey,
  updatePlatformSetting,
};