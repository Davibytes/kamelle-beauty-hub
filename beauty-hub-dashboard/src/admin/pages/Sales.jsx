import React, { useState } from 'react';
import { recentSales as initial, products } from '../../Data/mockData';

export default function Sales() {
  const [sales, setSales] = useState(initial);
  const [form, setForm] = useState({ product: products[0].name, qty: 1 });
  const [showForm, setShowForm] = useState(false);

  const totalRevenue = sales.reduce((a, b) => a + b.total, 0);

  const handleRecord = () => {
    const product = products.find(p => p.name === form.product);
    if (!product) return;
    const newSale = {
      id: `S${String(sales.length + 1).padStart(3, '0')}`,
      product: form.product,
      qty: Number(form.qty),
      total: product.price * Number(form.qty),
      date: new Date().toISOString().slice(0, 10),
      staff: 'Admin',
    };
    setSales([newSale, ...sales]);
    setShowForm(false);
  };

  return (
    <div>
      <h1 className="page-title">Sales</h1>
      <p className="page-subtitle">Record and track all transactions</p>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card">
          <div style={{ fontSize: 11, color: '#9A9590', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Sales</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#C9A84C', marginTop: 6 }}>
            {totalRevenue.toLocaleString()} FCFA
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: 11, color: '#9A9590', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Transactions</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#F5F0E8', marginTop: 6 }}>{sales.length}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: 11, color: '#9A9590', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Avg. Order</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#4CAF82', marginTop: 6 }}>
            {Math.round(totalRevenue / sales.length).toLocaleString()} FCFA
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Record Sale'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 13, color: '#C9A84C', marginBottom: 16 }}>New Sale</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, maxWidth: 480 }}>
            <select value={form.product} onChange={e => setForm({ ...form, product: e.target.value })}>
              {products.map(p => <option key={p.id}>{p.name}</option>)}
            </select>
            <input type="number" min="1" placeholder="Quantity" value={form.qty}
              onChange={e => setForm({ ...form, qty: e.target.value })} />
          </div>
          <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={handleRecord}>
            Record Sale
          </button>
        </div>
      )}

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Product</th><th>Qty</th><th>Total (FCFA)</th><th>Date</th><th>Staff</th>
            </tr>
          </thead>
          <tbody>
            {sales.map(s => (
              <tr key={s.id}>
                <td style={{ color: '#9A9590', fontFamily: 'monospace' }}>{s.id}</td>
                <td style={{ fontWeight: 500 }}>{s.product}</td>
                <td>{s.qty}</td>
                <td style={{ color: '#C9A84C', fontWeight: 600 }}>{s.total.toLocaleString()}</td>
                <td style={{ color: '#9A9590' }}>{s.date}</td>
                <td style={{ color: '#D4698A' }}>{s.staff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
