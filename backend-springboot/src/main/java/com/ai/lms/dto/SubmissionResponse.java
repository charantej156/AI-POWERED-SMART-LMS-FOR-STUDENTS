package com.ai.lms.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class SubmissionResponse {
    private Long id;
    private Long assessmentId;
    private Long studentId;
    private String studentName;
    private LocalDateTime submittedAt;
    private String fileUrl;
    private String content;
    private Integer score; // new field for marks
    private String assessmentTitle; // new field for history display
}
