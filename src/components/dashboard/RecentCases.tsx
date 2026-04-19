import { useCases } from "@/context/CaseContext";
import { Link } from "react-router-dom";
import { ChevronRight, MapPin } from "lucide-react";

export default function RecentCases() {
  const { cases } = useCases();

  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm">Recent Cases & Tracking</h3>
        <Link to="/predict" className="text-xs text-primary font-medium hover:underline flex items-center gap-0.5">
          New <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
      <div className="space-y-2 max-h-64 overflow-auto">
        {cases.slice(0, 8).map(c => (
          <div key={c.id} className="flex items-center justify-between p-2 rounded-lg border border-border hover:bg-accent/30 cursor-pointer transition-colors">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium">{c.patientName}</span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium text-white ${
                  c.status === "critical" ? "bg-destructive" : c.status === "pending" ? "bg-[hsl(var(--warning))]" : "bg-[hsl(var(--success))]"
                }`}>{c.status}</span>
              </div>
              <p className="text-[10px] text-muted-foreground truncate">
                {c.bacteria} • {c.infection.split("(")[0].trim()} • <MapPin className="w-2.5 h-2.5 inline" /> {c.city}
              </p>
            </div>
            <div className="text-right shrink-0 ml-2">
              <p className="text-xs font-bold" style={{
                color: c.resistanceLevel > 70 ? "hsl(0,72%,51%)" : c.resistanceLevel > 50 ? "hsl(38,92%,50%)" : "hsl(142,60%,40%)"
              }}>{c.resistanceLevel}%</p>
              <p className="text-[10px] text-muted-foreground">{c.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
