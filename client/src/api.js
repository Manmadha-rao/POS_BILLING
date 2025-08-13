const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function login(username, password) {
  const res = await fetch(`${API}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Login failed');
  return json;
}

export async function fetchCategories() {
  const res = await fetch(`${API}/api/items/categories`);
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}

export async function fetchItems(category) {
  const q = category ? `?category=${encodeURIComponent(category)}` : '';
  const res = await fetch(`${API}/api/items${q}`);
  if (!res.ok) throw new Error('Failed to fetch items');
  return res.json();
}

export async function saveBill(token, billPayload) {
  const res = await fetch(`${API}/api/bills`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(billPayload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to save bill');
  return json;
}
