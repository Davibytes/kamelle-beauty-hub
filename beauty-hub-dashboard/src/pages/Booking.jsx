import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { services } from '../Data/mockData';

const timeSlots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];

export default function Booking({ cart, user }) {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [form, setForm] = useState({ name: user?.name || '', phone: '', notes: '' });
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    if (!selected || !date || !time || !form.name || !form.phone) return;
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="site-layout">
        <Navbar cartCount={cart.length} user={user} />
        <div className="section" style={{ textAlign: 'center', paddingTop: 100 }}>
          <div style={{ fontSize: 64, marginBottom: 20 }}>[OK]</div>
          <h2 className="section-title" style={{ color: '#4CAF82' }}>Booking Confirmed!</h2>
          <p style={{ color: '#9A9590', fontSize: 15, marginBottom: 8 }}>
            {selected.name} — {date} at {time}
          </p>
          <p style={{ color: '#9A9590', fontSize: 14 }}>
            We will contact you at <strong style={{ color: '#F5F0E8' }}>{form.phone}</strong> to confirm.
          </p>
          <button className="btn btn-primary" style={{ marginTop: 28, fontSize: 14, padding: '10px 24px' }}
            onClick={() => { setConfirmed(false); setStep(1); setSelected(null); setDate(''); setTime(''); }}>
            Book Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="site-layout">
      <Navbar cartCount={cart.length} user={user} />
      <div className="section">
        <p className="section-label">Appointments</p>
        <h1 className="section-title">Book a Service</h1>

        {/* Steps indicator */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 40 }}>
          {['Choose Service', 'Pick Date & Time', 'Your Details'].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600,
                background: step > i + 1 ? '#4CAF82' : step === i + 1 ? '#C9A84C' : '#1E1E1E',
                color: step >= i + 1 ? '#0A0A0A' : '#9A9590',
                border: step === i + 1 ? 'none' : '1px solid #2A2520'
              }}>{step > i + 1 ? '[/]' : i + 1}</div>
              <span style={{ fontSize: 13, color: step === i + 1 ? '#F5F0E8' : '#9A9590' }}>{s}</span>
              {i < 2 && <span style={{ color: '#2A2520', marginLeft: 8 }}>{'[>]'}</span>}
            </div>
          ))}
        </div>

        {/* STEP 1 — Choose service */}
        {step === 1 && (
          <div>
            <div className="service-grid">
              {services.map(s => (
                <div key={s.id} className="service-card"
                  style={{ cursor: 'pointer', borderColor: selected?.id === s.id ? '#C9A84C' : '#2A2520' }}
                  onClick={() => setSelected(s)}>
                  <div className="service-icon">{s.icon}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: '#F5F0E8', marginBottom: 4 }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: '#9A9590', marginBottom: 6 }}>{s.duration}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#C9A84C' }}>{s.price.toLocaleString()} FCFA</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28 }}>
              <button className="btn btn-primary" style={{ fontSize: 14, padding: '10px 28px' }}
                disabled={!selected} onClick={() => setStep(2)}>
                Continue {'[->]'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 — Date & Time */}
        {step === 2 && (
          <div style={{ maxWidth: 560 }}>
            <div className="card" style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <span style={{ fontSize: 32 }}>{selected.icon}</span>
                <div>
                  <div style={{ fontWeight: 600 }}>{selected.name}</div>
                  <div style={{ fontSize: 13, color: '#C9A84C' }}>{selected.price.toLocaleString()} FCFA · {selected.duration}</div>
                </div>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Select Date</label>
              <input type="date" value={date}
                min={new Date().toISOString().split('T')[0]}
                onChange={e => setDate(e.target.value)} />
            </div>
            {date && (
              <div className="form-group">
                <label className="form-label">Select Time</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {timeSlots.map(t => (
                    <button key={t}
                      onClick={() => setTime(t)}
                      className={time === t ? 'btn btn-primary' : 'btn btn-outline'}
                      style={{ fontSize: 13, padding: '7px 16px' }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <button className="btn btn-outline" onClick={() => setStep(1)}>{'[<-]'} Back</button>
              <button className="btn btn-primary" disabled={!date || !time} onClick={() => setStep(3)}>
                Continue {'[->]'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 — Details */}
        {step === 3 && (
          <div style={{ maxWidth: 480 }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input placeholder="Your full name" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input placeholder="+237 6XX XXX XXX" value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Special Notes (optional)</label>
              <input placeholder="Any requests or notes..." value={form.notes}
                onChange={e => setForm({ ...form, notes: e.target.value })} />
            </div>

            <div className="card" style={{ marginBottom: 20, background: '#1a1208' }}>
              <div style={{ fontSize: 12, color: '#9A9590', marginBottom: 10 }}>Booking Summary</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{selected.name}</div>
              <div style={{ fontSize: 13, color: '#9A9590' }}>{date} at {time} · {selected.duration}</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#C9A84C', marginTop: 10 }}>
                {selected.price.toLocaleString()} FCFA
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-outline" onClick={() => setStep(2)}>{'[<-]'} Back</button>
              <button className="btn btn-primary" style={{ fontSize: 14, padding: '10px 24px' }}
                disabled={!form.name || !form.phone} onClick={handleConfirm}>
                Confirm Booking
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}