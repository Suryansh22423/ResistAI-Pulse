import { useState } from "react";
import { BACTERIA, INFECTIONS, INDIAN_STATES, predictResistance } from "@/data/demoData";
import { Brain, Upload } from "lucide-react";
import { toast } from "sonner";

export default function QuickAnalyzer() {
  const [form, setForm] = useState({ age: "45", bacteria: "Escherichia coli", infection: "Urinary Tract Infection (UTI)", state: "Rajasthan" });
  const [results, setResults] = useState<ReturnType<typeof predictResistance> | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {
    setLoading(true);
    setTimeout(() => {
      setResults(predictResistance({
        bacteria: form.bacteria, state: form.state, previousAntibiotics: [],
        infectionType: form.infection, age: parseInt(form.age) || 45,
      }));
      setLoading(false);
      toast.success("Quick analysis complete!");
    }, 800);
  };

  return (
    <div className="stat-card">
      <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
        <Brain className="w-4 h-4 text-primary" /> Quick Patient Data Analyzer
      </h3>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <input value={form.age} onChange={e => setForm(f => ({ ...f, age: e.target.value }))} placeholder="Age"
          className="border border-input rounded-lg px-2.5 py-1.5 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
        <select value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value }))}
          className="border border-input rounded-lg px-2.5 py-1.5 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring">
          {INDIAN_STATES.slice(0, 10).map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
        </select>
        <select value={form.bacteria} onChange={e => setForm(f => ({ ...f, bacteria: e.target.value }))}
          className="border border-input rounded-lg px-2.5 py-1.5 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring">
          {BACTERIA.slice(0, 5).map(b => <option key={b} value={b}>{b}</option>)}
        </select>
        <select value={form.infection} onChange={e => setForm(f => ({ ...f, infection: e.target.value }))}
          className="border border-input rounded-lg px-2.5 py-1.5 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring">
          {INFECTIONS.slice(0, 5).map(i => <option key={i} value={i}>{i}</option>)}
        </select>
      </div>
      <div className="flex gap-2 mb-3">
        <button onClick={handleAnalyze} disabled={loading}
          className="flex-1 bg-primary text-primary-foreground py-1.5 rounded-lg text-xs font-medium hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-1">
          {loading ? <div className="w-3 h-3 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> : <Brain className="w-3 h-3" />}
          {loading ? "Analyzing..." : "Analyze"}
        </button>
        <label className="flex items-center gap-1 px-3 py-1.5 border border-input rounded-lg text-xs cursor-pointer hover:bg-accent">
          <Upload className="w-3 h-3" /> Lab Report
          <input type="file" className="hidden" onChange={() => toast.info("Lab report uploaded for analysis")} />
        </label>
      </div>
      {results && (
        <div className="space-y-1.5 max-h-36 overflow-auto">
          {results.slice(0, 5).map(r => (
            <div key={r.antibiotic} className="flex items-center gap-2">
              <span className="text-xs w-28 truncate">{r.antibiotic}</span>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{
                  width: `${r.resistance}%`,
                  backgroundColor: r.resistance > 70 ? "hsl(0,72%,51%)" : r.resistance > 40 ? "hsl(38,92%,50%)" : "hsl(142,60%,40%)"
                }} />
              </div>
              <span className="text-xs font-mono w-8 text-right">{r.resistance}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
