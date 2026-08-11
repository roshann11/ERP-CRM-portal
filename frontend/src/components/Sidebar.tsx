import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Users, Package, FileText, LogOut, LayoutDashboard } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        Mini ERP + CRM
      </div>
      <div className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
          <LayoutDashboard className="nav-icon" size={20} /> Dashboard
        </NavLink>
        <NavLink to="/customers" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Users className="nav-icon" size={20} /> Customers (CRM)
        </NavLink>
        <NavLink to="/products" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Package className="nav-icon" size={20} /> Inventory
        </NavLink>
        <NavLink to="/challans" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <FileText className="nav-icon" size={20} /> Sales Challans
        </NavLink>
      </div>
      <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
          {user?.name} ({user?.role})
        </div>
        <button onClick={handleLogout} className="btn-danger" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <LogOut size={16} style={{ marginRight: '0.5rem' }} /> Logout
        </button>
      </div>
    </div>
  );
};
