import { useState, useMemo } from "react";
import { getHospitalBenchmarks } from "@/data/demoData";
import { Building2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";

export default function BenchmarkingWidget() {
  const [bacteria, setBacteria] = useState("Escherichia coli");
  const benchmarks = useMemo(() => getHospitalBenchmarks(bacteria), [bacteria]);
  const radarData = benchmarks.map(b => ({
    metric: b.metric.replace(" Resistance", ""),
    "SMS Hospital": b.hospital, "Rajasthan Avg": b.stateAvg,
    "ICMR National": b.nationalICMR, "WHO GLASS": b.whoGLASS,
  }));

  return (
    <div className="stat-card lg:col-span-2">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm flex items-center gap-2">
          <Building2 className="w-4 h-4 text-primary" /> Hospital Benchmarking – SMS Hospital, Jaipur
        </h3>
        <select value={bacteria} onChange={e => setBacteria(e.target.value)}
          className="border border-input rounded-lg px-2 py-1 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring">
          <option value="Escherichia coli">E. coli</option>
          <option value="Klebsiella pneumoniae">K. pneumoniae</option>
        </select>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <p className="text-[10px] text-muted-foreground mb-2">Comparative Bar Chart</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={benchmarks} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" domain={[0, 100]} fontSize={9} tickFormatter={(v: number) => `${v}%`} />
              <YAxis type="category" dataKey="metric" fontSize={8} width={80} />
              <Tooltip formatter={(v: number) => `${v}%`} />
              <Legend wrapperStyle={{ fontSize: 9 }} />
              <Bar dataKey="hospital" name="SMS" fill="hsl(var(--primary))" radius={[0, 2, 2, 0]} />
              <Bar dataKey="stateAvg" name="Rajasthan" fill="hsl(38,92%,50%)" radius={[0, 2, 2, 0]} />
              <Bar dataKey="nationalICMR" name="ICMR" fill="hsl(210,80%,55%)" radius={[0, 2, 2, 0]} />
              <Bar dataKey="whoGLASS" name="WHO" fill="hsl(142,60%,40%)" radius={[0, 2, 2, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div>
          <p className="text-[10px] text-muted-foreground mb-2">Radar Scorecard</p>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis dataKey="metric" fontSize={8} />
              <PolarRadiusAxis domain={[0, 100]} fontSize={8} />
              <Radar name="SMS Hospital" dataKey="SMS Hospital" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.2} />
              <Radar name="WHO GLASS" dataKey="WHO GLASS" stroke="hsl(142,60%,40%)" fill="hsl(142,60%,40%)" fillOpacity={0.1} />
              <Legend wrapperStyle={{ fontSize: 9 }} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
