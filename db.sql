CREATE DATABASE IF NOT EXISTS vehicle_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE vehicle_db;

DROP TABLE IF EXISTS vehicles;

CREATE TABLE vehicles (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  make VARCHAR(50) NOT NULL,
  model VARCHAR(50) NOT NULL,
  year INT NOT NULL,
  plate_number VARCHAR(20) NOT NULL UNIQUE,
  color VARCHAR(30) NOT NULL,
  daily_rate DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  status ENUM('Available', 'Rented', 'Maintenance') NOT NULL DEFAULT 'Available',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO vehicles (make, model, year, plate_number, color, daily_rate, status) VALUES
('Toyota', 'Altis', 2023, 'SGA1234A', 'Silver', 85.00, 'Available'),
('Honda', 'Civic', 2022, 'SGB4567B', 'White', 90.00, 'Rented'),
('Mazda', '3', 2021, 'SGC7890C', 'Blue', 75.00, 'Available'),
('BMW', '320i', 2024, 'SGD1122D', 'Black', 120.00, 'Maintenance');
