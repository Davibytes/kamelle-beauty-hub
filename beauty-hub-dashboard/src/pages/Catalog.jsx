import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { catalogProducts } from '../Data/mockData';

export default function Catalog({ cart, setCart }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [added, setAdded] = useState(null);
  const navigate = useNavigate();

  const categories = ['All', 'Hair Care', 'Skincare', 'Makeup', 'Wellness'];

  const filtered = catalogProducts.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || p.category === category;
    return matchSearch && matchCat;
  });

  const addToCart = (product) => {
    if (!product.inStock) return;
    setCart(prev => [...prev, product]);
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1500);
  };

  return (
    <div className="site-layout">
      <Navbar cartCount={cart.length} />

      <div className="section">
        <p className="section-label">Online Store</p>
        <h1 className="section-title">Shop Products</h1>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap', alignItems: 'center' }}>
          <input placeholder="Search products..." value={search}
            onChange={e => setSearch(e.target.value)} style={{ maxWidth: 260 }} />
          <div style={{ display: 'flex', gap: 8 }}>
            {categories.map(c => (
              <button key={c}
                onClick={() => setCategory(c)}
                className={category === c ? 'btn btn-primary' : 'btn btn-outline'}
                style={{ fontSize: 12, padding: '6px 14px' }}>
                {c}
              </button>
            ))}
          </div>
          {cart.length > 0 && (
            <button className="btn btn-outline" onClick={() => navigate('/account')}
              style={{ marginLeft: 'auto', fontSize: 12 }}>
              [Cart] {cart.length} item{cart.length > 1 ? 's' : ''} in cart
            </button>
          )}
        </div>

        {/* Grid */}
        <div className="product-grid">
          {filtered.map(p => (
            <div className="product-card" key={p.id}>
              <div className="product-card-img">{p.image}</div>
              <div className="product-card-body">
                <div className="product-card-name">{p.name}</div>
                <div className="product-card-cat">{p.category}</div>
                <p style={{ fontSize: 12, color: '#9A9590', lineHeight: 1.6, marginBottom: 8 }}>{p.description}</p>
                <div className="stars">{'[*]'.repeat(Math.floor(p.rating))}
                  <span style={{ color: '#9A9590', fontSize: 11 }}> {p.rating} ({p.reviews})</span>
                </div>
                <div className="product-card-footer" style={{ marginTop: 12 }}>
                  <span className="product-price">{p.price.toLocaleString()} FCFA</span>
                  <button
                    className={`btn ${added === p.id ? 'btn-outline' : 'btn-primary'}`}
                    style={{ fontSize: 11, padding: '5px 12px' }}
                    disabled={!p.inStock}
                    onClick={() => addToCart(p)}>
                    {!p.inStock ? 'Sold Out' : added === p.id ? '[/] Added' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p style={{ textAlign: 'center', color: '#9A9590', padding: '48px 0' }}>No products found.</p>
        )}
      </div>
    </div>
  );
}