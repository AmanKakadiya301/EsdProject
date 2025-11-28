package com.amank.coursecreation.repo;

import com.amank.coursecreation.entity.Courses;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CoursesRepo extends JpaRepository<Courses, Long> {
    Courses findByName(String name);

    Courses findByCourseCode(String courseCode);
}
