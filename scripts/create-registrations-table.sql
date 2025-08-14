-- Create registrations table for Quiz Heist event
CREATE TABLE IF NOT EXISTS registrations (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  roll_number VARCHAR(50) NOT NULL,
  department VARCHAR(100) NOT NULL,
  specialization VARCHAR(20) NOT NULL CHECK (specialization IN ('Regular', 'IDP', 'IDDMP')),
  year_of_study VARCHAR(20) NOT NULL,
  specific_topics TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on roll_number for faster lookups
CREATE INDEX IF NOT EXISTS idx_registrations_roll_number ON registrations(roll_number);
