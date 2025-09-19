-- Initialize the database with required tables
CREATE DATABASE IF NOT EXISTS microservices_db;
USE microservices_db;

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_code VARCHAR(50) UNIQUE NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    product_description TEXT,
    product_rate DECIMAL(10, 2) NOT NULL,
    product_image VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id VARCHAR(50) UNIQUE NOT NULL,
    customer_details JSON NOT NULL,
    products JSON NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample products
INSERT INTO products (product_code, product_name, product_description, product_rate, product_image) VALUES
('PROD001', 'Laptop', 'High-performance laptop for professionals', 999.99, 'https://example.com/laptop.jpg'),
('PROD002', 'Mouse', 'Wireless optical mouse', 29.99, 'https://example.com/mouse.jpg'),
('PROD003', 'Keyboard', 'Mechanical gaming keyboard', 149.99, 'https://example.com/keyboard.jpg');
