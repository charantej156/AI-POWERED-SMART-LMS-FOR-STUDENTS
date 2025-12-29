-- Convert student1 to instructor role
UPDATE user_roles 
SET role_id = (SELECT id FROM roles WHERE name = 'ROLE_INSTRUCTOR')
WHERE user_id = (SELECT id FROM users WHERE username = 'student1');

SELECT 'Successfully converted student1 to INSTRUCTOR role!' as message;
