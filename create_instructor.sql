-- Create instructor account
-- Password is 'password123' (BCrypt encoded)
INSERT INTO users (username, password, email, full_name, created_at, updated_at)
VALUES ('instructor1', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'instructor@lms.com', 'Test Instructor', NOW(), NOW());

-- Get the user ID (assuming it's the latest inserted)
SET @user_id = LAST_INSERT_ID();

-- Get the INSTRUCTOR role ID
SET @role_id = (SELECT id FROM roles WHERE name = 'ROLE_INSTRUCTOR');

-- Assign INSTRUCTOR role to the user
INSERT INTO user_roles (user_id, role_id)
VALUES (@user_id, @role_id);

