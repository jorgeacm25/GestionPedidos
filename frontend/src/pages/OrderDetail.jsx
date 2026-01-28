import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { orderService } from '../services/api';
import Layout from '../components/Layout';
import '../styles/order-detail.css';

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const response = await orderService.getById(id);
      setOrder(response.data);
    } catch (err) {
      setError('Error al cargar el pedido');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    orderService.generatePDF(id);
  };

  const handleDelete = async () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este pedido?')) {
      try {
        await orderService.delete(id);
        navigate('/orders');
      } catch (err) {
        setError('Error al eliminar pedido');
      }
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="loading-container">
          <span className="spinner"></span>
          <p>Cargando pedido...</p>
        </div>
      </Layout>
    );
  }

  if (!order) {
    return (
      <Layout>
        <div className="error-container">
          <h1>Pedido no encontrado</h1>
          <button className="btn-primary" onClick={() => navigate('/orders')}>
            Volver a Pedidos
          </button>
        </div>
      </Layout>
    );
  }

  const getStatusColor = (status) => {
    const colors = {
      pendiente: '#F59E0B',
      confirmado: '#4F46E5',
      enviado: '#3B82F6',
      entregado: '#10B981',
      cancelado: '#EF4444'
    };
    return colors[status] || '#6B7280';
  };

  return (
    <Layout>
      <div className="order-detail-page">
        <div className="detail-header">
          <div className="detail-title">
            <h1>Pedido #{order.id}</h1>
            <span
              className={`status-badge status-${order.status}`}
              style={{ borderColor: getStatusColor(order.status) }}
            >
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
          </div>
          <div className="detail-actions">
            <button className="btn-primary" onClick={handleDownloadPDF}>
              📄 Descargar PDF
            </button>
            <button className="btn-danger" onClick={handleDelete}>
              🗑️ Eliminar
            </button>
          </div>
        </div>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        <div className="detail-grid">
          <section className="detail-section">
            <h2>Información del Cliente</h2>
            <div className="info-group">
              <div className="info-item">
                <span className="info-label">Nombre:</span>
                <span className="info-value">{order.customerName}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email:</span>
                <a href={`mailto:${order.customerEmail}`} className="info-value">
                  {order.customerEmail}
                </a>
              </div>
              {order.phone && (
                <div className="info-item">
                  <span className="info-label">Teléfono:</span>
                  <a href={`tel:${order.phone}`} className="info-value">
                    {order.phone}
                  </a>
                </div>
              )}
              {order.address && (
                <div className="info-item">
                  <span className="info-label">Dirección:</span>
                  <span className="info-value">{order.address}</span>
                </div>
              )}
            </div>
          </section>

          <section className="detail-section">
            <h2>Información del Pedido</h2>
            <div className="info-group">
              <div className="info-item">
                <span className="info-label">Fecha:</span>
                <span className="info-value">
                  {new Date(order.createdAt).toLocaleDateString('es-AR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Estado:</span>
                <span className="info-value" style={{ color: getStatusColor(order.status) }}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
            </div>
          </section>
        </div>

        <section className="detail-section">
          <h2>Artículos</h2>
          <div className="items-table">
            <table>
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Precio Unitario</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {order.items && order.items.map((item, index) => (
                  <tr key={index}>
                    <td>{item.productName}</td>
                    <td>{item.quantity}</td>
                    <td>${item.unitPrice.toFixed(2)}</td>
                    <td>${item.subtotal.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {order.notes && (
          <section className="detail-section">
            <h2>Notas</h2>
            <p className="notes-content">{order.notes}</p>
          </section>
        )}

        <section className="detail-section summary-section">
          <div className="summary-card">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${order.totalAmount.toFixed(2)}</span>
            </div>
            <div className="summary-row total-row">
              <span>Total:</span>
              <span>${order.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </section>

        <div className="detail-footer">
          <button className="btn-secondary" onClick={() => navigate('/orders')}>
            ← Volver a Pedidos
          </button>
        </div>
      </div>
    </Layout>
  );
}
