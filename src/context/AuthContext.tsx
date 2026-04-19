import React, { createContext, useContext, useState, useCallback } from "react";

interface User {
  email: string;
  name: string;
  role: string;
}

interface AuthCtx {
  user: User | null;
  login: (email: string, password: string) => boolean;
  guestLogin: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthCtx>({
  user: null, login: () => false, guestLogin: () => {}, logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, password: string) => {
    if ((email === "doctor@resistai.in" && password === "demo123") || (email && password.length >= 4)) {
      setUser({ email, name: email.split("@")[0].replace(/\./g, " ").replace(/\b\w/g, c => c.toUpperCase()), role: "Clinician" });
      return true;
    }
    return false;
  }, []);

  const guestLogin = useCallback(() => {
    setUser({ email: "guest@resistai.in", name: "Dr. Guest", role: "Clinician" });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  return <AuthContext.Provider value={{ user, login, guestLogin, logout }}>{children}</AuthContext.Provider>;
};
