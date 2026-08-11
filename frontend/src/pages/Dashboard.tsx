import React from 'react';
import { useAuth } from '../context/AuthContext';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Welcome to Mini ERP & CRM, {user?.name}!</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        <div className="card">
          <h2 style={{ marginBottom: '1rem', color: 'var(--primary-color)' }}>Quick Stats</h2>
          <p>System overview and key metrics would go here.</p>
        </div>
        <div className="card">
          <h2 style={{ marginBottom: '1rem', color: 'var(--primary-color)' }}>Recent Activity</h2>
          <p>Recent follow-ups and stock movements would be listed here.</p>
        </div>
      </div>
    </div>
  );
};
