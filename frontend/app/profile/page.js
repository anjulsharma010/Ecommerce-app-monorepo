"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isLoggedIn, isAdmin, ready, refreshProfile, updateProfile } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!ready) return;
    if (!isLoggedIn) {
      router.replace("/login");
      return;
    }

    let active = true;
    setLoading(true);
    refreshProfile()
      .then((freshUser) => {
        if (!active || !freshUser) return;
        setName(freshUser.name || "");
        setEmail(freshUser.email || "");
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        if (user) {
          setName(user.name || "");
          setEmail(user.email || "");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [ready, isLoggedIn, router, refreshProfile]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const payload = {};
      const trimmedName = name.trim();
      const trimmedEmail = email.trim();
      if (trimmedName) payload.name = trimmedName;
      if (trimmedEmail && trimmedEmail !== user?.email) payload.email = trimmedEmail;

      const updated = await updateProfile(payload);
      setName(updated.name || "");
      setEmail(updated.email || "");
      setSuccess("Profile updated.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!ready || !isLoggedIn) {
    return (
      <main className="page auth-page">
        <p className="status">Loading profile…</p>
      </main>
    );
  }

  return (
    <main className="page auth-page">
      <div className="auth-card">
        <div className="profile-head">
          <h1>Profile</h1>
          {user?.role && <span className="role-pill">{user.role}</span>}
        </div>
        <p className="auth-card__lead">Manage your account details.</p>

        {loading && <p className="status">Refreshing your details…</p>}
        {error && <p className="status status--error">{error}</p>}
        {success && <p className="status status--success">{success}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <button
            type="submit"
            className="btn btn--primary auth-form__submit"
            disabled={saving || loading}
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        </form>

        {isAdmin && (
          <p className="auth-card__footer">
            Admin tools:{" "}
            <Link href="/admin/products" className="auth-link">
              Manage products
            </Link>
          </p>
        )}
      </div>
    </main>
  );
}
