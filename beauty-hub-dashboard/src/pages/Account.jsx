import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { recentSales } from '../Data/mockData';

export default function Account({ cart, setCart, user, setUser }) {
  const [tab, setTab] = useState('login');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [regForm, setRegForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!loginForm.email || !loginForm.password) { setError('Please fill all fields.'); return; }
    setUser({ name: loginForm.email.split('@')[0], email: loginForm.email });
    setError('');
  };

  const handleRegister = () => {
    if (!regForm.name || !regForm.email || !regForm.password) { setError('Please fill all fields.'); return; }
    setUser({ name: regForm.name, email: regForm.email });
    setError('');
  };

  const handleLogout = () => { setUser(null); setCart([]); };

  const cartTotal = cart.reduce((a, b) => a + b.price, 0);

  if (user) {
    return (
      <div className="site-layout">
        <Navbar cartCount={cart.length} user={user} onLogout={handleLogout} />
        <div className="section">
          <p className="section-label">My Account</p>
          <h1 className="section-title">Welcome, {user.name}</h1>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 8 }}>

            {/* Cart */}
            <div className="card">
              <h3 style={{ fontSize: 14, color: '#C9A84C', marginBottom: 16 }}> My Cart ({cart.length})</h3>
              {cart.length === 0
                ? <p style={{ color: '#9A9590', fontSize: 13 }}>Your cart is empty.</p>
                : <>
                  {cart.map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #2A2520', fontSize: 13 }}>
                      <span>{item.image} {item.name}</span>
                      <span style={{ color: '#C9A84C' }}>{item.price.toLocaleString()}</span>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontWeight: 700 }}>
                    <span>Total</span>
                    <span style={{ color: '#C9A84C', fontSize: 16 }}>{cartTotal.toLocaleString()} FCFA</span>
                  </div>
                  <button className="btn btn-primary" style={{ width: '100%', marginTop: 14, fontSize: 13 }}
                    onClick={() => { alert('Order placed! Thank you.'); setCart([]); }}>
                    Place Order
                  </button>
                </>
              }
            </div>

            {/* Order history */}
            <div className="card">
              <h3 style={{ fontSize: 14, color: '#C9A84C', marginBottom: 16 }}> Order History</h3>
              {recentSales.slice(0, 4).map(s => (
                <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #2A2520', fontSize: 13 }}>
                  <div>
                    <div style={{ fontWeight: 500 }}>{s.product}</div>
                    <div style={{ fontSize: 11, color: '#9A9590' }}>{s.date} · qty {s.qty}</div>
                  </div>
                  <span style={{ color: '#C9A84C', fontWeight: 600 }}>{s.total.toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Profile */}
            <div className="card">
              <h3 style={{ fontSize: 14, color: '#C9A84C', marginBottom: 16 }}> Profile</h3>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input defaultValue={user.name} />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input defaultValue={user.email} />
              </div>
              <button className="btn btn-primary" style={{ fontSize: 13 }}>Save Changes</button>
            </div>

            {/* Logout */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 40 }}></span>
              <p style={{ color: '#9A9590', fontSize: 13, textAlign: 'center' }}>
                You are signed in as<br /><strong style={{ color: '#F5F0E8' }}>{user.email}</strong>
              </p>
              <button className="btn btn-outline" onClick={handleLogout} style={{ fontSize: 13 }}>
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="site-layout">
      <Navbar cartCount={cart.length} />
      <div className="section" style={{ maxWidth: 480, paddingTop: 80 }}>
        <p className="section-label">Customer Portal</p>
        <h1 className="section-title" style={{ fontSize: 30 }}>My Account</h1>

        <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
          <button onClick={() => setTab('login')} className={tab === 'login' ? 'btn btn-primary' : 'btn btn-outline'} style={{ fontSize: 13 }}>Sign In</button>
          <button onClick={() => setTab('register')} className={tab === 'register' ? 'btn btn-primary' : 'btn btn-outline'} style={{ fontSize: 13 }}>Create Account</button>
        </div>

        {error && <p style={{ color: '#D4698A', fontSize: 13, marginBottom: 16 }}>{error}</p>}

        {tab === 'login' ? (
          <div className="card">
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" placeholder="your@email.com" value={loginForm.email}
                onChange={e => setLoginForm({ ...loginForm, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input type="password" placeholder="••••••••" value={loginForm.password}
                onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} />
            </div>
            <button className="btn btn-primary" style={{ width: '100%', fontSize: 14, padding: '10px' }} onClick={handleLogin}>
              Sign In
            </button>
          </div>
        ) : (
          <div className="card">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input placeholder="Your name" value={regForm.name}
                onChange={e => setRegForm({ ...regForm, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" placeholder="your@email.com" value={regForm.email}
                onChange={e => setRegForm({ ...regForm, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input type="password" placeholder="••••••••" value={regForm.password}
                onChange={e => setRegForm({ ...regForm, password: e.target.value })} />
            </div>
            <button className="btn btn-primary" style={{ width: '100%', fontSize: 14, padding: '10px' }} onClick={handleRegister}>
              Create Account
            </button>
          </div>
        )}
      </div>
    </div>
  );
}