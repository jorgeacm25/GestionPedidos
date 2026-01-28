import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/layout.css';

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <button
            className="menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle menu"
            aria-expanded={sidebarOpen}
          >
            ☰
          </button>
          <h1 className="header-title">Gestión de Pedidos</h1>
          <div className="user-menu">
            <span className="user-name">{user.name}</span>
            <button
              className="btn-secondary btn-sm"
              onClick={handleLogout}
              aria-label="Cerrar sesión"
            >
              Salir
            </button>
          </div>
        </div>
      </header>

      <div className="main-container">
        <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <nav className="sidebar-nav">
            <Link to="/dashboard" className="nav-item" onClick={() => setSidebarOpen(false)}>
              <span className="nav-icon">📊</span>
              <span>Dashboard</span>
            </Link>
            <Link to="/orders" className="nav-item" onClick={() => setSidebarOpen(false)}>
              <span className="nav-icon">📋</span>
              <span>Pedidos</span>
            </Link>
            <Link to="/customers" className="nav-item" onClick={() => setSidebarOpen(false)}>
              <span className="nav-icon">👥</span>
              <span>Clientes</span>
            </Link>
            <Link to="/new-order" className="nav-item" onClick={() => setSidebarOpen(false)}>
              <span className="nav-icon">➕</span>
              <span>Nuevo Pedido</span>
            </Link>
          </nav>
        </aside>

        <main className="content">
          <div className="container">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

function Btn({ variant = 'primary', size = 'md', ...props }) {
  const className = `btn-${variant} btn-${size}`;
  return <button className={className} {...props} />;
}

export { Btn };
