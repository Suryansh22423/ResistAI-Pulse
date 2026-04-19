import { useState } from "react";
import { ANTIBIOTIC_LIBRARY } from "@/data/demoData";
import { BookOpen, Search, X } from "lucide-react";

export default function AntibioticLibrary() {
  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState("All");
  const [selected, setSelected] = useState<typeof ANTIBIOTIC_LIBRARY[0] | null>(null);

  const classes = ["All", ...Array.from(new Set(ANTIBIOTIC_LIBRARY.map(a => a.class)))];
  const filtered = ANTIBIOTIC_LIBRARY.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.class.toLowerCase().includes(search.toLowerCase());
    const matchClass = selectedClass === "All" || a.class === selectedClass;
    return matchSearch && matchClass;
  });

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <BookOpen className="w-7 h-7 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Antibiotic Library</h1>
          <p className="text-sm text-muted-foreground">Comprehensive reference with India-specific resistance data</p>
        </div>
      </div>

      <div className="stat-card mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-input rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="Search antibiotics..." />
          </div>
          <div className="flex flex-wrap gap-2">
            {classes.map(c => (
              <button key={c} onClick={() => setSelectedClass(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${selectedClass === c ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-accent"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(ab => (
          <div key={ab.name} onClick={() => setSelected(ab)} className="stat-card cursor-pointer hover:ring-2 hover:ring-primary/30 transition-all">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold">{ab.name}</h3>
                <p className="text-xs text-muted-foreground">{ab.class} • {ab.spectrum} spectrum</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold" style={{ color: ab.efficacy > 70 ? "hsl(142,60%,40%)" : ab.efficacy > 40 ? "hsl(38,92%,50%)" : "hsl(0,72%,51%)" }}>
                  {ab.efficacy}%
                </p>
                <p className="text-xs text-muted-foreground">Efficacy</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mb-2">{ab.commonUse}</p>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2 py-0.5 rounded bg-accent text-accent-foreground">{ab.route}</span>
              <span className="text-xs text-muted-foreground">{ab.dosage.split(" ").slice(0, 3).join(" ")}...</span>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm p-4" onClick={() => setSelected(null)}>
          <div className="bg-card rounded-xl shadow-xl max-w-lg w-full max-h-[85vh] overflow-auto p-6 animate-fade-in" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold">{selected.name}</h2>
                <p className="text-sm text-muted-foreground">{selected.class} • {selected.spectrum} spectrum</p>
              </div>
              <button onClick={() => setSelected(null)} className="p-1 hover:bg-accent rounded"><X className="w-5 h-5" /></button>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold mb-1">Common Uses</h4>
                <p className="text-sm text-muted-foreground">{selected.commonUse}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-1">Dosage</h4>
                <p className="text-sm text-muted-foreground">{selected.dosage}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-1">Route</h4>
                <p className="text-sm text-muted-foreground">{selected.route}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-1">Side Effects</h4>
                <p className="text-sm text-muted-foreground">{selected.sideEffects}</p>
              </div>
              <div className="p-3 rounded-lg bg-accent/50 border border-border">
                <h4 className="text-sm font-semibold mb-1">🇮🇳 India-Specific Resistance Notes</h4>
                <p className="text-sm text-muted-foreground">{selected.resistanceNote}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-1">Current Efficacy Score</h4>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{
                      width: `${selected.efficacy}%`,
                      backgroundColor: selected.efficacy > 70 ? "hsl(142,60%,40%)" : selected.efficacy > 40 ? "hsl(38,92%,50%)" : "hsl(0,72%,51%)"
                    }} />
                  </div>
                  <span className="font-bold">{selected.efficacy}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
