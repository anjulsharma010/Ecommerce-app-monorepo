"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  clearStoredAuth,
  fetchMe,
  getStoredAuth,
  loginWithEmail,
  registerWithEmail,
  setStoredAuth,
  updateMyProfile,
} from "@/lib/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [ready, setReady] = useState(false);

  const persist = useCallback((data) => {
    setStoredAuth(data);
    setUser(data.user);
    setToken(data.token);
  }, []);

  useEffect(() => {
    let active = true;
    const stored = getStoredAuth();
    if (stored?.token) {
      if (stored.user) {
        setUser(stored.user);
      }
      setToken(stored.token);
      fetchMe(stored.token)
        .then((freshUser) => {
          if (!active) return;
          persist({ user: freshUser, token: stored.token });
        })
        .catch((err) => {
          if (!active) return;
          if (err?.status === 401) {
            clearStoredAuth();
            setUser(null);
            setToken(null);
          }
        })
        .finally(() => {
          if (active) setReady(true);
        });
    } else {
      setReady(true);
    }
    return () => {
      active = false;
    };
  }, [persist]);

  const login = useCallback(
    async (email, password) => {
      const data = await loginWithEmail(email, password);
      persist(data);
      return data.user;
    },
    [persist]
  );

  const register = useCallback(
    async (name, email, password) => {
      const data = await registerWithEmail(name, email, password);
      persist(data);
      return data.user;
    },
    [persist]
  );

  const refreshProfile = useCallback(async () => {
    if (!token) return null;
    const freshUser = await fetchMe(token);
    persist({ user: freshUser, token });
    return freshUser;
  }, [token, persist]);

  const updateProfile = useCallback(
    async (payload) => {
      if (!token) throw new Error("Not authenticated");
      const updatedUser = await updateMyProfile(token, payload);
      persist({ user: updatedUser, token });
      return updatedUser;
    },
    [token, persist]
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
      refreshProfile,
      updateProfile,
      logout,
      isLoggedIn: Boolean(user),
      isAdmin: user?.role === "admin",
    }),
    [user, token, ready, login, register, refreshProfile, updateProfile, logout]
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