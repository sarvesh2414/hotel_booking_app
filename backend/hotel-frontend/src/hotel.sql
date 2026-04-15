CREATE DATABASE hotel_booking_app;
USE hotel_booking_app;


CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'USER',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE hotels (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  location VARCHAR(100) NOT NULL,
  description TEXT,
  rating DECIMAL(2,1) CHECK (rating >= 0 AND rating <= 5),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  hotel_id INT NOT NULL,
  room_type VARCHAR(50) NOT NULL,
  price DECIMAL(10,2) NOT NULL CHECK (price > 0),
  capacity INT NOT NULL CHECK (capacity > 0),
  availability_count INT NOT NULL CHECK (availability_count >= 0),

  FOREIGN KEY (hotel_id) REFERENCES hotels(id) ON DELETE CASCADE
);

CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  room_id INT NOT NULL,
  check_in_date DATE NOT NULL,
  check_out_date DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'BOOKED',
  total_price DECIMAL(10,2) CHECK (total_price >= 0),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE
);

CREATE TABLE amenities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  hotel_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,

  FOREIGN KEY (hotel_id) REFERENCES hotels(id) ON DELETE CASCADE
);

DELIMITER $$

CREATE TRIGGER validate_booking_dates
BEFORE INSERT ON bookings
FOR EACH ROW
BEGIN
  IF NEW.check_in_date >= NEW.check_out_date THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Check-out date must be after check-in date';
  END IF;
END$$

DELIMITER ;
DELIMITER $$

CREATE TRIGGER check_room_availability
BEFORE INSERT ON bookings
FOR EACH ROW
BEGIN
  DECLARE available INT;

  SELECT availability_count INTO available
  FROM rooms
  WHERE id = NEW.room_id;

  IF available <= 0 THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'No rooms available';
  END IF;
END$$

DELIMITER ;

select * from hotel_booking_app;
SHOW DATABASES;