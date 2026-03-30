const express = require('express');
const router = express.Router();
const { getAllOrders, getOrderById } = require("../controllers/orderController");


// GET all orders
router.get('/', getAllOrders);

//GET order by ID
router.get('/:id', getOrderById);


module.exports = router;