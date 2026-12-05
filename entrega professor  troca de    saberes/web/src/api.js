const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data =
    response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok)
    throw new Error(data?.error || "Não foi possível concluir a solicitação.");
  return data;
}

export const api = {
  users: () => request("/users"),
  createUser: (body) =>
    request("/users", { method: "POST", body: JSON.stringify(body) }),
  skills: (type) => request(`/skills${type ? `?type=${type}` : ""}`),
  createSkill: (body) =>
    request("/skills", { method: "POST", body: JSON.stringify(body) }),
  plans: () => request("/plans"),
  checkout: body => request("/plans/orders", { method: "POST", body: JSON.stringify(body) }),
  respond: (id, status) => request(`/exchanges/${id}/status`, {method:"PATCH", body:JSON.stringify({status})}),
  exchanges: memberId => request(memberId ? `/exchanges?memberId=${memberId}` : "/exchanges"),
  createExchange: (body) =>
    request("/exchanges", { method: "POST", body: JSON.stringify(body) }),
  recommend: (id) => request(`/ai/recommendations/${id}`, { method: "POST" }),
};
