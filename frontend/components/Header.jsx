"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoggedIn, ready, logout } = useAuth();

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
            <span className="nav__user">{user?.name}</span>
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