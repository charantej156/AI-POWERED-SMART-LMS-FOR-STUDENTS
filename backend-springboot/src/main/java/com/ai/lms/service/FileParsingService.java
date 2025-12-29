package com.ai.lms.service;

import com.ai.lms.dto.AssessmentRequest;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@Service
public class FileParsingService {

    private final ObjectMapper objectMapper;

    public FileParsingService(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public AssessmentRequest parseAssessmentFile(MultipartFile file) {
        try {
            // Validate file type
            String contentType = file.getContentType();
            if (contentType == null || !contentType.equals("application/json")) {
                // Also check filename extension as backup
                if (!file.getOriginalFilename().toLowerCase().endsWith(".json")) {
                    throw new RuntimeException("Invalid file type. Please upload a JSON file.");
                }
            }

            return objectMapper.readValue(file.getInputStream(), AssessmentRequest.class);
        } catch (IOException e) {
            throw new RuntimeException("Failed to parse assessment file: " + e.getMessage(), e);
        }
    }
}
