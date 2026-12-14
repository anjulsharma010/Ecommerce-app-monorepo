import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  createProduct,
  fetchProductById,
  updateProduct,
} from "../api/products.js";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  brand: "",
  category: "sneakers",
  images: "",
  sizes: "",
  stock: "0",
  isActive: true,
};

function toFormState(product) {
  return {
    name: product.name || "",
    description: product.description || "",
    price: String(product.price ?? ""),
    brand: product.brand || "",
    category: product.category || "sneakers",
    images: (product.images || []).join(", "),
    sizes: (product.sizes || []).join(", "),
    stock: String(product.stock ?? 0),
    isActive: product.isActive !== false,
  };
}

function toPayload(form) {
  return {
    name: form.name.trim(),
    description: form.description.trim(),
    price: Number(form.price),
    brand: form.brand.trim(),
    category: form.category.trim() || "sneakers",
    images: form.images
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    sizes: form.sizes
      .split(",")
      .map((item) => Number(item.trim()))
      .filter((n) => !Number.isNaN(n)),
    stock: Number(form.stock) || 0,
    isActive: Boolean(form.isActive),
  };
}

export default function ProductFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEdit) return;

    let alive = true;
    fetchProductById(id)
      .then((product) => {
        if (alive) setForm(toFormState(product));
      })
      .catch((err) => {
        if (alive) setError(err.message);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [id, isEdit]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload = toPayload(form);
      if (!payload.name || Number.isNaN(payload.price)) {
        throw new Error("Name and valid price are required");
      }

      if (isEdit) {
        await updateProduct(id, payload);
      } else {
        await createProduct(payload);
      }
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <section className="panel">
        <p className="status">Loading product…</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <header className="panel__header">
        <div>
          <h1>{isEdit ? "Edit product" : "Add product"}</h1>
          <p>{isEdit ? "Update fields and save." : "Create a new catalog item."}</p>
        </div>
        <Link to="/" className="btn btn--ghost">
          Back
        </Link>
      </header>

      {error && <p className="status status--error">{error}</p>}

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>

        <label>
          Description
          <textarea
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
          />
        </label>

        <div className="form__row">
          <label>
            Price (INR)
            <input
              name="price"
              type="number"
              min="0"
              step="1"
              value={form.price}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Stock
            <input
              name="stock"
              type="number"
              min="0"
              value={form.stock}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="form__row">
          <label>
            Brand
            <input name="brand" value={form.brand} onChange={handleChange} />
          </label>
          <label>
            Category
            <input name="category" value={form.category} onChange={handleChange} />
          </label>
        </div>

        <label>
          Image URLs (comma separated)
          <textarea
            name="images"
            rows={3}
            value={form.images}
            onChange={handleChange}
            placeholder="https://..., https://..."
          />
        </label>

        <label>
          Sizes (comma separated)
          <input
            name="sizes"
            value={form.sizes}
            onChange={handleChange}
            placeholder="7, 8, 9, 10"
          />
        </label>

        <label className="checkbox">
          <input
            name="isActive"
            type="checkbox"
            checked={form.isActive}
            onChange={handleChange}
          />
          Active
        </label>

        <button type="submit" className="btn btn--primary" disabled={saving}>
          {saving ? "Saving…" : isEdit ? "Save changes" : "Create product"}
        </button>
      </form>
    </section>
  );
}
