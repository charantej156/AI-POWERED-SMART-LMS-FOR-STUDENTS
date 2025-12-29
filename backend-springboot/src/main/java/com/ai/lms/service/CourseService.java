package com.ai.lms.service;

import com.ai.lms.dto.CourseRequest;
import com.ai.lms.dto.CourseResponse;
import com.ai.lms.model.Course;
import com.ai.lms.model.CourseEnrollment;
import com.ai.lms.model.User;
import com.ai.lms.repository.CourseEnrollmentRepository;
import com.ai.lms.repository.CourseRepository;
import com.ai.lms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CourseEnrollmentRepository courseEnrollmentRepository;

    public CourseResponse createCourse(CourseRequest courseRequest) {
        String username = ((UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal())
                .getUsername();
        User instructor = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Course course = new Course();
        course.setTitle(courseRequest.getTitle());
        course.setDescription(courseRequest.getDescription());
        course.setInstructor(instructor);

        Course savedCourse = courseRepository.save(course);
        return mapToResponse(savedCourse);
    }

    public List<CourseResponse> getAllCourses() {
        return courseRepository.findAll().stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public List<CourseResponse> getMyCourses() {
        String username = ((UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal())
                .getUsername();
        User user = userRepository.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));

        // If instructor, return courses created by them
        // If student, return enrolled courses
        // Simplified logic: check roles or just return both sets?
        // For now, let's assume separate endpoints or logic based on role.
        // Let's return courses where user is instructor OR student.

        // Actually, let's keep it simple.
        return courseRepository.findAll().stream()
                .filter(c -> c.getInstructor().getId().equals(user.getId()) ||
                        courseEnrollmentRepository.findByCourseIdAndStudentId(c.getId(), user.getId()).isPresent())
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public CourseResponse getCourseById(Long courseId) {
        Course course = courseRepository.findById(courseId).orElseThrow(() -> new RuntimeException("Course not found"));
        return mapToResponse(course);
    }

    @Transactional
    public void enrollCourse(Long courseId) {
        String username = ((UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal())
                .getUsername();
        User student = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Course course = courseRepository.findById(courseId).orElseThrow(() -> new RuntimeException("Course not found"));

        if (courseEnrollmentRepository.findByCourseIdAndStudentId(courseId, student.getId()).isPresent()) {
            throw new RuntimeException("Already enrolled");
        }

        CourseEnrollment enrollment = new CourseEnrollment();
        enrollment.setCourse(course);
        enrollment.setStudent(student);
        courseEnrollmentRepository.save(enrollment);
    }

    private CourseResponse mapToResponse(Course course) {
        CourseResponse response = new CourseResponse();
        response.setId(course.getId());
        response.setTitle(course.getTitle());
        response.setDescription(course.getDescription());
        response.setInstructorId(course.getInstructor().getId());
        response.setInstructorName(course.getInstructor().getFullName());
        response.setCreatedAt(course.getCreatedAt());
        return response;
    }
}
