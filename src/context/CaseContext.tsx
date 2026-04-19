import React, { createContext, useContext, useState } from "react";
import { DEMO_CASES, PatientCase } from "@/data/demoData";

interface CaseCtx {
  cases: PatientCase[];
  addCase: (c: PatientCase) => void;
}

const CaseContext = createContext<CaseCtx>({ cases: DEMO_CASES, addCase: () => {} });
export const useCases = () => useContext(CaseContext);

export const CaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cases, setCases] = useState<PatientCase[]>(DEMO_CASES);
  const addCase = (c: PatientCase) => setCases(prev => [c, ...prev]);
  return <CaseContext.Provider value={{ cases, addCase }}>{children}</CaseContext.Provider>;
};
