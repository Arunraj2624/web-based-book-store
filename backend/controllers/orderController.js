const Order = require('../models/Order');
const Book = require('../models/Book');
const User = require('../models/User');

// Create order
exports.createOrder = async (req, res) => {
    try {
        const { items, shippingAddress, paymentMethod } = req.body;
        const userId = req.user.id;

        if (!items || items.length === 0) {
            return res.status(400).json({ error: 'Cart is empty' });
        }

        let subtotal = 0;
        const processedItems = [];

        for (const item of items) {
            const book = await Book.findByPk(item.id);
            if (!book) {
                return res.status(404).json({ error: `Book ${item.id} not found` });
            }

            if (book.stock < item.quantity) {
                return res.status(400).json({ error: `Insufficient stock for ${book.title}` });
            }

            const itemTotal = book.price * item.quantity;
            subtotal += itemTotal;

            processedItems.push({
                bookId: book.id,
                title: book.title,
                author: book.author,
                price: book.price,
                quantity: item.quantity
            });

            book.stock -= item.quantity;
            await book.save();
        }

        const tax = subtotal * 0.10;
        const total = subtotal + tax;
        const orderId = 'ORD-' + Date.now();

        const order = await Order.create({
            orderId,
            userId,
            userEmail: req.user.email || 'unknown@email.com',
            items: processedItems,
            subtotal,
            tax,
            total,
            shippingAddress: shippingAddress || 'Default Address',
            paymentMethod: paymentMethod || 'credit_card'
        });

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            order
        });
    } catch (error) {
        console.error('Create order error:', error);
        res.status(500).json({ error: error.message || 'Failed to create order' });
    }
};

// Get user orders
exports.getUserOrders = async (req, res) => {
    try {
        const userId = req.user.id;

        const orders = await Order.findAll({
            where: { userId },
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            count: orders.length,
            orders
        });
    } catch (error) {
        console.error('Get orders error:', error);
        res.status(500).json({ error: error.message || 'Failed to fetch orders' });
    }
};

// Get single order
exports.getOrder = async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.id, {
            include: [{ model: User, attributes: ['fullname', 'email'] }]
        });

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        if (order.userId !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ error: 'Not authorized to access this order' });
        }

        res.json({ success: true, order });
    } catch (error) {
        console.error('Get order error:', error);
        res.status(500).json({ error: error.message || 'Failed to fetch order' });
    }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ error: 'Status is required' });
        }

        const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }

        const order = await Order.findByPk(req.params.id);
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        await order.update({ status });

        res.json({
            success: true,
            message: 'Order status updated successfully',
            order
        });
    } catch (error) {
        console.error('Update order error:', error);
        res.status(500).json({ error: error.message || 'Failed to update order' });
    }
};

// Cancel order
exports.cancelOrder = async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.id);

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        if (order.userId !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ error: 'Not authorized to cancel this order' });
        }

        if (order.status === 'shipped' || order.status === 'delivered') {
            return res.status(400).json({ error: 'Cannot cancel shipped or delivered orders' });
        }

        await order.update({ status: 'cancelled' });

        res.json({
            success: true,
            message: 'Order cancelled successfully',
            order
        });
    } catch (error) {
        console.error('Cancel order error:', error);
        res.status(500).json({ error: error.message || 'Failed to cancel order' });
    }
};

// Get all orders (admin)
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            count: orders.length,
            orders
        });
    } catch (error) {
        console.error('Get all orders error:', error);
        res.status(500).json({ error: error.message || 'Failed to fetch orders' });
    }
};
