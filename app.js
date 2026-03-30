require('dotenv').config();
const express = require('express');

const app = express();

app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.json({ message: 'Server is running' });
});

// Routes
app.use("/orders", require("./routes/orderRoutes"));

module.exports = app;