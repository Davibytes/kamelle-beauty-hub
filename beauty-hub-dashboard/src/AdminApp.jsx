import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Admin components
import Sidebar from './admin/components/Sidebar';
import Login from './admin/pages/Login';
import Dashboard from './admin/pages/Dashboard';
import Inventory from './admin/pages/Inventory';
import Sales from './admin/pages/Sales';
import ProtectedRoute from './admin/ProtectedRoute';

function AdminLayout({ admin, onLogout }) {
  return (
    <div className="app-layout">
      <Sidebar admin={admin} onLogout={onLogout} />
      <main className="main-content">
        <Routes>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="sales" element={<Sales />} />
          <Route index element={<Navigate to="dashboard" />} />
        </Routes>
      </main>
    </div>
  );
}

export default function AdminApp() {
  const [admin, setAdmin] = useState(null);

  const handleLogin = (adminData) => {
    setAdmin(adminData);
  };

  const handleLogout = () => {
    setAdmin(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Login route */}
        <Route path="/admin/login" element={<Login onLogin={handleLogin} />} />

        {/* Protected admin dashboard routes */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute isAuthenticated={admin !== null}>
              <AdminLayout admin={admin} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />

        {/* Redirect any unknown routes to admin login */}
        <Route path="*" element={<Navigate to="/admin/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
