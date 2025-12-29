package com.ai.lms.repository;

import com.ai.lms.model.Prediction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PredictionRepository extends JpaRepository<Prediction, Long> {
    List<Prediction> findByStudentId(Long studentId);
    List<Prediction> findByCourseId(Long courseId);
}
