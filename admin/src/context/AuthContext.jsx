import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  clearStoredAuth,
  getStoredAuth,
  loginAdmin,
  registerAdmin,
  setStoredAuth,
} from "../api/auth.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = getStoredAuth();
    if (stored?.user?.role === "admin" && stored?.token) {
      setUser(stored.user);
      setToken(stored.token);
    } else if (stored) {
      clearStoredAuth();
    }
    setReady(true);
  }, []);

  const persistAdmin = useCallback((data) => {
    if (data.user.role !== "admin") {
      throw new Error("This account does not have admin access");
    }
    setStoredAuth(data);
    setUser(data.user);
    setToken(data.token);
  }, []);

  const login = useCallback(
    async (email, password) => {
      const data = await loginAdmin(email, password);
      persistAdmin(data);
      return data.user;
    },
    [persistAdmin]
  );

  const register = useCallback(
    async (name, email, password) => {
      const data = await registerAdmin(name, email, password);
      persistAdmin(data);
      return data.user;
    },
    [persistAdmin]
  );

  const logout = useCallback(() => {
    clearStoredAuth();
    setUser(null);
    setToken(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      ready,
      login,
      register,
      logout,
      isAdmin: user?.role === "admin",
    }),
    [user, token, ready, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}