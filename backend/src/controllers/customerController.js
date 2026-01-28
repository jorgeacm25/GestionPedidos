import { getDB } from '../database/db.js';

const db = getDB();

export const createCustomer = (req, res) => {
  try {
    const { name, email, phone, address } = req.body;
    const userId = req.userId;

    if (!name || !email) {
      return res.status(400).json({ message: 'Nombre y email son requeridos' });
    }

    db.run(
      'INSERT INTO customers (userId, name, email, phone, address) VALUES (?, ?, ?, ?, ?)',
      [userId, name, email, phone || null, address || null],
      function(err) {
        if (err) {
          return res.status(500).json({ message: 'Error al crear cliente' });
        }

        res.status(201).json({
          message: 'Cliente creado exitosamente',
          customerId: this.lastID
        });
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

export const getCustomers = (req, res) => {
  try {
    const userId = req.userId;

    db.all(
      'SELECT * FROM customers WHERE userId = ? ORDER BY name ASC',
      [userId],
      (err, customers) => {
        if (err) {
          return res.status(500).json({ message: 'Error al obtener clientes' });
        }

        res.json(customers || []);
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

export const getCustomerById = (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    db.get(
      'SELECT * FROM customers WHERE id = ? AND userId = ?',
      [id, userId],
      (err, customer) => {
        if (err) {
          return res.status(500).json({ message: 'Error al obtener cliente' });
        }

        if (!customer) {
          return res.status(404).json({ message: 'Cliente no encontrado' });
        }

        res.json(customer);
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

export const updateCustomer = (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, address } = req.body;
    const userId = req.userId;

    db.run(
      'UPDATE customers SET name = ?, email = ?, phone = ?, address = ? WHERE id = ? AND userId = ?',
      [name, email, phone, address, id, userId],
      function(err) {
        if (err) {
          return res.status(500).json({ message: 'Error al actualizar cliente' });
        }

        if (this.changes === 0) {
          return res.status(404).json({ message: 'Cliente no encontrado' });
        }

        res.json({ message: 'Cliente actualizado exitosamente' });
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

export const deleteCustomer = (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    db.run(
      'DELETE FROM customers WHERE id = ? AND userId = ?',
      [id, userId],
      function(err) {
        if (err) {
          return res.status(500).json({ message: 'Error al eliminar cliente' });
        }

        if (this.changes === 0) {
          return res.status(404).json({ message: 'Cliente no encontrado' });
        }

        res.json({ message: 'Cliente eliminado exitosamente' });
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};
