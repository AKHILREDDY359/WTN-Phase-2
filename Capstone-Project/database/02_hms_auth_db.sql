USE hms_auth_db;

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(32) PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(24) NOT NULL,
    department VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- BCrypt hash for "password123" ($2a$10$...) is also seeded idempotently by AuthService DataInitializer on startup.
-- Use AuthService startup or /api/auth/register to insert BCrypt-hashed passwords cleanly.
