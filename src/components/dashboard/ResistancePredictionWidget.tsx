import { predictResistance, AWARE_CLASSIFICATION, getAWaReBadgeColor } from "@/data/demoData";
import { BarChart3 } from "lucide-react";
import { useMemo } from "react";

export default function ResistancePredictionWidget() {
  const results = useMemo(() => predictResistance({
    bacteria: "Escherichia coli", state: "Rajasthan",
    previousAntibiotics: ["Ciprofloxacin"], infectionType: "UTI", age: 50,
  }), []);

  return (
    <div className="stat-card">
      <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
        <BarChart3 className="w-4 h-4 text-primary" /> Instant Resistance Prediction
      </h3>
      <p className="text-[10px] text-muted-foreground mb-2">E. coli • Rajasthan • UTI • Prior: Ciprofloxacin</p>
      <div className="space-y-2">
        {results.map(r => {
          const aware = AWARE_CLASSIFICATION[r.antibiotic];
          return (
            <div key={r.antibiotic}>
              <div className="flex items-center justify-between text-xs mb-0.5">
                <span className="flex items-center gap-1.5">
                  {r.antibiotic}
                  {aware && <span className="text-[8px] px-1 py-0 rounded-full font-bold text-white" style={{ backgroundColor: getAWaReBadgeColor(aware) }}>{aware}</span>}
                </span>
                <span className="font-bold">{r.resistance}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{
                  width: `${r.resistance}%`,
                  backgroundColor: r.resistance > 70 ? "hsl(0,72%,51%)" : r.resistance > 40 ? "hsl(38,92%,50%)" : "hsl(142,60%,40%)"
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
