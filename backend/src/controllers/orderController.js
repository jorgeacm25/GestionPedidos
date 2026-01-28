import { getDB } from '../database/db.js';
import PDFDocument from 'pdfkit';
import { format } from 'date-fns';
import { es } from 'date-fns/locale/index.js';

const db = getDB();

export const createOrder = (req, res) => {
  try {
    const { customerId, items, notes } = req.body;
    const userId = req.userId;

    if (!customerId || !items || items.length === 0) {
      return res.status(400).json({ message: 'Cliente e items son requeridos' });
    }

    let totalAmount = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);

    db.run(
      'INSERT INTO orders (userId, customerId, totalAmount, notes) VALUES (?, ?, ?, ?)',
      [userId, customerId, totalAmount, notes || null],
      function(err) {
        if (err) {
          return res.status(500).json({ message: 'Error al crear pedido' });
        }

        const orderId = this.lastID;
        let completed = 0;

        items.forEach(item => {
          const subtotal = item.quantity * item.unitPrice;
          db.run(
            'INSERT INTO order_items (orderId, productName, quantity, unitPrice, subtotal) VALUES (?, ?, ?, ?, ?)',
            [orderId, item.productName, item.quantity, item.unitPrice, subtotal],
            (err) => {
              if (err) console.error('Error insertando item:', err);
              completed++;

              if (completed === items.length) {
                res.status(201).json({
                  message: 'Pedido creado exitosamente',
                  orderId: orderId
                });
              }
            }
          );
        });
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

export const getOrders = (req, res) => {
  try {
    const userId = req.userId;
    const { status, search } = req.query;

    let query = `
      SELECT o.*, c.name as customerName, c.email as customerEmail, c.phone
      FROM orders o
      JOIN customers c ON o.customerId = c.id
      WHERE o.userId = ?
    `;
    let params = [userId];

    if (status && status !== 'todos') {
      query += ' AND o.status = ?';
      params.push(status);
    }

    if (search) {
      query += ' AND (c.name LIKE ? OR c.email LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY o.createdAt DESC';

    db.all(query, params, (err, orders) => {
      if (err) {
        return res.status(500).json({ message: 'Error al obtener pedidos' });
      }

      if (!orders || orders.length === 0) {
        return res.json([]);
      }

      let completed = 0;
      const ordersWithItems = [];

      orders.forEach((order, index) => {
        db.all(
          'SELECT * FROM order_items WHERE orderId = ?',
          [order.id],
          (err, items) => {
            if (!err) {
              ordersWithItems[index] = {
                ...order,
                items: items || []
              };
            }
            completed++;

            if (completed === orders.length) {
              ordersWithItems.sort((a, b) => orders.indexOf(a) - orders.indexOf(b));
              res.json(ordersWithItems);
            }
          }
        );
      });
    });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

export const getOrderById = (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    db.get(
      `SELECT o.*, c.name as customerName, c.email as customerEmail, c.phone, c.address
       FROM orders o
       JOIN customers c ON o.customerId = c.id
       WHERE o.id = ? AND o.userId = ?`,
      [id, userId],
      (err, order) => {
        if (err) {
          return res.status(500).json({ message: 'Error al obtener pedido' });
        }

        if (!order) {
          return res.status(404).json({ message: 'Pedido no encontrado' });
        }

        db.all(
          'SELECT * FROM order_items WHERE orderId = ?',
          [id],
          (err, items) => {
            if (err) {
              return res.status(500).json({ message: 'Error al obtener items' });
            }

            res.json({
              ...order,
              items: items || []
            });
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

export const updateOrderStatus = (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.userId;

    const validStatuses = ['pendiente', 'confirmado', 'enviado', 'entregado', 'cancelado'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Estado inválido' });
    }

    db.run(
      'UPDATE orders SET status = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ? AND userId = ?',
      [status, id, userId],
      function(err) {
        if (err) {
          return res.status(500).json({ message: 'Error al actualizar pedido' });
        }

        if (this.changes === 0) {
          return res.status(404).json({ message: 'Pedido no encontrado' });
        }

        res.json({ message: 'Pedido actualizado exitosamente' });
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

export const deleteOrder = (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    db.run(
      'DELETE FROM orders WHERE id = ? AND userId = ?',
      [id, userId],
      function(err) {
        if (err) {
          return res.status(500).json({ message: 'Error al eliminar pedido' });
        }

        if (this.changes === 0) {
          return res.status(404).json({ message: 'Pedido no encontrado' });
        }

        res.json({ message: 'Pedido eliminado exitosamente' });
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

export const generateOrderPDF = (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    db.get(
      `SELECT o.*, c.name as customerName, c.email as customerEmail, c.phone, c.address
       FROM orders o
       JOIN customers c ON o.customerId = c.id
       WHERE o.id = ? AND o.userId = ?`,
      [id, userId],
      (err, order) => {
        if (err || !order) {
          return res.status(404).json({ message: 'Pedido no encontrado' });
        }

        db.all(
          'SELECT * FROM order_items WHERE orderId = ?',
          [id],
          (err, items) => {
            if (err) {
              return res.status(500).json({ message: 'Error al generar PDF' });
            }

            const doc = new PDFDocument();
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `attachment; filename="pedido_${order.id}.pdf"`);

            doc.pipe(res);

            // Header
            doc.fontSize(24).font('Helvetica-Bold').text('PEDIDO', { align: 'center' });
            doc.fontSize(10).text(`Número: #${order.id}`, { align: 'center' });
            doc.moveDown();

            // Información del pedido
            doc.fontSize(12).font('Helvetica-Bold').text('INFORMACIÓN DEL PEDIDO', { underline: true });
            doc.fontSize(10).font('Helvetica');
            doc.text(`Fecha: ${format(new Date(order.createdAt), 'dd MMMM yyyy', { locale: es })}`);
            doc.text(`Estado: ${order.status.toUpperCase()}`);
            doc.moveDown();

            // Información del cliente
            doc.fontSize(12).font('Helvetica-Bold').text('INFORMACIÓN DEL CLIENTE', { underline: true });
            doc.fontSize(10).font('Helvetica');
            doc.text(`Nombre: ${order.customerName}`);
            doc.text(`Email: ${order.customerEmail}`);
            doc.text(`Teléfono: ${order.phone || 'No especificado'}`);
            doc.text(`Dirección: ${order.address || 'No especificada'}`);
            doc.moveDown();

            // Items
            doc.fontSize(12).font('Helvetica-Bold').text('ITEMS DEL PEDIDO', { underline: true });
            doc.fontSize(10).font('Helvetica');
            
            let y = doc.y;
            doc.text('Producto', 50, y);
            doc.text('Cantidad', 280, y);
            doc.text('Precio Unit.', 340, y);
            doc.text('Subtotal', 420, y);
            
            doc.moveTo(50, y + 15).lineTo(550, y + 15).stroke();
            doc.moveDown();

            items.forEach(item => {
              doc.text(item.productName, 50);
              doc.text(item.quantity.toString(), 280, doc.y - 16);
              doc.text(`$${item.unitPrice.toFixed(2)}`, 340, doc.y - 16);
              doc.text(`$${item.subtotal.toFixed(2)}`, 420, doc.y - 16);
            });

            doc.moveDown();
            doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();
            doc.moveDown();

            // Total
            doc.fontSize(12).font('Helvetica-Bold');
            doc.text(`TOTAL: $${order.totalAmount.toFixed(2)}`, 420, doc.y);

            if (order.notes) {
              doc.moveDown();
              doc.fontSize(10).font('Helvetica-Bold').text('NOTAS', { underline: true });
              doc.font('Helvetica').text(order.notes);
            }

            doc.end();
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};
