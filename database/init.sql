CREATE TABLE IF NOT EXISTS employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    department VARCHAR(120) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO employees (name, email, department)
VALUES
    ('Aarav Sharma', 'aarav.sharma@example.com', 'Engineering'),
    ('Diya Patel', 'diya.patel@example.com', 'Human Resources'),
    ('Rohan Kumar', 'rohan.kumar@example.com', 'Finance')
ON CONFLICT (email) DO NOTHING;
