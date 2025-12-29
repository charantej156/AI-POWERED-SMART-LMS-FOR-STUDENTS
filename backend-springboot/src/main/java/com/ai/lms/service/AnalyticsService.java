package com.ai.lms.service;

import com.ai.lms.model.Prediction;
import com.ai.lms.repository.PredictionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class AnalyticsService {

    @Autowired
    private PredictionRepository predictionRepository;

    @Autowired
    private MLIntegrationService mlIntegrationService;

    public List<Prediction> getStudentPredictions(Long studentId) {
        return predictionRepository.findByStudentId(studentId);
    }

    // Trigger prediction update
    public void updatePredictions(Long studentId, Long courseId) {
        Double predictedScore = mlIntegrationService.predictScore(studentId, courseId);
        // Save to DB...
    }
}
