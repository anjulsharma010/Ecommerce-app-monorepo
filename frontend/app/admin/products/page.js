"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import {
  createProduct,
  deleteProduct,
  fetchProductsNoStore,
  updateProduct,
} from "@/lib/api";
import { formatPrice } from "@/lib/format";

const EMPTY_FORM = {
  name: "",
  brand: "",
  category: "sneakers",
  price: "",
  stock: "0",
  description: "",
  images: "",
  sizes: "",
  isActive: true,
};

function productToForm(product) {
  return {
    name: product.name || "",
    brand: product.brand || "",
    category: product.category || "sneakers",
    price: product.price !== undefined ? String(product.price) : "",
    stock: product.stock !== undefined ? String(product.stock) : "0",
    description: product.description || "",
    images: Array.isArray(product.images) ? product.images.join(", ") : "",
    sizes: Array.isArray(product.sizes) ? product.sizes.join(", ") : "",
    isActive: product.isActive !== false,
  };
}

function formToPayload(form) {
  const images = form.images
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const sizes = form.sizes
    .split(",")
    .map((s) => Number(s.trim()))
    .filter((n) => !Number.isNaN(n) && n > 0);

  return {
    name: form.name.trim(),
    brand: form.brand.trim(),
    category: form.category.trim() || "sneakers",
    price: Number(form.price),
    stock: Number(form.stock) || 0,
    description: form.description.trim(),
    images,
    sizes,
    isActive: Boolean(form.isActive),
  };
}

export default function AdminProductsPage() {
  const router = useRouter();
  const { token, isLoggedIn, isAdmin, ready } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const list = await fetchProductsNoStore();
      setProducts(list);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (!isLoggedIn) {
      router.replace("/login");
      return;
    }
    if (isAdmin) {
      loadProducts();
    } else {
      setLoading(false);
    }
  }, [ready, isLoggedIn, isAdmin, router, loadProducts]);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleEdit(product) {
    setEditingId(product._id);
    setForm(productToForm(product));
    setError("");
    setSuccess("");
  }

  function handleCancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const payload = formToPayload(form);
      if (editingId) {
        const updated = await updateProduct(token, editingId, payload);
        setProducts((prev) =>
          prev.map((item) => (item._id === editingId ? updated : item))
        );
        setSuccess("Product updated.");
        setEditingId(null);
        setForm(EMPTY_FORM);
      } else {
        const created = await createProduct(token, payload);
        setProducts((prev) => [created, ...prev]);
        setSuccess("Product created.");
        setForm(EMPTY_FORM);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    setDeletingId(id);
    setError("");
    setSuccess("");
    try {
      await deleteProduct(token, id);
      setProducts((prev) => prev.filter((item) => item._id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
      setSuccess("Product deleted.");
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  if (!ready || !isLoggedIn) {
    return (
      <main className="page">
        <p className="status">Loading…</p>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="page">
        <div className="page__header">
          <div>
            <h1>Admin access only</h1>
            <p>You need an admin account to create, edit, or delete products.</p>
          </div>
          <Link href="/shop" className="btn btn--ghost">
            Back to shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="page__header">
        <div>
          <h1>Manage products</h1>
          <p>{products.length} products in catalog</p>
        </div>
        <Link href="/shop" className="btn btn--ghost">
          View storefront
        </Link>
      </div>

      {error && <p className="status status--error">{error}</p>}
      {success && <p className="status status--success">{success}</p>}

      <div className="admin-layout">
        <section className="admin-panel">
          <h2>{editingId ? "Edit product" : "Add new product"}</h2>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                required
              />
            </label>
            <div className="admin-form-row">
              <label>
                Brand
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => handleChange("brand", e.target.value)}
                />
              </label>
              <label>
                Category
                <input
                  type="text"
                  value={form.category}
                  onChange={(e) => handleChange("category", e.target.value)}
                />
              </label>
            </div>
            <div className="admin-form-row">
              <label>
                Price
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => handleChange("price", e.target.value)}
                  required
                />
              </label>
              <label>
                Stock
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(e) => handleChange("stock", e.target.value)}
                />
              </label>
            </div>
            <label>
              Sizes (comma separated, e.g. 7, 8, 9, 10)
              <input
                type="text"
                value={form.sizes}
                onChange={(e) => handleChange("sizes", e.target.value)}
              />
            </label>
            <label>
              Image URLs (comma separated)
              <input
                type="text"
                value={form.images}
                onChange={(e) => handleChange("images", e.target.value)}
              />
            </label>
            <label>
              Description
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => handleChange("description", e.target.value)}
              />
            </label>
            <label className="admin-checkbox">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => handleChange("isActive", e.target.checked)}
              />
              Active listing
            </label>
            <div className="admin-actions">
              <button type="submit" className="btn btn--primary" disabled={submitting}>
                {submitting
                  ? editingId
                    ? "Updating…"
                    : "Creating…"
                  : editingId
                    ? "Update product"
                    : "Create product"}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="admin-list">
          {loading ? (
            <p className="status">Loading products…</p>
          ) : products.length === 0 ? (
            <p className="status">No products yet. Create one using the form.</p>
          ) : (
            products.map((product) => (
              <article key={product._id} className="admin-item">
                <div className="admin-item__info">
                  <p className="product-card__brand">
                    {product.brand || product.category || "Laced Up"}
                  </p>
                  <h3>{product.name}</h3>
                  <p className="admin-item__meta">
                    <span className="product-card__price">
                      {formatPrice(product.price)}
                    </span>{" "}
                    · Stock: {product.stock ?? 0}
                  </p>
                </div>
                <div className="admin-item__actions">
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => handleEdit(product)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn--danger"
                    disabled={deletingId === product._id}
                    onClick={() => handleDelete(product._id)}
                  >
                    {deletingId === product._id ? "Deleting…" : "Delete"}
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </main>
  );
}
