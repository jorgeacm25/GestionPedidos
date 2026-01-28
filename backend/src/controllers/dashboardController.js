import { getDB } from '../database/db.js';

const db = getDB();

export const getDashboardStats = (req, res) => {
  try {
    const userId = req.userId;

    // Total de pedidos
    db.get(
      'SELECT COUNT(*) as count FROM orders WHERE userId = ?',
      [userId],
      (err, totalOrders) => {
        if (err) {
          return res.status(500).json({ message: 'Error al obtener estadísticas' });
        }

        // Ingresos totales
        db.get(
          'SELECT SUM(totalAmount) as total FROM orders WHERE userId = ?',
          [userId],
          (err, revenue) => {
            // Pedidos pendientes
            db.get(
              'SELECT COUNT(*) as count FROM orders WHERE userId = ? AND status = "pendiente"',
              [userId],
              (err, pendingOrders) => {
                // Clientes totales
                db.get(
                  'SELECT COUNT(*) as count FROM customers WHERE userId = ?',
                  [userId],
                  (err, totalCustomers) => {
                    // Pedidos por estado
                    db.all(
                      'SELECT status, COUNT(*) as count FROM orders WHERE userId = ? GROUP BY status',
                      [userId],
                      (err, ordersByStatus) => {
                        // Top clientes por ingresos
                        db.all(
                          `SELECT c.id, c.name, SUM(o.totalAmount) as totalSpent, COUNT(o.id) as orderCount
                           FROM customers c
                           LEFT JOIN orders o ON c.id = o.customerId
                           WHERE c.userId = ?
                           GROUP BY c.id
                           ORDER BY totalSpent DESC
                           LIMIT 5`,
                          [userId],
                          (err, topCustomers) => {
                            res.json({
                              totalOrders: totalOrders?.count || 0,
                              totalRevenue: revenue?.total || 0,
                              pendingOrders: pendingOrders?.count || 0,
                              totalCustomers: totalCustomers?.count || 0,
                              ordersByStatus: ordersByStatus || [],
                              topCustomers: topCustomers || []
                            });
                          }
                        );
                      }
                    );
                  }
                );
              }
            );
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};
