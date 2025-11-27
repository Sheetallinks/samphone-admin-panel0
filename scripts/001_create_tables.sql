-- Users table for SAM and team members
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'technician', 'receptionist', 'manager')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Repair tickets table
CREATE TABLE IF NOT EXISTS repair_tickets (
  id SERIAL PRIMARY KEY,
  customer_name TEXT NOT NULL,
  contact TEXT NOT NULL,
  imei_no TEXT NOT NULL,
  model TEXT NOT NULL,
  problem TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  service_name TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'delivered')),
  assigned_to INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert default admin user (SAM)
INSERT INTO users (name, email, password, role) 
VALUES ('SAM', 'sam@samphone.com', 'admin123', 'admin')
ON CONFLICT (email) DO NOTHING;
