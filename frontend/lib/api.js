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
