import React from 'react';
import StatCard from '../components/StatCard';
import { monthlySales, categories, products } from '../../Data/mockData';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';

const COLORS = ['#C9A84C', '#D4698A', '#4CAF82', '#9A9590'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#1E1E1E', border: '1px solid #2A2520', borderRadius: 8, padding: '8px 12px' }}>
        <p style={{ color: '#9A9590', fontSize: 11 }}>{label}</p>
        <p style={{ color: '#C9A84C', fontWeight: 600 }}>
          {(payload[0].value / 1000000).toFixed(1)}M FCFA
        </p>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const totalRevenue = monthlySales.reduce((a, b) => a + b.revenue, 0);
  const lowStock = products.filter(p => p.quantity > 0 && p.quantity < 10).length;
  const outOfStock = products.filter(p => p.quantity === 0).length;

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Beauty Hub Cameroon — Inventory & Analytics Overview</p>

      <div className="grid-4">
        <StatCard label="Total Revenue" value={`${(totalRevenue / 1000000).toFixed(1)}M FCFA`} sub="[UP] 12% this month" />
        <StatCard label="Products in Stock" value={products.length} sub="[UP] 8 added today" valueColor="#F5F0E8" />
        <StatCard label="Low Stock Alerts" value={lowStock + outOfStock} sub="Needs restocking" subColor="#D4698A" valueColor="#D4698A" />
        <StatCard label="Sales This Month" value="22.1M FCFA" sub="703 transactions" valueColor="#4CAF82" />
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize: 13, color: '#9A9590', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Monthly Revenue (FCFA)
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlySales}>
              <XAxis dataKey="month" tick={{ fill: '#9A9590', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#9A9590', fontSize: 11 }} axisLine={false} tickLine={false}
                tickFormatter={(v) => `${(v/1000000).toFixed(0)}M`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" fill="#C9A84C" radius={[4, 4, 0, 0]}>
                {monthlySales.map((entry, index) => (
                  <Cell key={index} fill={index === monthlySales.length - 1 ? '#D4698A' : '#C9A84C'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 13, color: '#9A9590', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Sales by Category
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={categories} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name, value }) => `${value}%`}
                labelLine={false} fontSize={11}>
                {categories.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: '#1E1E1E', border: '1px solid #2A2520', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px', marginTop: 8 }}>
            {categories.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#9A9590' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS[i], display: 'inline-block' }}></span>
                {c.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: 13, color: '#9A9590', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Revenue Trend
        </h3>
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={monthlySales}>
            <XAxis dataKey="month" tick={{ fill: '#9A9590', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#9A9590', fontSize: 11 }} axisLine={false} tickLine={false}
              tickFormatter={(v) => `${(v/1000000).toFixed(0)}M`} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="revenue" stroke="#C9A84C" strokeWidth={2} dot={{ fill: '#C9A84C', r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
