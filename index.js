const express = require('express');
const app = express();
const port = 3000;


app.use(express.json());


let products = [
    { id: 1, name: 'Laptop', price: 60000 },
    { id: 2, name: 'Smartphone', price: 25000 },
    { id: 3, name: 'Headphones', price: 2000 }
];


let orders = [];
let nextOrderId = 1;


app.get('/products', (req, res) => {
    res.json({
        message: 'Available Products',
        data: products
    });
});


app.post('/orders', (req, res) => {
    const { customerName, productIds } = req.body;

    
    if (!customerName || !Array.isArray(productIds) || productIds.length === 0) {
        return res.status(400).json({ error: 'Invalid order details' });
    }


    const orderedProducts = products.filter(p => productIds.includes(p.id));
    const totalAmount = orderedProducts.reduce((sum, p) => sum + p.price, 0);

    const newOrder = {
        id: nextOrderId++,
        customerName,
        products: orderedProducts,
        totalAmount,
        status: 'Pending'
    };

    orders.push(newOrder);
    res.status(201).json({
        message: 'Order placed successfully!',
        order: newOrder
    });
});


app.get('/orders', (req, res) => {
    res.json({
        message: 'All Orders',
        data: orders
    });
});


app.get('/orders/:id', (req, res) => {
    const orderId = parseInt(req.params.id);
    const order = orders.find(o => o.id === orderId);

    if (!order) {
        return res.status(404).json({ error: 'Order not found' });
    }

    res.json({
        message: 'Order Details',
        order
    });
});


app.put('/orders/:id/status', (req, res) => {
    const orderId = parseInt(req.params.id);
    const { status } = req.body;

    const order = orders.find(o => o.id === orderId);
    if (!order) {
        return res.status(404).json({ error: 'Order not found' });
    }

    order.status = status || order.status;
    res.json({
        message: 'Order status updated successfully!',
        order
    });
});


app.delete('/orders/:id', (req, res) => {
    const orderId = parseInt(req.params.id);
    orders = orders.filter(o => o.id !== orderId);
    res.json({ message: 'Order deleted successfully!' });
});


app.get('/', (req, res) => {
    res.send('🛒 Welcome to the Simple E-commerce API!');
});


app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
});
