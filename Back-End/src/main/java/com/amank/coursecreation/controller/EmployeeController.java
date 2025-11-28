package com.amank.coursecreation.controller;

import com.amank.coursecreation.dto.CourseDetailsResponse;
import com.amank.coursecreation.dto.CreateRequest;
import com.amank.coursecreation.dto.LoginRequest;
import com.amank.coursecreation.dto.UserInfoResponse;
import com.amank.coursecreation.entity.*;
import com.amank.coursecreation.helper.JWTHelper;
import com.amank.coursecreation.service.DataService;
import com.amank.coursecreation.service.EmployeeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@CrossOrigin
@RequiredArgsConstructor
@RestController
public class EmployeeController {
    @Autowired
    private final EmployeeService employeeService;

    @Autowired
    private final DataService dataService;

    @Autowired
    private JWTHelper jwtHelper;

    @GetMapping("/test")
    public ResponseEntity<String> testEndpoint() {
        System.out.println("testEndpoint ok");
        return ResponseEntity.ok("Test endpoint ok");
    }

    @PostMapping("/register")
    public Employees createCustomer(@RequestBody @Valid Employees employees) {
        return employeeService.register(employees);
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody @Valid LoginRequest request) {
        String response = employeeService.login(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/create-course")
    public ResponseEntity<String> createCourse(@RequestBody @Valid CreateRequest request) {
        System.out.print("Printing at Control layer:");
        System.out.println(request);
        try {
            employeeService.createCourse(request);
            return ResponseEntity.ok("Course created successfully!");
        } catch (RuntimeException e) {
            // Check if it's a duplicate error
            if (e.getMessage().contains("already exists")) {
                return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
            }
            // Other runtime exceptions
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @GetMapping("/specialisation-names")
    public ResponseEntity<List<String>> getSpecialisationNames() {
        List<String> specialisationNames = dataService.getAllSpecialisationNames();
        return ResponseEntity.ok(specialisationNames);
    }

    @GetMapping("/course-names")
    public ResponseEntity<List<String>> getCourseNames() {
        List<String> courseNames = dataService.getAllCourseNames();
        return ResponseEntity.ok(courseNames);
    }

    @GetMapping("/api/courses")
    public ResponseEntity<List<CourseDetailsResponse>> getAllCourses() {
        List<CourseDetailsResponse> courses = dataService.getAllCoursesWithDetails();
        return ResponseEntity.ok(courses);
    }

    @GetMapping("/api/user/me")
    public ResponseEntity<UserInfoResponse> getCurrentUser(@RequestHeader("Authorization") String authHeader) {
        String token = authHeader.substring(7); // Remove "Bearer " prefix
        String email = jwtHelper.extractUsername(token);
        UserInfoResponse userInfo = employeeService.getUserInfo(email);
        return ResponseEntity.ok(userInfo);
    }
}
