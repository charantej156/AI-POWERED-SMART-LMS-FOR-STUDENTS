package com.ai.lms.service;

import com.ai.lms.dto.AssessmentRequest;
import com.ai.lms.dto.QuestionDto;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class OpenAiService {

    private final WebClient webClient;
    private final String apiKey;
    private final ObjectMapper objectMapper;

    public OpenAiService(WebClient.Builder webClientBuilder,
            @Value("${openai.api.key}") String apiKey,
            ObjectMapper objectMapper) {
        this.webClient = webClientBuilder.baseUrl("https://api.openai.com/v1").build();
        this.apiKey = apiKey;
        this.objectMapper = objectMapper;
    }

    public AssessmentRequest generateQuizFromText(String text, String difficulty) {
        // Truncate text if too long to avoid token limits (simplified)
        String safeText = text.length() > 3000 ? text.substring(0, 3000) : text;

        String prompt = String.format(
                "Generate 5 %s level Multiple Choice Questions based on the following text. " +
                        "Return ONLY a raw JSON object (no markdown formatting) with this structure: " +
                        "{ \"title\": \"Quiz Title\", \"description\": \"Short description based on text\", " +
                        "\"questions\": [ { \"text\": \"Question text\", \"type\": \"MCQ\", \"options\": " +
                        "[ { \"text\": \"Option 1\", \"isCorrect\": boolean }, ... ] } ] } " +
                        "\n\nText: %s",
                difficulty, safeText);

        Map<String, Object> requestBody = Map.of(
                "model", "gpt-3.5-turbo",
                "messages", List.of(
                        Map.of("role", "system", "content",
                                "You are a helpful assistant that generates quizzes in JSON format."),
                        Map.of("role", "user", "content", prompt)),
                "temperature", 0.7);

        try {
            String jsonResponse = webClient.post()
                    .uri("/chat/completions")
                    .header("Authorization", "Bearer " + apiKey)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();

            return parseOpenAiResponse(jsonResponse);
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate quiz from AI: " + e.getMessage(), e);
        }
    }

    private AssessmentRequest parseOpenAiResponse(String jsonResponse) {
        try {
            JsonNode root = objectMapper.readTree(jsonResponse);
            String content = root.path("choices").get(0).path("message").path("content").asText();

            // Clean up any markdown code blocks if AI ignores instructions
            content = content.replace("```json", "").replace("```", "").trim();

            return objectMapper.readValue(content, AssessmentRequest.class);
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Failed to parse AI response", e);
        }
    }
}
