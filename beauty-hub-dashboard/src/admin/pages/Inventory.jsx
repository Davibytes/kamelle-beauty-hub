import React, { useState } from 'react';
import { products as initialProducts } from '../../Data/mockData';

function getStatus(qty) {
  if (qty === 0) return { label: 'Out of Stock', cls: 'badge-danger' };
  if (qty < 10) return { label: 'Low Stock', cls: 'badge-warning' };
  return { label: 'In Stock', cls: 'badge-success' };
}

export default function Inventory() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', category: 'Hair Care', price: '', quantity: '' });

  const categories = ['All', 'Hair Care', 'Skincare', 'Makeup', 'Wellness'];

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || p.category === category;
    return matchSearch && matchCat;
  });

  const handleAdd = () => {
    if (!form.name || !form.price || !form.quantity) return;
    const newProduct = {
      id: products.length + 1,
      ...form,
      price: Number(form.price),
      quantity: Number(form.quantity),
      sold: 0,
    };
    setProducts([...products, newProduct]);
    setForm({ name: '', category: 'Hair Care', price: '', quantity: '' });
    setShowForm(false);
  };

  return (
    <div>
      <h1 className="page-title">Inventory</h1>
      <p className="page-subtitle">Manage products and stock levels</p>

      <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'center', flexWrap: 'wrap' }}>
        <input placeholder="Search products..." value={search}
          onChange={e => setSearch(e.target.value)} style={{ maxWidth: 240 }} />
        <select value={category} onChange={e => setCategory(e.target.value)} style={{ width: 140 }}>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <button className="btn btn-primary" style={{ marginLeft: 'auto' }}
          onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Product'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 13, color: '#C9A84C', marginBottom: 16 }}>New Product</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            <input placeholder="Product name" value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })} />
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              {['Hair Care', 'Skincare', 'Makeup', 'Wellness'].map(c => <option key={c}>{c}</option>)}
            </select>
            <input type="number" placeholder="Price (FCFA)" value={form.price}
              onChange={e => setForm({ ...form, price: e.target.value })} />
            <input type="number" placeholder="Quantity" value={form.quantity}
              onChange={e => setForm({ ...form, quantity: e.target.value })} />
          </div>
          <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={handleAdd}>
            Save Product
          </button>
        </div>
      )}

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price (FCFA)</th>
              <th>Stock</th>
              <th>Units Sold</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => {
              const s = getStatus(p.quantity);
              return (
                <tr key={p.id}>
                  <td style={{ fontWeight: 500 }}>{p.name}</td>
                  <td style={{ color: '#9A9590' }}>{p.category}</td>
                  <td style={{ color: '#C9A84C' }}>{p.price.toLocaleString()}</td>
                  <td>{p.quantity}</td>
                  <td style={{ color: '#4CAF82' }}>{p.sold}</td>
                  <td><span className={`badge ${s.cls}`}>{s.label}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p style={{ color: '#9A9590', textAlign: 'center', padding: 24, fontSize: 13 }}>No products found.</p>
        )}
      </div>
    </div>
  );
}
