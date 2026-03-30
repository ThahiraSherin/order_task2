const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    totalAmount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        default: 'Pending',
        index: true 
    },
    createdAt: {
        type: Date,
        default: Date.now,
        index: true
    }       
});

module.exports = mongoose.model('Order', orderSchema);