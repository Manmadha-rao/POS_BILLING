/***CREATE DATABASE IF NOT EXISTS pos_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pos_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  price DECIMAL(10,2) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bill_number VARCHAR(100) NOT NULL,
  items TEXT NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  cashier_id INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cashier_id) REFERENCES users(id)
);

INSERT INTO items (name, category, price) VALUES
('Chicken Biryani', 'Biryani', 150.00),
('Mutton Biryani', 'Biryani', 200.00),
('Veg Biryani', 'Biryani', 120.00),
('Coke 500ml', 'Drinks', 40.00),
('Lassi', 'Drinks', 50.00),
('Raita', 'Extras', 25.00),
('Masala Papad', 'Extras', 30.00);
*/

CREATE DATABASE IF NOT EXISTS pos_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pos_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  price DECIMAL(10,2) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bill_number VARCHAR(100) NOT NULL,
  items TEXT NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  cashier_id INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  payment_method VARCHAR(50) NOT NULL,
  cash_given DECIMAL(10,2) DEFAULT NULL,
  amount_returned DECIMAL(10,2) DEFAULT NULL,
  FOREIGN KEY (cashier_id) REFERENCES users(id)
);

INSERT INTO items (name, category, price) VALUES
('Chicken DUM Biryani', 'Biryani', 180.00),
('Chicken Kabab Biryani', 'Biryani', 200.00),
('Mutton Dum Biryani', 'Biryani', 350.00),
('Mixed Chicken Biryani', 'Biryani', 220.00),
('Thums Up 250ml', 'Drinks', 25.00),
('Sprite 250ml', 'Drinks', 25.00),
('H2O 500ml', 'Drinks', 10.00),
('H2O 1000ml', 'Drinks', 20.00),
('Single Chicken Lalipop', 'Starters', 50.00),
('Single Chicken Joint', 'Starters', 70.00);
