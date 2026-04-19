import { useCases } from "@/context/CaseContext";
import { Brain, AlertTriangle, Users, TrendingUp, Activity, MapPin, ShieldAlert, Zap } from "lucide-react";

export default function QuickStats() {
  const { cases } = useCases();
  const criticalCases = cases.filter(c => c.status === "critical").length;
  const todaysCases = cases.filter(c => c.date === "2026-03-28").length;

  const stats = [
    { label: "Today's Predictions", value: todaysCases || 12, icon: Brain, color: "text-primary" },
    { label: "Patients Analyzed", value: cases.length + 47, icon: Users, color: "text-[hsl(var(--info))]" },
    { label: "Critical Alerts", value: criticalCases || 3, icon: AlertTriangle, color: "text-destructive" },
    { label: "Active Cases", value: cases.length, icon: Activity, color: "text-[hsl(var(--success))]" },
    { label: "Avg Resistance", value: "62%", icon: TrendingUp, color: "text-[hsl(var(--warning))]" },
    { label: "Regional Risk", value: "High", icon: MapPin, color: "text-destructive", sub: "Rajasthan" },
    { label: "Stewardship Score", value: "74/100", icon: ShieldAlert, color: "text-primary" },
    { label: "Outbreak Alerts", value: 5, icon: Zap, color: "text-destructive" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3">
      {stats.map(s => (
        <div key={s.label} className="stat-card !p-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <s.icon className={`w-4 h-4 ${s.color}`} />
            <span className="text-[10px] text-muted-foreground font-medium leading-tight">{s.label}</span>
          </div>
          <p className="text-xl font-bold">{s.value}</p>
          {"sub" in s && <p className="text-[10px] text-muted-foreground">{s.sub}</p>}
        </div>
      ))}
    </div>
  );
}
