const pool = require('./db');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function createCashier() {
  try {
    const username = 'cashier1';
    const password = 'password123';
    const name = 'Cashier One';
    const hash = await bcrypt.hash(password, 10);
    const [rows] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
    if (rows.length) {
      console.log('User already exists:', username);
      process.exit(0);
    }
    await pool.query('INSERT INTO users (username, password, name) VALUES (?, ?, ?)', [username, hash, name]);
    console.log('Created cashier account:');
    console.log('  username:', username);
    console.log('  password:', password);
    console.log('Please change the password after first login.');
    process.exit(0);
  } catch (err) {
    console.error('Error creating user:', err);
    process.exit(1);
  }
}

createCashier();
