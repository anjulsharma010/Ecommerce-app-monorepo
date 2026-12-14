const API_URL = import.meta.env.VITE_API_URL || "http://localhost:1008";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    throw new Error(json.message || "Request failed");
  }
  return json;
}

export async function fetchProducts() {
  const json = await request("/api/products");
  return json.data || [];
}

export async function fetchProductById(id) {
  const json = await request(`/api/products/${id}`);
  return json.data;
}

export async function createProduct(payload) {
  const json = await request("/api/products", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return json.data;
}

export async function updateProduct(id, payload) {
  const json = await request(`/api/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
  return json.data;
}

export async function deleteProduct(id) {
  const json = await request(`/api/products/${id}`, {
    method: "DELETE",
  });
  return json.data;
}
