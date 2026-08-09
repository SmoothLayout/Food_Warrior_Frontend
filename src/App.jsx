import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MenuView from './components/MenuView';
import CartView from './components/CartView';
import OrdersView from './components/OrdersView';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer'; // Import the new Footer component
import API from './api';

export default function App() {
  const [activeTab, setActiveTab] = useState('menu');
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null); 
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Persistence Hook: Restore session indicators automatically on load
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Fetch orders when user profile logs in
  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await API.get('/orders');
      setOrders(response.data);
    } catch (err) {
      console.error("Error retrieving historical logs from database:", err);
    }
  };

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const calculateTotal = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const placeOrder = async () => {
  if (cart.length === 0) return;

  if (!user) {
    setIsAuthOpen(true);
    return;
  }

  try {
    const orderPayload = {
      items: cart.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        price: i.price,
      })),
      total: calculateTotal(),
    };

    const response = await API.post('/payment/initialize', {
      email: user.email,
      amount: orderPayload.total,
      items: orderPayload.items,
    });

    const { authorization_url } = response.data;

    if (!authorization_url) {
      throw new Error('Paystack payment link was not returned.');
    }

    // Redirect customer to Paystack
    window.location.href = authorization_url;

  } catch (err) {
    console.error('Payment initialization error:', err);

    alert(
      err.response?.data?.error ||
      'Unable to start payment. Please try again.'
    );
  }
};

  const handleLogOut = () => {
    localStorage.clear();
    setUser(null);
    setCart([]);
    setOrders([]);
    setActiveTab('menu');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased flex flex-col justify-between">
      <div>
        <Navbar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
          ordersCount={orders.length}
          user={user}
          onLogOut={handleLogOut}
          onOpenAuth={() => setIsAuthOpen(true)}
        />

        <main className="max-w-6xl mx-auto px-4 py-8">
          {activeTab === 'menu' && <MenuView addToCart={addToCart} />}
          
          {activeTab === 'cart' && (
            <CartView 
              cart={cart} 
              updateQuantity={updateQuantity} 
              removeFromCart={removeFromCart} 
              calculateTotal={calculateTotal} 
              placeOrder={placeOrder} 
              setActiveTab={setActiveTab}
            />
          )}
          
          {activeTab === 'orders' && <OrdersView orders={orders} />}
        </main>
      </div>

      {/* Mount Footer layout securely below the main wrapper elements block */}
      <Footer />

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onAuthSuccess={(userData) => setUser(userData)} 
      />
    </div>
  );
}
