import { Brain, CheckCircle } from "lucide-react";

export default function DecisionSummary() {
  return (
    <div className="stat-card bg-primary/5 border-primary/20">
      <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
        <Brain className="w-4 h-4 text-primary" /> AI Decision Support Summary
      </h3>
      <div className="space-y-2.5 text-xs">
        <div className="flex items-start gap-2">
          <CheckCircle className="w-4 h-4 text-[hsl(var(--success))] shrink-0 mt-0.5" />
          <p><strong>Primary Recommendation:</strong> For E. coli UTI in Rajasthan, empirical Nitrofurantoin (100mg BID × 5 days) is optimal — low resistance (15%), Access-category, excellent stewardship score (92/100).</p>
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle className="w-4 h-4 text-[hsl(var(--warning))] shrink-0 mt-0.5" />
          <p><strong>Avoid empirically:</strong> Ciprofloxacin (68-78% resistance in Rajasthan), Amoxicillin (82-88% resistance). Switch to culture-directed therapy at 48-72h.</p>
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
          <p><strong>Alert:</strong> Active Ciprofloxacin resistance spike (+18%) at SMS Hospital, Jaipur. Consider Nitrofurantoin or Fosfomycin for uncomplicated UTI. Escalate to Meropenem only if systemic sepsis suspected.</p>
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle className="w-4 h-4 text-[hsl(var(--info))] shrink-0 mt-0.5" />
          <p><strong>Stewardship:</strong> MDRO risk is moderate-high in North India referral centers. Obtain cultures before antibiotics. De-escalate based on sensitivity results within 48-72 hours.</p>
        </div>
      </div>
    </div>
  );
}
