import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
  gradient?: "primary" | "accent" | "success";
}

export function StatCard({ title, value, change, icon: Icon, gradient = "primary" }: StatCardProps) {
  const positive = change >= 0;
  const gradientClass = {
    primary: "bg-gradient-primary",
    accent: "bg-gradient-accent",
    success: "bg-gradient-success",
  }[gradient];

  return (
    <div className="glass glass-hover rounded-2xl p-6 animate-scale-in group">
      <div className="flex items-start justify-between mb-4">
        <div className={`h-11 w-11 rounded-xl ${gradientClass} flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform`}>
          <Icon className="h-5 w-5 text-primary-foreground" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${positive ? "text-success bg-success/10" : "text-destructive bg-destructive/10"}`}>
          {positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {Math.abs(change)}%
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-1">{title}</p>
      <p className="text-3xl font-bold tracking-tight">{value}</p>
    </div>
  );
}
