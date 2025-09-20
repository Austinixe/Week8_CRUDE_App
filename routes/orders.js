const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all orders
router.get('/', (req, res) => {
  db.query('SELECT * FROM Orders', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Get an order by ID
router.get('/:id', (req, res) => {
  const id = req.params.id;
  db.query('SELECT * FROM Orders WHERE OrderID = ?', [id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
});

// Add a new order
router.post('/', (req, res) => {
  const { CustomerID, OrderDate } = req.body;
  db.query('INSERT INTO Orders (CustomerID, OrderDate) VALUES (?, ?)', [CustomerID, OrderDate], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Order added', OrderID: results.insertId });
  });
});

// Update an order
router.put('/:id', (req, res) => {
  const id = req.params.id;
  const { CustomerID, OrderDate } = req.body;
  db.query('UPDATE Orders SET CustomerID = ?, OrderDate = ? WHERE OrderID = ?', [CustomerID, OrderDate, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Order updated' });
  });
});

// Delete an order
router.delete('/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM Orders WHERE OrderID = ?', [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Order deleted' });
  });
});

module.exports = router;
cl