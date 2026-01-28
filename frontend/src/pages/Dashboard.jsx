import React, { useEffect, useState } from 'react';
import { dashboardService } from '../services/api';
import Layout from '../components/Layout';
import '../styles/dashboard.css';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await dashboardService.getStats();
      setStats(response.data);
    } catch (err) {
      setError('Error al cargar estadísticas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="loading-container">
          <span className="spinner"></span>
          <p>Cargando datos...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="dashboard">
        <h1>Panel CRM</h1>
        
        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        <div className="stats-grid">
          <div className="stat-card">
            <h3 className="stat-label">Total de Pedidos</h3>
            <p className="stat-value">{stats?.totalOrders || 0}</p>
            <p className="stat-description">Todos los pedidos registrados</p>
          </div>

          <div className="stat-card">
            <h3 className="stat-label">Ingresos Totales</h3>
            <p className="stat-value">${(stats?.totalRevenue || 0).toFixed(2)}</p>
            <p className="stat-description">Suma de todos los pedidos</p>
          </div>

          <div className="stat-card">
            <h3 className="stat-label">Pedidos Pendientes</h3>
            <p className="stat-value stat-pending">{stats?.pendingOrders || 0}</p>
            <p className="stat-description">Por confirmar</p>
          </div>

          <div className="stat-card">
            <h3 className="stat-label">Total de Clientes</h3>
            <p className="stat-value">{stats?.totalCustomers || 0}</p>
            <p className="stat-description">Clientes registrados</p>
          </div>
        </div>

        <div className="dashboard-grid">
          <section className="dashboard-section">
            <h2>Estado de Pedidos</h2>
            <div className="status-chart">
              {stats?.ordersByStatus && stats.ordersByStatus.length > 0 ? (
                <ul className="status-list">
                  {stats.ordersByStatus.map((item) => (
                    <li key={item.status} className="status-item">
                      <span className="status-name">{item.status}</span>
                      <div className="status-bar">
                        <div
                          className={`status-bar-fill status-${item.status}`}
                          style={{
                            width: `${(item.count / (stats.totalOrders || 1)) * 100}%`
                          }}
                          role="progressbar"
                          aria-valuenow={item.count}
                          aria-valuemin="0"
                          aria-valuemax={stats.totalOrders}
                        >
                          {item.count}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted">No hay pedidos registrados</p>
              )}
            </div>
          </section>

          <section className="dashboard-section">
            <h2>Top Clientes</h2>
            {stats?.topCustomers && stats.topCustomers.length > 0 ? (
              <div className="top-customers">
                {stats.topCustomers.map((customer) => (
                  <div key={customer.id} className="customer-item">
                    <div className="customer-info">
                      <h4>{customer.name}</h4>
                      <p className="text-small text-muted">{customer.orderCount || 0} pedidos</p>
                    </div>
                    <div className="customer-spent">
                      ${(customer.totalSpent || 0).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted">No hay clientes registrados</p>
            )}
          </section>
        </div>
      </div>
    </Layout>
  );
}
