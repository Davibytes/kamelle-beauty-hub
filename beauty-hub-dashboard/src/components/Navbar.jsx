import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

export default function Navbar({ cartCount = 0, user, onLogout }) {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <NavLink to="/home" className="navbar-logo">
        KAMELLE BEAUTY MALL <span>CAMEROON</span>
      </NavLink>

      <ul className="navbar-links">
        <li><NavLink to="/home">Home</NavLink></li>
        <li><NavLink to="/catalog">Shop</NavLink></li>
        <li><NavLink to="/booking">Book</NavLink></li>
        <li><NavLink to="/account">Account</NavLink></li>
      </ul>

      <div className="navbar-actions">
        <button className="btn btn-outline" style={{ position: 'relative', padding: '6px 14px', fontSize: 13 }}
          onClick={() => navigate('/catalog')}>
          [Cart] Cart
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
        {user
          ? <button className="btn btn-outline" onClick={onLogout} style={{ fontSize: 13 }}>Sign Out</button>
          : <button className="btn btn-primary" onClick={() => navigate('/account')} style={{ fontSize: 13 }}>Sign In</button>
        }
      </div>
    </nav>
  );
}