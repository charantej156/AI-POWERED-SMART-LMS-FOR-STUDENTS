import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AssessmentService } from '../../services/assessment.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-assessment-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="assessments-page">
      <!-- Header -->
      <div class="page-header">
        <div>
          <h1 class="gradient-text">Assessments</h1>
          <p class="page-subtitle">Complete your quizzes and assignments</p>
        </div>
        <button class="btn btn-primary" routerLink="/assessments/create">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 4V16M4 10H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          Create Assessment
        </button>
      </div>

      <!-- Search and Filters -->
      <div class="filters-section card-glass">
        <div class="search-box">
          <svg class="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M19 19L14.65 14.65" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <input type="text" [(ngModel)]="searchTerm" (input)="filterAssessments()" placeholder="Search assessments..." class="search-input">
        </div>
        
        <div class="filter-buttons">
          <button 
            *ngFor="let filter of filters" 
            class="filter-btn"
            [class.active]="selectedFilter === filter.value"
            (click)="setFilter(filter.value)"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="isLoading" class="assessments-grid">
        <div *ngFor="let i of [1,2,3,4,5,6]" class="assessment-card skeleton">
          <div class="skeleton-header"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line short"></div>
          <div class="skeleton-footer"></div>
        </div>
      </div>

      <!-- Assessments Grid -->
      <div *ngIf="!isLoading && filteredAssessments.length > 0" class="assessments-grid animate-fade-in">
        <div *ngFor="let assessment of filteredAssessments" class="assessment-card card-glass">
          <!-- Status Badge -->
          <div class="status-badge" [class]="'badge-' + getStatus(assessment)">
            {{ getStatus(assessment) | uppercase }}
          </div>

          <!-- Type Icon -->
          <div class="type-icon">
            <svg *ngIf="assessment.type === 'QUIZ'" width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 11H15M9 15H12M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <circle cx="12" cy="7" r="1" fill="currentColor"/>
            </svg>
            <svg *ngIf="assessment.type === 'ASSIGNMENT'" width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 12H15M9 16H12M17 21H7C5.89543 21 5 20.1046 5 19V5C5 3.89543 5.89543 3 7 3H12.5858C12.851 3 13.1054 3.10536 13.2929 3.29289L18.7071 8.70711C18.8946 8.89464 19 9.149 19 9.41421V19C19 20.1046 18.1046 21 17 21Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <svg *ngIf="assessment.type === 'EXAM'" width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>

          <!-- Content -->
          <div class="card-content">
            <h3 class="assessment-title">{{ assessment.title }}</h3>
            <p class="assessment-description">{{ assessment.description }}</p>

            <!-- Meta Info -->
            <div class="meta-info">
              <div class="meta-item">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" stroke="currentColor" stroke-width="1.5"/>
                  <path d="M10 6V10L13 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                <span>Due: {{ assessment.dueDate | date:'MMM d, y' }}</span>
              </div>
              <div class="meta-item">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 2L12.5 7L18 8L14 12L15 18L10 15L5 18L6 12L2 8L7.5 7L10 2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>{{ getTotalPoints(assessment) }} points</span>
              </div>
              <div class="meta-item" *ngIf="assessment.duration">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 6V10H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                  <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5"/>
                </svg>
                <span>{{ assessment.duration }} min</span>
              </div>
            </div>

            <!-- Progress Bar (if in progress) -->
            <div *ngIf="getStatus(assessment) === 'in-progress'" class="progress-section">
              <div class="progress-bar">
                <div class="progress-fill" [style.width.%]="assessment.progress || 0"></div>
              </div>
              <span class="progress-text">{{ assessment.progress || 0 }}% Complete</span>
            </div>

            <!-- Action Button -->
            <a [routerLink]="['/assessments', assessment.id]" class="btn" 
               [class.btn-primary]="getStatus(assessment) !== 'completed'"
               [class.btn-secondary]="getStatus(assessment) === 'completed'">
              <span *ngIf="getStatus(assessment) === 'upcoming'">Start Assessment</span>
              <span *ngIf="getStatus(assessment) === 'in-progress'">Continue</span>
              <span *ngIf="getStatus(assessment) === 'completed'">View Results</span>
              <span *ngIf="getStatus(assessment) === 'overdue'">Submit Late</span>
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 3L14 10L7 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div *ngIf="!isLoading && filteredAssessments.length === 0" class="empty-state animate-fade-in">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="60" r="50" stroke="currentColor" stroke-width="2" opacity="0.2"/>
          <path d="M40 50H80M40 60H70M40 70H75" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.3"/>
        </svg>
        <h3>No assessments found</h3>
        <p>{{ searchTerm ? 'Try adjusting your search or filters' : 'No assessments available at the moment' }}</p>
      </div>
    </div>
  `,
  styles: [`
    .assessments-page {
      padding: 2rem;
      max-width: 1400px;
      margin: 0 auto;
    }

    /* Header */
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 2rem;
    }

    .page-header h1 {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    .page-subtitle {
      color: var(--text-secondary);
      margin: 0;
    }

    /* Filters */
    .filters-section {
      padding: 1.5rem;
      margin-bottom: 2rem;
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
      align-items: center;
    }

    .search-box {
      position: relative;
      flex: 1;
      min-width: 250px;
    }

    .search-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      pointer-events: none;
    }

    .search-input {
      width: 100%;
      padding: 0.75rem 1rem 0.75rem 2.75rem;
      background: var(--bg-secondary);
      border: 1px solid var(--bg-tertiary);
      border-radius: var(--radius-full);
      color: var(--text-primary);
      font-size: 0.875rem;
      transition: all var(--transition-fast);
    }

    .search-input:focus {
      outline: none;
      border-color: var(--primary-500);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    .filter-buttons {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .filter-btn {
      padding: 0.5rem 1rem;
      background: transparent;
      border: 1px solid var(--bg-tertiary);
      border-radius: var(--radius-full);
      color: var(--text-secondary);
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .filter-btn:hover {
      background: var(--surface-hover);
      border-color: var(--primary-500);
      color: var(--text-primary);
    }

    .filter-btn.active {
      background: var(--gradient-primary);
      border-color: var(--primary-500);
      color: white;
    }

    /* Grid */
    .assessments-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 1.5rem;
    }

    /* Assessment Card */
    .assessment-card {
      position: relative;
      padding: 1.5rem;
      transition: all var(--transition-base);
      overflow: hidden;
    }

    .assessment-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-glow);
    }

    /* Status Badge */
    .status-badge {
      position: absolute;
      top: 1rem;
      right: 1rem;
      padding: 0.25rem 0.75rem;
      border-radius: var(--radius-full);
      font-size: 0.6875rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      z-index: 1;
    }

    .badge-upcoming {
      background: rgba(59, 130, 246, 0.2);
      color: #60a5fa;
    }

    .badge-in-progress {
      background: rgba(245, 158, 11, 0.2);
      color: #fbbf24;
    }

    .badge-completed {
      background: rgba(16, 185, 129, 0.2);
      color: #34d399;
    }

    .badge-overdue {
      background: rgba(239, 68, 68, 0.2);
      color: #f87171;
    }

    /* Type Icon */
    .type-icon {
      width: 64px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--gradient-primary);
      border-radius: var(--radius-lg);
      margin-bottom: 1rem;
      color: white;
    }

    /* Card Content */
    .card-content {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .assessment-title {
      font-size: 1.25rem;
      font-weight: 600;
      margin: 0;
      color: var(--text-primary);
    }

    .assessment-description {
      color: var(--text-secondary);
      font-size: 0.875rem;
      margin: 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    /* Meta Info */
    .meta-info {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 0.375rem;
      color: var(--text-tertiary);
      font-size: 0.8125rem;
    }

    .meta-item svg {
      flex-shrink: 0;
    }

    /* Progress */
    .progress-section {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .progress-bar {
      height: 6px;
      background: var(--bg-tertiary);
      border-radius: var(--radius-full);
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: var(--gradient-primary);
      border-radius: var(--radius-full);
      transition: width var(--transition-base);
    }

    .progress-text {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    /* Skeleton Loader */
    .skeleton {
      pointer-events: none;
    }

    .skeleton-header {
      width: 64px;
      height: 64px;
      background: var(--bg-tertiary);
      border-radius: var(--radius-lg);
      margin-bottom: 1rem;
    }

    .skeleton-line {
      height: 1rem;
      background: var(--bg-tertiary);
      border-radius: var(--radius-sm);
      margin-bottom: 0.75rem;
    }

    .skeleton-line.short {
      width: 60%;
    }

    .skeleton-footer {
      height: 2.5rem;
      background: var(--bg-tertiary);
      border-radius: var(--radius-md);
      margin-top: 1rem;
    }

    .skeleton .skeleton-header,
    .skeleton .skeleton-line,
    .skeleton .skeleton-footer {
      animation: skeleton-loading 1.5s ease-in-out infinite;
    }

    /* Empty State */
    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
      color: var(--text-tertiary);
    }

    .empty-state svg {
      margin-bottom: 1.5rem;
      opacity: 0.5;
    }

    .empty-state h3 {
      color: var(--text-secondary);
      margin-bottom: 0.5rem;
    }

    .empty-state p {
      color: var(--text-tertiary);
      font-size: 0.875rem;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .assessments-page {
        padding: 1rem;
      }

      .page-header {
        flex-direction: column;
        gap: 1rem;
      }

      .page-header .btn {
        width: 100%;
      }

      .filters-section {
        flex-direction: column;
        align-items: stretch;
      }

      .search-box {
        width: 100%;
      }

      .assessments-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AssessmentListComponent implements OnInit {
  assessments: any[] = [];
  filteredAssessments: any[] = [];
  courseId!: number;
  isLoading = true;
  searchTerm = '';
  selectedFilter = 'all';

  filters = [
    { label: 'All', value: 'all' },
    { label: 'Upcoming', value: 'upcoming' },
    { label: 'In Progress', value: 'in-progress' },
    { label: 'Completed', value: 'completed' }
  ];

  constructor(private assessmentService: AssessmentService, private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['courseId']) {
        this.courseId = +params['courseId'];
        this.loadAssessments();
      } else {
        // Load all assessments
        this.loadAllAssessments();
      }
    });
  }

  loadAssessments() {
    this.isLoading = true;
    this.assessmentService.getAssessmentsByCourse(this.courseId).subscribe({
      next: (data) => {
        this.assessments = data;
        this.filterAssessments();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load assessments', err);
        this.isLoading = false;
      }
    });
  }

  loadAllAssessments() {
    this.isLoading = true;
    this.assessmentService.getAllAssessments().subscribe({
      next: (data) => {
        this.assessments = data;
        this.filterAssessments();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load all assessments', err);
        this.isLoading = false;
      }
    });
  }

  loadMockAssessments() {
    // Mock data for demonstration
    setTimeout(() => {
      this.assessments = [
        {
          id: 1,
          title: 'JavaScript Fundamentals Quiz',
          description: 'Test your knowledge of JavaScript basics including variables, functions, and control flow.',
          type: 'QUIZ',
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          duration: 30,
          questions: [{ points: 10 }, { points: 10 }, { points: 15 }]
        },
        {
          id: 2,
          title: 'React Components Assignment',
          description: 'Build a todo list application using React hooks and functional components.',
          type: 'ASSIGNMENT',
          dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
          questions: [{ points: 50 }],
          progress: 65
        },
        {
          id: 3,
          title: 'Midterm Examination',
          description: 'Comprehensive exam covering all topics from weeks 1-6.',
          type: 'EXAM',
          dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          duration: 120,
          questions: [{ points: 20 }, { points: 20 }, { points: 30 }, { points: 30 }]
        }
      ];
      this.filterAssessments();
      this.isLoading = false;
    }, 1000);
  }

  filterAssessments() {
    let filtered = this.assessments;

    // Filter by status
    if (this.selectedFilter !== 'all') {
      filtered = filtered.filter(a => this.getStatus(a) === this.selectedFilter);
    }

    // Filter by search term
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(term) ||
        a.description.toLowerCase().includes(term)
      );
    }

    this.filteredAssessments = filtered;
  }

  setFilter(filter: string) {
    this.selectedFilter = filter;
    this.filterAssessments();
  }

  getStatus(assessment: any): string {
    const now = new Date();
    const dueDate = new Date(assessment.dueDate);

    if (assessment.progress && assessment.progress > 0 && assessment.progress < 100) {
      return 'in-progress';
    }
    if (assessment.progress === 100) {
      return 'completed';
    }
    if (dueDate < now) {
      return 'overdue';
    }
    return 'upcoming';
  }

  getTotalPoints(assessment: any): number {
    if (!assessment.questions) return 0;
    return assessment.questions.reduce((sum: number, q: any) => sum + (q.points || 0), 0);
  }
}
