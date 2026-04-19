import { checkDrugInteractions } from "@/data/demoData";
import { AlertTriangle } from "lucide-react";
import { useMemo } from "react";

export default function DrugInteractionCard() {
  const interactions = useMemo(() => {
    const all = [
      ...checkDrugInteractions("Ciprofloxacin", 65),
      ...checkDrugInteractions("Gentamicin", 65),
      ...checkDrugInteractions("Meropenem", 50),
    ];
    return all;
  }, []);

  return (
    <div className="stat-card">
      <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
        <AlertTriangle className="w-4 h-4 text-primary" /> Drug Interaction Checker
      </h3>
      <div className="space-y-2 max-h-48 overflow-auto">
        {interactions.map((int, i) => (
          <div key={i} className={`p-2 rounded-lg border text-xs ${
            int.severity === "High" ? "border-destructive/40 bg-destructive/5" :
            int.severity === "Medium" ? "border-[hsl(var(--warning))]/40 bg-[hsl(var(--warning))]/5" : "border-border"
          }`}>
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold text-white ${
                int.severity === "High" ? "bg-destructive" : int.severity === "Medium" ? "bg-[hsl(var(--warning))]" : "bg-[hsl(var(--info))]"
              }`}>{int.severity}</span>
              <span className="font-medium">{int.drug}</span>
            </div>
            <p className="text-muted-foreground leading-tight">{int.description.slice(0, 80)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
}
