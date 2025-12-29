package com.ai.lms.service;

import com.ai.lms.dto.SubmissionRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.util.Map;

@Service
public class MLIntegrationService {

    private final WebClient webClient;

    public MLIntegrationService(WebClient.Builder webClientBuilder, @Value("${ml.base-url}") String mlBaseUrl) {
        this.webClient = webClientBuilder.baseUrl(mlBaseUrl).build();
    }

    public Double predictScore(Long studentId, Long courseId) {
        // Call ML service to predict score
        // Mocking request body
        Map<String, Long> request = Map.of("student_id", studentId, "course_id", courseId);
        
        return webClient.post()
                .uri("/ml/predict")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(Map.class)
                .map(response -> (Double) response.get("predicted_score"))
                .onErrorReturn(0.0) // Fallback
                .block();
    }

    public Map<String, Object> gradeSubmission(String content, String type) {
        // Call ML service to grade submission (NLP)
        Map<String, String> request = Map.of("content", content, "type", type);

        return webClient.post()
                .uri("/ml/grade")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(Map.class)
                .onErrorReturn(Map.of("score", 0.0, "feedback", "Error calling ML service"))
                .block();
    }
}
