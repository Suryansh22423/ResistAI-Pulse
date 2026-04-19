import { ShieldAlert } from "lucide-react";
import { AWARE_CLASSIFICATION, getAWaReBadgeColor, type AWaReCategory } from "@/data/demoData";

export default function AWaReCard() {
  const grouped: Record<AWaReCategory, string[]> = { Access: [], Watch: [], Reserve: [] };
  Object.entries(AWARE_CLASSIFICATION).forEach(([ab, cat]) => grouped[cat].push(ab));

  return (
    <div className="stat-card">
      <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
        <ShieldAlert className="w-4 h-4 text-primary" /> AWaRe Stewardship Scorecard
      </h3>
      <div className="mb-3 p-2 rounded-lg bg-accent/50 border border-border">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-medium">Overall Stewardship Score</span>
          <span className="text-sm font-bold text-primary">74/100</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div className="h-full rounded-full bg-primary" style={{ width: "74%" }} />
        </div>
        <p className="text-[10px] text-muted-foreground mt-1">Good – reasonable spectrum, monitor resistance</p>
      </div>
      {(["Access", "Watch", "Reserve"] as AWaReCategory[]).map(cat => (
        <div key={cat} className="mb-2 last:mb-0">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: getAWaReBadgeColor(cat) }}>{cat}</span>
            <span className="text-[10px] text-muted-foreground">{grouped[cat].length} antibiotics</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {grouped[cat].map(ab => (
              <span key={ab} className="text-[9px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{ab}</span>
            ))}
          </div>
        </div>
      ))}
      {/* Reserve alert */}
      <div className="mt-2 p-2 rounded-lg bg-destructive/10 border border-destructive/30">
        <p className="text-[10px] text-destructive font-medium">⚠️ Reserve Alert: Colistin & Linezolid should only be used when no alternatives exist.</p>
      </div>
    </div>
  );
}
