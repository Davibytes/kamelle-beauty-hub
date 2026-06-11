import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Public website pages
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Booking from './pages/Booking';
import Account from './pages/Account';

export default function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public website routes */}
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home cart={cart} setCart={setCart} user={user} />} />
        <Route path="/catalog" element={<Catalog cart={cart} setCart={setCart} />} />
        <Route path="/booking" element={<Booking cart={cart} user={user} />} />
        <Route path="/account" element={<Account cart={cart} setCart={setCart} user={user} setUser={setUser} />} />

        {/* Redirect any unknown routes to home */}
        <Route path="*" element={<Navigate to="/home" />} />
      </Routes>
    </BrowserRouter>
  );
}