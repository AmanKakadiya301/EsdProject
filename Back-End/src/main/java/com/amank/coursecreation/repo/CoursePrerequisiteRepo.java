package com.amank.coursecreation.repo;

import com.amank.coursecreation.entity.CoursePrerequisite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CoursePrerequisiteRepo extends JpaRepository<CoursePrerequisite, Long> {
}
