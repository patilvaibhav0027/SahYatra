-- SahYatra Employee Route Matching & Carpooling System
-- MySQL 8.0+ Database Schema & Seed Data

CREATE DATABASE IF NOT EXISTS sahyatra
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE sahyatra;

-- 1. Employees Table
CREATE TABLE IF NOT EXISTS employees (
  employee_id           VARCHAR(12)  NOT NULL PRIMARY KEY,
  full_name             VARCHAR(100) NOT NULL,
  emp_email             VARCHAR(150) NOT NULL UNIQUE,
  phone_no              VARCHAR(20)  NOT NULL,
  department            VARCHAR(60)  NOT NULL DEFAULT 'Engineering',
  emp_role              VARCHAR(30)  NOT NULL DEFAULT 'Employee',
  active_role           ENUM('Commuter', 'Driver') NOT NULL DEFAULT 'Commuter',
  driver_verified       TINYINT(1)   NOT NULL DEFAULT 0,
  password_hash         VARCHAR(255) NOT NULL,
  is_verified           TINYINT(1)   NOT NULL DEFAULT 1,
  total_points_balance  INT          NOT NULL DEFAULT 120,
  member_since          VARCHAR(20)  NOT NULL DEFAULT 'Oct 2026',
  created_at            TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at            TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Vehicles Table (Max 2 Four-Wheelers & 2 Two-Wheelers enforced by app/triggers)
CREATE TABLE IF NOT EXISTS vehicles (
  id                    VARCHAR(32)  NOT NULL PRIMARY KEY,
  employee_id           VARCHAR(12)  NOT NULL,
  vehicle_type          ENUM('Two-Wheeler', 'Four-Wheeler') NOT NULL,
  vehicle_model         VARCHAR(60)  NOT NULL,
  registration_number   VARCHAR(20)  NOT NULL UNIQUE,
  seating_capacity      TINYINT      NOT NULL,
  rc_number             VARCHAR(60)  NOT NULL,
  driving_license       VARCHAR(24)  NOT NULL,
  created_at            TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_vehicles_emp FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE,
  CONSTRAINT chk_seat_cap CHECK (seating_capacity BETWEEN 1 AND 6)
) ENGINE=InnoDB;

-- 3. Routes Table
CREATE TABLE IF NOT EXISTS routes (
  id                    VARCHAR(32)  NOT NULL PRIMARY KEY,
  employee_id           VARCHAR(12)  NOT NULL,
  service_zone          VARCHAR(100) NOT NULL,
  start_location        VARCHAR(120) NOT NULL,
  start_lat             VARCHAR(20)  DEFAULT NULL,
  start_lng             VARCHAR(20)  DEFAULT NULL,
  destination_location  VARCHAR(120) NOT NULL,
  preferred_time        VARCHAR(10)  NOT NULL,
  is_visible            TINYINT(1)   NOT NULL DEFAULT 0,
  days_json             JSON         NOT NULL,
  is_primary            TINYINT(1)   NOT NULL DEFAULT 0,
  created_at            TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_routes_emp FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Rides Table
CREATE TABLE IF NOT EXISTS rides (
  id                    VARCHAR(32)  NOT NULL PRIMARY KEY,
  driver_id             VARCHAR(12)  NOT NULL,
  driver_name           VARCHAR(100) NOT NULL,
  vehicle_type          ENUM('Two-Wheeler', 'Four-Wheeler') NOT NULL,
  vehicle_model         VARCHAR(60)  NOT NULL,
  plate                 VARCHAR(20)  NOT NULL,
  start_location        VARCHAR(120) NOT NULL,
  pickup_points         VARCHAR(255) NOT NULL,
  destination           VARCHAR(120) NOT NULL,
  departure_date        DATE         NOT NULL,
  departure_time        VARCHAR(10)  NOT NULL,
  available_seats       TINYINT      NOT NULL,
  max_seats             TINYINT      NOT NULL,
  status                ENUM('Scheduled', 'Ongoing', 'Completed', 'Rescheduled', 'Cancelled') NOT NULL DEFAULT 'Scheduled',
  is_mine               TINYINT(1)   NOT NULL DEFAULT 0,
  created_at            TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_rides_driver FOREIGN KEY (driver_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Ride Requests Table (Dual Confirmation + Auto-Reject Duplicate Route)
CREATE TABLE IF NOT EXISTS ride_requests (
  id                    VARCHAR(32)  NOT NULL PRIMARY KEY,
  ride_id               VARCHAR(32)  NOT NULL,
  commuter_id           VARCHAR(12)  NOT NULL,
  commuter_name         VARCHAR(100) NOT NULL,
  driver_name           VARCHAR(100) NOT NULL,
  vehicle_type          ENUM('Two-Wheeler', 'Four-Wheeler') NOT NULL,
  vehicle_model         VARCHAR(60)  NOT NULL,
  start_location        VARCHAR(120) NOT NULL,
  pickup_point          VARCHAR(120) NOT NULL,
  destination           VARCHAR(120) NOT NULL,
  departure_date        DATE         NOT NULL,
  departure_time        VARCHAR(10)  NOT NULL,
  driver_confirmed      TINYINT(1)   NOT NULL DEFAULT 0,
  commuter_confirmed    TINYINT(1)   NOT NULL DEFAULT 0,
  status                ENUM('Pending', 'Accepted', 'Confirmed', 'Rejected', 'Cancelled', 'Completed') NOT NULL DEFAULT 'Pending',
  rejection_reason      VARCHAR(255) DEFAULT NULL,
  is_mine_as_commuter   TINYINT(1)   NOT NULL DEFAULT 1,
  is_incoming_for_me    TINYINT(1)   NOT NULL DEFAULT 0,
  created_at            TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_req_ride FOREIGN KEY (ride_id) REFERENCES rides(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Feedback Table
CREATE TABLE IF NOT EXISTS feedback (
  id                    VARCHAR(32)  NOT NULL PRIMARY KEY,
  request_id            VARCHAR(32)  NOT NULL,
  employee_id           VARCHAR(12)  NOT NULL,
  trip_label            VARCHAR(200) NOT NULL,
  rating                TINYINT      NOT NULL,
  comments              TEXT         NOT NULL,
  created_at            TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_rating CHECK (rating BETWEEN 1 AND 5)
) ENGINE=InnoDB;

-- 7. Reward Redemptions Table (With Verifiable Claim ID)
CREATE TABLE IF NOT EXISTS reward_redemptions (
  id                    VARCHAR(32)  NOT NULL PRIMARY KEY,
  claim_id              VARCHAR(32)  NOT NULL UNIQUE,
  employee_id           VARCHAR(12)  NOT NULL,
  title                 VARCHAR(120) NOT NULL,
  cost                  INT          NOT NULL,
  voucher_code          VARCHAR(24)  NOT NULL,
  status                VARCHAR(30)  NOT NULL DEFAULT 'Claimed',
  redeemed_at           TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_redemptions_emp FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 8. Activity History Table
CREATE TABLE IF NOT EXISTS activity_history (
  id                    VARCHAR(32)  NOT NULL PRIMARY KEY,
  employee_id           VARCHAR(12)  NOT NULL,
  category              VARCHAR(40)  NOT NULL,
  action                VARCHAR(120) NOT NULL,
  details               TEXT         NOT NULL,
  status                VARCHAR(40)  NOT NULL,
  created_at            TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Seed Demo Employee (password: SahYatra123)
INSERT IGNORE INTO employees (
  employee_id, full_name, emp_email, phone_no, department, emp_role, active_role, driver_verified, password_hash, total_points_balance
) VALUES (
  'EMP-1024', 'Nisha Pandey', 'nisha.pandey@company.com', '+91 9876543210', 'Engineering', 'Employee', 'Commuter', 0, 'scrypt:demo', 120
);

INSERT IGNORE INTO vehicles (
  id, employee_id, vehicle_type, vehicle_model, registration_number, seating_capacity, rc_number, driving_license
) VALUES (
  'V-1', 'EMP-1024', 'Four-Wheeler', 'Honda City ZX', 'MH12AB1234', 3, 'RC Verified / PUC Valid', 'MH12-20210045123'
);
