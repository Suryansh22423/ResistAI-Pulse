import { getDiagnosticSuggestions } from "@/data/demoData";
import { Stethoscope } from "lucide-react";
import { useMemo } from "react";

export default function DiagnosticStewardshipCard() {
  const suggestions = useMemo(() => getDiagnosticSuggestions("Urinary Tract Infection (UTI)", "Escherichia coli"), []);

  return (
    <div className="stat-card">
      <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
        <Stethoscope className="w-4 h-4 text-primary" /> Diagnostic Stewardship
      </h3>
      <div className="space-y-2">
        {suggestions.map((d, i) => (
          <div key={i} className={`p-2 rounded-lg border text-xs ${
            d.recommendation === "Avoid" ? "border-destructive/30 bg-destructive/5" :
            d.recommendation === "Recommended" ? "border-[hsl(var(--success))]/30 bg-[hsl(var(--success))]/5" :
            "border-[hsl(var(--warning))]/30 bg-[hsl(var(--warning))]/5"
          }`}>
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold text-white ${
                d.recommendation === "Avoid" ? "bg-destructive" :
                d.recommendation === "Recommended" ? "bg-[hsl(var(--success))]" : "bg-[hsl(var(--warning))]"
              }`}>{d.recommendation}</span>
              <span className="font-medium">{d.test}</span>
            </div>
            <p className="text-muted-foreground leading-tight">{d.rationale}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
