package com.amank.coursecreation.dto;

import java.util.List;

public record CourseDetailsResponse(
                Integer courseId,
                String courseCode,
                String name,
                String description,
                Integer year,
                Integer term,
                String faculty,
                Integer credits,
                Integer capacity,
                String time,
                List<String> days,
                String room,
                String building,
                String specialisation,
                List<String> prerequisites,
                String preDescription) {
}
