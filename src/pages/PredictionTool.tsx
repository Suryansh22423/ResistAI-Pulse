import { useState } from "react";
import {
  BACTERIA, INFECTIONS, ANTIBIOTICS, INDIAN_STATES, CITIES,
  predictResistance, getContributingFactors, generateAntibiogram,
  checkDrugInteractions, getDeEscalationPlan, assessMDRORisk,
  getDiagnosticSuggestions, AWARE_CLASSIFICATION, getAWaReBadgeColor,
  getStewardshipScore,
  type AntibiogramEntry, type DrugInteraction, type DeEscalationPlan,
  type MDROAssessment, type DiagnosticSuggestion,
} from "@/data/demoData";
import { useCases } from "@/context/CaseContext";
import { toast } from "sonner";
import {
  Brain, Upload, Save, Lightbulb, BarChart3, ChevronDown, X, Check,
  AlertTriangle, ShieldAlert, Clock, Stethoscope, Pill, FlaskConical,
  ArrowDownCircle, Bug
} from "lucide-react";

export default function PredictionTool() {
  const { addCase } = useCases();
  const [form, setForm] = useState({
    patientName: "", age: "", gender: "Male", infection: "", bacteria: "", state: "", city: "",
    previousAntibiotics: [] as string[], labFile: null as File | null,
  });
  const [results, setResults] = useState<ReturnType<typeof predictResistance> | null>(null);
  const [factors, setFactors] = useState<ReturnType<typeof getContributingFactors> | null>(null);
  const [antibiogram, setAntibiogram] = useState<AntibiogramEntry[] | null>(null);
  const [interactions, setInteractions] = useState<DrugInteraction[]>([]);
  const [deescalation, setDeescalation] = useState<DeEscalationPlan | null>(null);
  const [mdroRisk, setMdroRisk] = useState<MDROAssessment | null>(null);
  const [diagnostics, setDiagnostics] = useState<DiagnosticSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [abDropdown, setAbDropdown] = useState(false);
  const [bacteriaSearch, setBacteriaSearch] = useState("");
  const [activeTab, setActiveTab] = useState("resistance");

  const filteredBacteria = BACTERIA.filter(b => b.toLowerCase().includes(bacteriaSearch.toLowerCase()));

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.bacteria || !form.infection || !form.state) {
      toast.error("Please fill required fields: Infection, Bacteria, and State");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const input = {
        bacteria: form.bacteria, state: form.state,
        previousAntibiotics: form.previousAntibiotics,
        infectionType: form.infection, age: parseInt(form.age) || 35,
      };
      setResults(predictResistance(input));
      setFactors(getContributingFactors({ bacteria: form.bacteria, state: form.state, previousAntibiotics: form.previousAntibiotics, age: parseInt(form.age) || 35 }));
      setAntibiogram(generateAntibiogram({ bacteria: form.bacteria, state: form.state, previousAntibiotics: form.previousAntibiotics, age: parseInt(form.age) || 35 }));
      setMdroRisk(assessMDRORisk({ ...input, infection: form.infection }));
      setDeescalation(getDeEscalationPlan(results?.[0]?.antibiotic || "Meropenem", form.infection));
      setDiagnostics(getDiagnosticSuggestions(form.infection, form.bacteria));

      // Collect interactions for top 3 recommended
      const topAbs = predictResistance(input).filter(r => r.resistance < 40).slice(0, 3);
      const allInteractions: DrugInteraction[] = [];
      topAbs.forEach(r => {
        allInteractions.push(...checkDrugInteractions(r.antibiotic, parseInt(form.age) || 35));
      });
      setInteractions(allInteractions);

      setLoading(false);
      setActiveTab("resistance");
      toast.success("Resistance prediction complete!");
    }, 1500);
  };

  const handleSave = () => {
    if (!results) return;
    const best = results[0];
    addCase({
      id: `C${Date.now().toString().slice(-4)}`,
      patientName: form.patientName || "Anonymous Patient",
      age: parseInt(form.age) || 35,
      gender: form.gender,
      infection: form.infection,
      bacteria: form.bacteria,
      city: form.city || "Unknown",
      state: form.state,
      date: new Date().toISOString().split("T")[0],
      status: results.some(r => r.resistance > 80) ? "critical" : "completed",
      topResistant: results[results.length - 1].antibiotic,
      resistanceLevel: results[results.length - 1].resistance,
      recommendedAntibiotic: best.antibiotic,
    });
    toast.success("Case saved to your records!");
  };

  const toggleAb = (ab: string) => {
    setForm(f => ({
      ...f,
      previousAntibiotics: f.previousAntibiotics.includes(ab)
        ? f.previousAntibiotics.filter(a => a !== ab)
        : [...f.previousAntibiotics, ab],
    }));
  };

  const cities = CITIES[form.state] || [];

  const TABS = [
    { id: "resistance", label: "Resistance", icon: BarChart3 },
    { id: "antibiogram", label: "Antibiogram", icon: FlaskConical },
    { id: "stewardship", label: "AWaRe / Stewardship", icon: ShieldAlert },
    { id: "interactions", label: "Interactions", icon: AlertTriangle },
    { id: "deescalation", label: "De-escalation", icon: ArrowDownCircle },
    { id: "mdro", label: "MDRO Risk", icon: Bug },
    { id: "diagnostics", label: "Diagnostics", icon: Stethoscope },
    { id: "factors", label: "Explainability", icon: Brain },
  ];

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Brain className="w-7 h-7 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">AI Resistance Prediction Tool</h1>
          <p className="text-sm text-muted-foreground">Complete clinical decision support with 8 integrated analysis modules</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Form */}
        <form onSubmit={handlePredict} className="lg:col-span-2 space-y-4">
          <div className="stat-card space-y-4">
            <h3 className="font-semibold text-sm">Patient Information</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Patient Name</label>
                <input value={form.patientName} onChange={e => setForm(f => ({ ...f, patientName: e.target.value }))}
                  className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" placeholder="e.g., Rajesh Kumar" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Age *</label>
                <input type="number" value={form.age} onChange={e => setForm(f => ({ ...f, age: e.target.value }))}
                  className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" placeholder="45" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Gender</label>
              <select value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}
                className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
          </div>

          <div className="stat-card space-y-4">
            <h3 className="font-semibold text-sm">Infection Details</h3>
            <div>
              <label className="block text-xs font-medium mb-1">Infection Type *</label>
              <select value={form.infection} onChange={e => setForm(f => ({ ...f, infection: e.target.value }))}
                className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
                <option value="">Select infection...</option>
                {INFECTIONS.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Bacteria (Suspected/Confirmed) *</label>
              <div className="relative">
                <input value={bacteriaSearch || form.bacteria}
                  onChange={e => { setBacteriaSearch(e.target.value); setForm(f => ({ ...f, bacteria: "" })); }}
                  onFocus={() => setBacteriaSearch(form.bacteria)}
                  className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Search bacteria..." />
                {bacteriaSearch && !form.bacteria && (
                  <div className="absolute z-10 mt-1 w-full bg-card border border-border rounded-lg shadow-lg max-h-40 overflow-auto">
                    {filteredBacteria.map(b => (
                      <button key={b} type="button" onClick={() => { setForm(f => ({ ...f, bacteria: b })); setBacteriaSearch(""); }}
                        className="w-full text-left px-3 py-2 text-sm hover:bg-accent">{b}</button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">State *</label>
                <select value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value, city: "" }))}
                  className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Select state...</option>
                  {INDIAN_STATES.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">City</label>
                <select value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                  className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Select city...</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="stat-card space-y-3">
            <h3 className="font-semibold text-sm">Previous Antibiotic Usage</h3>
            <div className="relative">
              <button type="button" onClick={() => setAbDropdown(!abDropdown)}
                className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-ring">
                <span className="text-muted-foreground">
                  {form.previousAntibiotics.length ? `${form.previousAntibiotics.length} selected` : "Select antibiotics..."}
                </span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {abDropdown && (
                <div className="absolute z-10 mt-1 w-full bg-card border border-border rounded-lg shadow-lg max-h-48 overflow-auto">
                  {ANTIBIOTICS.slice(0, 10).map(ab => (
                    <button key={ab} type="button" onClick={() => toggleAb(ab)}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-accent flex items-center gap-2">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${form.previousAntibiotics.includes(ab) ? "bg-primary border-primary" : "border-input"}`}>
                        {form.previousAntibiotics.includes(ab) && <Check className="w-3 h-3 text-primary-foreground" />}
                      </div>
                      {ab}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {form.previousAntibiotics.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {form.previousAntibiotics.map(ab => (
                  <span key={ab} className="inline-flex items-center gap-1 px-2 py-1 bg-accent text-accent-foreground rounded text-xs">
                    {ab} <X className="w-3 h-3 cursor-pointer" onClick={() => toggleAb(ab)} />
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="stat-card">
            <label className="block text-xs font-medium mb-2">Upload Lab Report (optional)</label>
            <div className="border-2 border-dashed border-input rounded-lg p-4 text-center cursor-pointer hover:border-primary/50 transition-colors">
              <Upload className="w-6 h-6 mx-auto text-muted-foreground mb-2" />
              <input type="file" className="hidden" id="labFile" onChange={e => setForm(f => ({ ...f, labFile: e.target.files?.[0] || null }))} />
              <label htmlFor="labFile" className="cursor-pointer text-sm text-muted-foreground">
                {form.labFile ? form.labFile.name : "Click to upload lab report (PDF, CSV)"}
              </label>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2">
            {loading ? (
              <><div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> Analyzing...</>
            ) : (
              <><Brain className="w-5 h-5" /> Predict Resistance</>
            )}
          </button>
        </form>

        {/* Results */}
        <div className="lg:col-span-3 space-y-4">
          {!results && !loading && (
            <div className="stat-card flex flex-col items-center justify-center h-64 text-center">
              <BarChart3 className="w-12 h-12 text-muted-foreground/40 mb-3" />
              <p className="text-muted-foreground font-medium">Fill in patient data and click "Predict Resistance"</p>
              <p className="text-xs text-muted-foreground mt-1">8 analysis modules will appear: Resistance, Antibiogram, AWaRe, Interactions, De-escalation, MDRO Risk, Diagnostics, Explainability</p>
            </div>
          )}

          {loading && (
            <div className="stat-card flex flex-col items-center justify-center h-64">
              <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
              <p className="text-sm font-medium">Running AI resistance analysis...</p>
              <p className="text-xs text-muted-foreground mt-1">Analyzing regional patterns, bacterial profiles, MDRO risk & drug interactions</p>
            </div>
          )}

          {results && !loading && (
            <>
              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-1 p-1 bg-muted rounded-lg">
                {TABS.map(tab => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      activeTab === tab.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                    }`}>
                    <tab.icon className="w-3 h-3" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Save button */}
              <div className="flex justify-end">
                <button onClick={handleSave} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:opacity-90">
                  <Save className="w-3.5 h-3.5" /> Save Case
                </button>
              </div>

              {/* Reserve Antibiotic Alert */}
              {results.filter(r => r.resistance < 30).some(r => AWARE_CLASSIFICATION[r.antibiotic] === "Reserve") && (
                <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-destructive">Reserve Antibiotic Alert</p>
                    <p className="text-xs text-muted-foreground">A Reserve-category (WHO AWaRe) antibiotic is in the recommended list. Consider Watch or Access alternatives first to reduce resistance selection pressure.</p>
                  </div>
                </div>
              )}

              {/* TAB: Resistance */}
              {activeTab === "resistance" && (
                <div className="stat-card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4"><BarChart3 className="w-4 h-4 text-primary" /> Resistance Probability</h3>
                  <div className="space-y-3">
                    {results.map(r => {
                      const aware = AWARE_CLASSIFICATION[r.antibiotic];
                      return (
                        <div key={r.antibiotic}>
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="font-medium flex items-center gap-2">
                              {r.antibiotic}
                              {aware && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: getAWaReBadgeColor(aware) }}>
                                  {aware}
                                </span>
                              )}
                            </span>
                            <div className="flex items-center gap-3">
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                r.recommendation === "Recommended" ? "bg-[hsl(142,60%,40%)]/10 text-[hsl(142,60%,40%)]" :
                                r.recommendation === "Consider" ? "bg-[hsl(210,80%,55%)]/10 text-[hsl(210,80%,55%)]" :
                                r.recommendation === "Use with caution" ? "bg-[hsl(38,92%,50%)]/10 text-[hsl(38,92%,50%)]" :
                                "bg-destructive/10 text-destructive"
                              }`}>{r.recommendation}</span>
                              <span className="font-bold w-12 text-right">{r.resistance}%</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                              <div className="h-full rounded-full transition-all duration-1000"
                                style={{
                                  width: `${r.resistance}%`,
                                  backgroundColor: r.resistance > 70 ? "hsl(0,72%,51%)" : r.resistance > 40 ? "hsl(38,92%,50%)" : "hsl(142,60%,40%)"
                                }} />
                            </div>
                            <span className="text-xs text-muted-foreground w-16">±{r.confidence}% CI</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB: Smart Recommendations */}
              {activeTab === "resistance" && (
                <div className="stat-card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4"><Lightbulb className="w-4 h-4 text-primary" /> Smart Recommendations</h3>
                  <div className="space-y-3">
                    {results.filter(r => r.resistance < 35).slice(0, 3).map((r, i) => {
                      const aware = AWARE_CLASSIFICATION[r.antibiotic];
                      const steward = getStewardshipScore(r.resistance, aware || "Watch", true);
                      return (
                        <div key={r.antibiotic} className="p-3 rounded-lg bg-accent/50 border border-border">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">{i + 1}</span>
                            <span className="font-semibold text-sm">{r.antibiotic}</span>
                            {aware && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: getAWaReBadgeColor(aware) }}>
                                {aware}
                              </span>
                            )}
                            <span className="badge-success ml-auto">Recommended</span>
                          </div>
                          <p className="text-xs text-muted-foreground ml-8">
                            Resistance: {r.resistance}% • Confidence: {r.confidence}% •
                            Stewardship: {steward.score}/100 ({steward.label}) •
                            {r.antibiotic === "Meropenem" ? " Dose: 1-2g IV q8h" :
                             r.antibiotic === "Colistin" ? " Dose: 9 MU loading, 4.5 MU q12h" :
                             r.antibiotic === "Nitrofurantoin" ? " Dose: 100mg PO BID x 5 days" :
                             r.antibiotic === "Piperacillin-Tazobactam" ? " Dose: 4.5g IV q6-8h" :
                             " Standard dosing per guidelines"}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB: Antibiogram */}
              {activeTab === "antibiogram" && antibiogram && (
                <div className="stat-card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4"><FlaskConical className="w-4 h-4 text-primary" /> Patient-Specific Antibiogram</h3>
                  <p className="text-xs text-muted-foreground mb-3">Combined with local {form.state || "regional"} resistance data and patient history</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-2 px-2 text-xs font-semibold">Antibiotic</th>
                          <th className="text-center py-2 px-2 text-xs font-semibold">Susceptibility (%)</th>
                          <th className="text-center py-2 px-2 text-xs font-semibold">MIC Interp.</th>
                          <th className="text-center py-2 px-2 text-xs font-semibold">Confidence</th>
                          <th className="text-center py-2 px-2 text-xs font-semibold">AWaRe</th>
                        </tr>
                      </thead>
                      <tbody>
                        {antibiogram.map(row => (
                          <tr key={row.antibiotic} className="border-b border-border/50 hover:bg-accent/30">
                            <td className="py-2 px-2 font-medium">{row.antibiotic}</td>
                            <td className="py-2 px-2 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                                  <div className="h-full rounded-full" style={{
                                    width: `${row.susceptibility}%`,
                                    backgroundColor: row.micInterpretation === "S" ? "hsl(142,60%,40%)" : row.micInterpretation === "I" ? "hsl(38,92%,50%)" : "hsl(0,72%,51%)"
                                  }} />
                                </div>
                                <span className="text-xs font-mono w-8">{row.susceptibility}%</span>
                              </div>
                            </td>
                            <td className="py-2 px-2 text-center">
                              <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold text-white ${
                                row.micInterpretation === "S" ? "bg-[hsl(142,60%,40%)]" :
                                row.micInterpretation === "I" ? "bg-[hsl(38,92%,50%)]" :
                                "bg-[hsl(0,72%,51%)]"
                              }`}>
                                {row.micInterpretation}
                              </span>
                            </td>
                            <td className="py-2 px-2 text-center text-xs">{row.confidence}%</td>
                            <td className="py-2 px-2 text-center">
                              <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: getAWaReBadgeColor(row.aware) }}>
                                {row.aware}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[hsl(142,60%,40%)]" /> S = Susceptible</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[hsl(38,92%,50%)]" /> I = Intermediate</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[hsl(0,72%,51%)]" /> R = Resistant</span>
                  </div>
                </div>
              )}

              {/* TAB: AWaRe / Stewardship */}
              {activeTab === "stewardship" && (
                <div className="stat-card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4"><ShieldAlert className="w-4 h-4 text-primary" /> AWaRe Classification & Stewardship Score</h3>
                  <div className="space-y-3">
                    {results.filter(r => r.resistance < 50).map(r => {
                      const aware = AWARE_CLASSIFICATION[r.antibiotic] || "Watch";
                      const steward = getStewardshipScore(r.resistance, aware, r.resistance < 30);
                      return (
                        <div key={r.antibiotic} className="p-3 rounded-lg border border-border">
                          <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm">{r.antibiotic}</span>
                              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: getAWaReBadgeColor(aware) }}>
                                {aware}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-medium">Score:</span>
                              <span className={`text-sm font-bold ${steward.score >= 80 ? "text-[hsl(142,60%,40%)]" : steward.score >= 60 ? "text-[hsl(210,80%,55%)]" : steward.score >= 40 ? "text-[hsl(38,92%,50%)]" : "text-destructive"}`}>
                                {steward.score}/100
                              </span>
                              <span className="text-xs px-2 py-0.5 rounded bg-accent text-accent-foreground">{steward.label}</span>
                            </div>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden mb-2">
                            <div className="h-full rounded-full transition-all duration-500" style={{
                              width: `${steward.score}%`,
                              backgroundColor: steward.score >= 80 ? "hsl(142,60%,40%)" : steward.score >= 60 ? "hsl(210,80%,55%)" : steward.score >= 40 ? "hsl(38,92%,50%)" : "hsl(0,72%,51%)"
                            }} />
                          </div>
                          <p className="text-xs text-muted-foreground">{steward.explanation}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB: Drug Interactions */}
              {activeTab === "interactions" && (
                <div className="stat-card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4"><AlertTriangle className="w-4 h-4 text-primary" /> Drug Interaction & Safety Checker</h3>
                  {interactions.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-6">✅ No significant drug interactions detected for recommended antibiotics.</p>
                  ) : (
                    <div className="space-y-3">
                      {interactions.map((int, i) => (
                        <div key={i} className={`p-3 rounded-lg border ${
                          int.severity === "High" ? "border-destructive/40 bg-destructive/5" :
                          int.severity === "Medium" ? "border-[hsl(38,92%,50%)]/40 bg-[hsl(38,92%,50%)]/5" :
                          "border-border"
                        }`}>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs px-2 py-0.5 rounded-full font-bold text-white ${
                              int.severity === "High" ? "bg-destructive" : int.severity === "Medium" ? "bg-[hsl(38,92%,50%)]" : "bg-[hsl(210,80%,55%)]"
                            }`}>{int.severity}</span>
                            <span className="font-semibold text-sm">{int.drug}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mb-1">{int.description}</p>
                          <p className="text-xs font-medium text-primary">→ {int.action}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB: De-escalation */}
              {activeTab === "deescalation" && deescalation && (
                <div className="stat-card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4"><ArrowDownCircle className="w-4 h-4 text-primary" /> Treatment Duration & De-escalation Plan</h3>
                  <div className="grid sm:grid-cols-3 gap-3 mb-4">
                    <div className="p-3 rounded-lg bg-accent/50 border border-border text-center">
                      <Clock className="w-5 h-5 mx-auto text-primary mb-1" />
                      <p className="text-xs text-muted-foreground">Total Duration</p>
                      <p className="font-bold text-sm">{deescalation.totalDuration}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-accent/50 border border-border text-center">
                      <Pill className="w-5 h-5 mx-auto text-primary mb-1" />
                      <p className="text-xs text-muted-foreground">IV Duration</p>
                      <p className="font-bold text-sm">{deescalation.ivDuration}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-accent/50 border border-border text-center">
                      <ArrowDownCircle className="w-5 h-5 mx-auto text-primary mb-1" />
                      <p className="text-xs text-muted-foreground">Oral Switch</p>
                      <p className="font-bold text-sm">{deescalation.oralSwitch}</p>
                    </div>
                  </div>
                  <div className="mb-3">
                    <h4 className="text-xs font-semibold mb-2">IV → Oral Switch Criteria:</h4>
                    <ul className="space-y-1">
                      {deescalation.switchCriteria.map((c, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                          <Check className="w-3 h-3 text-[hsl(142,60%,40%)] mt-0.5 shrink-0" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-3 rounded-lg bg-accent/30 border border-border">
                    <p className="text-xs text-muted-foreground">💡 {deescalation.deEscalationNote}</p>
                  </div>
                </div>
              )}

              {/* TAB: MDRO Risk */}
              {activeTab === "mdro" && mdroRisk && (
                <div className="stat-card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4"><Bug className="w-4 h-4 text-primary" /> MDRO Risk Stratification</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-24 h-24">
                      <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                        <circle cx="18" cy="18" r="15.9" fill="none" stroke="hsl(var(--muted))" strokeWidth="3" />
                        <circle cx="18" cy="18" r="15.9" fill="none"
                          stroke={mdroRisk.riskPercent >= 75 ? "hsl(0,72%,51%)" : mdroRisk.riskPercent >= 50 ? "hsl(38,92%,50%)" : mdroRisk.riskPercent >= 30 ? "hsl(210,80%,55%)" : "hsl(142,60%,40%)"}
                          strokeWidth="3" strokeDasharray={`${mdroRisk.riskPercent} ${100 - mdroRisk.riskPercent}`} strokeLinecap="round" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold">{mdroRisk.riskPercent}%</span>
                      </div>
                    </div>
                    <div>
                      <p className={`text-lg font-bold ${
                        mdroRisk.riskLevel === "Very High" ? "text-destructive" :
                        mdroRisk.riskLevel === "High" ? "text-[hsl(38,92%,50%)]" :
                        "text-[hsl(210,80%,55%)]"
                      }`}>{mdroRisk.riskLevel} Risk</p>
                      <p className="text-xs text-muted-foreground">Suspected: {mdroRisk.organisms.join(", ")}</p>
                    </div>
                  </div>
                  <div className="mb-3">
                    <h4 className="text-xs font-semibold mb-2">Recommendations:</h4>
                    <ul className="space-y-1.5">
                      {mdroRisk.recommendations.map((r, i) => (
                        <li key={i} className="text-xs flex items-start gap-2 p-2 rounded bg-accent/30">
                          <AlertTriangle className="w-3 h-3 text-[hsl(38,92%,50%)] mt-0.5 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold mb-2">Suggested Testing:</h4>
                    <ul className="space-y-1">
                      {mdroRisk.testingSuggestions.map((t, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                          <FlaskConical className="w-3 h-3 text-primary mt-0.5 shrink-0" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* TAB: Diagnostics */}
              {activeTab === "diagnostics" && (
                <div className="stat-card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4"><Stethoscope className="w-4 h-4 text-primary" /> Diagnostic Stewardship Suggestions</h3>
                  <div className="space-y-3">
                    {diagnostics.map((d, i) => (
                      <div key={i} className={`p-3 rounded-lg border ${
                        d.recommendation === "Avoid" ? "border-destructive/30 bg-destructive/5" :
                        d.recommendation === "Recommended" ? "border-[hsl(142,60%,40%)]/30 bg-[hsl(142,60%,40%)]/5" :
                        "border-[hsl(38,92%,50%)]/30 bg-[hsl(38,92%,50%)]/5"
                      }`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-bold text-white ${
                            d.recommendation === "Avoid" ? "bg-destructive" :
                            d.recommendation === "Recommended" ? "bg-[hsl(142,60%,40%)]" :
                            "bg-[hsl(38,92%,50%)]"
                          }`}>{d.recommendation}</span>
                          <span className="font-semibold text-sm">{d.test}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mb-1">{d.rationale}</p>
                        <p className="text-xs font-medium text-primary">📊 Impact: {d.impact}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB: Explainability */}
              {activeTab === "factors" && factors && (
                <div className="stat-card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4"><Brain className="w-4 h-4 text-primary" /> Key Contributing Factors (Explainability)</h3>
                  <div className="space-y-3">
                    {factors.map(f => (
                      <div key={f.factor}>
                        <div className="flex justify-between text-sm mb-1">
                          <span>{f.factor}</span>
                          <span className={`text-xs font-medium ${f.direction === "increases" ? "text-destructive" : "text-muted-foreground"}`}>
                            {f.direction === "increases" ? "↑ Increases" : "— Neutral"} resistance
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full transition-all duration-700"
                            style={{ width: `${f.impact}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-4 p-2 bg-accent/50 rounded-lg">
                    💡 These factors are derived from ICMR AMR surveillance data, regional antibiograms, and patient history analysis. Higher impact scores indicate stronger influence on the prediction.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
