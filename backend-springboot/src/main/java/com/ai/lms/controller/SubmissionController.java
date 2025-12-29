package com.ai.lms.controller;

import com.ai.lms.dto.SubmissionRequest;
import com.ai.lms.dto.SubmissionResponse;
import com.ai.lms.service.SubmissionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/submissions")
public class SubmissionController {

    @Autowired
    private SubmissionService submissionService;

    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<SubmissionResponse> submitAssessment(@RequestBody SubmissionRequest request) {
        return ResponseEntity.ok(submissionService.submitAssessment(request));
    }

    @GetMapping("/assessment/{assessmentId}")
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public ResponseEntity<List<SubmissionResponse>> getSubmissionsByAssessment(@PathVariable Long assessmentId) {
        return ResponseEntity.ok(submissionService.getSubmissionsByAssessment(assessmentId));
    }

    @GetMapping("/my/{assessmentId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<SubmissionResponse> getMySubmission(@PathVariable Long assessmentId) {
        return ResponseEntity.ok(submissionService.getMySubmission(assessmentId));
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<SubmissionResponse>> getMySubmissions() {
        return ResponseEntity.ok(submissionService.getMySubmissions());
    }
}
