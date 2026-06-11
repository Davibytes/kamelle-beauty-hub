import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Default admin credentials
  const ADMIN_EMAIL = 'admin@beautyhub.cm';
  const ADMIN_PASSWORD = 'admin123';

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate authentication delay
    setTimeout(() => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        onLogin({ email, name: 'Admin User' });
        navigate('/admin/dashboard');
      } else {
        setError('Invalid email or password. Try admin@beautyhub.cm / admin123');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0A0A0A',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        width: '100%',
        maxWidth: 420,
        background: '#141414',
        borderRadius: 12,
        border: '1px solid #2A2520',
        padding: 40,
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      }}>
        {/* Header */}
        <div style={{ marginBottom: 32, textAlign: 'center' }}>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 28,
            fontWeight: 600,
            color: '#C9A84C',
            marginBottom: 8,
          }}>
            BEAUTY HUB
          </div>
          <div style={{
            fontSize: 13,
            color: '#D4698A',
            letterSpacing: 2,
            marginBottom: 24,
          }}>
            ADMIN PORTAL
          </div>
          <div style={{
            height: 2,
            background: '#C9A84C',
            width: 60,
            margin: '0 auto',
          }}></div>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin}>
          {/* Email Input */}
          <div style={{ marginBottom: 20 }}>
            <label style={{
              display: 'block',
              fontSize: 12,
              fontWeight: 600,
              color: '#9A9590',
              marginBottom: 8,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@beautyhub.cm"
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: '#0A0A0A',
                border: '1px solid #2A2520',
                borderRadius: 8,
                color: '#F5F0E8',
                fontSize: 14,
                fontFamily: 'Arial, sans-serif',
                outline: 'none',
                transition: 'all 0.2s',
                opacity: loading ? 0.5 : 1,
              }}
              onFocus={(e) => e.target.style.borderColor = '#C9A84C'}
              onBlur={(e) => e.target.style.borderColor = '#2A2520'}
            />
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: 28 }}>
            <label style={{
              display: 'block',
              fontSize: 12,
              fontWeight: 600,
              color: '#9A9590',
              marginBottom: 8,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: '#0A0A0A',
                border: '1px solid #2A2520',
                borderRadius: 8,
                color: '#F5F0E8',
                fontSize: 14,
                fontFamily: 'Arial, sans-serif',
                outline: 'none',
                transition: 'all 0.2s',
                opacity: loading ? 0.5 : 1,
              }}
              onFocus={(e) => e.target.style.borderColor = '#C9A84C'}
              onBlur={(e) => e.target.style.borderColor = '#2A2520'}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div style={{
              padding: 12,
              background: '#7C2D12',
              border: '1px solid #D4698A',
              borderRadius: 6,
              fontSize: 12,
              color: '#FECACA',
              marginBottom: 20,
            }}>
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px 16px',
              background: loading ? '#8B6F47' : '#C9A84C',
              color: loading ? '#9A9590' : '#0A0A0A',
              border: 'none',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}
            onMouseEnter={(e) => !loading && (e.target.style.background = '#D4A574')}
            onMouseLeave={(e) => !loading && (e.target.style.background = '#C9A84C')}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Demo Credentials */}
        <div style={{
          marginTop: 28,
          padding: '16px',
          background: '#1E1E1E',
          borderRadius: 8,
          fontSize: 11,
          color: '#9A9590',
          lineHeight: 1.6,
        }}>
          <div style={{ color: '#C9A84C', fontWeight: 600, marginBottom: 6 }}>Demo Credentials:</div>
          <div>Email: <strong style={{ color: '#F5F0E8' }}>admin@beautyhub.cm</strong></div>
          <div>Password: <strong style={{ color: '#F5F0E8' }}>admin123</strong></div>
        </div>

        {/* Footer */}
        <div style={{
          marginTop: 24,
          textAlign: 'center',
          fontSize: 11,
          color: '#6B7280',
        }}>
          Authorized Personnel Only
        </div>
      </div>
    </div>
  );
}
