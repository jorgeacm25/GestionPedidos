import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
  generateOrderPDF
} from '../controllers/orderController.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/', createOrder);
router.get('/', getOrders);
router.get('/:id', getOrderById);
router.patch('/:id/status', updateOrderStatus);
router.delete('/:id', deleteOrder);
router.get('/:id/pdf', generateOrderPDF);

export default router;
