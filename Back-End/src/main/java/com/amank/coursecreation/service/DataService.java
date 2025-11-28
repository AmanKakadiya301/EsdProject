package com.amank.coursecreation.service;

import com.amank.coursecreation.dto.CourseDetailsResponse;
import com.amank.coursecreation.entity.*;
import com.amank.coursecreation.repo.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DataService {
    @Autowired
    SpecialisationRepo specialisationRepo;

    @Autowired
    CoursesRepo coursesRepo;

    @Autowired
    CourseScheduleRepo courseScheduleRepo;

    @Autowired
    CoursePrerequisiteRepo coursePrerequisiteRepo;

    @Autowired
    SpecialisationCourseRepo specialisationCourseRepo;

    public List<String> getAllSpecialisationNames() {
        List<Specialisation> specialisations = specialisationRepo.findAll();
        List<String> specialisationNames = new ArrayList<>();

        for (Specialisation specialisation : specialisations) {
            specialisationNames.add(specialisation.getName());
        }
        return specialisationNames;
    }

    public List<String> getAllCourseNames() {
        List<Courses> courses = coursesRepo.findAll();
        List<String> courseNames = new ArrayList<>();

        for (Courses course : courses) {
            courseNames.add(course.getName());
        }

        return courseNames;
    }

    public List<CourseDetailsResponse> getAllCoursesWithDetails() {
        List<Courses> courses = coursesRepo.findAll();
        List<CourseDetailsResponse> courseDetails = new ArrayList<>();

        for (Courses course : courses) {
            // Get schedule information
            List<CourseSchedule> schedules = courseScheduleRepo.findAll().stream()
                    .filter(cs -> cs.getCourseId().getCourseId().equals(course.getCourseId()))
                    .toList();

            String time = schedules.isEmpty() ? "" : schedules.get(0).getTime();
            String room = schedules.isEmpty() ? "" : schedules.get(0).getRoom();
            String building = schedules.isEmpty() ? "" : schedules.get(0).getBuilding();
            List<String> days = schedules.stream()
                    .map(CourseSchedule::getDay)
                    .collect(Collectors.toList());

            // Get specialisation
            List<SpecialisationCourse> specCourses = specialisationCourseRepo.findAll().stream()
                    .filter(sc -> sc.getCourseId().getCourseId().equals(course.getCourseId()))
                    .toList();
            String specialisation = specCourses.isEmpty() ? "" : specCourses.get(0).getSpecialisationId().getName();

            // Get prerequisites
            List<CoursePrerequisite> prereqs = coursePrerequisiteRepo.findAll().stream()
                    .filter(cp -> cp.getCourseId().getCourseId().equals(course.getCourseId()))
                    .toList();
            List<String> prerequisites = prereqs.stream()
                    .map(cp -> cp.getPrerequisite().getName())
                    .collect(Collectors.toList());
            String preDescription = prereqs.isEmpty() ? "" : prereqs.get(0).getPreDescription();

            courseDetails.add(new CourseDetailsResponse(
                    course.getCourseId(),
                    course.getCourseCode(),
                    course.getName(),
                    course.getDescription(),
                    course.getYear(),
                    course.getTerm(),
                    course.getFaculty(),
                    course.getCredits(),
                    course.getCapacity(),
                    time,
                    days,
                    room,
                    building,
                    specialisation,
                    prerequisites,
                    preDescription));
        }

        return courseDetails;
    }
}
