import { useMemo } from "react";
import { assessMDRORisk } from "@/data/demoData";
import { Bug, AlertTriangle } from "lucide-react";

export default function MDRORiskCard() {
  const risk = useMemo(() => assessMDRORisk({
    bacteria: "Klebsiella pneumoniae", state: "Rajasthan",
    previousAntibiotics: ["Ciprofloxacin", "Ceftriaxone"], age: 58, infection: "Sepsis",
  }), []);

  return (
    <div className="stat-card">
      <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
        <Bug className="w-4 h-4 text-primary" /> MDRO Risk Stratification
      </h3>
      <div className="flex items-center gap-3 mb-3">
        <div className="relative w-16 h-16">
          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="hsl(var(--muted))" strokeWidth="3" />
            <circle cx="18" cy="18" r="15.9" fill="none"
              stroke={risk.riskPercent >= 75 ? "hsl(0,72%,51%)" : risk.riskPercent >= 50 ? "hsl(38,92%,50%)" : "hsl(142,60%,40%)"}
              strokeWidth="3" strokeDasharray={`${risk.riskPercent} ${100 - risk.riskPercent}`} strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-bold">{risk.riskPercent}%</span>
          </div>
        </div>
        <div>
          <p className={`text-sm font-bold ${risk.riskLevel === "Very High" ? "text-destructive" : risk.riskLevel === "High" ? "text-[hsl(var(--warning))]" : "text-[hsl(var(--info))]"}`}>
            {risk.riskLevel} Risk
          </p>
          <p className="text-[10px] text-muted-foreground">{risk.organisms[0]}</p>
        </div>
      </div>
      <div className="space-y-1">
        {risk.recommendations.slice(0, 3).map((r, i) => (
          <div key={i} className="flex items-start gap-1.5 text-[10px] text-muted-foreground">
            <AlertTriangle className="w-3 h-3 text-[hsl(var(--warning))] mt-0.5 shrink-0" />
            {r}
          </div>
        ))}
      </div>
    </div>
  );
}
