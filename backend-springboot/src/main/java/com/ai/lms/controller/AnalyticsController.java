package com.ai.lms.controller;

import com.ai.lms.model.Prediction;
import com.ai.lms.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Prediction>> getStudentPredictions(@PathVariable Long studentId) {
        return ResponseEntity.ok(analyticsService.getStudentPredictions(studentId));
    }
}
