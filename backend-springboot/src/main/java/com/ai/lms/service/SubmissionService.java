package com.ai.lms.service;

import com.ai.lms.dto.SubmissionAnswerDto;
import com.ai.lms.dto.SubmissionRequest;
import com.ai.lms.dto.SubmissionResponse;
import com.ai.lms.model.*;
import com.ai.lms.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class SubmissionService {

        @Autowired
        private SubmissionRepository submissionRepository;

        @Autowired
        private AssessmentRepository assessmentRepository;

        @Autowired
        private UserRepository userRepository;

        @Autowired
        private QuestionRepository questionRepository;

        @Autowired
        private OptionRepository optionRepository;

        @Autowired
        private SubmissionAnswerRepository submissionAnswerRepository;

        @Autowired
        private GradingService gradingService;

        @Autowired
        private GradeRepository gradeRepository;

        @Transactional
        public SubmissionResponse submitAssessment(SubmissionRequest request) {
                String username = ((UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal())
                                .getUsername();
                User student = userRepository.findByUsername(username)
                                .orElseThrow(() -> new RuntimeException("User not found"));

                Assessment assessment = assessmentRepository.findById(request.getAssessmentId())
                                .orElseThrow(() -> new RuntimeException("Assessment not found"));

                // Check if already submitted - safely handle existing submission
                Optional<Submission> existing = submissionRepository.findByAssessmentIdAndStudentId(assessment.getId(),
                                student.getId());
                if (existing.isPresent()) {
                    Submission existingSubmission = existing.get();
                    // Re-grade existing submission
                    gradingService.gradeSubmission(existingSubmission.getId());
                    return mapToResponse(existingSubmission);
                }

                Submission submission = new Submission();
                submission.setAssessment(assessment);
                submission.setStudent(student);
                submission.setFileUrl(request.getFileUrl());
                submission.setContent(request.getContent());

                Submission savedSubmission = submissionRepository.save(submission);

                if (request.getAnswers() != null) {
                        for (SubmissionAnswerDto ansDto : request.getAnswers()) {
                                SubmissionAnswer answer = new SubmissionAnswer();
                                answer.setSubmission(savedSubmission);
                                Question question = questionRepository.findById(ansDto.getQuestionId())
                                                .orElseThrow(() -> new RuntimeException("Question not found"));
                                answer.setQuestion(question);
                                answer.setAnswerText(ansDto.getAnswerText());

                                if (ansDto.getSelectedOptionId() != null) {
                                        Option option = optionRepository.findById(ansDto.getSelectedOptionId())
                                                        .orElseThrow(() -> new RuntimeException("Option not found"));
                                        answer.setSelectedOption(option);
                                }

                                submissionAnswerRepository.save(answer);
                        }
                }

                // Auto-grade immediately
                gradingService.gradeSubmission(savedSubmission.getId());

                return mapToResponse(savedSubmission);
        }

        public List<SubmissionResponse> getSubmissionsByAssessment(Long assessmentId) {
                return submissionRepository.findByAssessmentId(assessmentId).stream()
                                .map(this::mapToResponse)
                                .collect(Collectors.toList());
        }

        public SubmissionResponse getMySubmission(Long assessmentId) {
                String username = ((UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal())
                                .getUsername();
                User student = userRepository.findByUsername(username)
                                .orElseThrow(() -> new RuntimeException("User not found"));

                Submission submission = submissionRepository
                                .findByAssessmentIdAndStudentId(assessmentId, student.getId())
                                .orElseThrow(() -> new RuntimeException("Submission not found"));
                return mapToResponse(submission);
        }

        public List<SubmissionResponse> getMySubmissions() {
                String username = ((UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal())
                                .getUsername();
                User student = userRepository.findByUsername(username)
                                .orElseThrow(() -> new RuntimeException("User not found"));

                return submissionRepository.findByStudentId(student.getId()).stream()
                                .map(this::mapToResponse)
                                .collect(Collectors.toList());
        }

        private SubmissionResponse mapToResponse(Submission submission) {
                SubmissionResponse response = new SubmissionResponse();

                response.setId(submission.getId());
                response.setAssessmentId(submission.getAssessment().getId());
                response.setStudentId(submission.getStudent().getId());
                response.setStudentName(submission.getStudent().getFullName());
                response.setSubmittedAt(submission.getSubmittedAt());
                response.setFileUrl(submission.getFileUrl());
                response.setContent(submission.getContent());
                response.setAssessmentTitle(submission.getAssessment().getTitle());

                // Fetch score if graded
                Optional<Grade> grade = gradeRepository.findBySubmissionId(submission.getId());
                grade.ifPresent(g -> response.setScore(g.getScore().intValue()));

                return response;
        }
}
