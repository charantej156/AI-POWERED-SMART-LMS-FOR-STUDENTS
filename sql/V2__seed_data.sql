-- Insert Roles
INSERT INTO roles (name) VALUES ('ROLE_ADMIN');
INSERT INTO roles (name) VALUES ('ROLE_INSTRUCTOR');
INSERT INTO roles (name) VALUES ('ROLE_STUDENT');

-- Insert Users (Passwords are 'password' hashed with bcrypt)
-- $2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG -> password
INSERT INTO users (username, password, email, full_name) VALUES 
('admin', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'admin@lms.com', 'System Admin'),
('instructor1', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'instructor1@lms.com', 'John Doe'),
('student1', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'student1@lms.com', 'Alice Smith'),
('student2', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'student2@lms.com', 'Bob Johnson');

-- Assign Roles
INSERT INTO user_roles (user_id, role_id) VALUES 
(1, 1), -- Admin
(2, 2), -- Instructor
(3, 3), -- Student
(4, 3); -- Student

-- Insert Courses
INSERT INTO courses (title, description, instructor_id) VALUES 
('Introduction to AI', 'Learn the basics of Artificial Intelligence.', 2),
('Advanced Java Programming', 'Deep dive into Java ecosystem.', 2);

-- Enroll Students
INSERT INTO course_enrollments (course_id, student_id) VALUES 
(1, 3),
(1, 4),
(2, 3);

-- Insert Assessments
INSERT INTO assessments (course_id, title, description, due_date, type) VALUES 
(1, 'AI Basics Quiz', 'Multiple choice questions about AI history.', DATE_ADD(NOW(), INTERVAL 7 DAY), 'QUIZ'),
(1, 'Neural Networks Essay', 'Write a short essay on how NN works.', DATE_ADD(NOW(), INTERVAL 14 DAY), 'ASSIGNMENT');

-- Insert Questions
INSERT INTO questions (assessment_id, text, type, points, correct_answer) VALUES 
(1, 'Who is the father of AI?', 'MCQ', 1, 'John McCarthy'),
(1, 'What does ML stand for?', 'MCQ', 1, 'Machine Learning');

-- Insert Options
INSERT INTO options (question_id, text, is_correct) VALUES 
(1, 'Alan Turing', FALSE),
(1, 'John McCarthy', TRUE),
(1, 'Elon Musk', FALSE),
(2, 'Machine Learning', TRUE),
(2, 'Mother Land', FALSE);
