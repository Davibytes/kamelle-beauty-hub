import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Attach token to every request automatically
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('kamilleUser') || '{}');
  if (user.token) config.headers.Authorization = `Bearer ${user.token}`;
  return config;
});

// ── AUTH ──────────────────────────────────────────────
export const loginUser    = (data) => API.post('/auth/login', data);
export const registerUser = (data) => API.post('/auth/register', data);

// ── PRODUCTS ──────────────────────────────────────────
export const getProducts   = (params) => API.get('/products', { params });
export const createProduct = (data)   => API.post('/products', data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id)     => API.delete(`/products/${id}`);

// ── SALES ─────────────────────────────────────────────
export const getSales      = ()       => API.get('/sales');
export const getAnalytics  = ()       => API.get('/sales/analytics');
export const recordSale    = (data)   => API.post('/sales', data);

// ── BOOKINGS ──────────────────────────────────────────
export const createBooking = (data)   => API.post('/bookings', data);
export const getBookings   = ()       => API.get('/bookings');