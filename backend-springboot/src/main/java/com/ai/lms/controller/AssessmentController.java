package com.ai.lms.controller;

import com.ai.lms.dto.AssessmentRequest;
import com.ai.lms.dto.AssessmentResponse;
import com.ai.lms.dto.SubmissionRequest;
import com.ai.lms.dto.SubmissionResponse;
import com.ai.lms.service.AssessmentService;
import com.ai.lms.service.SubmissionService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assessments")
public class AssessmentController {

    @Autowired
    private AssessmentService assessmentService;

    @Autowired
    private SubmissionService submissionService;

    @Autowired
    private com.ai.lms.service.FileParsingService fileParsingService;

    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public ResponseEntity<AssessmentResponse> createAssessment(@Valid @RequestBody AssessmentRequest request) {
        return ResponseEntity.ok(assessmentService.createAssessment(request));
    }

    @PostMapping(value = "/upload", consumes = "multipart/form-data")
    @PreAuthorize("hasRole('INSTRUCTOR')")

    public ResponseEntity<AssessmentResponse> uploadAssessment(
            @RequestParam("file") org.springframework.web.multipart.MultipartFile file) {
        com.ai.lms.dto.AssessmentRequest request = fileParsingService.parseAssessmentFile(file);
        return ResponseEntity.ok(assessmentService.createAssessment(request));
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<AssessmentResponse>> getAssessmentsByCourse(@PathVariable Long courseId) {
        return ResponseEntity.ok(assessmentService.getAssessmentsByCourse(courseId));
    }

    @GetMapping
    public ResponseEntity<List<AssessmentResponse>> getAllAssessments() {
        return ResponseEntity.ok(assessmentService.getAllAssessments());
    }

    @GetMapping("/{assessmentId}")
    public ResponseEntity<AssessmentResponse> getAssessmentById(@PathVariable Long assessmentId) {
        AssessmentResponse response = assessmentService.getAssessmentById(assessmentId);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{assessmentId}/submit")
    public ResponseEntity<SubmissionResponse> submitAssessment(@PathVariable Long assessmentId,
            @RequestBody SubmissionRequest request) {
        request.setAssessmentId(assessmentId);
        // In a real app, we'd get studentId from the authenticated user
        // request.setStudentId(currentUser.getId());
        return ResponseEntity.ok(submissionService.submitAssessment(request));
    }

    @Autowired
    private com.ai.lms.service.PdfExtractionService pdfExtractionService;

    @Autowired
    private com.ai.lms.service.OpenAiService openAiService;

    @PostMapping(value = "/generate-from-pdf", consumes = "multipart/form-data")
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public ResponseEntity<AssessmentResponse> generateQuizFromPdf(
            @RequestParam("file") org.springframework.web.multipart.MultipartFile file,
            @RequestParam("courseId") Long courseId,
            @RequestParam(value = "difficulty", defaultValue = "Medium") String difficulty) {

        String text = pdfExtractionService.extractTextFromPdf(file);
        AssessmentRequest request = openAiService.generateQuizFromText(text, difficulty);
        request.setCourseId(courseId); // Ensure course ID is linked

        return ResponseEntity.ok(assessmentService.createAssessment(request));
    }
}
