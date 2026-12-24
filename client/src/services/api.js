// Small wrapper around the Express API.
// In development Vite proxies /api to http://localhost:5000.
const BASE = import.meta.env.VITE_API_URL || '';

async function request(path, { method = 'GET', body, password } = {}) {
  try {
    const res = await fetch(`${BASE}${path}`, {
      method,
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(password ? { 'x-admin-password': password } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    return { status: res.status, ok: res.ok, ...data };
  } catch {
    return { status: 0, ok: false, error: 'Cannot reach the server. Is it running?' };
  }
}

export async function sendMessage(data) {
  const res = await request('/api/contact', { method: 'POST', body: data });
  if (res.ok) return { ok: true };
  // 0 = no server, 503 = no database yet, 404/5xx = static host without an API.
  if ([0, 503, 404].includes(res.status) || res.status >= 502) return { ok: false, fallback: true };
  return { ok: false, error: res.error };
}

export const getSettings = () => request('/api/settings');

export const adminLogin = (password) => request('/api/settings/login', { method: 'POST', password });

export const saveResume = (password, driveLink) =>
  request('/api/settings/resume', { method: 'PUT', body: { driveLink }, password });

export const resetResume = (password) => request('/api/settings/resume', { method: 'DELETE', password });
