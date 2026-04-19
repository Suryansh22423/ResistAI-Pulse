import { useMemo } from "react";
import { generateAntibiogram, getAWaReBadgeColor } from "@/data/demoData";
import { FlaskConical } from "lucide-react";

export default function AntibiogramWidget() {
  const data = useMemo(() => generateAntibiogram({
    bacteria: "Escherichia coli", state: "Rajasthan", previousAntibiotics: ["Ciprofloxacin"], age: 50,
  }), []);

  return (
    <div className="stat-card">
      <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
        <FlaskConical className="w-4 h-4 text-primary" /> Personalized Antibiogram
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-1.5 px-1 font-semibold">Antibiotic</th>
              <th className="text-center py-1.5 px-1 font-semibold">Suscept.</th>
              <th className="text-center py-1.5 px-1 font-semibold">MIC</th>
              <th className="text-center py-1.5 px-1 font-semibold">AWaRe</th>
            </tr>
          </thead>
          <tbody>
            {data.map(row => (
              <tr key={row.antibiotic} className="border-b border-border/50">
                <td className="py-1.5 px-1 font-medium">{row.antibiotic}</td>
                <td className="py-1.5 px-1 text-center">{row.susceptibility}%</td>
                <td className="py-1.5 px-1 text-center">
                  <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold text-white ${
                    row.micInterpretation === "S" ? "bg-[hsl(var(--success))]" :
                    row.micInterpretation === "I" ? "bg-[hsl(var(--warning))]" :
                    "bg-destructive"
                  }`}>{row.micInterpretation}</span>
                </td>
                <td className="py-1.5 px-1 text-center">
                  <span className="text-[8px] px-1 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: getAWaReBadgeColor(row.aware) }}>{row.aware}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
