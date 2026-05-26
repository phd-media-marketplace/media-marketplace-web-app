import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TENANT_PLAN_OPTIONS, TENANT_STATUS_OPTIONS } from "../../constants/super-admin.constants";
import type { ListTenantsParams } from "../../types/super-admin.types";

interface TenantFiltersProps {
  filters: ListTenantsParams;
  onChange: (filters: ListTenantsParams) => void;
}

export default function TenantFilters({ filters, onChange }: TenantFiltersProps) {
  return (
    <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:grid-cols-4">
      <Input
        value={filters.search ?? ""}
        onChange={(event) => onChange({ ...filters, search: event.target.value, page: 1 })}
        placeholder="Search tenants"
        className="bg-white"
      />
      <Select value={filters.status || "all"} onValueChange={(value) => onChange({ ...filters, status: value === "all" ? "" : value as ListTenantsParams["status"], page: 1 })}>
        <SelectTrigger className="bg-white">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          {TENANT_STATUS_OPTIONS.map((status) => <SelectItem key={status} value={status}>{status}</SelectItem>)}
        </SelectContent>
      </Select>
      <Select value={filters.plan || "all"} onValueChange={(value) => onChange({ ...filters, plan: value === "all" ? "" : value as ListTenantsParams["plan"], page: 1 })}>
        <SelectTrigger className="bg-white">
          <SelectValue placeholder="Plan" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All plans</SelectItem>
          {TENANT_PLAN_OPTIONS.map((plan) => <SelectItem key={plan} value={plan}>{plan}</SelectItem>)}
        </SelectContent>
      </Select>
      <Input
        value={filters.limit ?? 20}
        onChange={(event) => onChange({ ...filters, limit: Number(event.target.value) || 20, page: 1 })}
        type="number"
        min={1}
        max={100}
        placeholder="Page size"
        className="bg-white"
      />
    </div>
  );
}