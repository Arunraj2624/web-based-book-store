const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authenticateToken } = require('../middleware/auth');

// Protected routes
router.post('/', authenticateToken, orderController.createOrder);
router.get('/', authenticateToken, orderController.getUserOrders);
router.get('/:id', authenticateToken, orderController.getOrder);
router.put('/:id/cancel', authenticateToken, orderController.cancelOrder);

// Admin routes
router.get('/admin/all', authenticateToken, orderController.getAllOrders);
router.patch('/:id/status', authenticateToken, orderController.updateOrderStatus);

module.exports = router;
