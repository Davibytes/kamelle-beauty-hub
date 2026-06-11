import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const links = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: '[D]' },
  { path: '/admin/inventory', label: 'Inventory', icon: '[I]' },
  { path: '/admin/sales', label: 'Sales', icon: '[S]' },
];

export default function Sidebar({ admin, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/admin/login');
  };

  return (
    <aside style={{
      width: 220, background: '#141414', borderRight: '1px solid #2A2520',
      padding: '24px 0', display: 'flex', flexDirection: 'column'
    }}>
      <div style={{ padding: '0 20px 24px', borderBottom: '1px solid #2A2520' }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: '#C9A84C', fontWeight: 600 }}>
          BEAUTY HUB
        </div>
        <div style={{ fontSize: 10, color: '#D4698A', letterSpacing: 2, marginTop: 2 }}>
          ADMIN PANEL
        </div>
      </div>
      <nav style={{ marginTop: 16, flex: 1 }}>
        {links.map(link => (
          <NavLink key={link.path} to={link.path} end={link.path === '/'}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 20px', textDecoration: 'none',
              fontSize: 13, fontWeight: 500,
              color: isActive ? '#C9A84C' : '#9A9590',
              background: isActive ? '#1E1E1E' : 'transparent',
              borderRight: isActive ? '2px solid #C9A84C' : '2px solid transparent',
              transition: 'all 0.15s',
            })}>
            <span style={{ fontSize: 16 }}>{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div style={{ padding: '16px 20px', borderTop: '1px solid #2A2520', borderBottom: '1px solid #2A2520', fontSize: 12 }}>
        <div style={{ color: '#9A9590', marginBottom: 6 }}>Logged in as</div>
        <div style={{ color: '#C9A84C', fontWeight: 600, marginBottom: 12 }}>{admin?.email || 'Admin'}</div>
        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            padding: '8px 12px',
            background: '#D4698A',
            color: '#0A0A0A',
            border: 'none',
            borderRadius: 6,
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => e.target.style.background = '#E88BA8'}
          onMouseLeave={(e) => e.target.style.background = '#D4698A'}
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}
