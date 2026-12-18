const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1008";

async function request(path) {
  const res = await fetch(`${API_URL}${path}`, {
    next: { revalidate: 30 },
  });
  const json = await res.json();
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

async function adminProductRequest(path, { method, token, body } = {}) {
  const headers = {
    Authorization: `Bearer ${token}`,
  };
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    throw new Error(json.message || "Request failed");
  }
  return json.data;
}

export async function fetchProductsNoStore() {
  const res = await fetch(`${API_URL}/api/products`, { cache: "no-store" });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    throw new Error(json.message || "Failed to load products");
  }
  return json.data || [];
}

export async function createProduct(token, payload) {
  return adminProductRequest("/api/products", {
    method: "POST",
    token,
    body: payload,
  });
}

export async function updateProduct(token, id, payload) {
  return adminProductRequest(`/api/products/${id}`, {
    method: "PUT",
    token,
    body: payload,
  });
}

export async function deleteProduct(token, id) {
  return adminProductRequest(`/api/products/${id}`, {
    method: "DELETE",
    token,
  });
}
