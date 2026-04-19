export const ANTIBIOTICS = [
  "Ciprofloxacin", "Meropenem", "Amoxicillin", "Azithromycin", "Ceftriaxone",
  "Levofloxacin", "Piperacillin-Tazobactam", "Colistin", "Gentamicin",
  "Trimethoprim-Sulfamethoxazole", "Nitrofurantoin", "Doxycycline",
  "Imipenem", "Vancomycin", "Linezolid"
];

export const BACTERIA = [
  "Escherichia coli", "Klebsiella pneumoniae", "Staphylococcus aureus",
  "Pseudomonas aeruginosa", "Acinetobacter baumannii", "Enterococcus faecalis",
  "Streptococcus pneumoniae", "Proteus mirabilis", "Salmonella typhi",
  "Mycobacterium tuberculosis", "Enterobacter cloacae", "Serratia marcescens", 
  "Proteus vulgaris", "Salmonella enterica", "Shigella flexneri", 
  "Neisseria gonorrhoeae", "Neisseria meningitidis", "Haemophilus influenzae", 
  "Helicobacter pylori", "Campylobacter jejuni", "Morganella morganii", 
  "Citrobacter freundii", "Burkholderia cepacia", "Stenotrophomonas maltophilia", 
  "Streptococcus pyogenes", "Streptococcus agalactiae", "Enterococcus faecium", 
  "Staphylococcus epidermidis", "Clostridioides difficile", "Listeria monocytogenes", 
  "Corynebacterium diphtheriae", "Cutibacterium acnes", "Mycoplasma pneumoniae", 
  "Chlamydia trachomatis", "Legionella pneumophila"
];

export const INFECTIONS = [
  "Urinary Tract Infection (UTI)", "Pneumonia", "Sepsis", "Wound Infection",
  "Bloodstream Infection", "Skin & Soft Tissue Infection", "Meningitis",
  "Intra-abdominal Infection", "Bone & Joint Infection", "Endocarditis"
];

export const INDIAN_STATES = [
  { name: "Rajasthan", lat: 27.02, lng: 74.22, resistanceLevel: "high" },
  { name: "Delhi", lat: 28.70, lng: 77.10, resistanceLevel: "high" },
  { name: "Uttar Pradesh", lat: 26.85, lng: 80.91, resistanceLevel: "high" },
  { name: "Maharashtra", lat: 19.76, lng: 75.33, resistanceLevel: "medium" },
  { name: "Tamil Nadu", lat: 11.13, lng: 78.66, resistanceLevel: "medium" },
  { name: "Karnataka", lat: 15.32, lng: 75.71, resistanceLevel: "medium" },
  { name: "West Bengal", lat: 22.99, lng: 87.85, resistanceLevel: "medium" },
  { name: "Gujarat", lat: 22.26, lng: 71.19, resistanceLevel: "medium" },
  { name: "Punjab", lat: 31.15, lng: 75.34, resistanceLevel: "high" },
  { name: "Haryana", lat: 29.06, lng: 76.09, resistanceLevel: "high" },
  { name: "Bihar", lat: 25.10, lng: 85.31, resistanceLevel: "high" },
  { name: "Madhya Pradesh", lat: 22.97, lng: 78.66, resistanceLevel: "medium" },
  { name: "Kerala", lat: 10.85, lng: 76.27, resistanceLevel: "low" },
  { name: "Odisha", lat: 20.94, lng: 84.80, resistanceLevel: "medium" },
  { name: "Andhra Pradesh", lat: 15.91, lng: 79.74, resistanceLevel: "medium" },
  { name: "Telangana", lat: 18.11, lng: 79.02, resistanceLevel: "medium" },
  { name: "Assam", lat: 26.20, lng: 92.94, resistanceLevel: "low" },
  { name: "Jharkhand", lat: 23.61, lng: 85.28, resistanceLevel: "medium" },
  { name: "Chhattisgarh", lat: 21.28, lng: 81.87, resistanceLevel: "low" },
  { name: "Uttarakhand", lat: 30.07, lng: 79.49, resistanceLevel: "medium" },
  { name: "Himachal Pradesh", lat: 31.10, lng: 77.17, resistanceLevel: "low" },
  { name: "Goa", lat: 15.30, lng: 74.12, resistanceLevel: "low" },
  { name: "Jammu & Kashmir", lat: 33.78, lng: 76.58, resistanceLevel: "low" },
];

export const CITIES: Record<string, string[]> = {
  "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer"],
  "Delhi": ["New Delhi", "North Delhi", "South Delhi", "East Delhi"],
  "Uttar Pradesh": ["Lucknow", "Varanasi", "Kanpur", "Agra", "Noida"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem"],
  "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubli"],
  "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Siliguri"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
  "Punjab": ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur"],
};

// ========== AWaRe Classification ==========
export type AWaReCategory = "Access" | "Watch" | "Reserve";

export const AWARE_CLASSIFICATION: Record<string, AWaReCategory> = {
  "Amoxicillin": "Access",
  "Doxycycline": "Access",
  "Gentamicin": "Access",
  "Trimethoprim-Sulfamethoxazole": "Access",
  "Nitrofurantoin": "Access",
  "Ciprofloxacin": "Watch",
  "Levofloxacin": "Watch",
  "Ceftriaxone": "Watch",
  "Azithromycin": "Watch",
  "Piperacillin-Tazobactam": "Watch",
  "Vancomycin": "Watch",
  "Meropenem": "Watch",
  "Imipenem": "Watch",
  "Colistin": "Reserve",
  "Linezolid": "Reserve",
};

export function getAWaReBadgeColor(cat: AWaReCategory): string {
  if (cat === "Access") return "hsl(142,60%,40%)";
  if (cat === "Watch") return "hsl(38,92%,50%)";
  return "hsl(0,72%,51%)";
}

export function getStewardshipScore(resistance: number, aware: AWaReCategory, isEffective: boolean): { score: number; label: string; explanation: string } {
  let score = 50;
  if (isEffective) score += 30;
  if (aware === "Access") score += 20;
  else if (aware === "Watch") score += 5;
  else score -= 15;
  if (resistance < 20) score += 10;
  else if (resistance > 60) score -= 20;
  score = Math.min(100, Math.max(0, score));
  const label = score >= 80 ? "Excellent" : score >= 60 ? "Good" : score >= 40 ? "Acceptable" : "Poor";
  const explanation = score >= 80
    ? "Excellent choice – low resistance selection pressure, appropriate spectrum"
    : score >= 60
    ? "Good choice – reasonable spectrum, monitor for resistance development"
    : score >= 40
    ? "Acceptable but consider narrower-spectrum alternatives if possible"
    : "Poor stewardship – high resistance risk, consider de-escalation";
  return { score, label, explanation };
}

// ========== Drug Interactions ==========
export interface DrugInteraction {
  drug: string;
  severity: "High" | "Medium" | "Low";
  description: string;
  action: string;
}

export function checkDrugInteractions(antibiotic: string, age: number, comorbidities?: string[]): DrugInteraction[] {
  const interactions: DrugInteraction[] = [];
  const combs = comorbidities || [];

  if (antibiotic === "Ciprofloxacin") {
    interactions.push({ drug: "Metformin", severity: "Medium", description: "Ciprofloxacin may increase metformin levels, increasing risk of hypoglycemia and lactic acidosis.", action: "Monitor blood glucose closely; consider dose adjustment in diabetic patients." });
    if (age > 60) interactions.push({ drug: "NSAIDs", severity: "High", description: "Increased seizure risk with concurrent NSAID use in elderly patients.", action: "Avoid concurrent NSAIDs; consider alternative antibiotic." });
    interactions.push({ drug: "Theophylline", severity: "High", description: "Ciprofloxacin significantly increases theophylline levels.", action: "Reduce theophylline dose by 30-50% or use alternative antibiotic." });
  }
  if (antibiotic === "Meropenem") {
    interactions.push({ drug: "Valproic acid", severity: "High", description: "Carbapenems dramatically reduce valproic acid levels, increasing seizure risk.", action: "AVOID combination. Use alternative antibiotic or alternative antiepileptic." });
  }
  if (antibiotic === "Gentamicin" || antibiotic === "Colistin") {
    if (age > 60 || combs.includes("renal")) {
      interactions.push({ drug: "Renal function", severity: "High", description: `${antibiotic} is nephrotoxic. Elderly patients (age ${age}) have higher risk of acute kidney injury.`, action: "Monitor serum creatinine and drug levels daily. Adjust dose for renal function." });
    }
    interactions.push({ drug: "Loop diuretics", severity: "Medium", description: `Concurrent use with ${antibiotic} increases ototoxicity and nephrotoxicity risk.`, action: "Monitor auditory function and renal parameters." });
  }
  if (antibiotic === "Linezolid") {
    interactions.push({ drug: "SSRIs/SNRIs", severity: "High", description: "Risk of serotonin syndrome with concurrent serotonergic agents.", action: "Avoid combination. If essential, monitor for serotonin syndrome symptoms." });
  }
  if (antibiotic === "Azithromycin") {
    interactions.push({ drug: "QT-prolonging drugs", severity: "Medium", description: "Additive QT prolongation risk with other QT-prolonging medications.", action: "ECG monitoring recommended. Avoid in patients on Class IA/III antiarrhythmics." });
  }
  if (antibiotic === "Vancomycin" && age > 60) {
    interactions.push({ drug: "Renal function", severity: "Medium", description: "Vancomycin requires careful dosing in elderly patients with declining renal function.", action: "Target trough 15-20 mcg/mL. Monitor renal function q48h." });
  }

  return interactions;
}

// ========== Treatment Duration & De-escalation ==========
export interface DeEscalationPlan {
  totalDuration: string;
  ivDuration: string;
  oralSwitch: string;
  switchCriteria: string[];
  deEscalationNote: string;
}

export function getDeEscalationPlan(antibiotic: string, infection: string): DeEscalationPlan {
  const plans: Record<string, DeEscalationPlan> = {
    "UTI": { totalDuration: "5-7 days", ivDuration: "Not required for uncomplicated", oralSwitch: "Oral therapy preferred from start", switchCriteria: ["Uncomplicated lower UTI: oral therapy only", "Complicated UTI: IV 48-72h then oral switch"], deEscalationNote: "For uncomplicated UTI, 5 days of Nitrofurantoin is equivalent to 7 days of other agents." },
    "Pneumonia": { totalDuration: "5-7 days", ivDuration: "48-72 hours IV", oralSwitch: "Switch to oral on day 3-4 if improving", switchCriteria: ["Temperature <38°C for 24h", "Improving WBC count", "Tolerating oral intake", "No complications"], deEscalationNote: "Community-acquired pneumonia: 5 days is usually sufficient if clinically stable by day 3." },
    "Sepsis": { totalDuration: "7-14 days", ivDuration: "Minimum 5-7 days IV", oralSwitch: "IV to oral switch when hemodynamically stable", switchCriteria: ["Hemodynamically stable off vasopressors", "Functioning GI tract", "Improving inflammatory markers", "Source controlled"], deEscalationNote: "De-escalate based on culture results within 48-72h. Procalcitonin-guided therapy may reduce duration." },
    "Wound Infection": { totalDuration: "7-10 days", ivDuration: "3-5 days IV", oralSwitch: "Switch to oral on day 4-5 if wound improving", switchCriteria: ["No spreading cellulitis", "Reducing wound discharge", "Afebrile for 24h"], deEscalationNote: "Adequate surgical debridement reduces antibiotic duration. Consider wound cultures for targeted therapy." },
  };
  const key = Object.keys(plans).find(k => infection.includes(k)) || "Sepsis";
  return plans[key];
}

// ========== MDRO Risk ==========
export interface MDROAssessment {
  riskPercent: number;
  riskLevel: "Low" | "Moderate" | "High" | "Very High";
  organisms: string[];
  recommendations: string[];
  testingSuggestions: string[];
}

export function assessMDRORisk(input: { bacteria: string; state: string; previousAntibiotics: string[]; age: number; infection: string }): MDROAssessment {
  let risk = 20;
  const highRiskStates = ["Rajasthan", "Delhi", "Uttar Pradesh", "Punjab", "Haryana", "Bihar"];
  if (highRiskStates.includes(input.state)) risk += 20;
  if (input.previousAntibiotics.length > 0) risk += input.previousAntibiotics.length * 10;
  if (input.age > 60) risk += 10;
  if (input.infection.includes("Sepsis") || input.infection.includes("Bloodstream")) risk += 15;
  if (["Klebsiella pneumoniae", "Acinetobacter baumannii", "Pseudomonas aeruginosa"].includes(input.bacteria)) risk += 15;
  if (input.bacteria === "Escherichia coli") risk += 8;
  risk = Math.min(95, Math.max(10, risk));

  const organisms: string[] = [];
  if (["Escherichia coli", "Klebsiella pneumoniae"].includes(input.bacteria)) organisms.push("ESBL-producing organism");
  if (input.bacteria === "Klebsiella pneumoniae" && risk > 60) organisms.push("Carbapenem-resistant Enterobacteriaceae (CRE)");
  if (input.bacteria === "Staphylococcus aureus") organisms.push("MRSA");
  if (input.bacteria === "Acinetobacter baumannii") organisms.push("XDR Acinetobacter");
  if (input.bacteria === "Pseudomonas aeruginosa") organisms.push("MDR Pseudomonas");
  if (organisms.length === 0) organisms.push("MDR organism");

  const riskLevel: MDROAssessment["riskLevel"] = risk >= 75 ? "Very High" : risk >= 50 ? "High" : risk >= 30 ? "Moderate" : "Low";

  const recommendations: string[] = [];
  if (risk >= 50) {
    recommendations.push("Contact precautions recommended");
    recommendations.push("Consider patient isolation");
  }
  if (risk >= 60) {
    recommendations.push("Send for carbapenemase testing (CRE screen)");
    recommendations.push("Notify infection control team");
  }
  if (risk >= 30) {
    recommendations.push("Obtain cultures before starting empirical therapy");
    recommendations.push("Consider combination antibiotic therapy");
  }

  const testingSuggestions: string[] = [];
  if (["Escherichia coli", "Klebsiella pneumoniae"].includes(input.bacteria)) testingSuggestions.push("ESBL detection (double-disc synergy test)");
  if (risk >= 50) testingSuggestions.push("Rapid PCR for carbapenemase genes (blaKPC, blaNDM, blaOXA-48)");
  if (input.bacteria === "Staphylococcus aureus") testingSuggestions.push("Cefoxitin disc test or PBP2a latex agglutination for MRSA");
  testingSuggestions.push("Automated MIC determination (Vitek 2 / BD Phoenix)");

  return { riskPercent: Math.round(risk), riskLevel, organisms, recommendations, testingSuggestions };
}

// ========== Diagnostic Stewardship ==========
export interface DiagnosticSuggestion {
  test: string;
  recommendation: "Recommended" | "Avoid" | "Consider";
  rationale: string;
  impact: string;
}

export function getDiagnosticSuggestions(infection: string, bacteria: string): DiagnosticSuggestion[] {
  const suggestions: DiagnosticSuggestion[] = [];
  if (infection.includes("UTI")) {
    suggestions.push({ test: "Urine culture in asymptomatic patients", recommendation: "Avoid", rationale: "Asymptomatic bacteriuria does not require treatment in most non-pregnant adults.", impact: "Reduces unnecessary antibiotic use by 30-40%." });
    suggestions.push({ test: "Urine dipstick before culture", recommendation: "Recommended", rationale: "Negative dipstick (nitrite + leukocyte esterase) has >95% negative predictive value.", impact: "Can avoid 40-50% of unnecessary urine cultures." });
  }
  if (infection.includes("Pneumonia")) {
    suggestions.push({ test: "Procalcitonin-guided therapy", recommendation: "Recommended", rationale: "Procalcitonin <0.25 ng/mL suggests viral etiology; can safely withhold antibiotics.", impact: "Reduces antibiotic duration by 2-3 days on average." });
    suggestions.push({ test: "Sputum culture without Gram stain", recommendation: "Avoid", rationale: "Sputum culture without quality assessment leads to misleading results.", impact: "Reduces inappropriate therapy changes based on contaminants." });
  }
  if (infection.includes("Sepsis") || infection.includes("Bloodstream")) {
    suggestions.push({ test: "Blood cultures (2 sets before antibiotics)", recommendation: "Recommended", rationale: "Essential for pathogen identification and targeted therapy.", impact: "Enables de-escalation in 40-60% of cases." });
    suggestions.push({ test: "Rapid PCR for carbapenemase genes", recommendation: "Consider", rationale: "Turnaround time of 1-2 hours vs 48-72 hours for conventional culture.", impact: "Faster targeted therapy; reduces empirical broad-spectrum use." });
  }
  if (["Klebsiella pneumoniae", "Acinetobacter baumannii"].includes(bacteria)) {
    suggestions.push({ test: "Carbapenemase detection (CIM/mCIM test)", recommendation: "Recommended", rationale: "High prevalence of carbapenem resistance in Indian hospitals for this organism.", impact: "Guides colistin/tigecycline use; infection control measures." });
  }
  suggestions.push({ test: "Antimicrobial susceptibility testing (AST)", recommendation: "Recommended", rationale: "Culture-directed therapy is the gold standard.", impact: "Targeted therapy reduces broad-spectrum antibiotic use." });
  return suggestions;
}

// ========== Antibiogram Generator ==========
export interface AntibiogramEntry {
  antibiotic: string;
  susceptibility: number;
  micInterpretation: "S" | "I" | "R";
  confidence: number;
  aware: AWaReCategory;
}

export function generateAntibiogram(input: { bacteria: string; state: string; previousAntibiotics: string[]; age: number }): AntibiogramEntry[] {
  const predResults = predictResistance({ ...input, infectionType: "General" });
  return predResults.map(r => ({
    antibiotic: r.antibiotic,
    susceptibility: Math.max(5, 100 - r.resistance),
    micInterpretation: r.resistance >= 60 ? "R" as const : r.resistance >= 30 ? "I" as const : "S" as const,
    confidence: r.confidence,
    aware: AWARE_CLASSIFICATION[r.antibiotic] || "Watch" as AWaReCategory,
  }));
}

// ========== Hospital Benchmarking ==========
export interface BenchmarkData {
  metric: string;
  hospital: number;
  stateAvg: number;
  nationalICMR: number;
  whoGLASS: number;
}

export function getHospitalBenchmarks(bacteria: string): BenchmarkData[] {
  const benchmarks: Record<string, BenchmarkData[]> = {
    "Escherichia coli": [
      { metric: "Cipro Resistance", hospital: 72, stateAvg: 68, nationalICMR: 65, whoGLASS: 45 },
      { metric: "Ceftriaxone Resistance", hospital: 58, stateAvg: 55, nationalICMR: 52, whoGLASS: 35 },
      { metric: "Meropenem Resistance", hospital: 22, stateAvg: 20, nationalICMR: 18, whoGLASS: 8 },
      { metric: "Nitrofurantoin Resistance", hospital: 12, stateAvg: 15, nationalICMR: 14, whoGLASS: 5 },
      { metric: "Pip-Taz Resistance", hospital: 28, stateAvg: 30, nationalICMR: 28, whoGLASS: 18 },
    ],
    "Klebsiella pneumoniae": [
      { metric: "Cipro Resistance", hospital: 78, stateAvg: 72, nationalICMR: 70, whoGLASS: 50 },
      { metric: "Ceftriaxone Resistance", hospital: 68, stateAvg: 62, nationalICMR: 60, whoGLASS: 40 },
      { metric: "Meropenem Resistance", hospital: 38, stateAvg: 35, nationalICMR: 32, whoGLASS: 12 },
      { metric: "Colistin Resistance", hospital: 8, stateAvg: 6, nationalICMR: 5, whoGLASS: 2 },
      { metric: "Pip-Taz Resistance", hospital: 42, stateAvg: 38, nationalICMR: 35, whoGLASS: 22 },
    ],
  };
  return benchmarks[bacteria] || benchmarks["Escherichia coli"];
}

// ========== Outbreak Alerts ==========
export const OUTBREAK_ALERTS = [
  { id: "OB1", title: "Ciprofloxacin Resistance Spike – E. coli in Rajasthan", message: "Ciprofloxacin resistance in E. coli jumped 18% in Rajasthan this month (68% → 86%). Possible outbreak cluster at SMS Hospital, Jaipur. 12 new resistant isolates in 7 days.", severity: "critical" as const, region: "Rajasthan", change: "+18%", bacteria: "E. coli", antibiotic: "Ciprofloxacin", time: "2 hours ago" },
  { id: "OB2", title: "Carbapenem-Resistant Klebsiella Cluster – Delhi AIIMS", message: "5 new CRE Klebsiella pneumoniae isolates detected in AIIMS Delhi ICU over 72 hours. NDM-1 gene confirmed. Infection control alert issued.", severity: "critical" as const, region: "Delhi", change: "+15%", bacteria: "K. pneumoniae", antibiotic: "Meropenem", time: "5 hours ago" },
  { id: "OB3", title: "MRSA Outbreak – PGIMER Chandigarh ICU", message: "8 MRSA cases in PGIMER ICU in 72 hours. Contact tracing initiated. Environmental sampling underway.", severity: "warning" as const, region: "Punjab", change: "+22%", bacteria: "S. aureus", antibiotic: "Methicillin", time: "1 day ago" },
  { id: "OB4", title: "Rising Colistin Resistance – Lucknow", message: "First confirmed MCR-1 positive Acinetobacter baumannii at KGMU, Lucknow. Pan-drug resistance concern.", severity: "critical" as const, region: "Uttar Pradesh", change: "+8%", bacteria: "A. baumannii", antibiotic: "Colistin", time: "1 day ago" },
  { id: "OB5", title: "ESBL E. coli Surge – Jodhpur District Hospital", message: "ESBL-producing E. coli isolates increased from 55% to 72% in the last 2 weeks. Outpatient UTI treatment failures reported.", severity: "warning" as const, region: "Rajasthan", change: "+17%", bacteria: "E. coli", antibiotic: "Ceftriaxone", time: "3 days ago" },
];

// ========== Patient Case ==========
export interface PatientCase {
  id: string;
  patientName: string;
  age: number;
  gender: string;
  infection: string;
  bacteria: string;
  city: string;
  state: string;
  date: string;
  status: "completed" | "pending" | "critical";
  topResistant: string;
  resistanceLevel: number;
  recommendedAntibiotic: string;
}

export const DEMO_CASES: PatientCase[] = [
  { id: "C001", patientName: "Rajesh Kumar", age: 45, gender: "Male", infection: "Urinary Tract Infection (UTI)", bacteria: "Escherichia coli", city: "Jaipur", state: "Rajasthan", date: "2026-03-26", status: "completed", topResistant: "Ciprofloxacin", resistanceLevel: 78, recommendedAntibiotic: "Meropenem" },
  { id: "C002", patientName: "Priya Sharma", age: 32, gender: "Female", infection: "Pneumonia", bacteria: "Klebsiella pneumoniae", city: "New Delhi", state: "Delhi", date: "2026-03-25", status: "critical", topResistant: "Amoxicillin", resistanceLevel: 85, recommendedAntibiotic: "Piperacillin-Tazobactam" },
  { id: "C003", patientName: "Amit Patel", age: 58, gender: "Male", infection: "Sepsis", bacteria: "Staphylococcus aureus", city: "Mumbai", state: "Maharashtra", date: "2026-03-25", status: "completed", topResistant: "Azithromycin", resistanceLevel: 62, recommendedAntibiotic: "Vancomycin" },
  { id: "C004", patientName: "Sunita Devi", age: 67, gender: "Female", infection: "Wound Infection", bacteria: "Pseudomonas aeruginosa", city: "Lucknow", state: "Uttar Pradesh", date: "2026-03-24", status: "pending", topResistant: "Ceftriaxone", resistanceLevel: 71, recommendedAntibiotic: "Meropenem" },
  { id: "C005", patientName: "Vikram Singh", age: 41, gender: "Male", infection: "Bloodstream Infection", bacteria: "Acinetobacter baumannii", city: "Jodhpur", state: "Rajasthan", date: "2026-03-24", status: "critical", topResistant: "Ciprofloxacin", resistanceLevel: 91, recommendedAntibiotic: "Colistin" },
  { id: "C006", patientName: "Meera Nair", age: 29, gender: "Female", infection: "Urinary Tract Infection (UTI)", bacteria: "Escherichia coli", city: "Kochi", state: "Kerala", date: "2026-03-23", status: "completed", topResistant: "Trimethoprim-Sulfamethoxazole", resistanceLevel: 45, recommendedAntibiotic: "Nitrofurantoin" },
];

export const ALERTS = [
  { id: "A1", type: "critical" as const, title: "High MDR E. coli Cluster – Jaipur", message: "5 new multi-drug resistant E. coli cases reported in SMS Hospital, Jaipur in the last 48 hours. Ciprofloxacin resistance at 82%.", time: "2 hours ago", state: "Rajasthan" },
  { id: "A2", type: "warning" as const, title: "Rising Klebsiella Resistance – Delhi NCR", message: "Carbapenem-resistant Klebsiella pneumoniae cases increased 15% in Delhi NCR region this week.", time: "5 hours ago", state: "Delhi" },
  { id: "A3", type: "info" as const, title: "New ICMR Guidelines Released", message: "Updated empirical antibiotic therapy guidelines for community-acquired pneumonia now available.", time: "1 day ago", state: "National" },
  { id: "A4", type: "warning" as const, title: "Colistin Resistance Detected – Lucknow", message: "First confirmed case of colistin-resistant Acinetobacter baumannii at KGMU, Lucknow.", time: "1 day ago", state: "Uttar Pradesh" },
  { id: "A5", type: "critical" as const, title: "Hospital Outbreak Alert – Chandigarh", message: "MRSA outbreak reported in PGIMER ICU. 8 cases in 72 hours. Infection control measures activated.", time: "3 hours ago", state: "Punjab" },
];

export const ANTIBIOTIC_LIBRARY = [
  { name: "Ciprofloxacin", class: "Fluoroquinolone", spectrum: "Broad", route: "Oral/IV", commonUse: "UTI, Respiratory, GI infections", sideEffects: "Tendon rupture, QT prolongation, CNS effects", dosage: "250-750mg PO BID or 200-400mg IV q12h", resistanceNote: "High resistance in North India (60-80%) for E. coli and Klebsiella. Avoid empirical use in Delhi/Rajasthan.", efficacy: 35 },
  { name: "Meropenem", class: "Carbapenem", spectrum: "Very Broad", route: "IV only", commonUse: "Severe sepsis, MDR infections, hospital-acquired pneumonia", sideEffects: "Seizures (rare), diarrhea, nausea", dosage: "1-2g IV q8h", resistanceNote: "Rising resistance due to carbapenemase-producing organisms. Reserve for confirmed MDR cases.", efficacy: 82 },
  { name: "Amoxicillin", class: "Penicillin", spectrum: "Moderate", route: "Oral", commonUse: "Community-acquired respiratory infections, dental", sideEffects: "Rash, diarrhea, allergic reactions", dosage: "250-500mg PO TID", resistanceNote: "Very high resistance for gram-negative organisms across India. Limited utility for empirical therapy.", efficacy: 25 },
  { name: "Azithromycin", class: "Macrolide", spectrum: "Moderate", route: "Oral/IV", commonUse: "Respiratory infections, STIs, atypical pneumonia", sideEffects: "QT prolongation, GI upset, hepatotoxicity", dosage: "500mg day 1, then 250mg days 2-5", resistanceNote: "Overuse during COVID-19 has increased resistance. Streptococcus pneumoniae resistance rising.", efficacy: 48 },
  { name: "Ceftriaxone", class: "3rd Gen Cephalosporin", spectrum: "Broad", route: "IV/IM", commonUse: "Meningitis, pneumonia, complicated UTI, gonorrhea", sideEffects: "Biliary sludging, C. difficile, allergic reactions", dosage: "1-2g IV/IM q24h", resistanceNote: "ESBL-producing organisms show high resistance. Check local susceptibility patterns.", efficacy: 55 },
  { name: "Piperacillin-Tazobactam", class: "Beta-lactam + Inhibitor", spectrum: "Very Broad", route: "IV only", commonUse: "Hospital-acquired pneumonia, intra-abdominal infections", sideEffects: "Neutropenia, bleeding risk, hypersensitivity", dosage: "4.5g IV q6-8h", resistanceNote: "Generally effective against ESBL producers. Monitor for AmpC resistance.", efficacy: 72 },
  { name: "Colistin", class: "Polymyxin", spectrum: "Narrow (Gram-negative)", route: "IV/Inhaled", commonUse: "Last-resort for XDR gram-negative infections", sideEffects: "Nephrotoxicity, neurotoxicity", dosage: "Loading: 9 MU IV, then 4.5 MU q12h", resistanceNote: "Last line of defense. MCR-1 mediated resistance emerging in India. Use only when no alternatives.", efficacy: 88 },
  { name: "Vancomycin", class: "Glycopeptide", spectrum: "Gram-positive", route: "IV/Oral", commonUse: "MRSA, C. difficile (oral), endocarditis", sideEffects: "Red man syndrome, nephrotoxicity, ototoxicity", dosage: "15-20mg/kg IV q8-12h (target trough 15-20)", resistanceNote: "VRE emerging in Indian hospitals. Monitor MIC values closely.", efficacy: 85 },
  { name: "Nitrofurantoin", class: "Nitrofuran", spectrum: "Narrow", route: "Oral", commonUse: "Uncomplicated UTI only", sideEffects: "Pulmonary toxicity (long-term), neuropathy", dosage: "100mg PO BID x 5 days", resistanceNote: "Excellent option for uncomplicated UTI. Low resistance rates across India (~15%).", efficacy: 85 },
  { name: "Linezolid", class: "Oxazolidinone", spectrum: "Gram-positive", route: "Oral/IV", commonUse: "VRE, MRSA, MDR TB", sideEffects: "Thrombocytopenia, serotonin syndrome, optic neuritis", dosage: "600mg PO/IV q12h", resistanceNote: "Reserve drug. Resistance still rare in India but monitor for cfr gene.", efficacy: 90 },
];

// ========== Resistance DB ==========
export interface ResistanceData {
  state: string;
  bacteria: string;
  antibiotic: string;
  resistance: number;
  year: number;
  quarter: string;
}

export const generateResistanceData = (): ResistanceData[] => {
  const data: ResistanceData[] = [];
  const years = [2022, 2023, 2024, 2025, 2026];
  const quarters = ["Q1", "Q2", "Q3", "Q4"];
  const stateBase: Record<string, number> = {
    "Rajasthan": 70, "Delhi": 72, "Uttar Pradesh": 68, "Punjab": 65, "Haryana": 64,
    "Bihar": 62, "Maharashtra": 55, "Tamil Nadu": 50, "Karnataka": 48,
    "West Bengal": 56, "Gujarat": 52, "Kerala": 35, "Madhya Pradesh": 50,
  };
  const bacteriaBase: Record<string, number> = {
    "Escherichia coli": 0, "Klebsiella pneumoniae": 5, "Pseudomonas aeruginosa": 8,
    "Acinetobacter baumannii": 12, "Staphylococcus aureus": -5,
    "Enterococcus faecalis": -2, "Streptococcus pneumoniae": -6, "Salmonella typhi": 2,
    "Neisseria gonorrhoeae": 10, "Mycobacterium tuberculosis": 15
  };
  const antibioticBase: Record<string, number> = {
    "Ciprofloxacin": 10, "Amoxicillin": 15, "Ceftriaxone": 5,
    "Meropenem": -20, "Colistin": -35, "Azithromycin": 8,
  };

  Object.entries(stateBase).forEach(([state, base]) => {
    Object.entries(bacteriaBase).forEach(([bact, bMod]) => {
      Object.entries(antibioticBase).forEach(([ab, aMod]) => {
        years.forEach((year, yi) => {
          quarters.forEach((q) => {
            const trend = yi * 2 + Math.random() * 5;
            const val = Math.min(95, Math.max(5, base + bMod + aMod + trend + (Math.random() * 10 - 5)));
            data.push({ state, bacteria: bact, antibiotic: ab, resistance: Math.round(val), year, quarter: q });
          });
        });
      });
    });
  });
  return data;
};

export const RESISTANCE_DB = generateResistanceData();

// ========== Prediction Engine ==========
export function predictResistance(input: {
  bacteria: string;
  state: string;
  previousAntibiotics: string[];
  infectionType: string;
  age: number;
}) {
  const testAntibiotics = ["Ciprofloxacin", "Meropenem", "Amoxicillin", "Azithromycin", "Ceftriaxone",
    "Piperacillin-Tazobactam", "Colistin", "Gentamicin", "Nitrofurantoin", "Linezolid"];

  const stateRisk: Record<string, number> = {
    "Rajasthan": 15, "Delhi": 18, "Uttar Pradesh": 12, "Punjab": 10, "Haryana": 10,
    "Bihar": 8, "Maharashtra": 5, "Tamil Nadu": 3, "Karnataka": 2, "Kerala": -5,
  };

  const bacteriaRisk: Record<string, number> = {
    "Escherichia coli": 8, "Klebsiella pneumoniae": 12, "Pseudomonas aeruginosa": 15,
    "Acinetobacter baumannii": 20, "Staphylococcus aureus": 5, "Enterococcus faecalis": 10,
    "Enterobacter cloacae": 12, "Serratia marcescens": 10, "Proteus mirabilis": 5,
    "Proteus vulgaris": 6, "Salmonella typhi": 4, "Salmonella enterica": 3,
    "Shigella flexneri": 7, "Neisseria gonorrhoeae": 18, "Neisseria meningitidis": 2,
    "Haemophilus influenzae": 6, "Helicobacter pylori": 15, "Campylobacter jejuni": 12,
    "Morganella morganii": 11, "Citrobacter freundii": 13, "Burkholderia cepacia": 22,
    "Stenotrophomonas maltophilia": 25, "Streptococcus pneumoniae": 6,
    "Streptococcus pyogenes": -2, "Streptococcus agalactiae": -1, "Enterococcus faecium": 18,
    "Staphylococcus epidermidis": 15, "Clostridioides difficile": 8,
    "Listeria monocytogenes": 2, "Corynebacterium diphtheriae": 0, "Cutibacterium acnes": 4,
    "Mycoplasma pneumoniae": 5, "Chlamydia trachomatis": 2, "Legionella pneumophila": 3,
    "Mycobacterium tuberculosis": 50
  };

  const antibioticBase: Record<string, number> = {
    "Ciprofloxacin": 65, "Meropenem": 22, "Amoxicillin": 75, "Azithromycin": 58,
    "Ceftriaxone": 52, "Piperacillin-Tazobactam": 30, "Colistin": 12,
    "Gentamicin": 42, "Nitrofurantoin": 15, "Linezolid": 8,
  };

  return testAntibiotics.map(ab => {
    let base = antibioticBase[ab] || 40;
    base += stateRisk[input.state] || 0;
    base += bacteriaRisk[input.bacteria] || 0;
    if (input.previousAntibiotics.includes(ab)) base += 20;
    if (input.age > 60) base += 5;
    if (input.age < 18) base -= 3;
    if (input.infectionType.includes("Sepsis")) base += 8;
    if (input.infectionType.includes("UTI") && ab === "Nitrofurantoin") base -= 20;
    const resistance = Math.min(95, Math.max(5, base + (Math.random() * 8 - 4)));
    const confidence = Math.min(98, Math.max(70, 92 - Math.abs(resistance - 50) * 0.3 + Math.random() * 5));
    return {
      antibiotic: ab,
      resistance: Math.round(resistance),
      confidence: Math.round(confidence),
      recommendation: resistance < 30 ? "Recommended" : resistance < 50 ? "Consider" : resistance < 70 ? "Use with caution" : "Avoid",
    };
  }).sort((a, b) => a.resistance - b.resistance);
}

export function getContributingFactors(input: { bacteria: string; state: string; previousAntibiotics: string[]; age: number }) {
  const factors = [
    { factor: `Regional resistance pattern in ${input.state}`, impact: input.state === "Rajasthan" || input.state === "Delhi" ? 85 : 45, direction: "increases" as const },
    { factor: `${input.bacteria} baseline resistance profile`, impact: 72, direction: "increases" as const },
    { factor: `Patient age (${input.age} years)`, impact: input.age > 60 ? 55 : 25, direction: input.age > 60 ? "increases" as const : "neutral" as const },
  ];
  if (input.previousAntibiotics.length > 0) {
    factors.push({ factor: `Prior exposure to ${input.previousAntibiotics.slice(0, 2).join(", ")}`, impact: 68 + input.previousAntibiotics.length * 5, direction: "increases" as const });
  }
  factors.push({ factor: "Hospital vs community acquisition", impact: 40, direction: "increases" as const });
  factors.push({ factor: "Local antibiogram data (2025-2026)", impact: 60, direction: "increases" as const });
  return factors.sort((a, b) => b.impact - a.impact);
}

// ========== Chatbot ==========
export const CHATBOT_RESPONSES: Record<string, string> = {
  "default": "I'm ResistAI Assistant. I can help you with antibiotic resistance predictions, treatment recommendations, regional trends, AWaRe classifications, MDRO risk assessment, and general infectious disease queries. What would you like to know?",
  "greeting": "Hello, Doctor! I'm ResistAI Assistant, your AI-powered clinical decision support companion. I can help with:\n\n• **Resistance predictions** for specific pathogens\n• **Treatment recommendations** based on local resistance patterns\n• **AWaRe classification** and stewardship scores\n• **MDRO risk assessment** and infection control guidance\n• **Drug interaction** checks and dose adjustments\n• **Regional trends** and surveillance data\n\nHow can I assist you today?",
  "ciprofloxacin": "**Ciprofloxacin Resistance Overview:**\n\nCiprofloxacin resistance is notably high across North India:\n- **Rajasthan**: 68-78% for E. coli\n- **Delhi NCR**: 72-82% for E. coli\n- **Kerala**: 30-40% (relatively lower)\n\n**AWaRe Category**: 🟡 Watch\n**Stewardship Note**: Fluoroquinolones are Watch-category antibiotics. Avoid empirical use where resistance >50%.\n\n⚠️ **Recommendation**: Avoid empirical ciprofloxacin for UTIs in North Indian patients. Consider Nitrofurantoin (resistance ~15%) or Fosfomycin.\n\nShall I run a detailed prediction for a specific patient?",
  "rajasthan": "**Rajasthan Resistance Profile (2025-2026):**\n\n🔴 **High Resistance:**\n- Ciprofloxacin: 68-78% (E. coli)\n- Amoxicillin: 82-88%\n- Ceftriaxone: 55-65%\n\n🟢 **Lower Resistance:**\n- Meropenem: 18-25%\n- Colistin: 8-12%\n- Nitrofurantoin: 12-18%\n\n📍 Jaipur and Jodhpur show the highest MDR rates, likely due to tertiary care referral patterns.\n\n⚠️ **Outbreak Alert**: Ciprofloxacin resistance in E. coli jumped 18% this month at SMS Hospital.\n\nWould you like specific city-level data or a recommendation for a patient case?",
  "prediction": "To run an AI resistance prediction, I need:\n\n1. **Patient age and gender**\n2. **Type of infection** (UTI, Pneumonia, Sepsis, etc.)\n3. **Suspected/confirmed bacteria**\n4. **Location** (City, State)\n5. **Previous antibiotics used**\n\nYou can also use the **AI Prediction Tool** page for a detailed analysis with:\n- Resistance probability charts\n- Patient-specific antibiogram\n- MDRO risk assessment\n- Drug interaction checks\n- De-escalation planning\n\nWould you like to provide details here?",
  "treatment": "For treatment recommendations, I consider:\n\n• **Local resistance patterns** from ICMR surveillance data\n• **Patient factors** (age, comorbidities, renal function)\n• **Infection severity** (mild/moderate/severe)\n• **Previous antibiotic exposure**\n• **AWaRe classification** for antimicrobial stewardship\n\nPlease share the specific clinical scenario and I'll provide evidence-based recommendations with dosing guidance.",
  "mdr": "**Multi-Drug Resistant (MDR) Organisms in India:**\n\nThe most concerning MDR patterns currently:\n\n1. **ESBL-producing E. coli & Klebsiella** – Widespread, especially in hospital settings\n2. **Carbapenem-resistant Enterobacteriaceae (CRE)** – Rising in Delhi, Mumbai, Chennai\n3. **MRSA** – 30-50% of S. aureus in Indian hospitals\n4. **XDR Acinetobacter** – ICU-associated, limited treatment options\n\n🏥 **Key concern**: India has among the highest rates globally.\n\nThe MDRO Risk Assessment in the Prediction Tool can calculate your patient's specific risk (%) based on their history, organism, and region.\n\nWant me to elaborate on any specific organism?",
  "aware": "**WHO AWaRe Classification:**\n\n🟢 **Access** (first-line, widely available):\nAmoxicillin, Gentamicin, Nitrofurantoin, Doxycycline, TMP-SMX\n\n🟡 **Watch** (higher resistance potential):\nCiprofloxacin, Ceftriaxone, Azithromycin, Meropenem, Piperacillin-Taz, Vancomycin\n\n🔴 **Reserve** (last resort only):\nColistin, Linezolid\n\n**Goal**: ≥60% of antibiotic use should be Access category.\n\n**Stewardship Score** (0-100) measures how appropriate an antibiotic choice is based on AWaRe category, local resistance, and clinical indication.",
  "antibiogram": "**Patient-Specific Antibiogram:**\n\nThe antibiogram is generated on the AI Prediction Tool page after you run a prediction. It shows:\n\n| Column | Description |\n|---|---|\n| Antibiotic | Drug name |\n| Susceptibility (%) | Predicted % susceptible |\n| MIC Interpretation | S (Susceptible), I (Intermediate), R (Resistant) |\n| Confidence | Statistical confidence of prediction |\n| AWaRe | WHO AWaRe classification |\n\nColor coding: 🟢 S (Susceptible) | 🟡 I (Intermediate) | 🔴 R (Resistant)\n\nRun a prediction to generate a patient-specific antibiogram!",
  "stewardship": "**Antibiotic Stewardship Score:**\n\nThe score (0-100) evaluates your antibiotic choice based on:\n- **AWaRe category** (Access preferred over Watch/Reserve)\n- **Local resistance patterns** (effective agents score higher)\n- **Spectrum appropriateness** (narrower is better when effective)\n\nScoring:\n- **80-100**: Excellent – optimal choice\n- **60-79**: Good – reasonable selection\n- **40-59**: Acceptable – consider alternatives\n- **0-39**: Poor – high resistance selection pressure\n\n⚠️ A **Reserve antibiotic alert** appears if Colistin or Linezolid is recommended when alternatives exist.",
  "interaction": "**Drug Interaction Checker:**\n\nThe AI Prediction Tool automatically checks for:\n- **Drug-drug interactions** (e.g., Ciprofloxacin + Metformin)\n- **Renal/hepatic dose adjustments** (especially in elderly)\n- **Allergy cross-reactivity** (penicillin ↔ cephalosporin)\n- **Contraindications** based on patient factors\n\nCommon Indian hospital interactions:\n- Ciprofloxacin + Theophylline (asthma patients)\n- Meropenem + Valproic acid (seizure patients)\n- Gentamicin/Colistin + Elderly patients (nephrotoxicity)\n\nAll interactions are flagged with High/Medium/Low severity.",
  "deescalation": "**De-escalation & Treatment Duration:**\n\nPrinciples:\n1. **Start broad, narrow early** – use culture results at 48-72h\n2. **IV-to-oral switch** – switch when clinically stable\n3. **Shorter courses** – evidence supports 5-7 days for most infections\n\nCriteria for IV→oral switch:\n✅ Temperature <38°C for 24h\n✅ Improving inflammatory markers\n✅ Tolerating oral intake\n✅ No ongoing source concerns\n\nThe Prediction Tool shows personalized de-escalation plans for each case.",
  "diagnostic": "**Diagnostic Stewardship Suggestions:**\n\nKey principles for Indian clinical settings:\n\n🚫 **Avoid**: Routine urine culture in asymptomatic patients\n✅ **Recommended**: Blood cultures (2 sets) before antibiotics in sepsis\n🔬 **Consider**: Rapid PCR for carbapenemase genes in suspected CRE\n\n**Impact**: Proper diagnostic stewardship can reduce unnecessary antibiotic use by 30-40% and unnecessary cultures by 40-50%.\n\nThe Prediction Tool provides case-specific diagnostic recommendations.",
};

export function getChatbotResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.match(/^(hi|hello|hey|good morning|good evening|namaste)/)) return CHATBOT_RESPONSES.greeting;
  if (lower.includes("ciprofloxacin") || lower.includes("cipro")) return CHATBOT_RESPONSES.ciprofloxacin;
  if (lower.includes("aware") || lower.includes("awa re")) return CHATBOT_RESPONSES.aware;
  if (lower.includes("stewardship") || lower.includes("score")) return CHATBOT_RESPONSES.stewardship;
  if (lower.includes("antibiogram")) return CHATBOT_RESPONSES.antibiogram;
  if (lower.includes("interaction") || lower.includes("drug interaction") || lower.includes("allergy")) return CHATBOT_RESPONSES.interaction;
  if (lower.includes("de-escalat") || lower.includes("deescalat") || lower.includes("duration") || lower.includes("switch")) return CHATBOT_RESPONSES.deescalation;
  if (lower.includes("mdro") || lower.includes("mdro risk") || lower.includes("esbl")) return CHATBOT_RESPONSES.mdr;
  if (lower.includes("diagnostic") || lower.includes("lab test") || lower.includes("culture")) return CHATBOT_RESPONSES.diagnostic;
  if (lower.includes("rajasthan") || lower.includes("jaipur")) return CHATBOT_RESPONSES.rajasthan;
  if (lower.includes("predict") || lower.includes("resistance for")) return CHATBOT_RESPONSES.prediction;
  if (lower.includes("treatment") || lower.includes("recommend") || lower.includes("what should i")) return CHATBOT_RESPONSES.treatment;
  if (lower.includes("mdr") || lower.includes("multi-drug") || lower.includes("multidrug")) return CHATBOT_RESPONSES.mdr;
  if (lower.includes("meropenem")) return "**Meropenem:**\n\n**AWaRe Category**: 🟡 Watch\n**Class**: Carbapenem\n**Stewardship**: Reserve for confirmed MDR infections. De-escalate once culture results available.\n\n**Resistance in India**:\n- Overall: 18-25% for E. coli\n- Higher in Klebsiella: 30-42%\n- NDM-1 producers are a major concern\n\n**Dosing**: 1-2g IV q8h\n**Key interaction**: Reduces valproic acid levels significantly – AVOID in epilepsy patients on valproate.\n\nConsider Piperacillin-Tazobactam as a carbapenem-sparing alternative when susceptibility allows.";
  if (lower.includes("colistin")) return "**Colistin:**\n\n**AWaRe Category**: 🔴 Reserve\n**Stewardship Score**: Use only when NO alternatives exist.\n\n⚠️ **Reserve Antibiotic Alert**: Colistin should only be used for XDR gram-negative infections unresponsive to all other agents.\n\n**Nephrotoxicity**: Monitor renal function daily. Risk increases with age >60 and concurrent nephrotoxic agents.\n\n**MCR-1 resistance**: Emerging in India. If detected, combination therapy (colistin + meropenem + rifampin) may be considered.\n\n**Dosing**: Loading dose 9 MU IV, then 4.5 MU q12h. Adjust for renal function.";
  if (lower.includes("delhi")) return "**Delhi NCR Resistance Data:**\n\nDelhi NCR shows some of the highest AMR rates in India:\n- E. coli fluoroquinolone resistance: **72-82%**\n- Klebsiella carbapenem resistance: **35-42%**\n- MRSA prevalence: **42-48%**\n\n⚠️ **Active Outbreak**: CRE Klebsiella cluster at AIIMS Delhi ICU – 5 NDM-1 positive isolates in 72 hours.\n\nHigh population density, over-the-counter antibiotic sales, and tertiary referral patterns contribute to elevated resistance.\n\nWould you like treatment guidance for a Delhi-based patient?";
  if (lower.includes("klebsiella")) return "**Klebsiella pneumoniae** is a major concern in Indian hospitals:\n\n- ESBL production: **60-75%** of isolates\n- Carbapenem resistance: **30-45%** in ICU settings\n- Colistin resistance: **5-10%** (emerging)\n\n**MDRO Risk**: High for hospitalized patients in North India.\n**AWaRe guidance**: Start with Watch (Pip-Taz), escalate to Reserve (Colistin) only with confirmed CRE.\n\n🔬 Recommended: Rapid PCR for carbapenemase genes (blaKPC, blaNDM, blaOXA-48).\n\nAlways confirm with culture & sensitivity results.";
  if (lower.includes("e. coli") || lower.includes("e.coli") || lower.includes("ecoli")) return "**E. coli Resistance in India (2025-2026):**\n\n| Antibiotic | Resistance | AWaRe |\n|---|---|---|\n| Ampicillin | 85-90% | Access |\n| Ciprofloxacin | 65-78% | Watch |\n| Ceftriaxone | 50-65% | Watch |\n| Pip-Taz | 25-35% | Watch |\n| Meropenem | 15-22% | Watch |\n| Nitrofurantoin | 10-18% | Access |\n| Colistin | 5-8% | Reserve |\n\n✅ For uncomplicated UTI: **Nitrofurantoin** (Access, low resistance)\n✅ For complicated/systemic: **Meropenem** or **Pip-Taz** based on severity\n\n**Stewardship tip**: Always prefer Access > Watch > Reserve when clinically appropriate.";
  if (lower.includes("antibiotic") && (lower.includes("library") || lower.includes("list") || lower.includes("info"))) return "You can find comprehensive antibiotic information in the **Antibiotic Library** section. It includes:\n\n• Drug class and spectrum\n• Standard dosing\n• Side effects\n• AWaRe classification\n• Region-specific resistance notes for India\n\nNavigate to the Antibiotic Library from the top menu. Is there a specific antibiotic you'd like information about?";
  if (lower.includes("report") || lower.includes("download")) return "You can generate and download reports from the **Alerts & Reports** section:\n\n📄 **Available Reports:**\n- Patient case summary (PDF)\n- Hospital resistance report (CSV)\n- Regional surveillance data export\n- Custom date-range analysis\n\nNavigate to Alerts & Reports and click 'Generate Report' for any template.";
  if (lower.includes("outbreak") || lower.includes("spike") || lower.includes("emerging")) return "**Active Outbreak Alerts:**\n\n🔴 **Critical**: Ciprofloxacin resistance spike (+18%) in E. coli at SMS Hospital, Jaipur\n🔴 **Critical**: CRE Klebsiella cluster at AIIMS Delhi (5 NDM-1+ isolates)\n🟡 **Warning**: MRSA outbreak at PGIMER Chandigarh ICU (8 cases/72h)\n🔴 **Critical**: MCR-1 positive Acinetobacter at KGMU, Lucknow\n\nCheck the **Dashboard** and **Alerts & Reports** pages for detailed outbreak information and recommended actions.";
  if (lower.includes("benchmark") || lower.includes("hospital comparison") || lower.includes("scorecard")) return "**Hospital Benchmarking (SMS Hospital, Jaipur):**\n\nCompared against Rajasthan state average, ICMR national data, and WHO GLASS:\n\n| Metric | Hospital | State | ICMR | WHO |\n|---|---|---|---|---|\n| Cipro-R (E. coli) | 72% | 68% | 65% | 45% |\n| Ceftriaxone-R | 58% | 55% | 52% | 35% |\n| Meropenem-R | 22% | 20% | 18% | 8% |\n\nView detailed radar charts on the **Dashboard** page under Hospital Benchmarking section.";
  if (lower.includes("uti")) return "**UTI Treatment Guidance (India-specific):**\n\n**Uncomplicated UTI:**\n1st line: **Nitrofurantoin** 100mg BID × 5 days (Access, ~15% resistance)\n2nd line: **Fosfomycin** 3g single dose\n\n⚠️ **Avoid**: Ciprofloxacin empirically (resistance 65-78% in North India)\n\n**Complicated UTI/Pyelonephritis:**\n1st line: **Pip-Taz** 4.5g IV q6-8h\nSevere: **Meropenem** 1g IV q8h\n\n**Diagnostic tip**: Avoid routine urine culture in asymptomatic patients. Use dipstick first.\n\n**De-escalation**: Switch IV→oral once afebrile for 24h and tolerating PO.";
  if (lower.includes("help") || lower.includes("what can you")) return "I can assist you with:\n\n🔬 **Resistance Queries**: Resistance rates for any bacteria/antibiotic/region\n💊 **Treatment Guidance**: Evidence-based antibiotic recommendations\n🏷️ **AWaRe Classification**: WHO category for any antibiotic\n📊 **Stewardship Scores**: Evaluate antibiotic choice quality\n⚠️ **Drug Interactions**: Check interactions and dose adjustments\n🦠 **MDRO Risk**: Multi-drug resistant organism risk assessment\n📋 **De-escalation**: IV-to-oral switch and duration guidance\n🔬 **Diagnostic Stewardship**: Optimal lab test recommendations\n🏥 **Hospital Benchmarking**: Compare resistance patterns\n🚨 **Outbreak Alerts**: Active surveillance alerts\n\nTry asking: *'What is the AWaRe score for Meropenem?'* or *'Show my MDRO risk'*";
  return `Thank you for your question about "${message.slice(0, 50)}..."\n\nBased on the latest Indian AMR surveillance data:\n\n1. Antibiotic resistance patterns vary significantly across Indian states\n2. North India (Delhi, Rajasthan, UP) shows higher resistance for most drug classes\n3. Always correlate with local antibiogram data and culture sensitivity results\n\nFor more specific guidance, please provide:\n- The specific **bacteria** involved\n- The **region/city**\n- The **infection type**\n\nI can also help with **AWaRe classifications**, **MDRO risk assessment**, **drug interactions**, and **de-escalation planning**. 🏥`;
}
