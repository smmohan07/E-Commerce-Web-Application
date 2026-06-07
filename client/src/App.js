import React, { useEffect, useState, useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { loginUser, fetchProducts, placeOrder, fetchOrders, createProduct } from './api';
import Login from './components/Login';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import OrderHistory from './components/OrderHistory';

const AppContent = () => {
  const { user, setUser } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');

  const loadProducts = async () => {
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadOrders = async () => {
    if (!user) return;
    try {
      const data = await fetchOrders();
      setOrders(data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, [user]);

  const handleLogin = async (credentials) => {
    const data = await loginUser(credentials);
    setUser(data);
    setMessage('Logged in successfully');
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    setOrders([]);
    setMessage('Logged out');
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item._id === product._id);
    if (existing) {
      setCart(cart.map((item) => (item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item)));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateCartItem = (productId, quantity) => {
    setCart(cart.map((item) => (item._id === productId ? { ...item, quantity } : item)).filter((item) => item.quantity > 0));
  };

  const checkout = async () => {
    if (!user) {
      setMessage('Login to place an order');
      return;
    }
    if (cart.length === 0) {
      setMessage('Cart is empty');
      return;
    }
    const orderData = {
      orderItems: cart.map((item) => ({ product: item._id, name: item.name, quantity: item.quantity, price: item.price })),
      shippingAddress: 'Default shipping address',
      paymentMethod: 'Online',
      totalPrice: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    };
    try {
      await placeOrder(orderData);
      setCart([]);
      setMessage('Order placed successfully');
      loadOrders();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const addProduct = async (product) => {
    try {
      await createProduct(product);
      setMessage('Product created');
      loadProducts();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: 1100, margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>E-Commerce Store</h1>
        <div>
          {user ? (
            <>
              <span style={{ marginRight: 16 }}>Welcome, {user.name} ({user.role})</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <span>Please login</span>
          )}
        </div>
      </header>

      {message && <div style={{ margin: '12px 0', color: 'green' }}>{message}</div>}

      {!user && <Login onLogin={handleLogin} />}

      {user && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginTop: 20 }}>
            <div>
              <ProductList products={products} onAddToCart={addToCart} />
              {user.role === 'admin' && (
                <div style={{ marginTop: 24, padding: 16, border: '1px solid #ddd', borderRadius: 8 }}>
                  <h2>Add Product</h2>
                  <AdminCreateProduct onCreate={addProduct} />
                </div>
              )}
            </div>
            <Cart cart={cart} onUpdateQuantity={updateCartItem} onCheckout={checkout} />
          </div>

          <OrderHistory orders={orders} />
        </>
      )}
    </div>
  );
};

const AdminCreateProduct = ({ onCreate }) => {
  const [form, setForm] = useState({ name: '', description: '', price: 0, countInStock: 0, image: '' });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onCreate({ ...form, price: Number(form.price), countInStock: Number(form.countInStock) });
      }}
    >
      <div style={{ marginBottom: 8 }}>
        <input value={form.name} placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} required style={{ width: '100%', padding: 8 }} />
      </div>
      <div style={{ marginBottom: 8 }}>
        <textarea value={form.description} placeholder="Description" onChange={(e) => setForm({ ...form, description: e.target.value })} required style={{ width: '100%', padding: 8, minHeight: 64 }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
        <input type="number" value={form.price} placeholder="Price" onChange={(e) => setForm({ ...form, price: e.target.value })} required style={{ padding: 8 }} />
        <input type="number" value={form.countInStock} placeholder="Stock" onChange={(e) => setForm({ ...form, countInStock: e.target.value })} required style={{ padding: 8 }} />
      </div>
      <div style={{ marginBottom: 8 }}>
        <input value={form.image} placeholder="Image URL" onChange={(e) => setForm({ ...form, image: e.target.value })} style={{ width: '100%', padding: 8 }} />
      </div>
      <button type="submit">Create Product</button>
    </form>
  );
};

const App = () => (
  <AuthProvider>
    <AppContent />
  </AuthProvider>
);

export default App;
