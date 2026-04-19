import { useState } from "react";
import { ALERTS } from "@/data/demoData";
import { useCases } from "@/context/CaseContext";
import { Bell, Download, FileText, Activity, ChevronRight, X } from "lucide-react";
import { toast } from "sonner";
import { jsPDF } from "jspdf";

export default function AlertsReports() {
  const { cases } = useCases();
  const [selectedAlert, setSelectedAlert] = useState<typeof ALERTS[0] | null>(null);

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("ResistAI - Resistance Summary Report", 14, 22);
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 30);
    doc.setFontSize(12);
    doc.text("Patient Cases Summary", 14, 44);
    doc.setFontSize(9);

    cases.slice(0, 10).forEach((c, i) => {
      const y = 54 + i * 14;
      if (y > 270) return;
      doc.text(`${c.patientName} | ${c.bacteria} | ${c.city}, ${c.state}`, 14, y);
      doc.text(`Resistance: ${c.resistanceLevel}% | Rec: ${c.recommendedAntibiotic} | ${c.date}`, 14, y + 5);
      doc.line(14, y + 8, 196, y + 8);
    });

    doc.save("ResistAI_Report.pdf");
    toast.success("PDF report downloaded!");
  };

  const generateCSV = () => {
    const header = "ID,Patient,Age,Gender,Infection,Bacteria,City,State,Date,Status,Resistance%,Recommended\n";
    const rows = cases.map(c =>
      `${c.id},${c.patientName},${c.age},${c.gender},${c.infection},${c.bacteria},${c.city},${c.state},${c.date},${c.status},${c.resistanceLevel},${c.recommendedAntibiotic}`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ResistAI_Cases.csv";
    a.click();
    toast.success("CSV report downloaded!");
  };

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Bell className="w-7 h-7 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Alerts & Reports</h1>
          <p className="text-sm text-muted-foreground">Real-time AMR alerts and downloadable clinical reports</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-semibold">Active Alerts</h2>
          <div className="space-y-3">
            {ALERTS.map(a => (
              <div key={a.id} onClick={() => setSelectedAlert(a)}
                className="stat-card cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all">
                <div className="flex items-start gap-3">
                  <Activity className={`w-5 h-5 mt-0.5 shrink-0 ${
                    a.type === "critical" ? "text-destructive" : a.type === "warning" ? "text-warning" : "text-info"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-sm">{a.title}</h3>
                      <span className={a.type === "critical" ? "badge-danger" : a.type === "warning" ? "badge-warning" : "badge-info"}>
                        {a.type}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{a.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{a.time} • {a.state}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-semibold">Generate Reports</h2>
          <div className="stat-card space-y-3">
            <button onClick={generatePDF} className="w-full flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-accent transition-colors text-left">
              <FileText className="w-8 h-8 text-destructive shrink-0" />
              <div>
                <p className="text-sm font-medium">Patient Summary Report</p>
                <p className="text-xs text-muted-foreground">Download PDF with all cases</p>
              </div>
              <Download className="w-4 h-4 text-muted-foreground ml-auto" />
            </button>
            <button onClick={generateCSV} className="w-full flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-accent transition-colors text-left">
              <FileText className="w-8 h-8 text-success shrink-0" />
              <div>
                <p className="text-sm font-medium">Cases Data Export</p>
                <p className="text-xs text-muted-foreground">Download CSV for analysis</p>
              </div>
              <Download className="w-4 h-4 text-muted-foreground ml-auto" />
            </button>
            <button onClick={() => { generatePDF(); generateCSV(); }} className="w-full flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-accent transition-colors text-left">
              <FileText className="w-8 h-8 text-info shrink-0" />
              <div>
                <p className="text-sm font-medium">Complete Hospital Report</p>
                <p className="text-xs text-muted-foreground">PDF + CSV bundle</p>
              </div>
              <Download className="w-4 h-4 text-muted-foreground ml-auto" />
            </button>
          </div>

          <div className="stat-card">
            <h3 className="font-semibold text-sm mb-3">Report Statistics</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Total Cases</span><span className="font-medium">{cases.length}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Critical</span><span className="font-medium text-destructive">{cases.filter(c => c.status === "critical").length}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Pending</span><span className="font-medium text-warning">{cases.filter(c => c.status === "pending").length}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Completed</span><span className="font-medium text-success">{cases.filter(c => c.status === "completed").length}</span></div>
            </div>
          </div>
        </div>
      </div>

      {selectedAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm p-4" onClick={() => setSelectedAlert(null)}>
          <div className="bg-card rounded-xl shadow-xl max-w-md w-full p-6 animate-fade-in" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <Activity className={`w-5 h-5 ${selectedAlert.type === "critical" ? "text-destructive" : selectedAlert.type === "warning" ? "text-warning" : "text-info"}`} />
                <span className={selectedAlert.type === "critical" ? "badge-danger" : selectedAlert.type === "warning" ? "badge-warning" : "badge-info"}>
                  {selectedAlert.type}
                </span>
              </div>
              <button onClick={() => setSelectedAlert(null)}><X className="w-5 h-5" /></button>
            </div>
            <h2 className="text-lg font-bold mb-2">{selectedAlert.title}</h2>
            <p className="text-sm text-muted-foreground mb-3">{selectedAlert.message}</p>
            <div className="text-xs text-muted-foreground">
              <p>Region: {selectedAlert.state}</p>
              <p>Reported: {selectedAlert.time}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
