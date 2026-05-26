import { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/universal/Header";
import Loader from "@/components/universal/Loader";
import LoadingError from "@/components/universal/LoadingError";
import FeatureSection from "../components/shared/FeatureSection";
import { useSuperAdminDashboard } from "../hooks";
import { updatePlatformSetting } from "../api/super-admin.api";
import { SUPER_ADMIN_QUERY_KEYS } from "../constants/super-admin.constants";

export default function Settings() {
  const queryClient = useQueryClient();
  const dashboardQuery = useSuperAdminDashboard();
  const [draftValues, setDraftValues] = useState<Record<string, string>>({});

  const settings = useMemo(() => dashboardQuery.data?.platformSettings ?? [], [dashboardQuery.data?.platformSettings]);

  const updateMutation = useMutation({
    mutationFn: ({ key, value }: { key: string; value: string }) => updatePlatformSetting(key, { value }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: SUPER_ADMIN_QUERY_KEYS.dashboard });
    },
  });

  if (dashboardQuery.isLoading) {
    return <Loader title="Loading settings" message="Fetching platform-wide configuration values." />;
  }

  if (dashboardQuery.isError) {
    return <LoadingError title="Unable to load settings" message="Platform settings could not be loaded." onRetry={() => dashboardQuery.refetch()} />;
  }

  return (
    <div className="space-y-6">
      <Header title="Platform Settings" description="Edit global configuration values for the platform" backbtnVisible={false} />
      <FeatureSection title="Editable settings" description="Current values are loaded from the API reference endpoints.">
        <div className="space-y-4">
          {settings.map((setting) => (
            <div key={setting.id} className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:grid-cols-[1fr_220px_auto] md:items-center">
              <div>
                <p className="font-semibold text-slate-950">{setting.key}</p>
                <p className="text-sm text-slate-500">{setting.description ?? "Platform setting"}</p>
              </div>
              <Input value={draftValues[setting.key] ?? setting.value} onChange={(event) => setDraftValues((current) => ({ ...current, [setting.key]: event.target.value }))} className="bg-white" />
              <Button className="bg-primary text-white hover:bg-primary/90" onClick={() => updateMutation.mutate({ key: setting.key, value: draftValues[setting.key] ?? setting.value })} disabled={updateMutation.isPending}>Save</Button>
            </div>
          ))}
        </div>
      </FeatureSection>
    </div>
  );
}