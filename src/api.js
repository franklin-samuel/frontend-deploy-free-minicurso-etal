const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(typeof body.detail === "string" ? body.detail : "Dados inválidos");
  }
  return response.status === 204 ? null : response.json();
}

export const listItems = ({ kind, status } = {}) => {
  const params = new URLSearchParams();
  if (kind) params.set("kind", kind);
  if (status) params.set("status", status);
  return request(`/items?${params}`);
};

export const createItem = (data) =>
  request("/items", { method: "POST", body: JSON.stringify(data) });

export const updateItem = (id, data) =>
  request(`/items/${id}`, { method: "PATCH", body: JSON.stringify(data) });

export const deleteItem = (id) => request(`/items/${id}`, { method: "DELETE" });
