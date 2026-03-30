const Order = require('../models/Order');

const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        
        res.json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error) {
        console.error('Error fetching orders:', error.message);
        res.status(500).json({ success: false, message: 'Server Error' });
    }   
};

const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id); 
        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }

        const items = await Order.find({ orderId: order._id });

        res.json({
            success: true,
            data: {
                order,  
                items
            }
        });
    } catch (error) {
        console.error('Error fetching order:', error.message);
        res.status(500).json({ success: false, message: 'Server Error' });
    }   
};

module.exports = {
    getAllOrders,
    getOrderById
};