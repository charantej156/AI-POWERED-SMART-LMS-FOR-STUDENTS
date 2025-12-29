import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AssessmentService } from '../../services/assessment.service';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-assessment-result',
  template: `
    <div class="result-page card-glass">
      <h2 class="result-title">Assessment Result</h2>

      <div *ngIf="loading" class="loading">
        <p>Loading result...</p>
      </div>

      <div *ngIf="!loading && submission" class="result-content">
        <div class="score-card">
          <h3>Your Score</h3>
          <div class="score-circle">
            <span class="score-value">{{ submission.score ?? 'Pending' }}%</span>
          </div>
          <p class="assessment-title">{{ submission.assessmentTitle }}</p>
        </div>

        <div class="graph-section">
          <h3>Performance Overview</h3>
          <div class="graph-placeholder">
            <div class="bar" style="height: 60%"></div>
            <div class="bar" style="height: 80%"></div>
            <div class="bar active" style="height: 85%"></div>
            <div class="bar" style="height: 70%"></div>
          </div>
          <p class="graph-label">Your progress over recent assessments</p>
        </div>

        <div class="history-section">
          <h3>Assessment History</h3>
          <ul class="history-list">
            <li *ngFor="let sub of history" class="history-item">
              <span class="history-title">{{ sub.assessmentTitle }}</span>
              <span class="history-score">{{ sub.score ?? 'N/A' }}%</span>
              <span class="history-date">{{ sub.submittedAt | date:'shortDate' }}</span>
            </li>
          </ul>
        </div>

        <button class="home-btn" (click)="goHome()">Back to Home</button>
      </div>
      
      <div *ngIf="!loading && error" class="error">
        <p>{{ error }}</p>
        <button class="home-btn" (click)="goHome()">Back to Home</button>
      </div>
    </div>
  `,
  styles: [`
    .result-page {
      max-width: 800px;
      margin: 2rem auto;
      padding: 2rem;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.9);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      text-align: center;
    }
    .result-title {
      font-size: 2rem;
      color: #333;
      margin-bottom: 2rem;
    }
    .score-card {
      margin-bottom: 2rem;
    }
    .score-circle {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      background: conic-gradient(#4caf50 85%, #e0e0e0 0);
      margin: 0 auto 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .score-circle::before {
      content: '';
      position: absolute;
      width: 130px;
      height: 130px;
      border-radius: 50%;
      background: white;
    }
    .score-value {
      position: relative;
      font-size: 3rem;
      font-weight: bold;
      color: #4caf50;
    }
    .assessment-title {
      font-size: 1.2rem;
      color: #666;
    }
    .graph-section {
      margin-bottom: 2rem;
      padding: 1rem;
      background: #f9f9f9;
      border-radius: 8px;
    }
    .graph-placeholder {
      display: flex;
      justify-content: center;
      align-items: flex-end;
      height: 150px;
      gap: 1rem;
      margin-top: 1rem;
    }
    .bar {
      width: 30px;
      background: #e0e0e0;
      border-radius: 4px 4px 0 0;
      transition: height 0.3s ease;
    }
    .bar.active {
      background: #4caf50;
    }
    .history-section {
      margin-bottom: 2rem;
      text-align: left;
    }
    .history-list {
      list-style: none;
      padding: 0;
    }
    .history-item {
      display: flex;
      justify-content: space-between;
      padding: 0.8rem;
      border-bottom: 1px solid #eee;
    }
    .history-title {
      font-weight: 500;
    }
    .history-score {
      font-weight: bold;
      color: #4caf50;
    }
    .home-btn {
      background: #2196f3;
      color: white;
      border: none;
      padding: 0.8rem 2rem;
      border-radius: 25px;
      font-size: 1.1rem;
      cursor: pointer;
      transition: background 0.3s;
    }
    .home-btn:hover {
      background: #1976d2;
    }
    .error {
      color: red;
    }
  `]
})
export class AssessmentResultComponent implements OnInit {
  submission: any;
  history: any[] = [];
  error: string = '';
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private assessmentService: AssessmentService
  ) { }

  ngOnInit() {
    const assessmentId = Number(this.route.snapshot.paramMap.get('id'));

    // Fetch current submission
    this.assessmentService.getMySubmission(assessmentId).subscribe({
      next: (data) => {
        this.submission = data;
        this.loading = false;
        // Fetch history after getting current submission
        this.loadHistory();
      },
      error: (err) => {
        console.error('Failed to load result', err);
        this.error = 'Failed to load assessment result. Please try again.';
        this.loading = false;
      }
    });
  }

  loadHistory() {
    this.assessmentService.getMySubmissions().subscribe({
      next: (data) => {
        this.history = data.filter(sub => sub.id !== this.submission.id); // Exclude current
      },
      error: (err) => console.error('Failed to load history', err)
    });
  }

  goHome() {
    this.router.navigate(['/']);
  }
}
