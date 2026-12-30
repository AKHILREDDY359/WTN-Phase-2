package com.wtn.jpaadvanced.repository;

import com.wtn.jpaadvanced.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Integer> {

    // Exercise 1: Retrieve students by department
    List<Student> findByDepartmentDepartmentName(String departmentName);

    // Exercise 3: Custom JPQL queries
    @Query("SELECT s FROM Student s WHERE s.department.departmentName = :deptName")
    List<Student> findStudentsByDepartmentName(@Param("deptName") String deptName);

    @Query("SELECT s FROM Student s WHERE s.marks > :marks")
    List<Student> findStudentsWithMarksAbove(@Param("marks") double marks);

    @Query("SELECT s FROM Student s WHERE s.address.city = :city")
    List<Student> findStudentsByCity(@Param("city") String city);

    @Query("SELECT s FROM Student s JOIN s.courses c WHERE c.courseName = :courseName")
    List<Student> findStudentsByCourseName(@Param("courseName") String courseName);
}
