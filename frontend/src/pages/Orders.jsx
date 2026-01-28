import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderService } from '../services/api';
import Layout from '../components/Layout';
import '../styles/orders.css';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, [statusFilter, searchTerm]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const params = {
        status: statusFilter,
        search: searchTerm
      };
      const response = await orderService.getAll(params);
      setOrders(response.data || []);
    } catch (err) {
      setError('Error al cargar pedidos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderService.updateStatus(orderId, newStatus);
      setOrders(orders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      ));
    } catch (err) {
      setError('Error al actualizar estado');
    }
  };

  const handleDelete = async (orderId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este pedido?')) {
      try {
        setDeletingId(orderId);
        await orderService.delete(orderId);
        setOrders(orders.filter(order => order.id !== orderId));
      } catch (err) {
        setError('Error al eliminar pedido');
      } finally {
        setDeletingId(null);
      }
    }
  };

  const handleDownloadPDF = (orderId) => {
    orderService.generatePDF(orderId);
  };

  const handleEditOrder = (orderId) => {
    navigate(`/edit-order/${orderId}`);
  };

  const getStatusBadgeClass = (status) => {
    const map = {
      pendiente: 'badge-warning',
      confirmado: 'badge-primary',
      enviado: 'badge-info',
      entregado: 'badge-success',
      cancelado: 'badge-danger'
    };
    return map[status] || 'badge-primary';
  };

  if (loading && orders.length === 0) {
    return (
      <Layout>
        <div className="loading-container">
          <span className="spinner"></span>
          <p>Cargando pedidos...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="orders-page">
        <div className="page-header">
          <h1>Pedidos</h1>
          <button
            className="btn-primary"
            onClick={() => navigate('/new-order')}
            aria-label="Crear nuevo pedido"
          >
            ➕ Nuevo Pedido
          </button>
        </div>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        <div className="filters">
          <div className="filter-group">
            <label htmlFor="status-filter">Estado:</label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filtrar por estado"
            >
              <option value="todos">Todos</option>
              <option value="pendiente">Pendiente</option>
              <option value="confirmado">Confirmado</option>
              <option value="enviado">Enviado</option>
              <option value="entregado">Entregado</option>
              <option value="cancelado">Cancelado</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="search-input">Buscar:</label>
            <input
              id="search-input"
              type="text"
              placeholder="Nombre o email del cliente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Buscar pedidos"
            />
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="empty-state">
            <p>No hay pedidos registrados</p>
            <button className="btn-primary" onClick={() => navigate('/new-order')}>
              Crear primer pedido
            </button>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="orders-table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Cliente</th>
                  <th scope="col">Email</th>
                  <th scope="col">Total</th>
                  <th scope="col">Estado</th>
                  <th scope="col">Fecha</th>
                  <th scope="col">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="order-row">
                    <td>#{order.id}</td>
                    <td className="customer-name">{order.customerName}</td>
                    <td className="customer-email">{order.customerEmail}</td>
                    <td className="amount">${order.totalAmount.toFixed(2)}</td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`status-select status-${order.status}`}
                        aria-label={`Estado del pedido ${order.id}`}
                      >
                        <option value="pendiente">Pendiente</option>
                        <option value="confirmado">Confirmado</option>
                        <option value="enviado">Enviado</option>
                        <option value="entregado">Entregado</option>
                        <option value="cancelado">Cancelado</option>
                      </select>
                    </td>
                    <td className="date">
                      {new Date(order.createdAt).toLocaleDateString('es-AR')}
                    </td>
                    <td className="actions">
                      <button
                        className="btn-action btn-view"
                        onClick={() => navigate(`/order/${order.id}`)}
                        title="Ver pedido"
                        aria-label={`Ver pedido ${order.id}`}
                      >
                        👁️
                      </button>
                      <button
                        className="btn-action btn-edit"
                        onClick={() => handleEditOrder(order.id)}
                        title="Editar pedido"
                        aria-label={`Editar pedido ${order.id}`}
                      >
                        ✏️
                      </button>
                      <button
                        className="btn-action btn-pdf"
                        onClick={() => handleDownloadPDF(order.id)}
                        title="Descargar PDF"
                        aria-label={`Descargar PDF del pedido ${order.id}`}
                      >
                        📄
                      </button>
                      <button
                        className="btn-action btn-delete"
                        onClick={() => handleDelete(order.id)}
                        disabled={deletingId === order.id}
                        title="Eliminar pedido"
                        aria-label={`Eliminar pedido ${order.id}`}
                      >
                        {deletingId === order.id ? '⏳' : '🗑️'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
}
