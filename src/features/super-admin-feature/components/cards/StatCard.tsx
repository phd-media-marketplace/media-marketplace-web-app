import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  label: string;
  value: string | number;
  note?: string;
  className?: string;
}

export default function StatCard({ label, value, note, className = "" }: StatCardProps) {
  return (
    <Card className={`border-slate-200 bg-white shadow-sm ${className}`}>
      <CardContent className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{label}</p>
        <p className="mt-3 text-3xl font-black text-slate-950">{value}</p>
        {note ? <p className="mt-1 text-sm text-slate-600">{note}</p> : null}
      </CardContent>
    </Card>
  );
}