import { TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: React.ElementType;
  iconBg?: string;
  label: string;
  value: string | number;
  trend?: string;
}

export function StatCard({ icon: Icon, iconBg = "bg-primary-100 text-primary-700", label, value, trend }: StatCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-card border border-ink-100 bg-white p-4">
      <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-full", iconBg)}>
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-xs text-ink-500">{label}</p>
        <p className="font-serif-display text-xl font-bold text-ink-900">{value}</p>
        {trend && (
          <p className="flex items-center gap-1 text-[11px] text-success-600">
            <TrendingUp className="size-3" />
            {trend}
          </p>
        )}
      </div>
    </div>
  );
}
