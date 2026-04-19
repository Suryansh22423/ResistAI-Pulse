import { ALERTS } from "@/data/demoData";
import { Link } from "react-router-dom";
import { Activity, ChevronRight } from "lucide-react";

export default function AlertsWidget() {
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm">Urgent Alerts</h3>
        <Link to="/alerts" className="text-xs text-primary font-medium hover:underline flex items-center gap-0.5">
          All <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
      <div className="space-y-2">
        {ALERTS.slice(0, 4).map(a => (
          <Link to="/alerts" key={a.id} className="block p-2 rounded-lg border border-border hover:bg-accent/30 transition-colors">
            <div className="flex items-start gap-2">
              <Activity className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                a.type === "critical" ? "text-destructive" : a.type === "warning" ? "text-[hsl(var(--warning))]" : "text-[hsl(var(--info))]"
              }`} />
              <div className="min-w-0">
                <p className="text-xs font-medium leading-tight line-clamp-1">{a.title}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{a.time}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
