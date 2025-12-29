import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="dashboard">
      <h1>Dashboard</h1>
      <p>Welcome to the AI-Powered LMS</p>
      <button (click)="logout()">Logout</button>
      
      <div class="links">
        <a href="/courses">My Courses</a>
        <a href="/assessments">Assessments</a>
      </div>
    </div>
  `,
    styles: [`
    .dashboard { padding: 20px; }
    .links { margin-top: 20px; }
    a { margin-right: 15px; }
  `]
})
export class DashboardComponent {
    constructor(private authService: AuthService, private router: Router) { }

    logout() {
        this.authService.logout();
        this.router.navigate(['/login']);
    }
}
