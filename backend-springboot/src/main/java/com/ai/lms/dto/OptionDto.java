package com.ai.lms.dto;

import lombok.Setter;

@Setter
public class OptionDto {
    private Long id;
    private String text;
    private Boolean isCorrect;

    public Long getId() {
        return id;
    }

    public String getText() {
        return text;
    }

    public Boolean getIsCorrect() {
        return isCorrect;
    }
}
