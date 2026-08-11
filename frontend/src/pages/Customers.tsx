import React, { useState, useEffect } from 'react';
import { fetchApi } from '../services/api';

interface Customer {
  id: string;
  name: string;
  businessName: string;
  mobile: string;
  status: string;
  type: string;
}

export const Customers: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', businessName: '', mobile: '', type: 'RETAIL', email: '' });

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const data = await fetchApi('/customers');
      setCustomers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetchApi('/customers', {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      setShowModal(false);
      setFormData({ name: '', businessName: '', mobile: '', type: 'RETAIL', email: '' });
      loadCustomers();
    } catch (e) {
      alert('Failed to add customer');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Customers (CRM)</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>Add Customer</button>
      </div>

      <div className="card">
        {loading ? <p>Loading...</p> : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Business Name</th>
                  <th>Mobile</th>
                  <th>Type</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {customers.map(c => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.businessName}</td>
                    <td>{c.mobile}</td>
                    <td>{c.type}</td>
                    <td>
                      <span style={{ 
                        padding: '0.25rem 0.5rem', 
                        borderRadius: '999px', 
                        fontSize: '0.875rem',
                        backgroundColor: c.status === 'ACTIVE' ? 'var(--success-color)' : 'var(--bg-color)',
                        color: c.status === 'ACTIVE' ? 'white' : 'inherit'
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

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
          <div className="card" style={{ width: '400px', marginBottom: 0 }}>
            <h2 style={{ marginBottom: '1rem' }}>Add Customer</h2>
            <form onSubmit={handleAddCustomer}>
              <input placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              <input placeholder="Business Name" value={formData.businessName} onChange={e => setFormData({...formData, businessName: e.target.value})} required />
              <input placeholder="Mobile" value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value})} required />
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                <option value="RETAIL">Retail</option>
                <option value="WHOLESALE">Wholesale</option>
                <option value="DISTRIBUTOR">Distributor</option>
              </select>
              <div className="flex gap-4" style={{ marginTop: '1rem' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, backgroundColor: 'var(--bg-color)' }}>Cancel</button>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
