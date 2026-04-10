const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const getToken = () => localStorage.getItem('token') || '';
export const getApiBase = () => API_BASE;
export const isAuthenticated = () => Boolean(getToken());

export function resolveProductImage(image) {
  if (!image) return '';
  if (/^https?:\/\//i.test(image)) return image;
  const base = API_BASE.replace(/\/api\/?$/, '');
  return `${base}/uploads/${image}`;
}

export async function apiRequest(path, options = {}) {
  const token = getToken();
  const headers = {
    ...(options.headers || {})
  };

  if (!options.skipJson) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    body: options.skipJson ? options.body : options.body ? JSON.stringify(options.body) : undefined
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}
