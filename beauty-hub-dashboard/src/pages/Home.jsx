import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { catalogProducts, services, testimonials } from '../Data/mockData';

export default function Home({ cart, setCart, user }) {
  const navigate = useNavigate();

  return (
    <div className="site-layout">
      <Navbar cartCount={cart.length} user={user} />

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <p className="section-label">Yaounde, Cameroon</p>
          <h1 className="hero-title">
            Beauty, Wellness &<br /><span>Confidence</span><br />for Everyone.
          </h1>
          <p className="hero-sub">
            Central Africa's premier integrated beauty ecosystem. Premium salon services,
            spa treatments, fitness, retail, and a world-class beauty academy — all in one destination.
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-primary" style={{ fontSize: 14, padding: '10px 24px' }}
              onClick={() => navigate('/booking')}>
              Book Appointment
            </button>
            <button className="btn btn-outline" style={{ fontSize: 14, padding: '10px 24px' }}
              onClick={() => navigate('/catalog')}>
              Shop Products
            </button>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <div style={{ background: '#141414', borderTop: '1px solid #2A2520', borderBottom: '1px solid #2A2520' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 40px', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
          {[
            { val: '500+', label: 'Happy Clients' },
            { val: '8', label: 'Service Categories' },
            { val: '50+', label: 'Beauty Products' },
            { val: '5[*]', label: 'Average Rating' },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#C9A84C' }}>{s.val}</div>
              <div style={{ fontSize: 12, color: '#9A9590', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURED PRODUCTS */}
      <div className="section">
        <p className="section-label">Our Store</p>
        <h2 className="section-title">Featured Products</h2>
        <p className="section-subtitle">Premium beauty and wellness products curated for African skin, hair, and lifestyle.</p>
        <div className="product-grid">
          {catalogProducts.slice(0, 4).map(p => (
            <div className="product-card" key={p.id} onClick={() => navigate('/catalog')}>
              <div className="product-card-img">{p.image}</div>
              <div className="product-card-body">
                <div className="product-card-name">{p.name}</div>
                <div className="product-card-cat">{p.category}</div>
                <div className="stars">{'[*]'.repeat(Math.floor(p.rating))} <span style={{ color: '#9A9590', fontSize: 11 }}>({p.reviews})</span></div>
                <div className="product-card-footer">
                  <span className="product-price">{p.price.toLocaleString()} FCFA</span>
                  <span className={`badge ${p.inStock ? 'badge-success' : 'badge-danger'}`}>
                    {p.inStock ? 'In Stock' : 'Sold Out'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <button className="btn btn-outline" style={{ fontSize: 14, padding: '10px 28px' }}
            onClick={() => navigate('/catalog')}>View All Products</button>
        </div>
      </div>

      {/* SERVICES */}
      <div style={{ background: '#141414', padding: '72px 0' }}>
        <div className="section" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <p className="section-label">What We Offer</p>
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">From hair to spa to fitness — everything you need in one premium destination.</p>
          <div className="service-grid">
            {services.slice(0, 6).map(s => (
              <div className="service-card" key={s.id}>
                <div className="service-icon">{s.icon}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: '#F5F0E8', marginBottom: 4 }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: '#9A9590', marginBottom: 8 }}>{s.duration}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#C9A84C' }}>{s.price.toLocaleString()} FCFA</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <button className="btn btn-primary" style={{ fontSize: 14, padding: '10px 28px' }}
              onClick={() => navigate('/booking')}>Book a Service</button>
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="section">
        <p className="section-label">Client Love</p>
        <h2 className="section-title">What They Say</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {testimonials.map(t => (
            <div className="card" key={t.id}>
              <div className="stars" style={{ marginBottom: 12 }}>{'[*]'.repeat(t.rating)}</div>
              <p style={{ fontSize: 14, color: '#9A9590', lineHeight: 1.7, marginBottom: 16 }}>"{t.text}"</p>
              <div style={{ fontWeight: 600, fontSize: 13 }}>{t.name}</div>
              <div style={{ fontSize: 12, color: '#C9A84C' }}>{t.role}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background: '#141414', borderTop: '1px solid #2A2520', padding: '40px', textAlign: 'center' }}>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, color: '#C9A84C', marginBottom: 8 }}>
          KAMELLE BEAUTY MALL <span style={{ color: '#D4698A' }}>CAMEROON</span>
        </div>
        <p style={{ fontSize: 12, color: '#9A9590' }}>Yaounde, Cameroon · kamellebeautycm@gmail.com · +237 678 045 694</p>
        <p style={{ fontSize: 11, color: '#2A2520', marginTop: 16 }}>© 2026 Kamelle Beauty mall Cameroon. All rights reserved.</p>
      </footer>
    </div>
  );
}