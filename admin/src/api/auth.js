const API_URL = import.meta.env.VITE_API_URL || "http://localhost:1008";
export const ADMIN_AUTH_STORAGE_KEY = "lacedup_admin_auth";

export function getStoredAuth() {
  try {
    const raw = localStorage.getItem(ADMIN_AUTH_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setStoredAuth({ user, token }) {
  localStorage.setItem(ADMIN_AUTH_STORAGE_KEY, JSON.stringify({ user, token }));
}

export function clearStoredAuth() {
  localStorage.removeItem(ADMIN_AUTH_STORAGE_KEY);
}

async function authRequest(path, body) {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    throw new Error(json.message || "Request failed");
  }
  return json.data;
}

export async function loginAdmin(email, password) {
  return authRequest("/api/auth/login", { email, password });
}

export async function registerAdmin(name, email, password) {
  return authRequest("/api/auth/register", {
    name,
    email,
    password,
    role: "admin",
  });
}