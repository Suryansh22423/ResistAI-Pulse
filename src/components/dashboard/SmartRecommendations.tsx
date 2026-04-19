import { useMemo } from "react";
import { predictResistance, AWARE_CLASSIFICATION, getAWaReBadgeColor, getStewardshipScore } from "@/data/demoData";
import { Lightbulb, Star } from "lucide-react";

export default function SmartRecommendations() {
  const results = useMemo(() => predictResistance({
    bacteria: "Escherichia coli", state: "Rajasthan",
    previousAntibiotics: [], infectionType: "UTI", age: 45,
  }), []);

  const top = results.filter(r => r.resistance < 40).slice(0, 5);

  return (
    <div className="stat-card">
      <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
        <Lightbulb className="w-4 h-4 text-primary" /> Smart Antibiotic Recommendations
      </h3>
      <p className="text-[10px] text-muted-foreground mb-3">Based on historical resistance patterns • E. coli, Rajasthan</p>
      <div className="space-y-2.5">
        {top.map((r, i) => {
          const aware = AWARE_CLASSIFICATION[r.antibiotic] || "Watch";
          const steward = getStewardshipScore(r.resistance, aware, true);
          return (
            <div key={r.antibiotic} className="p-2.5 rounded-lg bg-accent/50 border border-border">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center font-bold">{i + 1}</span>
                <span className="font-semibold text-xs">{r.antibiotic}</span>
                <span className="text-[8px] px-1.5 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: getAWaReBadgeColor(aware) }}>{aware}</span>
                <Star className="w-3 h-3 text-[hsl(var(--warning))] ml-auto" />
              </div>
              <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                <span>Resistance: <strong className="text-foreground">{r.resistance}%</strong></span>
                <span>Confidence: <strong className="text-foreground">{r.confidence}%</strong></span>
                <span>Stewardship: <strong className={steward.score >= 70 ? "text-[hsl(var(--success))]" : "text-[hsl(var(--warning))]"}>{steward.score}/100</strong></span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
