import { TrendingUp } from "lucide-react";

const data = [
  { ab: "Ciprofloxacin", val: 72 },
  { ab: "Amoxicillin", val: 84 },
  { ab: "Ceftriaxone", val: 58 },
  { ab: "Meropenem", val: 24 },
  { ab: "Nitrofurantoin", val: 15 },
  { ab: "Colistin", val: 8 },
];

export default function ResistanceSummaryBars() {
  return (
    <div className="stat-card">
      <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
        <TrendingUp className="w-4 h-4 text-primary" /> Quick Resistance Summary
      </h3>
      {data.map(r => (
        <div key={r.ab} className="mb-2 last:mb-0">
          <div className="flex justify-between text-xs mb-0.5">
            <span>{r.ab}</span>
            <span className="font-medium">{r.val}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-700" style={{
              width: `${r.val}%`,
              backgroundColor: r.val > 70 ? "hsl(0,72%,51%)" : r.val > 40 ? "hsl(38,92%,50%)" : "hsl(142,60%,40%)"
            }} />
          </div>
        </div>
      ))}
    </div>
  );
}
