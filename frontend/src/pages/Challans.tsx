import React, { useState, useEffect } from 'react';
import { fetchApi } from '../services/api';

interface Challan {
  id: string;
  challanNo: string;
  totalQty: number;
  status: string;
  createdAt: string;
  customer: { name: string };
}

export const Challans: React.FC = () => {
  const [challans, setChallans] = useState<Challan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChallans();
  }, []);

  const loadChallans = async () => {
    try {
      const data = await fetchApi('/challans');
      setChallans(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Sales Challans</h1>
        {/* Placeholder for creating challan. The API exists but we will just list them here for brevity */}
        <button className="btn-primary" onClick={() => alert('Create Challan flow would open here.')}>Create Challan</button>
      </div>

      <div className="card">
        {loading ? <p>Loading...</p> : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Challan No</th>
                  <th>Customer</th>
                  <th>Total Qty</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {challans.map(c => (
                  <tr key={c.id}>
                    <td>{c.challanNo}</td>
                    <td>{c.customer?.name}</td>
                    <td>{c.totalQty}</td>
                    <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td>
                      <span style={{ 
                        padding: '0.25rem 0.5rem', 
                        borderRadius: '999px', 
                        fontSize: '0.875rem',
                        backgroundColor: c.status === 'CONFIRMED' ? 'var(--success-color)' : (c.status === 'DRAFT' ? '#fbbf24' : 'var(--bg-color)'),
                        color: c.status === 'CONFIRMED' ? 'white' : 'inherit'
                      }}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
