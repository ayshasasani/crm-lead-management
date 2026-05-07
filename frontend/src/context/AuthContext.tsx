import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { loginUser } from "../services/auth";
import type { AuthContextValue, LoginCredentials } from "../types/auth";

const ACCESS_TOKEN_KEY = "access_token";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState(() => localStorage.getItem(ACCESS_TOKEN_KEY));

  async function login(credentials: LoginCredentials) {
    const data = await loginUser(credentials);
    localStorage.setItem(ACCESS_TOKEN_KEY, data.access);
    setToken(data.access);
  }

  function logout() {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    setToken(null);
  }

  const value = useMemo(
    () => ({
      token,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [token],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
