package com.amank.coursecreation.service;

import com.amank.coursecreation.dto.CreateRequest;
import com.amank.coursecreation.dto.LoginRequest;
import com.amank.coursecreation.dto.UserInfoResponse;
import com.amank.coursecreation.entity.*;
import com.amank.coursecreation.exception.EmployeeNotFoundException;
import com.amank.coursecreation.helper.EncryptionService;
import com.amank.coursecreation.helper.JWTHelper;
import com.amank.coursecreation.mapper.CreateMapper;
import com.amank.coursecreation.repo.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import static java.lang.String.format;

@Service
public class EmployeeService {
    @Autowired
    EmployeeRepo repo;

    @Autowired
    CreateMapper mapper;

    @Autowired
    EncryptionService encryptionService;

    @Autowired
    JWTHelper jwtHelper;

    @Autowired
    AuthenticationManager authManager;
    @Autowired
    private SpecialisationRepo specialisationRepo;

    public Employees register(Employees employees) {
        employees.setPassword(encryptionService.encode(employees.getPassword()));
        // Employee savedEmployee = repo.save(employee);
        return repo.save(employees);

    }

    public String login(LoginRequest request) {
        Employees employees = repo.findByEmail(request.email());
        if (employees == null) {
            throw new EmployeeNotFoundException(format("Employee with email %s not found", request.email()));
        }
        // Removed department restriction - all employees can login now
        Authentication auth = authManager
                .authenticate(new UsernamePasswordAuthenticationToken(request.email(), request.password()));
        if (auth.isAuthenticated())
            return jwtHelper.generateToken(request.email());

        return "Wrong Username or Password";
    }

    @Autowired
    private CoursesRepo coursesRepo;

    @Autowired
    private CourseScheduleRepo courseScheduleRepo;

    @Autowired
    private CoursePrerequisiteRepo coursePrerequisiteRepo;

    @Autowired
    private SpecialisationCourseRepo specialisationCourseRepo;

    public void createCourse(CreateRequest request) {
        System.out.print("Printing at Service:");
        System.out.println(request);

        // Validation: Check for duplicate course code
        Courses existingCourseByCode = coursesRepo.findByCourseCode(request.courseCode());
        if (existingCourseByCode != null) {
            throw new RuntimeException("Course with code '" + request.courseCode() + "' already exists");
        }

        // Validation: Check for duplicate course name
        Courses existingCourseByName = coursesRepo.findByName(request.name());
        if (existingCourseByName != null) {
            throw new RuntimeException("Course with name '" + request.name() + "' already exists");
        }

        Courses course = mapper.toCourses(request);
        Courses savedCourse = coursesRepo.save(course);

        for (String d : request.day()) {
            CourseSchedule courseSchedule = mapper.toCourseSchedule(request, savedCourse, d);
            courseScheduleRepo.save(courseSchedule);
        }

        Specialisation specialisation = specialisationRepo.findByName(request.specialisationName());
        SpecialisationCourse specialisationCourse = mapper.toSpecialisationCourse(request, savedCourse, specialisation);
        specialisationCourseRepo.save(specialisationCourse);

        for (String pn : request.prerequisiteName()) {
            Courses courseForPre = coursesRepo.findByName(pn);
            CoursePrerequisite coursePrerequisite = mapper.toCoursePrequisite(request, savedCourse, courseForPre);
            coursePrerequisiteRepo.save(coursePrerequisite);
        }
    }

    public Employees findOrCreateEmployeeByEmail(String email) {
        Employees employee = repo.findByEmail(email);

        if (employee == null) {
            // Create new employee for OAuth users
            employee = new Employees();
            employee.setEmail(email);

            // Assign role based on email
            if ("kakadiyaaman2004@gmail.com".equals(email)) {
                employee.setRole("ADMIN");
            } else {
                employee.setRole("USER");
            }

            // Extract name from email if possible
            String emailPrefix = email.split("@")[0];
            employee.setFirstName(emailPrefix);
            employee.setLastName("");

            employee = repo.save(employee);
        }

        return employee;
    }

    public UserInfoResponse getUserInfo(String email) {
        Employees employee = repo.findByEmail(email);
        if (employee == null) {
            throw new EmployeeNotFoundException(format("Employee with email %s not found", email));
        }

        // Assign ADMIN role to all database employees (JWT login) if role is not set
        // OAuth users already have their role set in findOrCreateEmployeeByEmail
        String role = employee.getRole();
        if (role == null || role.isEmpty()) {
            role = "ADMIN"; // All JWT employees can create courses
        }

        return new UserInfoResponse(
                employee.getEmail(),
                role,
                employee.getFirstName(),
                employee.getLastName());
    }
}
