import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { orderService, customerService } from '../services/api';
import Layout from '../components/Layout';
import '../styles/order-form.css';

export default function OrderForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    customerId: '',
    notes: '',
    items: [{ productName: '', quantity: 1, unitPrice: 0 }]
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const customersResponse = await customerService.getAll();
      setCustomers(customersResponse.data || []);

      if (isEditing) {
        const orderResponse = await orderService.getById(id);
        setFormData({
          customerId: orderResponse.data.customerId,
          notes: orderResponse.data.notes || '',
          items: orderResponse.data.items || [{ productName: '', quantity: 1, unitPrice: 0 }]
        });
      }
    } catch (err) {
      setError('Error al cargar datos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCustomerChange = (e) => {
    setFormData(prev => ({ ...prev, customerId: e.target.value }));
  };

  const handleNotesChange = (e) => {
    setFormData(prev => ({ ...prev, notes: e.target.value }));
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = field === 'productName' ? value : parseFloat(value) || 0;
    setFormData(prev => ({ ...prev, items: newItems }));
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { productName: '', quantity: 1, unitPrice: 0 }]
    }));
  };

  const removeItem = (index) => {
    if (formData.items.length > 1) {
      setFormData(prev => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index)
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.customerId) {
      setError('Debes seleccionar un cliente');
      return;
    }

    if (formData.items.some(item => !item.productName || item.quantity <= 0 || item.unitPrice <= 0)) {
      setError('Todos los items deben tener nombre, cantidad y precio válidos');
      return;
    }

    try {
      setSaving(true);
      if (isEditing) {
        // Para editar, solo actualizar el estado se hace desde la página de pedidos
        setError('La edición está limitada. Usa la página de pedidos para cambiar el estado.');
      } else {
        await orderService.create(formData);
        navigate('/orders');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar pedido');
    } finally {
      setSaving(false);
    }
  };

  const total = formData.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);

  if (loading) {
    return (
      <Layout>
        <div className="loading-container">
          <span className="spinner"></span>
          <p>Cargando...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="order-form-page">
        <h1>{isEditing ? 'Editar Pedido' : 'Nuevo Pedido'}</h1>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="order-form">
          <section className="form-section">
            <h2>Información del Pedido</h2>

            <div className="form-group">
              <label htmlFor="customer-select">Cliente *</label>
              <select
                id="customer-select"
                value={formData.customerId}
                onChange={handleCustomerChange}
                required
                aria-required="true"
                disabled={isEditing}
              >
                <option value="">Selecciona un cliente</option>
                {customers.map(customer => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name} ({customer.email})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="notes">Notas</label>
              <textarea
                id="notes"
                value={formData.notes}
                onChange={handleNotesChange}
                rows="4"
                placeholder="Instrucciones especiales, referencias, etc."
              ></textarea>
            </div>
          </section>

          <section className="form-section">
            <div className="section-header">
              <h2>Artículos del Pedido</h2>
              <button
                type="button"
                className="btn-primary btn-sm"
                onClick={addItem}
                aria-label="Agregar artículo"
              >
                ➕ Agregar Artículo
              </button>
            </div>

            <div className="items-container">
              {formData.items.map((item, index) => (
                <div key={index} className="item-row">
                  <div className="item-fields">
                    <div className="form-group">
                      <label htmlFor={`product-${index}`}>Producto *</label>
                      <input
                        id={`product-${index}`}
                        type="text"
                        placeholder="Nombre del producto"
                        value={item.productName}
                        onChange={(e) => handleItemChange(index, 'productName', e.target.value)}
                        required
                        aria-required="true"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor={`quantity-${index}`}>Cantidad *</label>
                      <input
                        id={`quantity-${index}`}
                        type="number"
                        placeholder="1"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                        min="1"
                        required
                        aria-required="true"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor={`price-${index}`}>Precio Unitario *</label>
                      <input
                        id={`price-${index}`}
                        type="number"
                        placeholder="0.00"
                        value={item.unitPrice}
                        onChange={(e) => handleItemChange(index, 'unitPrice', e.target.value)}
                        min="0"
                        step="0.01"
                        required
                        aria-required="true"
                      />
                    </div>

                    <div className="form-group">
                      <label>Subtotal</label>
                      <div className="subtotal">
                        ${(item.quantity * item.unitPrice).toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {formData.items.length > 1 && (
                    <button
                      type="button"
                      className="btn-action btn-delete-item"
                      onClick={() => removeItem(index)}
                      aria-label="Eliminar artículo"
                    >
                      🗑️
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="form-section summary-section">
            <div className="summary">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="summary-row total-row">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </section>

          <div className="form-actions">
            <button
              type="submit"
              className="btn-primary"
              disabled={saving}
              aria-busy={saving}
            >
              {saving ? (
                <>
                  <span className="spinner"></span> Guardando...
                </>
              ) : isEditing ? (
                'Actualizar Pedido'
              ) : (
                'Crear Pedido'
              )}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate('/orders')}
              disabled={saving}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
