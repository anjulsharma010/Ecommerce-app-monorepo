import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page">
      <p className="status status--error">Product not found</p>
      <Link href="/shop" className="btn btn--ghost">
        Back to shop
      </Link>
    </main>
  );
}
