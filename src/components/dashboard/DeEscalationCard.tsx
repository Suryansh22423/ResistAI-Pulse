import { getDeEscalationPlan } from "@/data/demoData";
import { ArrowDownCircle, Clock, Pill, Check } from "lucide-react";
import { useMemo } from "react";

export default function DeEscalationCard() {
  const plan = useMemo(() => getDeEscalationPlan("Meropenem", "Pneumonia"), []);

  return (
    <div className="stat-card">
      <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
        <ArrowDownCircle className="w-4 h-4 text-primary" /> Treatment Duration & De-escalation
      </h3>
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="p-2 rounded-lg bg-accent/50 border border-border text-center">
          <Clock className="w-4 h-4 mx-auto text-primary mb-0.5" />
          <p className="text-[10px] text-muted-foreground">Duration</p>
          <p className="font-bold text-xs">{plan.totalDuration}</p>
        </div>
        <div className="p-2 rounded-lg bg-accent/50 border border-border text-center">
          <Pill className="w-4 h-4 mx-auto text-primary mb-0.5" />
          <p className="text-[10px] text-muted-foreground">IV Phase</p>
          <p className="font-bold text-xs">{plan.ivDuration}</p>
        </div>
        <div className="p-2 rounded-lg bg-accent/50 border border-border text-center">
          <ArrowDownCircle className="w-4 h-4 mx-auto text-primary mb-0.5" />
          <p className="text-[10px] text-muted-foreground">Oral Switch</p>
          <p className="font-bold text-[10px]">{plan.oralSwitch.slice(0, 20)}</p>
        </div>
      </div>
      <div className="space-y-1">
        {plan.switchCriteria.slice(0, 3).map((c, i) => (
          <div key={i} className="flex items-start gap-1.5 text-[10px] text-muted-foreground">
            <Check className="w-3 h-3 text-[hsl(var(--success))] mt-0.5 shrink-0" />
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}
