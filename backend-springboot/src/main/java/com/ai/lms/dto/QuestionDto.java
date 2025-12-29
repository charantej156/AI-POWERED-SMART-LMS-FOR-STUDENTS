package com.ai.lms.dto;

import lombok.Setter;
import java.util.List;

@Setter
public class QuestionDto {
    private Long id;
    private String text;
    private String type;
    private Integer points;
    private String correctAnswer;
    private List<OptionDto> options;

    public Long getId() {
        return id;
    }

    public String getText() {
        return text;
    }

    public String getType() {
        return type;
    }

    public Integer getPoints() {
        return points;
    }

    public String getCorrectAnswer() {
        return correctAnswer;
    }

    public List<OptionDto> getOptions() {
        return options;
    }
}
