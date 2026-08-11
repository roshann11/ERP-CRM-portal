import React, { useState, useEffect } from 'react';
import { fetchApi } from '../services/api';

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  unitPrice: number;
  currentStock: number;
  minStock: number;
}

export const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', sku: '', category: '', unitPrice: 0, currentStock: 0, minStock: 0 });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await fetchApi('/products');
      setProducts(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetchApi('/products', {
        method: 'POST',
        body: JSON.stringify({
          ...formData,
          unitPrice: Number(formData.unitPrice),
          currentStock: Number(formData.currentStock),
          minStock: Number(formData.minStock),
        })
      });
      setShowModal(false);
      setFormData({ name: '', sku: '', category: '', unitPrice: 0, currentStock: 0, minStock: 0 });
      loadProducts();
    } catch (e) {
      alert('Failed to add product');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Inventory & Products</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>Add Product</button>
      </div>

      <div className="card">
        {loading ? <p>Loading...</p> : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Unit Price</th>
                  <th>Stock</th>
                  <th>Min Stock</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td>{p.sku}</td>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>${p.unitPrice.toFixed(2)}</td>
                    <td>
                      <span style={{ color: p.currentStock <= p.minStock ? 'var(--danger-color)' : 'inherit', fontWeight: p.currentStock <= p.minStock ? 'bold' : 'normal' }}>
                        {p.currentStock}
                      </span>
                    </td>
                    <td>{p.minStock}</td>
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
            <h2 style={{ marginBottom: '1rem' }}>Add Product</h2>
            <form onSubmit={handleAddProduct}>
              <input placeholder="SKU" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} required />
              <input placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              <input placeholder="Category" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required />
              <input type="number" placeholder="Unit Price" value={formData.unitPrice || ''} onChange={e => setFormData({...formData, unitPrice: Number(e.target.value)})} required />
              <input type="number" placeholder="Initial Stock" value={formData.currentStock || ''} onChange={e => setFormData({...formData, currentStock: Number(e.target.value)})} required />
              <input type="number" placeholder="Min Stock Alert" value={formData.minStock || ''} onChange={e => setFormData({...formData, minStock: Number(e.target.value)})} required />
              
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
