import Header from "@/components/universal/Header";
import FeatureSection from "../components/shared/FeatureSection";
import { useSuperAdminDashboard } from "../hooks";
import Loader from "@/components/universal/Loader";
import LoadingError from "@/components/universal/LoadingError";

export default function Reports() {
  const dashboardQuery = useSuperAdminDashboard();

  if (dashboardQuery.isLoading) {
    return <Loader title="Loading reports" message="Preparing platform insights." />;
  }

  if (dashboardQuery.isError) {
    return <LoadingError title="Unable to load reports" message="Platform reporting data could not be loaded." onRetry={() => dashboardQuery.refetch()} />;
  }

  const data = dashboardQuery.data;

  return (
    <div className="space-y-6">
      <Header title="Reports & Insights" description="Platform-level metrics and trend surfaces" backbtnVisible={false} />
      <FeatureSection title="Reporting summary" description="Derived from tenant and platform settings APIs.">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><p className="text-sm text-slate-500">Total tenants</p><p className="mt-2 text-2xl font-black text-slate-950">{data?.tenantOverview.totalTenants ?? 0}</p></div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><p className="text-sm text-slate-500">Active tenants</p><p className="mt-2 text-2xl font-black text-slate-950">{data?.tenantOverview.activeTenants ?? 0}</p></div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><p className="text-sm text-slate-500">Platform settings</p><p className="mt-2 text-2xl font-black text-slate-950">{data?.platformOverview.totalSettings ?? 0}</p></div>
        </div>
      </FeatureSection>
    </div>
  );
}