import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate, formatNumber } from "@/utils/formatters";
import type { Tenant } from "../../types/super-admin.types";
import { buildTenantSubtitle, formatTenantPlan, formatTenantStatus, getTenantPlanClasses, getTenantStatusClasses } from "../../utils/super-admin.utils";

interface TenantsTableProps {
  tenants: Tenant[];
  onViewTenant?: (tenant: Tenant) => void;
  onEditTenant?: (tenant: Tenant) => void;
  onSuspendTenant?: (tenant: Tenant) => void;
}

export default function TenantsTable({ tenants, onViewTenant, onEditTenant, onSuspendTenant }: TenantsTableProps) {
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardContent className="overflow-x-auto p-0">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Tenant</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Plan</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Status</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Users</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Created</th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {tenants.map((tenant) => (
              <tr key={tenant.id} className="align-top">
                <td className="px-4 py-4">
                  <div>
                    <p className="font-semibold text-slate-950">{tenant.name}</p>
                    <p className="mt-1 text-sm text-slate-500">{buildTenantSubtitle(tenant)}</p>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <Badge className={`border ${getTenantPlanClasses(tenant.plan)}`}>{formatTenantPlan(tenant.plan)}</Badge>
                </td>
                <td className="px-4 py-4">
                  <Badge className={`border ${getTenantStatusClasses(tenant.status)}`}>{formatTenantStatus(tenant.status)}</Badge>
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">{formatNumber(tenant._count?.users ?? 0)} users</td>
                <td className="px-4 py-4 text-sm text-slate-600">{formatDate(tenant.createdAt)}</td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    {onViewTenant ? <Button variant="outline" size="sm" onClick={() => onViewTenant(tenant)}>View</Button> : null}
                    {onEditTenant ? <Button variant="outline" size="sm" onClick={() => onEditTenant(tenant)}>Edit</Button> : null}
                    {onSuspendTenant ? <Button size="sm" className="bg-primary text-white hover:bg-primary/90" onClick={() => onSuspendTenant(tenant)}>Action</Button> : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}