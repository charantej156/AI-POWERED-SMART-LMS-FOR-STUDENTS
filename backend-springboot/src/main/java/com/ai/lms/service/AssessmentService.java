package com.ai.lms.service;

import com.ai.lms.dto.AssessmentRequest;
import com.ai.lms.dto.AssessmentResponse;
import com.ai.lms.dto.OptionDto;
import com.ai.lms.dto.QuestionDto;
import com.ai.lms.model.Assessment;
import com.ai.lms.model.Course;
import com.ai.lms.model.Option;
import com.ai.lms.model.Question;
import com.ai.lms.repository.AssessmentRepository;
import com.ai.lms.repository.SubmissionRepository;
import com.ai.lms.repository.CourseRepository;
import com.ai.lms.repository.OptionRepository;
import com.ai.lms.repository.QuestionRepository;
import com.ai.lms.repository.SubmissionAnswerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AssessmentService {

    @Autowired
    private AssessmentRepository assessmentRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private OptionRepository optionRepository;

    @Autowired
    private SubmissionRepository submissionRepository;

    @Autowired
    private SubmissionAnswerRepository submissionAnswerRepository;

    @Transactional
    public AssessmentResponse createAssessment(AssessmentRequest request) {
        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Assessment assessment = new Assessment();
        assessment.setCourse(course);
        assessment.setTitle(request.getTitle());
        assessment.setDescription(request.getDescription());
        assessment.setDueDate(request.getDueDate());
        assessment.setType(request.getType());

        Assessment savedAssessment = assessmentRepository.save(assessment);

        if (request.getQuestions() != null) {
            for (QuestionDto qDto : request.getQuestions()) {
                Question question = new Question();
                question.setAssessment(savedAssessment);
                question.setText(qDto.getText());
                question.setType(qDto.getType());
                question.setPoints(qDto.getPoints());
                question.setCorrectAnswer(qDto.getCorrectAnswer());
                Question savedQuestion = questionRepository.save(question);

                if (qDto.getOptions() != null) {
                    for (OptionDto oDto : qDto.getOptions()) {
                        Option option = new Option();
                        option.setQuestion(savedQuestion);
                        option.setText(oDto.getText());
                        option.setIsCorrect(oDto.getIsCorrect());
                        optionRepository.save(option);
                    }
                }
            }
        }

        return mapToResponse(savedAssessment);
    }

    public List<AssessmentResponse> getAssessmentsByCourse(Long courseId) {
        return assessmentRepository.findByCourseId(courseId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<AssessmentResponse> getAllAssessments() {
        return assessmentRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public AssessmentResponse getAssessmentById(Long assessmentId) {
        System.out.println("Fetching assessment with ID: " + assessmentId);
        Assessment assessment = assessmentRepository.findById(assessmentId)
                .orElseThrow(() -> new RuntimeException("Assessment not found with id: " + assessmentId));
        System.out.println("Found assessment: " + assessment.getTitle());
        return mapToResponse(assessment);
    }

    private AssessmentResponse mapToResponse(Assessment assessment) {
        AssessmentResponse response = new AssessmentResponse();
        response.setId(assessment.getId());
        response.setCourseId(assessment.getCourse().getId());
        response.setTitle(assessment.getTitle());
        response.setDescription(assessment.getDescription());
        response.setDueDate(assessment.getDueDate());
        response.setType(assessment.getType());

        List<Question> questions = questionRepository.findByAssessmentId(assessment.getId());
        System.out.println("Found " + (questions != null ? questions.size() : "null") + " questions for assessment "
                + assessment.getId());
        List<QuestionDto> questionDtos = questions.stream().map(q -> {
            QuestionDto qDto = new QuestionDto();
            qDto.setId(q.getId());
            qDto.setText(q.getText());
            qDto.setType(q.getType());
            qDto.setPoints(q.getPoints());
            // Don't send correct answer to student in a real app if it's a quiz, but for
            // simplicity here we might.
            // Let's keep it simple.

            List<Option> options = optionRepository.findByQuestionId(q.getId());
            List<OptionDto> optionDtos = options.stream().map(o -> {
                OptionDto oDto = new OptionDto();
                oDto.setId(o.getId());
                oDto.setText(o.getText());
                // oDto.setIsCorrect(o.getIsCorrect()); // Hide correct flag for students?
                return oDto;
            }).collect(Collectors.toList());
            qDto.setOptions(optionDtos);

            return qDto;
        }).collect(Collectors.toList());

        System.out.println("questionDtos list size: " + questionDtos.size());
        if (!questionDtos.isEmpty()) {
            System.out.println("First question: " + questionDtos.get(0).getText());
            System.out.println("First question has "
                    + (questionDtos.get(0).getOptions() != null ? questionDtos.get(0).getOptions().size() : "null")
                    + " options");
        }

        response.setQuestions(questionDtos);
        System.out.println("Response has " + (response.getQuestions() != null ? response.getQuestions().size() : "null")
                + " questions");
        return response;
    }
}
