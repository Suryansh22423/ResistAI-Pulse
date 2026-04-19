import { useState, useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { useCases } from "@/context/CaseContext";
import {
  Brain, AlertTriangle, Users, TrendingUp, Activity, MapPin, ShieldAlert, Zap,
  Clock, Upload, Star, Download, Printer, ThumbsUp, FlaskConical, Stethoscope,
  Beaker, HeartPulse, Lightbulb, DollarSign, Leaf, BarChart3
} from "lucide-react";
import { BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from "recharts";
import {
  BACTERIA, INFECTIONS, INDIAN_STATES, ANTIBIOTICS, predictResistance,
  generateAntibiogram, assessMDRORisk, checkDrugInteractions, getDeEscalationPlan,
  getDiagnosticSuggestions, getHospitalBenchmarks, OUTBREAK_ALERTS, DEMO_CASES,
  AWARE_CLASSIFICATION, getAWaReBadgeColor, getStewardshipScore
} from "@/data/demoData";
import { toast } from "sonner";
import ResistanceHeatmap from "./ResistanceHeatmap";

// Cost data for antibiotics
const COST_DATA: Record<string, { cost: number; eco: number }> = {
  "Nitrofurantoin": { cost: 45, eco: 15 },
  "Amoxicillin": { cost: 30, eco: 20 },
  "Doxycycline": { cost: 35, eco: 18 },
  "Ciprofloxacin": { cost: 60, eco: 45 },
  "Ceftriaxone": { cost: 120, eco: 55 },
  "Azithromycin": { cost: 80, eco: 40 },
  "Meropenem": { cost: 850, eco: 70 },
  "Piperacillin-Tazobactam": { cost: 650, eco: 65 },
  "Colistin": { cost: 1200, eco: 85 },
  "Linezolid": { cost: 900, eco: 75 },
  "Vancomycin": { cost: 450, eco: 60 },
  "Gentamicin": { cost: 55, eco: 30 },
};

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { cases } = useCases();

  // Quick Analyzer state
  const [form, setForm] = useState({ age: "45", bacteria: "Escherichia coli", infection: "Urinary Tract Infection (UTI)", state: "Rajasthan" });
  const [results, setResults] = useState<ReturnType<typeof predictResistance> | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedAntibiotic, setSelectedAntibiotic] = useState<string | null>(null);

  // What-If state
  const [whatIfAge, setWhatIfAge] = useState("45");
  const [whatIfState, setWhatIfState] = useState("Rajasthan");
  const [whatIfBacteria, setWhatIfBacteria] = useState("Escherichia coli");
  const [whatIfResults, setWhatIfResults] = useState<ReturnType<typeof predictResistance> | null>(null);

  // Feedback state
  const [feedbackRating, setFeedbackRating] = useState(0);

  const criticalCases = cases.filter(c => c.status === "critical").length;
  const todaysCases = cases.filter(c => c.date === "2026-03-28").length;

  const handleAnalyze = () => {
    setLoading(true);
    setTimeout(() => {
      const r = predictResistance({
        bacteria: form.bacteria, state: form.state, previousAntibiotics: [],
        infectionType: form.infection, age: parseInt(form.age) || 45,
      });
      setResults(r);
      setLoading(false);
      toast.success("Analysis complete!");
    }, 900);
  };

  const handleWhatIf = () => {
    const r = predictResistance({
      bacteria: whatIfBacteria, state: whatIfState, previousAntibiotics: ["Ciprofloxacin"],
      infectionType: "Urinary Tract Infection (UTI)", age: parseInt(whatIfAge) || 45,
    });
    setWhatIfResults(r);
    toast.info("Scenario simulation updated!");
  };

  const antibiogramData = useMemo(() => generateAntibiogram({
    bacteria: form.bacteria, state: form.state, previousAntibiotics: [], age: parseInt(form.age) || 45,
  }), [form.bacteria, form.state, form.age]);

  const mdroRisk = useMemo(() => assessMDRORisk({
    bacteria: form.bacteria, state: form.state, previousAntibiotics: [],
    age: parseInt(form.age) || 45, infection: form.infection,
  }), [form.bacteria, form.state, form.age, form.infection]);

  const drugInteractions = useMemo(() => {
    const ab = results?.[0]?.antibiotic || "Ciprofloxacin";
    return checkDrugInteractions(ab, parseInt(form.age) || 45);
  }, [results, form.age]);

  const deEscPlan = useMemo(() => getDeEscalationPlan(
    results?.[0]?.antibiotic || "Nitrofurantoin", form.infection
  ), [results, form.infection]);

  const diagnostics = useMemo(() => getDiagnosticSuggestions(form.infection, form.bacteria), [form.infection, form.bacteria]);

  const benchmarks = useMemo(() => getHospitalBenchmarks(form.bacteria), [form.bacteria]);

  const radarData = useMemo(() => benchmarks.map(b => ({
    metric: b.metric.replace(" Resistance", ""),
    hospital: b.hospital, stateAvg: b.stateAvg, nationalICMR: b.nationalICMR,
  })), [benchmarks]);

  const topRecommendations = useMemo(() => {
    const preds = results || predictResistance({
      bacteria: form.bacteria, state: form.state, previousAntibiotics: [],
      infectionType: form.infection, age: parseInt(form.age) || 45,
    });
    return preds.slice(0, 7).map(r => ({
      ...r,
      aware: AWARE_CLASSIFICATION[r.antibiotic] || "Watch" as const,
      stewardship: getStewardshipScore(r.resistance, AWARE_CLASSIFICATION[r.antibiotic] || "Watch", r.resistance < 30),
      cost: COST_DATA[r.antibiotic]?.cost || 100,
    }));
  }, [results, form]);

  const handleExport = async (type: string) => {
    toast.success(`${type} export started — downloading...`);
    if (type === "PDF") {
      try {
        const response = await fetch("http://localhost:8000/api/generate-pdf-report", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            age: parseInt(form.age) || 45,
            gender: "Unknown", 
            location: form.state,
            bacteria_name: form.bacteria,
            infection_type: form.infection,
            prior_antibiotic_usage: "None",
            patient_identifier: "Dashboard-Export",
            prediction_results: results ? Object.fromEntries(results.map(r => [r.antibiotic, r.resistance])) : {},
            recommendations: topRecommendations.map(r => ({ antibiotic: r.antibiotic, confidence: 100 - r.resistance, rationale: "AI recommendation based on heatmap databank", aware_category: r.aware })),
            mdro_risk_probability: mdroRisk.riskPercent,
            stewardship_score: 95
          })
        });
        if (!response.ok) throw new Error("Failed to generate PDF");
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ResistAI_Report_${form.bacteria.replace(/\s/g, '_')}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        toast.success("PDF Downloaded successfully!");
      } catch (err) {
        console.error(err);
        toast.error("Failed to download PDF. Is the backend running?");
      }
    } else if (type === "CSV") {
      let csv = "Antibiotic,Resistance(%),AWaRe Category,Cost(INR)\\n";
      topRecommendations.forEach(r => {
        csv += `${r.antibiotic},${r.resistance},${r.aware},${r.cost}\\n`;
      });
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ResistAI_Data_${form.bacteria.replace(/\s/g, '_')}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success("CSV Downloaded successfully!");
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-6 space-y-6 animate-fade-in">

      {/* ========== 1. HERO WELCOME ========== */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[hsl(var(--primary)/0.12)] via-card to-[hsl(var(--info)/0.08)] border border-border p-6 md:p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <p className="text-sm text-muted-foreground mb-1">{t("hero.hospital")}</p>
          <h1 className="text-2xl md:text-3xl font-bold mb-1">{t("hero.welcome")}, {user?.name} 👋</h1>
          <p className="text-muted-foreground text-sm max-w-2xl">{t("hero.subtitle")}</p>
          <p className="text-xs text-muted-foreground mt-2">{new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3 mt-6">
          {[
            { label: t("stat.predictions"), value: todaysCases || 12, icon: Brain, color: "text-primary", gradient: "from-primary/10 to-primary/5" },
            { label: t("stat.patients"), value: cases.length + 47, icon: Users, color: "text-[hsl(var(--info))]", gradient: "from-[hsl(var(--info)/0.1)] to-transparent" },
            { label: t("stat.alerts"), value: criticalCases || 3, icon: AlertTriangle, color: "text-destructive", gradient: "from-destructive/10 to-transparent" },
            { label: t("stat.activeCases"), value: cases.length, icon: Activity, color: "text-[hsl(var(--success))]", gradient: "from-[hsl(var(--success)/0.1)] to-transparent" },
            { label: t("stat.avgResistance"), value: "62%", icon: TrendingUp, color: "text-[hsl(var(--warning))]", gradient: "from-[hsl(var(--warning)/0.1)] to-transparent" },
            { label: t("stat.regionalRisk"), value: t("label.high"), icon: MapPin, color: "text-destructive", sub: "Rajasthan", gradient: "from-destructive/10 to-transparent" },
            { label: t("stat.stewardship"), value: "74/100", icon: ShieldAlert, color: "text-primary", gradient: "from-primary/10 to-transparent" },
            { label: t("stat.timeSaved"), value: "34min", icon: Clock, color: "text-[hsl(var(--success))]", gradient: "from-[hsl(var(--success)/0.1)] to-transparent" },
          ].map(s => (
            <div key={s.label} className={`bg-gradient-to-br ${s.gradient} bg-card border border-border rounded-xl p-3 hover:shadow-md transition-all group cursor-default`}>
              <div className="flex items-center gap-1.5 mb-1.5">
                <s.icon className={`w-4 h-4 ${s.color} group-hover:scale-110 transition-transform`} />
                <span className="text-[10px] text-muted-foreground font-medium leading-tight">{s.label}</span>
              </div>
              <p className="text-xl font-bold">{s.value}</p>
              {"sub" in s && s.sub && <p className="text-[10px] text-muted-foreground">{s.sub}</p>}
            </div>
          ))}
        </div>
      </div>
      {/* ========== 1.5. PRIME FOCUS HEATMAP ========== */}
      <div className="mt-8 mb-8 border-y border-border py-4 bg-card/30" id="live-heatmap">
        <h2 className="text-xl font-bold px-2 mb-2">Live AMR Heatmap & Tracking</h2>
        <div className="relative rounded-2xl overflow-hidden bg-background shadow-sm border border-border">
          <ResistanceHeatmap />
        </div>
      </div>

      {/* ========== 2. AI DECISION SUMMARY ========== */}
      <div className="stat-card bg-gradient-to-r from-primary/5 via-card to-[hsl(var(--info)/0.05)] border-primary/20">
        <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
          <Brain className="w-4 h-4 text-primary" /> {t("section.decisionSummary")}
        </h3>
        <div className="space-y-2.5 text-xs leading-relaxed">
          <div className="flex items-start gap-2">
            <div className="w-5 h-5 rounded-full bg-[hsl(var(--success))] flex items-center justify-center shrink-0 mt-0.5">
              <ThumbsUp className="w-3 h-3 text-white" />
            </div>
            <p><strong>Primary Recommendation:</strong> For E. coli UTI in Rajasthan, empirical Nitrofurantoin (100mg BID × 5 days) is optimal — low resistance (15%), Access-category, excellent stewardship score (92/100).</p>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-5 h-5 rounded-full bg-[hsl(var(--warning))] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-3 h-3 text-white" />
            </div>
            <p><strong>Avoid empirically:</strong> Ciprofloxacin (68-78% resistance in Rajasthan), Amoxicillin (82-88% resistance). Switch to culture-directed therapy at 48-72h.</p>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-5 h-5 rounded-full bg-destructive flex items-center justify-center shrink-0 mt-0.5">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <p><strong>Alert:</strong> Active Ciprofloxacin resistance spike (+18%) at SMS Hospital, Jaipur. Consider Nitrofurantoin or Fosfomycin for uncomplicated UTI.</p>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-5 h-5 rounded-full bg-[hsl(var(--info))] flex items-center justify-center shrink-0 mt-0.5">
              <Lightbulb className="w-3 h-3 text-white" />
            </div>
            <p><strong>Stewardship:</strong> MDRO risk is moderate-high in North India referral centers. Obtain cultures before antibiotics. De-escalate based on sensitivity results within 48-72 hours.</p>
          </div>
        </div>
      </div>

      {/* ========== 3. OUTBREAK TICKER ========== */}
      <div className="stat-card !p-3 border-destructive/30 bg-destructive/5">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
          <span className="text-xs font-semibold text-destructive">{t("section.outbreakAlerts")}</span>
        </div>
        <div className="overflow-hidden">
          <div className="flex gap-6 animate-[scroll_30s_linear_infinite] whitespace-nowrap">
            {[...OUTBREAK_ALERTS, ...OUTBREAK_ALERTS].map((a, i) => (
              <span key={i} className="inline-flex items-center gap-2 text-xs">
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${a.severity === "critical" ? "bg-destructive" : "bg-[hsl(var(--warning))]"}`} />
                <span className="font-medium">{a.title}</span>
                <span className="text-destructive font-bold">{a.change}</span>
                <span className="text-muted-foreground">• {a.time}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ========== 4. QUICK ANALYZER + RECOMMENDATIONS ========== */}
      <div className="grid lg:grid-cols-5 gap-4">
        {/* Quick Analyzer */}
        <div className="lg:col-span-2 stat-card">
          <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
            <Brain className="w-4 h-4 text-primary" /> {t("section.quickAnalyzer")}
          </h3>
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-muted-foreground font-medium mb-0.5 block">{t("label.age")}</label>
                <input value={form.age} onChange={e => setForm(f => ({ ...f, age: e.target.value }))} placeholder="Age"
                  className="w-full border border-input rounded-lg px-2.5 py-1.5 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <div>
                <label className="text-[10px] text-muted-foreground font-medium mb-0.5 block">{t("label.state")}</label>
                <select value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value }))}
                  className="w-full border border-input rounded-lg px-2.5 py-1.5 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring">
                  {INDIAN_STATES.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground font-medium mb-0.5 block">{t("label.bacteria")}</label>
              <select value={form.bacteria} onChange={e => setForm(f => ({ ...f, bacteria: e.target.value }))}
                className="w-full border border-input rounded-lg px-2.5 py-1.5 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring">
                {BACTERIA.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground font-medium mb-0.5 block">{t("label.infection")}</label>
              <select value={form.infection} onChange={e => setForm(f => ({ ...f, infection: e.target.value }))}
                className="w-full border border-input rounded-lg px-2.5 py-1.5 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring">
                {INFECTIONS.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div className="flex gap-2">
              <button onClick={handleAnalyze} disabled={loading}
                className="flex-1 bg-primary text-primary-foreground py-2 rounded-lg text-xs font-medium hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-1.5 transition-all">
                {loading ? <div className="w-3 h-3 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> : <Brain className="w-3.5 h-3.5" />}
                {loading ? t("btn.analyzing") : t("btn.analyze")}
              </button>
              <label className="flex items-center gap-1 px-3 py-2 border border-input rounded-lg text-xs cursor-pointer hover:bg-accent transition-colors">
                <Upload className="w-3.5 h-3.5" /> {t("btn.labReport")}
                <input type="file" className="hidden" onChange={() => toast.info("Lab report uploaded for analysis")} />
              </label>
            </div>
          </div>
          {/* Mini results */}
          {results && (
            <div className="space-y-1.5 max-h-40 overflow-auto mt-3 pt-3 border-t border-border">
              {results.slice(0, 6).map(r => (
                <div key={r.antibiotic} className="flex items-center gap-2">
                  <span className="text-xs w-28 truncate">{r.antibiotic}</span>
                  <div className="flex-1 h-2.5 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{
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

        {/* Smart Recommendations */}
        <div className="lg:col-span-3 stat-card">
          <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
            <Stethoscope className="w-4 h-4 text-primary" /> {t("section.recommendations")}
          </h3>
          <div className="space-y-2">
            {topRecommendations.map((r, i) => (
              <div key={r.antibiotic}
                className={`flex items-center gap-3 p-2.5 rounded-lg border transition-all cursor-pointer hover:shadow-sm ${
                  selectedAntibiotic === r.antibiotic ? "border-primary bg-primary/5" : "border-border"
                } ${i === 0 ? "ring-1 ring-[hsl(var(--success)/0.3)]" : ""}`}
                onClick={() => setSelectedAntibiotic(r.antibiotic)}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ${
                  i === 0 ? "bg-[hsl(var(--success))]" : i < 3 ? "bg-[hsl(var(--info))]" : "bg-muted-foreground"
                }`}>{i + 1}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold">{r.antibiotic}</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: getAWaReBadgeColor(r.aware) }}>{r.aware}</span>
                    {i === 0 && <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[hsl(var(--success))] text-white font-medium">★ Top Pick</span>}
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-500" style={{
                        width: `${100 - r.resistance}%`,
                        backgroundColor: r.resistance < 30 ? "hsl(142,60%,40%)" : r.resistance < 50 ? "hsl(210,80%,55%)" : "hsl(38,92%,50%)"
                      }} />
                    </div>
                    <span className="text-[10px] text-muted-foreground whitespace-nowrap">{100 - r.resistance}% effective</span>
                    <span className="text-[10px] text-muted-foreground whitespace-nowrap">Score: {r.stewardship.score}</span>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">₹{r.cost}/day</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ========== 5. ANTIBIOGRAM ========== */}
      <div className="stat-card">
        <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
          <FlaskConical className="w-4 h-4 text-primary" /> {t("section.antibiogram")}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-2 font-semibold">{t("label.antibiotic")}</th>
                <th className="text-center py-2 px-2 font-semibold">{t("label.susceptibility")}</th>
                <th className="text-center py-2 px-2 font-semibold">MIC</th>
                <th className="text-center py-2 px-2 font-semibold">AWaRe</th>
                <th className="text-center py-2 px-2 font-semibold">{t("label.confidence")}</th>
                <th className="text-center py-2 px-2 font-semibold hidden sm:table-cell">Status</th>
              </tr>
            </thead>
            <tbody>
              {antibiogramData.map(row => (
                <tr key={row.antibiotic} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                  <td className="py-2 px-2 font-medium">{row.antibiotic}</td>
                  <td className="py-2 px-2 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <div className="w-12 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{
                          width: `${row.susceptibility}%`,
                          backgroundColor: row.susceptibility > 70 ? "hsl(142,60%,40%)" : row.susceptibility > 40 ? "hsl(38,92%,50%)" : "hsl(0,72%,51%)"
                        }} />
                      </div>
                      <span>{row.susceptibility}%</span>
                    </div>
                  </td>
                  <td className="py-2 px-2 text-center">
                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-bold text-white ${
                      row.micInterpretation === "S" ? "bg-[hsl(var(--success))]" :
                      row.micInterpretation === "I" ? "bg-[hsl(var(--warning))]" :
                      "bg-destructive"
                    }`}>{row.micInterpretation}</span>
                  </td>
                  <td className="py-2 px-2 text-center">
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: getAWaReBadgeColor(row.aware) }}>{row.aware}</span>
                  </td>
                  <td className="py-2 px-2 text-center text-muted-foreground">{row.confidence}%</td>
                  <td className="py-2 px-2 text-center hidden sm:table-cell">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                      row.micInterpretation === "S" ? "bg-[hsl(var(--success)/0.15)] text-[hsl(var(--success))]" :
                      row.micInterpretation === "I" ? "bg-[hsl(var(--warning)/0.15)] text-[hsl(var(--warning))]" :
                      "bg-destructive/15 text-destructive"
                    }`}>
                      {row.micInterpretation === "S" ? t("label.recommended") : row.micInterpretation === "I" ? t("label.consider") : t("label.avoid")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========== 6. CLINICAL RISK HUB (3-col) ========== */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* MDRO Risk */}
        <div className="stat-card">
          <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
            <ShieldAlert className="w-4 h-4 text-destructive" /> {t("section.mdroRisk")}
          </h3>
          <div className="flex items-center justify-center mb-3">
            <div className="relative w-24 h-24">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path d="M18 2.0845a 15.9155 15.9155 0 0 1 0 31.831a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="hsl(var(--muted))" strokeWidth="3" />
                <path d="M18 2.0845a 15.9155 15.9155 0 0 1 0 31.831a 15.9155 15.9155 0 0 1 0 -31.831" fill="none"
                  stroke={mdroRisk.riskPercent >= 75 ? "hsl(0,72%,51%)" : mdroRisk.riskPercent >= 50 ? "hsl(38,92%,50%)" : mdroRisk.riskPercent >= 30 ? "hsl(210,80%,55%)" : "hsl(142,60%,40%)"}
                  strokeWidth="3" strokeDasharray={`${mdroRisk.riskPercent}, 100`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold">{mdroRisk.riskPercent}%</span>
                <span className="text-[9px] text-muted-foreground">{mdroRisk.riskLevel}</span>
              </div>
            </div>
          </div>
          <div className="space-y-1">
            {mdroRisk.organisms.map(o => (
              <p key={o} className="text-[10px] text-muted-foreground flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive shrink-0" /> {o}
              </p>
            ))}
          </div>
          <div className="mt-2 space-y-1">
            {mdroRisk.recommendations.slice(0, 3).map(r => (
              <p key={r} className="text-[10px] bg-destructive/10 text-destructive rounded px-2 py-1">{r}</p>
            ))}
          </div>
        </div>

        {/* Drug Interactions */}
        <div className="stat-card">
          <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
            <HeartPulse className="w-4 h-4 text-[hsl(var(--warning))]" /> {t("section.drugInteraction")}
          </h3>
          {drugInteractions.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-4">No interactions detected for current selection</p>
          ) : (
            <div className="space-y-2">
              {drugInteractions.map((d, i) => (
                <div key={i} className={`p-2 rounded-lg border text-xs ${
                  d.severity === "High" ? "border-destructive/40 bg-destructive/5" :
                  d.severity === "Medium" ? "border-[hsl(var(--warning)/0.4)] bg-[hsl(var(--warning)/0.05)]" :
                  "border-border"
                }`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold text-white ${
                      d.severity === "High" ? "bg-destructive" : d.severity === "Medium" ? "bg-[hsl(var(--warning))]" : "bg-muted-foreground"
                    }`}>{d.severity}</span>
                    <span className="font-semibold">{d.drug}</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{d.description.slice(0, 100)}...</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* AWaRe */}
        <div className="stat-card">
          <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
            <Beaker className="w-4 h-4 text-[hsl(var(--success))]" /> {t("section.aware")}
          </h3>
          <div className="space-y-3">
            {(["Access", "Watch", "Reserve"] as const).map(cat => {
              const abs = Object.entries(AWARE_CLASSIFICATION).filter(([, c]) => c === cat);
              return (
                <div key={cat}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[9px] px-2 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: getAWaReBadgeColor(cat) }}>{cat}</span>
                    <span className="text-[10px] text-muted-foreground">{abs.length} antibiotics</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {abs.map(([name]) => (
                      <span key={name} className="text-[9px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{name}</span>
                    ))}
                  </div>
                </div>
              );
            })}
            {topRecommendations[0] && topRecommendations[0].aware === "Reserve" && (
              <div className="p-2 bg-destructive/10 border border-destructive/30 rounded-lg text-xs text-destructive">
                ⚠️ Reserve antibiotic recommended — verify no alternatives available.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ========== 7. TREATMENT & DE-ESCALATION ========== */}
      <div className="stat-card">
        <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
          <Activity className="w-4 h-4 text-primary" /> {t("section.treatment")}
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-[10px] text-muted-foreground mb-1">Total Duration</p>
            <p className="text-lg font-bold text-primary">{deEscPlan.totalDuration}</p>
          </div>
          <div className="p-3 rounded-lg bg-[hsl(var(--info)/0.05)] border border-[hsl(var(--info)/0.2)]">
            <p className="text-[10px] text-muted-foreground mb-1">IV Duration</p>
            <p className="text-sm font-semibold">{deEscPlan.ivDuration}</p>
          </div>
          <div className="p-3 rounded-lg bg-[hsl(var(--success)/0.05)] border border-[hsl(var(--success)/0.2)]">
            <p className="text-[10px] text-muted-foreground mb-1">Oral Switch</p>
            <p className="text-sm font-semibold">{deEscPlan.oralSwitch}</p>
          </div>
          <div className="p-3 rounded-lg bg-[hsl(var(--warning)/0.05)] border border-[hsl(var(--warning)/0.2)]">
            <p className="text-[10px] text-muted-foreground mb-1">Switch Criteria</p>
            <ul className="text-[10px] text-muted-foreground space-y-0.5">
              {deEscPlan.switchCriteria.slice(0, 2).map(c => <li key={c}>• {c}</li>)}
            </ul>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-3 italic">{deEscPlan.deEscalationNote}</p>
      </div>

      {/* ========== 8. WHAT-IF SIMULATOR ========== */}
      <div className="stat-card border-dashed border-primary/30">
        <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
          <Lightbulb className="w-4 h-4 text-[hsl(var(--warning))]" /> {t("section.whatIf")}
        </h3>
        <div className="grid sm:grid-cols-4 gap-2 mb-3">
          <div>
            <label className="text-[10px] text-muted-foreground block mb-0.5">{t("label.age")}</label>
            <input value={whatIfAge} onChange={e => setWhatIfAge(e.target.value)}
              className="w-full border border-input rounded-lg px-2.5 py-1.5 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="text-[10px] text-muted-foreground block mb-0.5">{t("label.state")}</label>
            <select value={whatIfState} onChange={e => setWhatIfState(e.target.value)}
              className="w-full border border-input rounded-lg px-2.5 py-1.5 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring">
              {INDIAN_STATES.slice(0, 12).map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[10px] text-muted-foreground block mb-0.5">{t("label.bacteria")}</label>
            <select value={whatIfBacteria} onChange={e => setWhatIfBacteria(e.target.value)}
              className="w-full border border-input rounded-lg px-2.5 py-1.5 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring">
              {BACTERIA.slice(0, 6).map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={handleWhatIf}
              className="w-full bg-[hsl(var(--warning))] text-white py-1.5 rounded-lg text-xs font-medium hover:opacity-90 transition-opacity">
              Simulate
            </button>
          </div>
        </div>
        {whatIfResults && (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {whatIfResults.slice(0, 5).map(r => (
              <div key={r.antibiotic} className={`p-2 rounded-lg border text-center ${
                r.resistance < 30 ? "border-[hsl(var(--success)/0.3)] bg-[hsl(var(--success)/0.05)]" :
                r.resistance < 60 ? "border-[hsl(var(--warning)/0.3)] bg-[hsl(var(--warning)/0.05)]" :
                "border-destructive/30 bg-destructive/5"
              }`}>
                <p className="text-[10px] font-medium truncate">{r.antibiotic}</p>
                <p className="text-lg font-bold">{100 - r.resistance}%</p>
                <p className="text-[9px] text-muted-foreground">effective</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ========== 9. HOSPITAL BENCHMARKING ========== */}
      <div className="stat-card">
        <h3 className="font-semibold text-sm flex items-center gap-2 mb-4">
          <BarChart3 className="w-4 h-4 text-primary" /> {t("section.benchmarking")}
          <span className="text-[10px] text-muted-foreground ml-auto">SMS Hospital, Jaipur vs Benchmarks</span>
        </h3>
        <div className="grid lg:grid-cols-2 gap-4">
          <div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={benchmarks} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} fontSize={10} tickFormatter={v => `${v}%`} />
                <YAxis type="category" dataKey="metric" fontSize={9} width={100} />
                <Tooltip formatter={(v: number) => `${v}%`} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="hospital" name="SMS Hospital" fill="hsl(var(--primary))" radius={[0, 3, 3, 0]} />
                <Bar dataKey="stateAvg" name="Rajasthan Avg" fill="hsl(var(--info))" radius={[0, 3, 3, 0]} />
                <Bar dataKey="nationalICMR" name="ICMR National" fill="hsl(var(--warning))" radius={[0, 3, 3, 0]} />
                <Bar dataKey="whoGLASS" name="WHO GLASS" fill="hsl(var(--success))" radius={[0, 3, 3, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div>
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="metric" fontSize={9} />
                <PolarRadiusAxis fontSize={8} domain={[0, 100]} />
                <Radar name="Hospital" dataKey="hospital" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.2} />
                <Radar name="ICMR" dataKey="nationalICMR" stroke="hsl(var(--warning))" fill="hsl(var(--warning))" fillOpacity={0.1} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ========== 10. DIAGNOSTIC STEWARDSHIP ========== */}
      <div className="stat-card">
        <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
          <FlaskConical className="w-4 h-4 text-[hsl(var(--info))]" /> {t("section.diagnostics")}
        </h3>
        <div className="grid sm:grid-cols-2 gap-2">
          {diagnostics.map(d => (
            <div key={d.test} className={`p-3 rounded-lg border ${
              d.recommendation === "Recommended" ? "border-[hsl(var(--success)/0.3)] bg-[hsl(var(--success)/0.03)]" :
              d.recommendation === "Avoid" ? "border-destructive/30 bg-destructive/3" :
              "border-[hsl(var(--warning)/0.3)] bg-[hsl(var(--warning)/0.03)]"
            }`}>
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold text-white ${
                  d.recommendation === "Recommended" ? "bg-[hsl(var(--success))]" :
                  d.recommendation === "Avoid" ? "bg-destructive" : "bg-[hsl(var(--warning))]"
                }`}>{d.recommendation}</span>
              </div>
              <p className="text-xs font-medium mb-0.5">{d.test}</p>
              <p className="text-[10px] text-muted-foreground">{d.rationale}</p>
              <p className="text-[10px] text-primary mt-1 italic">{d.impact}</p>
              <button onClick={() => toast.success(`Test order simulated: ${d.test}`)}
                className="mt-1.5 text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                {d.recommendation === "Avoid" ? "Acknowledge" : "Order Test"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ========== 11. COST & SUSTAINABILITY ========== */}
      <div className="stat-card">
        <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
          <DollarSign className="w-4 h-4 text-[hsl(var(--success))]" /> {t("section.costInsights")}
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {topRecommendations.slice(0, 4).map(r => {
            const cd = COST_DATA[r.antibiotic];
            return (
              <div key={r.antibiotic} className="p-3 rounded-lg border border-border hover:shadow-sm transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold">{r.antibiotic}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: getAWaReBadgeColor(r.aware) }}>{r.aware}</span>
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <DollarSign className="w-3 h-3 text-muted-foreground" />
                  <span className="text-sm font-bold">₹{cd?.cost || 100}</span>
                  <span className="text-[10px] text-muted-foreground">/day</span>
                </div>
                <div className="flex items-center gap-2">
                  <Leaf className="w-3 h-3 text-[hsl(var(--success))]" />
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-[hsl(var(--success))]" style={{ width: `${100 - (cd?.eco || 50)}%` }} />
                  </div>
                  <span className="text-[10px] text-muted-foreground">{100 - (cd?.eco || 50)}% eco</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========== 12. RECENT CASES ========== */}
      <div>
        <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
          <Activity className="w-4 h-4 text-primary" /> {t("section.recentCases")}
        </h3>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {[...DEMO_CASES, ...cases].slice(0, 10).map(c => (
            <div key={c.id} className="stat-card !p-3 min-w-[220px] shrink-0 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold">{c.patientName}</span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold text-white ${
                  c.status === "critical" ? "bg-destructive" : c.status === "completed" ? "bg-[hsl(var(--success))]" : "bg-[hsl(var(--warning))]"
                }`}>{c.status}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">{c.bacteria}</p>
              <p className="text-[10px] text-muted-foreground">{c.infection}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-[10px]">{c.city}, {c.state}</span>
                <span className="text-[10px] text-muted-foreground">{c.date}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-1">
                <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{
                    width: `${c.resistanceLevel}%`,
                    backgroundColor: c.resistanceLevel > 70 ? "hsl(0,72%,51%)" : c.resistanceLevel > 40 ? "hsl(38,92%,50%)" : "hsl(142,60%,40%)"
                  }} />
                </div>
                <span className="text-[10px] font-mono">{c.resistanceLevel}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========== 13. RESISTANCE SUMMARY BARS ========== */}
      <div className="stat-card">
        <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-primary" /> {t("section.resistanceBars")}
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={ANTIBIOTICS.slice(0, 10).map(ab => {
            const base = { "Ciprofloxacin": 72, "Meropenem": 22, "Amoxicillin": 82, "Azithromycin": 58, "Ceftriaxone": 55 } as Record<string, number>;
            return { name: ab.length > 12 ? ab.slice(0, 10) + "…" : ab, resistance: base[ab] || Math.round(30 + Math.random() * 40) };
          })}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="name" fontSize={9} angle={-25} textAnchor="end" height={60} />
            <YAxis fontSize={10} domain={[0, 100]} tickFormatter={v => `${v}%`} />
            <Tooltip formatter={(v: number) => `${v}%`} />
            <Bar dataKey="resistance" radius={[4, 4, 0, 0]}>
              {ANTIBIOTICS.slice(0, 10).map((_, i) => {
                const val = [72, 22, 82, 58, 55, 45, 30, 12, 42, 15][i] || 40;
                return <Cell key={i} fill={val >= 70 ? "hsl(0,72%,51%)" : val >= 50 ? "hsl(38,92%,50%)" : val >= 30 ? "hsl(210,80%,55%)" : "hsl(142,60%,40%)"} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ========== 14. FEEDBACK & EXPORT BAR ========== */}
      <div className="sticky bottom-0 z-40 stat-card !rounded-t-xl !rounded-b-none !p-3 border-t-2 border-primary/20 bg-card/95 backdrop-blur flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium">Rate recommendations:</span>
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map(n => (
              <button key={n} onClick={() => { setFeedbackRating(n); toast.success(`Thank you for rating ${n}/5!`); }}
                className={`p-1 transition-colors ${feedbackRating >= n ? "text-[hsl(var(--warning))]" : "text-muted-foreground"}`}>
                <Star className="w-4 h-4" fill={feedbackRating >= n ? "currentColor" : "none"} />
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => { toast.info("Thank you! Your feedback helps improve ResistAI."); }}
            className="text-xs px-3 py-1.5 rounded-lg bg-accent text-accent-foreground hover:bg-primary/10 transition-colors">
            {t("btn.feedback")}
          </button>
          <button onClick={() => handleExport("PDF")}
            className="text-xs px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity flex items-center gap-1">
            <Download className="w-3 h-3" /> {t("btn.exportPDF")}
          </button>
          <button onClick={() => handleExport("CSV")}
            className="text-xs px-3 py-1.5 rounded-lg border border-border hover:bg-accent transition-colors flex items-center gap-1">
            <Download className="w-3 h-3" /> {t("btn.exportCSV")}
          </button>
          <button onClick={() => { window.print(); }}
            className="text-xs px-3 py-1.5 rounded-lg border border-border hover:bg-accent transition-colors flex items-center gap-1">
            <Printer className="w-3 h-3" /> {t("btn.print")}
          </button>
        </div>
      </div>
    </div>
  );
}
