import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AssessmentService } from '../../services/assessment.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-assessment-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="quiz-page" *ngIf="assessment && assessment.questions">
      <!-- Header -->
      <div class="quiz-header card-glass">
        <div class="header-content">
          <div>
            <h1 class="quiz-title">{{ assessment.title }}</h1>
            <p class="quiz-description">{{ assessment.description }}</p>
          </div>
          
          <!-- Timer (if timed) -->
          <div *ngIf="assessment.duration" class="timer" [class.warning]="timeRemaining < 300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
              <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <span class="timer-text">{{ formatTime(timeRemaining) }}</span>
          </div>
        </div>

        <!-- Progress Bar -->
        <div class="progress-section">
          <div class="progress-info">
            <span>Question {{ currentQuestionIndex + 1 }} of {{ assessment.questions.length }}</span>
            <span>{{ answeredCount }} answered</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" [style.width.%]="progressPercentage"></div>
          </div>
        </div>
      </div>

      <!-- Question Card -->
      <div class="question-card card-glass animate-fade-in">
        <div class="question-header">
          <div class="question-badge">Q{{ currentQuestionIndex + 1 }}</div>
          <div class="question-points">{{ currentQuestion.points }} points</div>
        </div>

        <div class="question-content">
          <h2 class="question-text">{{ currentQuestion.text }}</h2>

          <!-- MCQ Options -->
          <div *ngIf="currentQuestion.type === 'MCQ'" class="options-list">
            <label 
              *ngFor="let opt of currentQuestion.options; let i = index" 
              class="option-item"
              [class.selected]="selectedOptions[currentQuestion.id] === opt.id"
            >
              <input 
                type="radio" 
                [name]="'q' + currentQuestion.id" 
                [value]="opt.id" 
                [(ngModel)]="selectedOptions[currentQuestion.id]"
                (change)="markAsAnswered()"
              >
              <span class="option-radio"></span>
              <span class="option-text">{{ opt.text }}</span>
            </label>
          </div>

          <!-- Short Answer -->
          <div *ngIf="currentQuestion.type === 'SHORT_ANSWER'" class="answer-input">
            <textarea 
              [(ngModel)]="answers[currentQuestion.id]" 
              (input)="markAsAnswered()"
              placeholder="Type your answer here..."
              rows="6"
              class="form-input-modern"
            ></textarea>
            <div class="char-count">{{ (answers[currentQuestion.id] || '').length }} characters</div>
          </div>

          <!-- Coding -->
          <div *ngIf="currentQuestion.type === 'CODING'" class="answer-input">
            <textarea 
              [(ngModel)]="answers[currentQuestion.id]" 
              (input)="markAsAnswered()"
              placeholder="Write your code here..."
              rows="12"
              class="form-input-modern code-input"
            ></textarea>
            <div class="char-count">{{ (answers[currentQuestion.id] || '').length }} characters</div>
          </div>
        </div>

        <!-- Navigation -->
        <div class="question-nav">
          <button 
            class="btn btn-secondary" 
            (click)="previousQuestion()" 
            [disabled]="currentQuestionIndex === 0"
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 3L6 10L13 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Previous
          </button>

          <button class="btn btn-ghost" (click)="toggleMarkForReview()">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 3L10 8L15 3V17L10 12L5 17V3Z" [attr.fill]="markedForReview.has(currentQuestion.id) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
            </svg>
            {{ markedForReview.has(currentQuestion.id) ? 'Unmark' : 'Mark for Review' }}
          </button>

          <button 
            *ngIf="currentQuestionIndex < assessment.questions.length - 1"
            class="btn btn-primary" 
            (click)="nextQuestion()"
          >
            Next
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 3L14 10L7 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>

          <button 
            *ngIf="currentQuestionIndex === assessment.questions.length - 1"
            class="btn btn-primary" 
            (click)="showSubmitConfirmation = true"
          >
            Submit Assessment
          </button>
        </div>
      </div>

      <!-- Question Navigator -->
      <div class="question-navigator card-glass">
        <h3>Questions</h3>
        <div class="navigator-grid">
          <button 
            *ngFor="let q of assessment.questions; let i = index"
            class="nav-btn"
            [class.current]="i === currentQuestionIndex"
            [class.answered]="isAnswered(q.id)"
            [class.marked]="markedForReview.has(q.id)"
            (click)="goToQuestion(i)"
          >
            {{ i + 1 }}
          </button>
        </div>
        <div class="navigator-legend">
          <div class="legend-item">
            <span class="legend-dot answered"></span>
            <span>Answered</span>
          </div>
          <div class="legend-item">
            <span class="legend-dot marked"></span>
            <span>Marked</span>
          </div>
          <div class="legend-item">
            <span class="legend-dot"></span>
            <span>Not Answered</span>
          </div>
        </div>
      </div>

      <!-- Submit Confirmation Modal -->
      <div *ngIf="showSubmitConfirmation" class="modal-overlay" (click)="showSubmitConfirmation = false">
        <div class="modal-content card-glass" (click)="$event.stopPropagation()">
          <h2>Submit Assessment?</h2>
          <p>You have answered {{ answeredCount }} out of {{ assessment.questions.length }} questions.</p>
          <p *ngIf="markedForReview.size > 0" class="warning-text">
            {{ markedForReview.size }} question(s) marked for review.
          </p>
          <p>Once submitted, you cannot make changes.</p>
          
          <div class="modal-actions">
            <button class="btn btn-secondary" (click)="showSubmitConfirmation = false">
              Cancel
            </button>
            <button class="btn btn-primary" (click)="submit()" [disabled]="isSubmitting">
              <span *ngIf="!isSubmitting">Confirm Submit</span>
              <span *ngIf="isSubmitting" class="loading-content">
                <span class="spinner"></span>
                Submitting...
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div *ngIf="!assessment" class="loading-state">
      <div class="spinner"></div>
      <p>Loading assessment...</p>
    </div>
  `,
  styles: [`
    .quiz-page {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 300px;
      gap: 1.5rem;
    }

    /* Header */
    .quiz-header {
      grid-column: 1 / -1;
      padding: 2rem;
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1.5rem;
    }

    .quiz-title {
      font-size: 1.75rem;
      margin-bottom: 0.5rem;
    }

    .quiz-description {
      color: var(--text-secondary);
      margin: 0;
    }

    /* Timer */
    .timer {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.25rem;
      background: rgba(59, 130, 246, 0.1);
      border: 1px solid rgba(59, 130, 246, 0.3);
      border-radius: var(--radius-lg);
      color: #60a5fa;
    }

    .timer.warning {
      background: rgba(239, 68, 68, 0.1);
      border-color: rgba(239, 68, 68, 0.3);
      color: #f87171;
      animation: pulse 1s ease-in-out infinite;
    }

    .timer-text {
      font-size: 1.25rem;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }

    /* Progress */
    .progress-section {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .progress-info {
      display: flex;
      justify-content: space-between;
      font-size: 0.875rem;
      color: var(--text-secondary);
    }

    .progress-bar {
      height: 8px;
      background: var(--bg-tertiary);
      border-radius: var(--radius-full);
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: var(--gradient-primary);
      transition: width var(--transition-base);
    }

    /* Question Card */
    .question-card {
      padding: 2rem;
      min-height: 500px;
      display: flex;
      flex-direction: column;
    }

    .question-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .question-badge {
      padding: 0.5rem 1rem;
      background: var(--gradient-primary);
      color: white;
      border-radius: var(--radius-full);
      font-weight: 700;
      font-size: 0.875rem;
    }

    .question-points {
      color: var(--text-tertiary);
      font-size: 0.875rem;
    }

    .question-content {
      flex: 1;
    }

    .question-text {
      font-size: 1.25rem;
      margin-bottom: 2rem;
      color: var(--text-primary);
    }

    /* Options */
    .options-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .option-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem;
      background: var(--bg-secondary);
      border: 2px solid var(--bg-tertiary);
      border-radius: var(--radius-lg);
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .option-item:hover {
      background: var(--surface-hover);
      border-color: var(--primary-500);
    }

    .option-item.selected {
      background: rgba(99, 102, 241, 0.1);
      border-color: var(--primary-500);
    }

    .option-item input[type="radio"] {
      position: absolute;
      opacity: 0;
    }

    .option-radio {
      width: 1.5rem;
      height: 1.5rem;
      border: 2px solid var(--bg-tertiary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: all var(--transition-fast);
    }

    .option-item.selected .option-radio {
      border-color: var(--primary-500);
      background: var(--primary-500);
    }

    .option-item.selected .option-radio::after {
      content: '';
      width: 0.5rem;
      height: 0.5rem;
      background: white;
      border-radius: 50%;
    }

    .option-text {
      flex: 1;
      font-size: 1rem;
    }

    /* Answer Input */
    .answer-input {
      position: relative;
    }

    .answer-input textarea {
      width: 100%;
      min-height: 150px;
      padding: 1rem;
      background: var(--bg-secondary);
      border: 2px solid var(--bg-tertiary);
      border-radius: var(--radius-lg);
      color: var(--text-primary);
      font-family: 'Inter', sans-serif;
      font-size: 1rem;
      resize: vertical;
      transition: all var(--transition-fast);
    }

    .code-input {
      font-family: 'JetBrains Mono', 'Courier New', monospace;
      font-size: 0.875rem;
    }

    .answer-input textarea:focus {
      outline: none;
      border-color: var(--primary-500);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    .char-count {
      margin-top: 0.5rem;
      font-size: 0.75rem;
      color: var(--text-muted);
      text-align: right;
    }

    /* Navigation */
    .question-nav {
      display: flex;
      gap: 1rem;
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid var(--bg-tertiary);
    }

    /* Question Navigator */
    .question-navigator {
      padding: 1.5rem;
      height: fit-content;
      position: sticky;
      top: 2rem;
    }

    .question-navigator h3 {
      font-size: 1rem;
      margin-bottom: 1rem;
    }

    .navigator-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .nav-btn {
      aspect-ratio: 1;
      background: var(--bg-secondary);
      border: 2px solid var(--bg-tertiary);
      border-radius: var(--radius-md);
      color: var(--text-secondary);
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .nav-btn:hover {
      background: var(--surface-hover);
      border-color: var(--primary-500);
    }

    .nav-btn.current {
      background: var(--gradient-primary);
      border-color: var(--primary-500);
      color: white;
    }

    .nav-btn.answered {
      background: rgba(16, 185, 129, 0.1);
      border-color: var(--success);
      color: var(--success);
    }

    .nav-btn.marked {
      background: rgba(245, 158, 11, 0.1);
      border-color: var(--warning);
      color: var(--warning);
    }

    /* Navigator Legend */
    .navigator-legend {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding-top: 1rem;
      border-top: 1px solid var(--bg-tertiary);
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.75rem;
      color: var(--text-tertiary);
    }

    .legend-dot {
      width: 0.75rem;
      height: 0.75rem;
      border-radius: 50%;
      background: var(--bg-secondary);
      border: 2px solid var(--bg-tertiary);
    }

    .legend-dot.answered {
      background: rgba(16, 185, 129, 0.2);
      border-color: var(--success);
    }

    .legend-dot.marked {
      background: rgba(245, 158, 11, 0.2);
      border-color: var(--warning);
    }

    /* Modal */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: var(--z-modal);
      animation: fadeIn 0.2s ease;
    }

    .modal-content {
      max-width: 500px;
      padding: 2rem;
      animation: slideInRight 0.3s ease;
    }

    .modal-content h2 {
      margin-bottom: 1rem;
    }

    .modal-content p {
      color: var(--text-secondary);
      margin-bottom: 0.75rem;
    }

    .warning-text {
      color: var(--warning);
    }

    .modal-actions {
      display: flex;
      gap: 1rem;
      margin-top: 2rem;
    }

    .modal-actions .btn {
      flex: 1;
    }

    /* Loading State */
    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 60vh;
      gap: 1rem;
      color: var(--text-tertiary);
    }

    .loading-content {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .quiz-page {
        grid-template-columns: 1fr;
      }

      .question-navigator {
        position: static;
      }
    }

    @media (max-width: 768px) {
      .quiz-page {
        padding: 1rem;
      }

      .quiz-header,
      .question-card {
        padding: 1.5rem;
      }

      .header-content {
        flex-direction: column;
        gap: 1rem;
      }

      .navigator-grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }
  `]
})
export class AssessmentDetailComponent implements OnInit, OnDestroy {
  assessment: any;
  currentQuestionIndex = 0;
  answers: any = {};
  selectedOptions: any = {};
  markedForReview = new Set<number>();
  showSubmitConfirmation = false;
  isSubmitting = false;
  timeRemaining = 0;
  timerInterval: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private assessmentService: AssessmentService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadAssessment(+id);
    }
  }

  loadAssessment(id: number) {
    console.log('Loading assessment with ID:', id);
    this.assessmentService.getAssessmentById(id).subscribe({
      next: (data) => {
        console.log('Assessment data received:', data);
        console.log('Questions array:', data.questions);
        console.log('Questions type:', typeof data.questions);
        console.log('Is array?', Array.isArray(data.questions));
        this.assessment = data;
        if (this.assessment.duration) {
          this.timeRemaining = this.assessment.duration * 60;
          this.startTimer();
        }
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading assessment', error);
        console.log('Error details:', JSON.stringify(error));
        this.cdr.detectChanges();
      }
    });
  }

  ngOnDestroy() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }

  get currentQuestion() {
    return this.assessment?.questions[this.currentQuestionIndex];
  }

  get answeredCount() {
    return this.assessment?.questions.filter((q: any) => this.isAnswered(q.id)).length || 0;
  }

  get progressPercentage() {
    return (this.answeredCount / this.assessment?.questions.length) * 100;
  }

  isAnswered(questionId: number): boolean {
    return !!(this.selectedOptions[questionId] || this.answers[questionId]);
  }

  markAsAnswered() {
    // Automatically marks question as answered when user interacts
  }

  nextQuestion() {
    if (this.currentQuestionIndex < this.assessment.questions.length - 1) {
      this.currentQuestionIndex++;
    }
  }

  previousQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
    }
  }

  goToQuestion(index: number) {
    this.currentQuestionIndex = index;
  }

  toggleMarkForReview() {
    const qId = this.currentQuestion.id;
    if (this.markedForReview.has(qId)) {
      this.markedForReview.delete(qId);
    } else {
      this.markedForReview.add(qId);
    }
  }

  startTimer() {
    this.timerInterval = setInterval(() => {
      this.timeRemaining--;
      if (this.timeRemaining <= 0) {
        clearInterval(this.timerInterval);
        this.submit();
      }
    }, 1000);
  }

  formatTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')} `;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')} `;
  }

  submit() {
    this.isSubmitting = true;

    const submission = {
      assessmentId: this.assessment.id,
      studentId: 1,
      answers: [] as any[]
    };

    this.assessment.questions.forEach((q: any) => {
      const ans: any = { questionId: q.id };
      if (q.type === 'MCQ') {
        ans.selectedOptionId = this.selectedOptions[q.id];
      } else {
        ans.answerText = this.answers[q.id];
      }
      submission.answers.push(ans);
    });

    this.assessmentService.submitAssessment(submission).subscribe({
      next: (response) => {
        console.log('Submission successful', response);
        this.isSubmitting = false;
        this.showSubmitConfirmation = false;
        // Navigate to the results page
        this.router.navigate(['/assessments', this.assessment.id, 'result']);
      },
      error: (error) => {
        console.error('Error submitting assessment', error);
        this.isSubmitting = false;
        this.showSubmitConfirmation = false;
        alert('Failed to submit assessment. Please try again.');
      }
    });
  }
}
