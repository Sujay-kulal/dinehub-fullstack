/**
 * DineHub — REST API Client
 * Thin fetch wrapper ready to connect to an ASP.NET Core backend.
 */

const API_BASE = 'http://localhost:5128/api'; // Pointing to local ASP.NET Core API

const defaultHeaders = () => ({
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  ...(localStorage.getItem('dh_token')
    ? { 'Authorization': `Bearer ${localStorage.getItem('dh_token')}` }
    : {})
});

async function request(method, endpoint, body = null, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const config = {
    method,
    headers: { ...defaultHeaders(), ...(options.headers || {}) },
    ...(body ? { body: JSON.stringify(body) } : {})
  };

  const res = await fetch(url, config);

  if (res.status === 401) {
    localStorage.removeItem('dh_token');
    window.location.href = '/login.html';
    return;
  }

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || `HTTP ${res.status}`);
  }

  if (res.status === 204) return null;
  return res.json();
}

export const Api = {
  get:    (endpoint, options)       => request('GET',    endpoint, null, options),
  post:   (endpoint, body, options) => request('POST',   endpoint, body, options),
  put:    (endpoint, body, options) => request('PUT',    endpoint, body, options),
  patch:  (endpoint, body, options) => request('PATCH',  endpoint, body, options),
  delete: (endpoint, options)       => request('DELETE',  endpoint, null, options),

  /* ── Restaurants ── */
  restaurants: {
    list:   (params) => request('GET', `/restaurants?${new URLSearchParams(params)}`),
    get:    (id)     => request('GET', `/restaurants/${id}`),
    search: (q)      => request('GET', `/restaurants/search?q=${encodeURIComponent(q)}`),
    featured:()      => request('GET', `/restaurants/featured`),
  },

  /* ── Menus ── */
  menus: {
    get:    (restaurantId) => request('GET', `/restaurants/${restaurantId}/menu`),
  },

  /* ── Orders ── */
  orders: {
    create: (body)   => request('POST', '/orders', body),
    get:    (id)     => request('GET',  `/orders/${id}`),
    list:   ()       => request('GET',  '/orders/my'),
    track:  (id)     => request('GET',  `/orders/${id}/track`),
  },

  /* ── Reservations ── */
  reservations: {
    create: (body) => request('POST', '/reservations', body),
    list:   ()     => request('GET',  '/reservations/my'),
    cancel: (id)   => request('DELETE', `/reservations/${id}`),
  },

  /* ── Auth ── */
  auth: {
    login:    (body) => request('POST', '/auth/login',    body),
    register: (body) => request('POST', '/auth/register', body),
    logout:   ()     => request('POST', '/auth/logout'),
    me:       ()     => request('GET',  '/auth/me'),
  },

  /* ── Reviews ── */
  reviews: {
    list:   (restaurantId) => request('GET',  `/restaurants/${restaurantId}/reviews`),
    create: (restaurantId, body) => request('POST', `/restaurants/${restaurantId}/reviews`, body),
  },

  /* ── Offers ── */
  offers: {
    list:  ()   => request('GET', '/offers'),
    apply: (code, orderId) => request('POST', '/offers/apply', { code, orderId }),
  },
};
