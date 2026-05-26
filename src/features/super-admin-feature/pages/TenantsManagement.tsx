import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/universal/Header";
import Loader from "@/components/universal/Loader";
import LoadingError from "@/components/universal/LoadingError";
import NoDataCard from "@/components/universal/NoDataCard";
import TenantFilters from "../components/filters/TenantFilters";
import TenantsTable from "../components/tables/TenantsTable";
import { useSuperAdminTenants } from "../hooks";
import type { ListTenantsParams, Tenant } from "../types/super-admin.types";

export default function TenantsManagement() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<ListTenantsParams>({ page: 1, limit: 20, sortBy: "createdAt", sortOrder: "desc" });

  const tenantsQuery = useSuperAdminTenants(filters);
  const tenants = useMemo(() => tenantsQuery.data?.tenants ?? [], [tenantsQuery.data?.tenants]);

  if (tenantsQuery.isLoading) {
    return <Loader title="Loading tenants" message="Fetching platform tenant inventory." />;
  }

  if (tenantsQuery.isError) {
    return <LoadingError title="Unable to load tenants" message="The tenants list could not be loaded from the API." onRetry={() => tenantsQuery.refetch()} />;
  }

  const handleViewTenant = (tenant: Tenant) => {
    navigate(`/super-admin/tenants?selected=${tenant.id}`);
  };

  return (
    <div className="space-y-6">
      <Header title="Tenant Management" description="Create, review, suspend, and reactivate platform tenants" backbtnVisible={false} ctaFunc={() => navigate("/super-admin/tenants/new")} ctabtnText="New Tenant" />

      <TenantFilters filters={filters} onChange={setFilters} />

      {tenants.length > 0 ? (
        <TenantsTable tenants={tenants} onViewTenant={handleViewTenant} />
      ) : (
        <NoDataCard title="No tenants found" message="Try adjusting your search or filters, or create a tenant to get started." btnText="Create Tenant" redirectFunc={() => navigate("/super-admin/tenants/new")} />
      )}

      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
        <span>Showing {tenants.length} of {tenantsQuery.data?.total ?? 0} tenants</span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled={(filters.page ?? 1) <= 1} onClick={() => setFilters((current) => ({ ...current, page: Math.max(1, (current.page ?? 1) - 1) }))}>Previous</Button>
          <Button variant="outline" size="sm" disabled={tenants.length < (filters.limit ?? 20)} onClick={() => setFilters((current) => ({ ...current, page: (current.page ?? 1) + 1 }))}>Next</Button>
        </div>
      </div>
    </div>
  );
}