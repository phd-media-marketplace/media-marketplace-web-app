import { useNavigate } from "react-router-dom";
import Header from "@/components/universal/Header";
import Loader from "@/components/universal/Loader";
import LoadingError from "@/components/universal/LoadingError";
import NoDataCard from "@/components/universal/NoDataCard";
import { Button } from "@/components/ui/button";
import FeatureSection from "../components/shared/FeatureSection";
import SuperAdminStatsGrid from "../components/stats/SuperAdminStatsGrid";
import { useSuperAdminDashboard } from "../hooks";
import { formatTenantPlan } from "../utils/super-admin.utils";

export default function Dashboard() {
  const navigate = useNavigate();
  const dashboardQuery = useSuperAdminDashboard();

  if (dashboardQuery.isLoading) {
    return <Loader title="Loading super admin dashboard" message="Fetching tenants and platform settings." />;
  }

  if (dashboardQuery.isError) {
    return <LoadingError title="Unable to load super admin dashboard" message="The platform overview could not be loaded from the API." onRetry={() => dashboardQuery.refetch()} />;
  }

  const data = dashboardQuery.data;

  if (!data) {
    return <NoDataCard title="No dashboard data" message="There is no dashboard information available yet." btnText="Refresh" redirectFunc={() => dashboardQuery.refetch()} />;
  }

  const metrics = [
    { label: "Total Tenants", value: data.tenantOverview.totalTenants, note: `${data.tenantOverview.activeTenants} active` },
    { label: "Platform Fee", value: `${data.platformOverview.platformFeeRate}%`, note: `Default currency ${data.platformOverview.defaultCurrency}` },
    { label: "Tax Rate", value: `${data.platformOverview.taxRate}%`, note: "From platform settings" },
    { label: "Cancelled Tenants", value: data.tenantOverview.cancelledTenants, note: `${data.tenantOverview.suspendedTenants} suspended` },
  ];

  return (
    <div className="space-y-6">
      <Header title="Super Admin Dashboard" description="Platform-wide visibility across tenants and settings" backbtnVisible={false} ctaFunc={() => navigate("/super-admin/tenants")} ctabtnText="Manage Tenants" />

      <SuperAdminStatsGrid metrics={metrics} />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <FeatureSection title="Recent tenants" description="Latest platform registrations and status snapshots.">
          {data.recentTenants.length > 0 ? (
            <div className="space-y-3">
              {data.recentTenants.map((tenant) => (
                <div key={tenant.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div>
                    <p className="font-semibold text-slate-950">{tenant.name}</p>
                    <p className="text-sm text-slate-500">{tenant.status} • {formatTenantPlan(tenant.plan)}</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => navigate(`/super-admin/tenants?selected=${tenant.id}`)}>View</Button>
                </div>
              ))}
            </div>
          ) : (
            <NoDataCard title="No tenants yet" message="Tenants will appear here once data is available." />
          )}
        </FeatureSection>

        <FeatureSection title="Platform settings" description="Core values used across the system.">
          <div className="space-y-3">
            {data.platformSettings.map((setting) => (
              <div key={setting.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold text-primary">{setting.key}</p>
                <p className="mt-1 text-lg font-bold text-slate-950">{setting.key.includes("rate") ? `${setting.value}%` : setting.value}</p>
                <p className="mt-1 text-sm text-slate-500">{setting.description ?? "Platform setting"}</p>
              </div>
            ))}
          </div>
        </FeatureSection>
      </div>
    </div>
  );
}