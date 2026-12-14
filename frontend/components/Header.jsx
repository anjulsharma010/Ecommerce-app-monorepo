"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <Link href="/" className="brand">
        Laced Up
      </Link>
      <nav className="nav">
        <Link href="/shop" className={pathname.startsWith("/shop") ? "active" : ""}>
          Shop
        </Link>
      </nav>
    </header>
  );
}
