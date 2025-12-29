package com.ai.lms.dto;

import lombok.Data;

@Data
public class SubmissionAnswerDto {
    private Long questionId;
    private String answerText;
    private Long selectedOptionId;
}
