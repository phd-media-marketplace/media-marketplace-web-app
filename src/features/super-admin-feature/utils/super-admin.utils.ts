import type { Tenant, TenantStatus } from "../types/super-admin.types";

export function formatTenantStatus(status: TenantStatus): string {
  return status.toLowerCase().replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

export function formatTenantPlan(plan: string): string {
  return plan.toLowerCase().replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

export function getTenantStatusClasses(status: TenantStatus): string {
  switch (status) {
    case "ACTIVE":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "SUSPENDED":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "CANCELLED":
      return "bg-rose-100 text-rose-800 border-rose-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

export function getTenantPlanClasses(plan: string): string {
  switch (plan) {
    case "ENTERPRISE":
      return "bg-slate-900 text-white border-slate-900";
    case "PROFESSIONAL":
      return "bg-primary text-white border-primary";
    case "STARTER":
      return "bg-cyan-100 text-cyan-800 border-cyan-200";
    case "FREE":
      return "bg-secondary/20 text-primary border-secondary/40";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

export function buildTenantSubtitle(tenant: Tenant): string {
  const location = tenant.settings?.timezone ? ` • ${tenant.settings.timezone}` : "";
  return `${tenant.slug}${location}`;
}

export function toTitleCase(value: string): string {
  return value
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function formatCurrencyValue(amount: number): string {
  return amount.toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}