"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoggedIn, isAdmin, ready, logout } = useAuth();

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <header className="site-header">
      <Link href="/" className="brand">
        Laced Up
      </Link>
      <nav className="nav">
        <Link href="/shop" className={pathname.startsWith("/shop") ? "active" : ""}>
          Shop
        </Link>
        {ready && isLoggedIn ? (
          <>
            {isAdmin && (
              <Link
                href="/admin/products"
                className={pathname.startsWith("/admin") ? "active" : ""}
              >
                Admin
              </Link>
            )}
            <Link href="/profile" className={pathname === "/profile" ? "active" : ""}>
              {user?.name || "Profile"}
            </Link>
            <button type="button" className="nav__btn" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className={pathname === "/login" ? "active" : ""}>
              Log in
            </Link>
            <Link href="/signup" className={pathname === "/signup" ? "active" : ""}>
              Sign up
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}