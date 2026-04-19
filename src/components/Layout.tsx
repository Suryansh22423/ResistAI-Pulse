import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage, LANGUAGE_OPTIONS } from "@/context/LanguageContext";
import {
  LayoutDashboard, Brain, Map, TrendingUp, BookOpen, Bell, MessageCircle,
  Sun, Moon, LogOut, Menu, X, Shield, Globe
} from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const NAV_ITEMS = [
    { to: "/", label: t("nav.dashboard"), icon: LayoutDashboard },
    { to: "/predict", label: t("nav.prediction"), icon: Brain },
    { to: "/heatmap", label: t("nav.heatmap"), icon: Map },
    { to: "/insights", label: t("nav.insights"), icon: TrendingUp },
    { to: "/library", label: t("nav.library"), icon: BookOpen },
    { to: "/alerts", label: t("nav.alerts"), icon: Bell },
    { to: "/chatbot", label: t("nav.chatbot"), icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur border-b border-border">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-4 h-14">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg shrink-0">
            <Shield className="w-6 h-6 text-primary" />
            <span>Resist<span className="text-primary">AI</span></span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map(n => (
              <Link key={n.to} to={n.to}
                className={pathname === n.to ? "nav-link-active" : "nav-link"}>
                <span className="flex items-center gap-1.5">
                  <n.icon className="w-3.5 h-3.5" />
                  {n.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Language selector */}
            <div className="relative">
              <button onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 p-2 rounded-lg hover:bg-accent transition-colors text-sm"
                title="Language">
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline text-xs font-medium uppercase">{language}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-lg shadow-lg py-1 min-w-[160px] z-50 animate-fade-in">
                  {LANGUAGE_OPTIONS.map(opt => (
                    <button key={opt.code}
                      onClick={() => { setLanguage(opt.code); setLangOpen(false); }}
                      className={`w-full text-left px-3 py-2 text-sm hover:bg-accent transition-colors flex items-center justify-between ${language === opt.code ? "bg-accent font-medium" : ""}`}>
                      <span>{opt.nativeLabel}</span>
                      <span className="text-xs text-muted-foreground">{opt.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button onClick={toggle} className="p-2 rounded-lg hover:bg-accent transition-colors" title="Toggle theme">
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <span className="hidden sm:block text-xs text-muted-foreground">{user?.name}</span>
            <button onClick={logout} className="p-2 rounded-lg hover:bg-accent transition-colors text-muted-foreground" title="Logout">
              <LogOut className="w-4 h-4" />
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-lg hover:bg-accent">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-border bg-card animate-fade-in">
            <nav className="flex flex-col p-2 gap-1">
              {NAV_ITEMS.map(n => (
                <Link key={n.to} to={n.to} onClick={() => setMobileOpen(false)}
                  className={pathname === n.to ? "nav-link-active" : "nav-link"}>
                  <span className="flex items-center gap-2">
                    <n.icon className="w-4 h-4" />
                    {n.label}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
