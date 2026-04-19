import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { CaseProvider } from "@/context/CaseContext";
import Layout from "@/components/Layout";
import ChatbotWidget from "@/components/ChatbotWidget";
import FeedbackButton from "@/components/FeedbackButton";
import LoginPage from "@/pages/LoginPage";
import Dashboard from "@/pages/Dashboard";
import PredictionTool from "@/pages/PredictionTool";
import ResistanceHeatmap from "@/pages/ResistanceHeatmap";
import InsightsTrends from "@/pages/InsightsTrends";
import AntibioticLibrary from "@/pages/AntibioticLibrary";
import AlertsReports from "@/pages/AlertsReports";
import ChatbotPage from "@/pages/ChatbotPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

function AppContent() {
  const { user } = useAuth();

  if (!user) return <LoginPage />;

  return (
    <CaseProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/predict" element={<PredictionTool />} />
            <Route path="/heatmap" element={<ResistanceHeatmap />} />
            <Route path="/insights" element={<InsightsTrends />} />
            <Route path="/library" element={<AntibioticLibrary />} />
            <Route path="/alerts" element={<AlertsReports />} />
            <Route path="/chatbot" element={<ChatbotPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
        <ChatbotWidget />
        <FeedbackButton />
      </BrowserRouter>
    </CaseProvider>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <TooltipProvider>
            <Sonner />
            <AppContent />
          </TooltipProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
