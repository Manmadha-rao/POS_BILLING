/***const express = require('express');
const router = express.Router();
const pool = require('../db');
const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'No token' });
  const token = auth.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

router.post('/', authMiddleware, async (req, res) => {
  const { items, total } = req.body;
  try {
    const itemsStr = JSON.stringify(items);
    const billNumber = `BILL-${Date.now()}`;
    const [result] = await pool.query(
      'INSERT INTO bills (bill_number, items, total, cashier_id, created_at) VALUES (?, ?, ?, ?, ?)',
      [billNumber, itemsStr, total, req.user.id, new Date()]
    );
    res.json({ id: result.insertId, bill_number: billNumber });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM bills ORDER BY created_at DESC LIMIT 100');
    res.json(rows.map(r => ({ ...r, items: JSON.parse(r.items) })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
**/


const express = require('express');
const router = express.Router();
const pool = require('../db');
const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'No token' });
  const token = auth.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

router.post('/', authMiddleware, async (req, res) => {
  const { items, total, payment_method, cash_given, amount_returned } = req.body;

  if (!payment_method) {
    return res.status(400).json({ message: 'Payment method is required' });
  }

  try {
    const itemsStr = JSON.stringify(items);
    const billNumber = `BILL-${Date.now()}`;
    const [result] = await pool.query(
      `INSERT INTO bills 
      (bill_number, items, total, cashier_id, created_at, payment_method, cash_given, amount_returned) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        billNumber,
        itemsStr,
        total,
        req.user.id,
        new Date(),
        payment_method,
        cash_given || 0,
        amount_returned || 0
      ]
    );
    res.json({ id: result.insertId, bill_number: billNumber });
  } catch (err) {
    console.error('Error inserting bill:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM bills ORDER BY created_at DESC LIMIT 100');
    res.json(rows.map(r => ({ ...r, items: JSON.parse(r.items) })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
