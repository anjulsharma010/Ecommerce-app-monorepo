import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { fetchProducts } from "@/lib/api";

export default async function HomePage() {
  let products = [];
  let error = "";

  try {
    const data = await fetchProducts();
    products = data.slice(0, 6);
  } catch (err) {
    error = err.message || "Failed to load products";
  }

  return (
    <main>
      <section className="hero">
        <div className="hero__content">
          <p className="hero__brand">Laced Up</p>
          <h1>Shoes that move with the city.</h1>
          <p className="hero__copy">
            Fresh drops, clean silhouettes, and everyday heat for the street.
          </p>
          <div className="hero__actions">
            <Link href="/shop" className="btn btn--primary">
              Shop now
            </Link>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=80&auto=format&fit=crop"
            alt=""
          />
        </div>
      </section>

      <section className="section featured">
        <div className="section__head">
          <h2>Featured kicks</h2>
          <Link href="/shop">View all</Link>
        </div>

        {error && <p className="status status--error">{error}</p>}

        {!error && products.length === 0 && (
          <p className="status">No products yet. Add some from admin.</p>
        )}

        {!error && products.length > 0 && (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
