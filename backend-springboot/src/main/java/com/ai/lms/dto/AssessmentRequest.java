package com.ai.lms.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class AssessmentRequest {
    @NotNull
    private Long courseId;

    @NotBlank
    private String title;

    private String description;

    private LocalDateTime dueDate;

    @NotBlank
    private String type; // QUIZ, ASSIGNMENT, CODING

    private List<QuestionDto> questions;
}
