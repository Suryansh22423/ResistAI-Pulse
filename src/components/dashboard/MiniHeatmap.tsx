import { Link } from "react-router-dom";
import { MapPin, ChevronRight } from "lucide-react";

const STATES_MINI = [
  { name: "Rajasthan", val: 72, color: "hsl(0,72%,51%)" },
  { name: "Delhi", val: 75, color: "hsl(0,72%,51%)" },
  { name: "Uttar Pradesh", val: 68, color: "hsl(0,72%,51%)" },
  { name: "Punjab", val: 64, color: "hsl(38,92%,50%)" },
  { name: "Maharashtra", val: 52, color: "hsl(38,92%,50%)" },
  { name: "Tamil Nadu", val: 48, color: "hsl(38,92%,50%)" },
  { name: "Kerala", val: 32, color: "hsl(142,60%,40%)" },
  { name: "Karnataka", val: 45, color: "hsl(38,92%,50%)" },
];

export default function MiniHeatmap() {
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary" /> Regional Resistance Snapshot
        </h3>
        <Link to="/heatmap" className="text-xs text-primary font-medium hover:underline flex items-center gap-0.5">
          Full Map <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
      <p className="text-[10px] text-muted-foreground mb-2">E. coli • Ciprofloxacin • 2026</p>
      <div className="space-y-1.5">
        {STATES_MINI.map(s => (
          <div key={s.name} className="flex items-center gap-2">
            <span className="text-xs w-24 truncate">{s.name}</span>
            <div className="flex-1 h-2.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${s.val}%`, backgroundColor: s.color }} />
            </div>
            <span className="text-xs font-bold w-8 text-right" style={{ color: s.color }}>{s.val}%</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 mt-2 text-[9px] text-muted-foreground">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-destructive" /> High ≥70%</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[hsl(38,92%,50%)]" /> Moderate</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[hsl(142,60%,40%)]" /> Low</span>
      </div>
    </div>
  );
}
