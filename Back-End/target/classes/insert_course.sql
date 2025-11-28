-- Clear existing data before insertion
DELETE FROM course_prerequisite;
DELETE FROM specialisation_course;
DELETE FROM course_schedule;
DELETE FROM courses;
DELETE FROM employees;
DELETE FROM departments;
DELETE FROM specialisation;

INSERT INTO departments (name, capacity)
    VALUES
        ('Admin', 10),
        ('Human Resources', 50),
        ('Engineering', 200),
        ('Marketing', 100),
        ('Sales', 150);



INSERT INTO employees (first_name, last_name, email, title, photograph_path, department, password)
    VALUES
        ('Aman', 'Kakadiya', 'kakadiyaaman3001@gmail.com', 'Manager', '/images/john_doe.jpg', (SELECT department_id FROM departments WHERE name = 'Human Resources'), '$2b$12$rBG98jdRBumKrI2sAt0UFuTIOYqDaHRmzdOkgaKT1uTxTTXzkG2dS'),
        ('Jane', 'Smith', 'jane@gmail.com', 'Engineer', '/images/jane_smith.jpg', (SELECT department_id FROM departments WHERE name = 'Engineering'), '$2b$12$LxU4oJ9NmR8IxpUf/FAHieVP1UfbkL.WTONGtu9eQelJubuERyUuO'),
        ('Robert', 'Brown', 'robert@gmail.com', 'Marketing Specialist', '/images/robert_brown.jpg', (SELECT department_id FROM departments WHERE name = 'Marketing'), '$2b$12$8/GxAbbVS8wzsP3wIcB3h.74wlyqyLnJc8KTypiiz8NEWXn1vD72.'),
        ('Emily', 'Davis', 'emily@gmail.com', 'Sales Representative', '/images/emily_davis.jpg', (SELECT department_id FROM departments WHERE name = 'Sales'), '$2b$12$6k4EeHL/gOCrHkWGkSRa2eCzMPmpU7mcJwL1PA8PzaNGCJxQx5D7K'),
        ('Alice', 'Admin', 'alice@gmail.com', 'Administrator', '/images/alice_admin.jpg', (SELECT department_id FROM departments WHERE name = 'Admin'), '$2b$12$Fro2r/hJXk7s0VDCMuEEdOIYxG3j1VjrKF8BzI6UpY6i1Oc3l/Yhy');


INSERT INTO courses (course_id, course_code, name, description, year, term, faculty, credits, capacity)
VALUES
    (1, 'CS101', 'Introduction to Computer Science', 'Learn the basics of computer science.', 2025, 1, 'Pritham Das', 4, 100),
    (2, 'MKTG101', 'Introduction to Marketing', 'Learn the fundamentals of marketing.', 2025, 1, 'Marketing', 4, 50),
    (3, 'ENGR201', 'Data Structures and Algorithms', 'Deep dive into data structures and algorithms.', 2025, 2, 'Satvika S.', 4, 150),
    (4, 'MKTG201', 'Consumer Behavior', 'Study of consumer behavior and psychology in marketing.', 2025, 2, 'Krishna M.', 4, 80),
    (5, 'DAS 839', 'NoSQL Systems', 'Designed to handle large volumes of unstructured and semi-structured data.', 2025, 2, 'Deep Patel', 4, 115),
    (6, 'AID-514', 'VR', 'Virtual Recgn', 2025, 1, 'Mayank S.', 4, 100);


INSERT INTO course_schedule (course_id, time, day, room, building)
    VALUES
        (1, '09:00:00', 'Monday', 'Room 101', 'Engineering Building'),
        (2, '10:00:00', 'Tuesday', 'Room 201', 'Marketing Building'),
        (3, '11:00:00', 'Wednesday', 'Room 303', 'Engineering Building'),
        (4, '12:00:00', 'Thursday', 'Room 404', 'Marketing Building'),
        (5, '13:00:00', 'Friday', 'Room 505', 'Engineering Building'),
        (6, '14:00:00', 'Saturday', 'Room 606', 'Marketing Building');


INSERT INTO specialisation (code, name, description, year, credits_required)
    VALUES
        ('CS-SW', 'Software Engineering', 'Specialisation in software engineering.', 2025, 20),
        ('CS-DS', 'Data Science', 'Specialisation in data science and machine learning.', 2025, 20),
        ('CS-CB', 'Cyber Security', 'Specialisation in cyber security.', 2025, 20);


INSERT INTO specialisation_course (specialisation_id, course_id)
    VALUES
        (1, 1),  -- Software Engineering takes "Introduction to Computer Science"
        (1, 3),  -- Software Engineering takes "Data Structures and Algorithms"
        (2, 1),  -- Data Science takes "Introduction to Computer Science"
        (2, 3);  -- Data Science takes "Data Structures and Algorithms"
--
INSERT INTO course_prerequisite (course_id, prerequisite, pre_description)
    VALUES
        (3, 1, 'Introduction to Computer Science is a prerequisite for Data Structures and Algorithms.'),
        (4, 2, 'Introduction to Marketing is a prerequisite for Consumer Behavior.');
