package com.ai.lms.service;

import com.ai.lms.model.Grade;
import com.ai.lms.model.Submission;
import com.ai.lms.repository.GradeRepository;
import com.ai.lms.repository.SubmissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

@Service
public class GradingService {

    @Autowired
    private GradeRepository gradeRepository;

    @Autowired
    private SubmissionRepository submissionRepository;

    @Autowired
    private MLIntegrationService mlIntegrationService;

    @Transactional
    public void gradeSubmission(Long submissionId) {
        Submission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));

        // Simple logic: if quiz, calculate from answers. If assignment, call ML.
        // For this demo, let's assume all are auto-graded via ML or simple logic.

        double score = 0;
        double maxScore = 100; // Default

        if (submission.getAssessment().getType().equals("QUIZ")) {
            // Calculate based on correct answers (simplified)
            // In real app, we'd query SubmissionAnswers and compare with Options
            score = 80.0; // Mock score
        } else {
            // Call ML service for NLP grading
            Map<String, Object> mlResult = mlIntegrationService.gradeSubmission(submission.getContent(),
                    submission.getAssessment().getType());
            if (mlResult != null && mlResult.containsKey("score")) {
                Object scoreObj = mlResult.get("score");
                if (scoreObj instanceof Integer) {
                    score = ((Integer) scoreObj).doubleValue();
                } else if (scoreObj instanceof Double) {
                    score = (Double) scoreObj;
                }
            }
        }

        Grade grade = gradeRepository.findBySubmissionId(submissionId).orElse(new Grade());
        grade.setSubmission(submission);
        grade.setScore(score);
        grade.setMaxScore(maxScore);
        gradeRepository.save(grade);
    }
}
