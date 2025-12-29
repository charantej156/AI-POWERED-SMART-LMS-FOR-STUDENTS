package com.ai.lms.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Setter
public class AssessmentResponse {
    private Long id;
    private Long courseId;
    private String title;
    private String description;
    private LocalDateTime dueDate;
    private String type;

    @JsonInclude(JsonInclude.Include.ALWAYS)
    private List<QuestionDto> questions;

    // Explicit getters
    public Long getId() {
        return id;
    }

    public Long getCourseId() {
        return courseId;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public LocalDateTime getDueDate() {
        return dueDate;
    }

    public String getType() {
        return type;
    }

    public List<QuestionDto> getQuestions() {
        System.out.println("getQuestions() called! Returning list with "
                + (questions != null ? questions.size() : "null") + " items");
        return questions;
    }
}
