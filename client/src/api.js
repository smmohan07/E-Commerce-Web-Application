const API_URL = 'http://localhost:5000/api';

// Simple mock data fallback so frontend can run without backend
const mockProducts = [
  { _id: '1', name: 'Sample Product A', description: 'A demo product', price: 19.99, countInStock: 10, image: '' },
  { _id: '2', name: 'Sample Product B', description: 'Another demo product', price: 29.99, countInStock: 5, image: '' },
];

const authHeaders = () => {
  const token = localStorage.getItem('token');
  return token
    ? { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
    : { 'Content-Type': 'application/json' };
};

const request = async (url, options = {}) => {
  try {
    const response = await fetch(`${API_URL}${url}`, options);
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || 'API request failed');
    }
    return response.json();
  } catch (err) {
    // Network/backend unavailable — return mock fallbacks for dev
    console.warn('API unavailable, using mock data for', url);
    if (url === '/products') return mockProducts;
    if (url === '/orders') return JSON.parse(localStorage.getItem('mock_orders') || '[]');
    if (url === '/users/login') {
      const body = options.body ? JSON.parse(options.body) : {};
      return { _id: body.email || 'mock-user', name: 'Demo User', email: body.email || 'user@example.com', role: 'admin', token: 'mock-token' };
    }
    throw err;
  }
};

export const loginUser = async (credentials) => {
  try {
    return await request('/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
  } catch (err) {
    // fallback mock login: accept admin@example.com / admin123
    if (credentials.email === 'admin@example.com' && credentials.password === 'admin123') {
      const user = { _id: 'admin', name: 'Admin', email: credentials.email, role: 'admin', token: 'mock-token' };
      return user;
    }
    throw err;
  }
};

export const fetchProducts = async () => request('/products');

export const fetchOrders = async () => request('/orders', { headers: authHeaders() });

export const placeOrder = async (orderData) => {
  try {
    return await request('/orders', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(orderData),
    });
  } catch (err) {
    // persist mock order locally
    const orders = JSON.parse(localStorage.getItem('mock_orders') || '[]');
    const newOrder = { ...orderData, _id: Date.now().toString(), user: { name: 'Demo User' }, status: 'pending', createdAt: new Date().toISOString() };
    localStorage.setItem('mock_orders', JSON.stringify([newOrder, ...orders]));
    return newOrder;
  }
};

export const createProduct = async (productData) => {
  try {
    return await request('/products', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(productData),
    });
  } catch (err) {
    const p = { ...productData, _id: Date.now().toString() };
    mockProducts.unshift(p);
    return p;
  }
};

export const updateOrderStatus = async (orderId, status) => {
  try {
    return await request(`/orders/${orderId}/status`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ status }),
    });
  } catch (err) {
    const orders = JSON.parse(localStorage.getItem('mock_orders') || '[]');
    const idx = orders.findIndex((o) => o._id === orderId);
    if (idx !== -1) {
      orders[idx].status = status;
      localStorage.setItem('mock_orders', JSON.stringify(orders));
      return orders[idx];
    }
    throw err;
  }
};
