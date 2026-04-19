import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Shield, Mail, Lock, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const { login, guestLogin } = useAuth();
  const [email, setEmail] = useState("doctor@resistai.in");
  const [password, setPassword] = useState("demo123");
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email, password)) {
      toast.success(`Welcome${isSignup ? "! Account created" : " back"}, Doctor.`);
    } else {
      toast.error("Invalid credentials. Try demo: doctor@resistai.in / demo123");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <Shield className="w-10 h-10 text-primary" />
            <h1 className="text-3xl font-bold">Resist<span className="text-primary">AI</span></h1>
          </div>
          <p className="text-muted-foreground text-sm">AI-Powered Antibiotic Resistance Prediction & Decision Support</p>
        </div>

        <div className="stat-card animate-fade-in">
          <h2 className="text-lg font-semibold mb-6 text-center">{isSignup ? "Create Account" : "Sign In"}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  className="w-full pl-10 pr-3 py-2.5 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="doctor@hospital.in" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
                  className="w-full pl-10 pr-3 py-2.5 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="••••••••" />
              </div>
            </div>
            <button type="submit" className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              {isSignup ? "Create Account" : "Sign In"} <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="my-4 flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <button onClick={() => { guestLogin(); toast.success("Welcome, Dr. Guest!"); }}
            className="w-full border border-border py-2.5 rounded-lg text-sm font-medium hover:bg-accent transition-colors">
            Continue as Guest
          </button>

          <p className="text-center text-xs text-muted-foreground mt-4">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <button onClick={() => setIsSignup(!isSignup)} className="text-primary hover:underline font-medium">
              {isSignup ? "Sign in" : "Sign up"}
            </button>
          </p>

          <div className="mt-4 p-3 rounded-lg bg-accent/50 border border-border">
            <p className="text-xs text-muted-foreground text-center">
              🔒 Demo credentials: <span className="font-mono">doctor@resistai.in</span> / <span className="font-mono">demo123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
