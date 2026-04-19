import { OUTBREAK_ALERTS } from "@/data/demoData";
import { Link } from "react-router-dom";
import { AlertTriangle, Zap } from "lucide-react";

export default function OutbreakTicker() {
  return (
    <div className="stat-card">
      <div className="flex items-center gap-2 mb-3">
        <Zap className="w-4 h-4 text-destructive" />
        <h3 className="font-semibold text-sm">Outbreak & Emerging Resistance Alerts</h3>
      </div>
      <div className="space-y-2.5">
        {OUTBREAK_ALERTS.map(ob => (
          <Link to={ob.severity === "critical" ? "/heatmap" : "/alerts"} key={ob.id}
            className="block p-2.5 rounded-lg border border-border hover:ring-2 hover:ring-destructive/20 transition-all">
            <div className="flex items-start gap-2">
              <AlertTriangle className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${ob.severity === "critical" ? "text-destructive" : "text-[hsl(var(--warning))]"}`} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                  <span className={ob.severity === "critical" ? "badge-danger" : "badge-warning"}>{ob.severity}</span>
                  <span className="text-xs font-bold text-destructive">{ob.change}</span>
                </div>
                <p className="text-xs font-medium leading-tight line-clamp-1">{ob.title}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{ob.time} • {ob.region}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
