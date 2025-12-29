package com.ai.lms.dto;

import lombok.Data;
import java.util.List;

@Data
public class SubmissionRequest {
    private Long assessmentId;
    private Long studentId; // In real app, get from SecurityContext
    private String fileUrl;
    private String content;
    private List<SubmissionAnswerDto> answers;
}
