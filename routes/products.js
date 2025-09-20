const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all products
router.get('/', (req, res) => {
  db.query('SELECT * FROM Products', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Get a product by ID
router.get('/:id', (req, res) => {
  const id = req.params.id;
  db.query('SELECT * FROM Products WHERE ProductID = ?', [id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
});

// Add a new product
router.post('/', (req, res) => {
  const { ProductName, Price } = req.body;
  db.query('INSERT INTO Products (ProductName, Price) VALUES (?, ?)', [ProductName, Price], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Product added', ProductID: results.insertId });
  });
});

// Update a product
router.put('/:id', (req, res) => {
  const id = req.params.id;
  const { ProductName, Price } = req.body;
  db.query('UPDATE Products SET ProductName = ?, Price = ? WHERE ProductID = ?', [ProductName, Price, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Product updated' });
  });
});

// Delete a product
router.delete('/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM Products WHERE ProductID = ?', [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Product deleted' });
  });
});

module.exports = router;
