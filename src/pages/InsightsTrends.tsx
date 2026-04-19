import { useState, useMemo } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { RESISTANCE_DB, BACTERIA } from "@/data/demoData";
import { TrendingUp, Filter } from "lucide-react";

const COLORS = ["#0d9488", "#3b82f6", "#ef4444", "#f59e0b", "#8b5cf6", "#ec4899"];
const ANTIBIOTICS_LIST = ["Ciprofloxacin", "Amoxicillin", "Ceftriaxone", "Meropenem", "Colistin", "Azithromycin"];

export default function InsightsTrends() {
  const [state, setState] = useState("Rajasthan");
  const [bacteria, setBacteria] = useState("Escherichia coli");

  const trendData = useMemo(() => {
    const years = [2022, 2023, 2024, 2025, 2026];
    return years.map(y => {
      const row: Record<string, any> = { year: y };
      ANTIBIOTICS_LIST.forEach(ab => {
        const matches = RESISTANCE_DB.filter(d => d.state === state && d.bacteria === bacteria && d.antibiotic === ab && d.year === y);
        row[ab] = matches.length ? Math.round(matches.reduce((a, b) => a + b.resistance, 0) / matches.length) : 0;
      });
      return row;
    });
  }, [state, bacteria]);

  const barData = useMemo(() => {
    return ANTIBIOTICS_LIST.map(ab => {
      const matches = RESISTANCE_DB.filter(d => d.state === state && d.bacteria === bacteria && d.antibiotic === ab && d.year === 2026);
      const val = matches.length ? Math.round(matches.reduce((a, b) => a + b.resistance, 0) / matches.length) : 0;
      return { antibiotic: ab, resistance: val };
    });
  }, [state, bacteria]);

  const pieData = useMemo(() => {
    const categories = [
      { name: "High (≥70%)", value: 0 },
      { name: "Moderate (50-69%)", value: 0 },
      { name: "Low-Mod (30-49%)", value: 0 },
      { name: "Low (<30%)", value: 0 },
    ];
    barData.forEach(d => {
      if (d.resistance >= 70) categories[0].value++;
      else if (d.resistance >= 50) categories[1].value++;
      else if (d.resistance >= 30) categories[2].value++;
      else categories[3].value++;
    });
    return categories.filter(c => c.value > 0);
  }, [barData]);

  const states = ["Rajasthan", "Delhi", "Uttar Pradesh", "Maharashtra", "Tamil Nadu", "Karnataka", "Kerala", "Punjab", "Gujarat", "Bihar"];

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="w-7 h-7 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Insights & Trends</h1>
          <p className="text-sm text-muted-foreground">Interactive resistance trend analysis across regions and time periods</p>
        </div>
      </div>

      <div className="stat-card mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <select value={state} onChange={e => setState(e.target.value)}
            className="border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
            {states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={bacteria} onChange={e => setBacteria(e.target.value)}
            className="border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
            {BACTERIA.slice(0, 5).map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="stat-card">
          <h3 className="font-semibold text-sm mb-4">Resistance Trends Over Time (2022–2026)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="year" fontSize={12} />
              <YAxis fontSize={12} domain={[0, 100]} tickFormatter={v => `${v}%`} />
              <Tooltip formatter={(v: number) => `${v}%`} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              {ANTIBIOTICS_LIST.map((ab, i) => (
                <Line key={ab} type="monotone" dataKey={ab} stroke={COLORS[i]} strokeWidth={2} dot={{ r: 3 }} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="stat-card">
          <h3 className="font-semibold text-sm mb-4">Current Resistance by Antibiotic (2026)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" domain={[0, 100]} fontSize={12} tickFormatter={v => `${v}%`} />
              <YAxis type="category" dataKey="antibiotic" fontSize={11} width={120} />
              <Tooltip formatter={(v: number) => `${v}%`} />
              <Bar dataKey="resistance" radius={[0, 4, 4, 0]}>
                {barData.map((d, i) => (
                  <Cell key={i} fill={d.resistance >= 70 ? "#ef4444" : d.resistance >= 50 ? "#f59e0b" : d.resistance >= 30 ? "#3b82f6" : "#22c55e"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="stat-card">
          <h3 className="font-semibold text-sm mb-4">Resistance Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name, value }) => `${name}: ${value}`}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={["#ef4444", "#f59e0b", "#3b82f6", "#22c55e"][i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="stat-card">
          <h3 className="font-semibold text-sm mb-4">State Comparison – {bacteria}</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={states.slice(0, 7).map(s => {
              const matches = RESISTANCE_DB.filter(d => d.state === s && d.bacteria === bacteria && d.antibiotic === "Ciprofloxacin" && d.year === 2026);
              return { state: s.length > 10 ? s.slice(0, 8) + "..." : s, resistance: matches.length ? Math.round(matches.reduce((a, b) => a + b.resistance, 0) / matches.length) : 0 };
            })}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="state" fontSize={10} />
              <YAxis fontSize={12} domain={[0, 100]} tickFormatter={v => `${v}%`} />
              <Tooltip formatter={(v: number) => `${v}%`} />
              <Bar dataKey="resistance" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
