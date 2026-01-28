import React, { useEffect, useState } from 'react';
import { customerService } from '../services/api';
import Layout from '../components/Layout';
import '../styles/customers.css';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await customerService.getAll();
      setCustomers(response.data || []);
    } catch (err) {
      setError('Error al cargar clientes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await customerService.update(editingId, formData);
        setCustomers(customers.map(c =>
          c.id === editingId ? { ...c, ...formData } : c
        ));
      } else {
        const response = await customerService.create(formData);
        setCustomers([...customers, { id: response.data.customerId, ...formData }]);
      }
      setFormData({ name: '', email: '', phone: '', address: '' });
      setShowForm(false);
      setEditingId(null);
    } catch (err) {
      setError(editingId ? 'Error al actualizar cliente' : 'Error al crear cliente');
    }
  };

  const handleEdit = (customer) => {
    setFormData(customer);
    setEditingId(customer.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este cliente?')) {
      try {
        await customerService.delete(id);
        setCustomers(customers.filter(c => c.id !== id));
      } catch (err) {
        setError('Error al eliminar cliente');
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ name: '', email: '', phone: '', address: '' });
  };

  if (loading && customers.length === 0) {
    return (
      <Layout>
        <div className="loading-container">
          <span className="spinner"></span>
          <p>Cargando clientes...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="customers-page">
        <div className="page-header">
          <h1>Clientes</h1>
          <button
            className="btn-primary"
            onClick={() => setShowForm(true)}
            aria-label="Agregar nuevo cliente"
          >
            ➕ Nuevo Cliente
          </button>
        </div>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        {showForm && (
          <div className="form-modal">
            <div className="form-container">
              <h2>{editingId ? 'Editar Cliente' : 'Nuevo Cliente'}</h2>
              <form onSubmit={handleSubmit} className="customer-form">
                <div className="form-group">
                  <label htmlFor="name">Nombre *</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Teléfono</label>
                  <input
                    id="phone"
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="address">Dirección</label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows="3"
                  ></textarea>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-primary">
                    {editingId ? 'Actualizar' : 'Crear'} Cliente
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={handleCancel}
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {customers.length === 0 ? (
          <div className="empty-state">
            <p>No hay clientes registrados</p>
            <button className="btn-primary" onClick={() => setShowForm(true)}>
              Agregar primer cliente
            </button>
          </div>
        ) : (
          <div className="customers-grid">
            {customers.map((customer) => (
              <div key={customer.id} className="customer-card card">
                <div className="customer-header">
                  <h3>{customer.name}</h3>
                  <div className="customer-actions">
                    <button
                      className="btn-action"
                      onClick={() => handleEdit(customer)}
                      title="Editar"
                      aria-label={`Editar cliente ${customer.name}`}
                    >
                      ✏️
                    </button>
                    <button
                      className="btn-action btn-delete"
                      onClick={() => handleDelete(customer.id)}
                      title="Eliminar"
                      aria-label={`Eliminar cliente ${customer.name}`}
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                <div className="customer-details">
                  <p className="detail-item">
                    <span className="detail-label">Email:</span>
                    <span>{customer.email}</span>
                  </p>
                  {customer.phone && (
                    <p className="detail-item">
                      <span className="detail-label">Teléfono:</span>
                      <span>{customer.phone}</span>
                    </p>
                  )}
                  {customer.address && (
                    <p className="detail-item">
                      <span className="detail-label">Dirección:</span>
                      <span>{customer.address}</span>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
