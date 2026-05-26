import StatCard from "../cards/StatCard";

interface SuperAdminStatsGridProps {
  metrics: Array<{ label: string; value: string | number; note?: string }>;
}

export default function SuperAdminStatsGrid({ metrics }: SuperAdminStatsGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => <StatCard key={metric.label} label={metric.label} value={metric.value} note={metric.note} />)}
    </div>
  );
}