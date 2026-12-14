import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteProduct, fetchProducts } from "../api/products.js";

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");

  async function loadProducts() {
    setLoading(true);
    setError("");
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function handleDelete(id, name) {
    const ok = window.confirm(`Delete "${name}"?`);
    if (!ok) return;

    setBusyId(id);
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId("");
    }
  }

  return (
    <section className="panel">
      <header className="panel__header">
        <div>
          <h1>Products</h1>
          <p>Manage catalog items from the API.</p>
        </div>
        <Link to="/products/new" className="btn btn--primary">
          Add product
        </Link>
      </header>

      {loading && <p className="status">Loading…</p>}
      {error && <p className="status status--error">{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p className="status">No products yet. Create the first one.</p>
      )}

      {!loading && products.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Category</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    <div className="product-cell">
                      {product.images?.[0] ? (
                        <img src={product.images[0]} alt="" />
                      ) : (
                        <div className="thumb-fallback" />
                      )}
                      <span>{product.name}</span>
                    </div>
                  </td>
                  <td>{product.brand || "—"}</td>
                  <td>{formatPrice(product.price)}</td>
                  <td>{product.stock}</td>
                  <td>{product.category || "—"}</td>
                  <td className="actions">
                    <Link to={`/products/${product._id}/edit`}>Edit</Link>
                    <button
                      type="button"
                      disabled={busyId === product._id}
                      onClick={() => handleDelete(product._id, product.name)}
                    >
                      {busyId === product._id ? "…" : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
