import React from 'react';

export default function StatCard({ label, value, sub, subColor = '#4CAF82', valueColor = '#C9A84C' }) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ fontSize: 11, color: '#9A9590', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
        {label}
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, color: valueColor }}>
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: 11, color: subColor }}>
          {sub}
        </div>
      )}
    </div>
  );
}
