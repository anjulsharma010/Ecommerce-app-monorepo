import ProductCard from "@/components/ProductCard";
import { fetchProducts } from "@/lib/api";

export const metadata = {
  title: "Shop | Laced Up",
};

export default async function ShopPage() {
  let products = [];
  let error = "";

  try {
    products = await fetchProducts();
  } catch (err) {
    error = err.message || "Failed to load products";
  }

  return (
    <main className="page">
      <header className="page__header">
        <div>
          <h1>Shop</h1>
          <p>Browse the full Laced Up catalog.</p>
        </div>
      </header>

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
    </main>
  );
}
