import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-page">
      <div class="login-container animate-fade-in">
        <!-- Login Card -->
        <div class="login-card card-glass">
          <!-- Header -->
          <div class="login-header">
            <div class="logo-circle">
              <svg width="40" height="40" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="8" fill="url(#logo-gradient)"/>
                <path d="M16 8L22 12V20L16 24L10 20V12L16 8Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="16" cy="16" r="3" fill="white"/>
                <defs>
                  <linearGradient id="logo-gradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#667eea"/>
                    <stop offset="1" stop-color="#764ba2"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h2 class="gradient-text">Welcome Back</h2>
            <p class="login-subtitle">Sign in to continue to AI LMS</p>
          </div>

          <!-- Login Form -->
          <form (ngSubmit)="onSubmit()" class="login-form">
            <!-- Username/Email Field -->
            <div class="form-group">
              <div class="input-wrapper" [class.has-value]="usernameOrEmail">
                <input 
                  type="text" 
                  [(ngModel)]="usernameOrEmail" 
                  name="usernameOrEmail" 
                  id="usernameOrEmail"
                  class="form-input-modern"
                  required
                  autocomplete="username"
                >
                <label for="usernameOrEmail" class="floating-label">Username or Email</label>
                <div class="input-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="currentColor" opacity="0.3"/>
                    <path d="M10 12C4.477 12 0 14.015 0 16.5V20H20V16.5C20 14.015 15.523 12 10 12Z" fill="currentColor" opacity="0.3"/>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Password Field -->
            <div class="form-group">
              <div class="input-wrapper" [class.has-value]="password">
                <input 
                  [type]="showPassword ? 'text' : 'password'" 
                  [(ngModel)]="password" 
                  name="password" 
                  id="password"
                  class="form-input-modern"
                  required
                  autocomplete="current-password"
                >
                <label for="password" class="floating-label">Password</label>
                <div class="input-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 7H14V5C14 2.24 11.76 0 9 0C6.24 0 4 2.24 4 5V7H3C1.9 7 1 7.9 1 9V18C1 19.1 1.9 20 3 20H15C16.1 20 17 19.1 17 18V9C17 7.9 16.1 7 15 7ZM9 2C10.66 2 12 3.34 12 5V7H6V5C6 3.34 7.34 2 9 2Z" fill="currentColor" opacity="0.3"/>
                  </svg>
                </div>
                <button 
                  type="button" 
                  class="toggle-password" 
                  (click)="showPassword = !showPassword"
                  tabindex="-1"
                >
                  <svg *ngIf="!showPassword" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 4C4.5 4 1 10 1 10C1 10 4.5 16 10 16C15.5 16 19 10 19 10C19 10 15.5 4 10 4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="10" cy="10" r="3" stroke="currentColor" stroke-width="1.5"/>
                  </svg>
                  <svg *ngIf="showPassword" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 2L18 18M8.5 8.5C8.18 8.82 8 9.25 8 9.75C8 10.99 8.76 12 9.75 12C10.25 12 10.68 11.82 11 11.5M15.5 15.5C14.5 16.5 12.5 17.5 10 17.5C4.5 17.5 1 11.5 1 11.5C1 11.5 2.5 8.5 5.5 6.5M10 4.5C15.5 4.5 19 10.5 19 10.5C19 10.5 18.5 11.5 17.5 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>

            <!-- Remember & Forgot -->
            <div class="form-options">
              <label class="checkbox-label">
                <input type="checkbox" [(ngModel)]="rememberMe" name="rememberMe">
                <span class="checkbox-custom"></span>
                <span class="checkbox-text">Remember me</span>
              </label>
              <a href="/forgot-password" class="forgot-link">Forgot password?</a>
            </div>

            <!-- Error Message -->
            <div *ngIf="errorMessage" class="error-message animate-fade-in">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="2"/>
                <path d="M8 4V9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <circle cx="8" cy="12" r="0.5" fill="currentColor"/>
              </svg>
              {{ errorMessage }}
            </div>

            <!-- Submit Button -->
            <button type="submit" class="btn btn-primary btn-lg" [disabled]="isLoading">
              <span *ngIf="!isLoading">Sign In</span>
              <span *ngIf="isLoading" class="loading-content">
                <span class="spinner"></span>
                Signing in...
              </span>
            </button>
          </form>

          <!-- Divider -->
          <div class="divider">
            <span>or</span>
          </div>

          <!-- Register Link -->
          <div class="register-section">
            <p>Don't have an account? <a href="/register" class="register-link">Sign up</a></p>
          </div>
        </div>

        <!-- Decorative Elements -->
        <div class="decorative-circle circle-1"></div>
        <div class="decorative-circle circle-2"></div>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      position: relative;
      overflow: hidden;
    }

    .login-container {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 440px;
    }

    .login-card {
      padding: 2.5rem;
      position: relative;
      z-index: 2;
    }

    /* Header */
    .login-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .logo-circle {
      display: inline-flex;
      margin-bottom: 1.5rem;
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }

    .login-header h2 {
      font-size: 1.875rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
    }

    .login-subtitle {
      color: var(--text-tertiary);
      font-size: 0.875rem;
      margin: 0;
    }

    /* Form */
    .login-form {
      margin-bottom: 1.5rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .input-wrapper {
      position: relative;
    }

    .form-input-modern {
      width: 100%;
      padding: 1rem 3rem 1rem 3rem;
      background: var(--bg-secondary);
      border: 2px solid var(--bg-tertiary);
      border-radius: var(--radius-md);
      color: var(--text-primary);
      font-size: 0.9375rem;
      transition: all var(--transition-base);
    }

    .form-input-modern:focus {
      outline: none;
      border-color: var(--primary-500);
      box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
    }

    .input-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      pointer-events: none;
      transition: color var(--transition-fast);
    }

    .input-wrapper.has-value .input-icon,
    .form-input-modern:focus ~ .input-icon {
      color: var(--primary-400);
    }

    .floating-label {
      position: absolute;
      left: 3rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      font-size: 0.9375rem;
      pointer-events: none;
      transition: all var(--transition-base);
      background: var(--bg-secondary);
      padding: 0 0.25rem;
    }

    .input-wrapper.has-value .floating-label,
    .form-input-modern:focus ~ .floating-label {
      top: 0;
      left: 2.5rem;
      font-size: 0.75rem;
      color: var(--primary-400);
    }

    .toggle-password {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      padding: 0.25rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color var(--transition-fast);
    }

    .toggle-password:hover {
      color: var(--text-primary);
    }

    /* Form Options */
    .form-options {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.5rem;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      user-select: none;
    }

    .checkbox-label input[type="checkbox"] {
      position: absolute;
      opacity: 0;
      cursor: pointer;
    }

    .checkbox-custom {
      width: 1.125rem;
      height: 1.125rem;
      border: 2px solid var(--bg-tertiary);
      border-radius: var(--radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all var(--transition-fast);
    }

    .checkbox-label input:checked ~ .checkbox-custom {
      background: var(--gradient-primary);
      border-color: var(--primary-500);
    }

    .checkbox-label input:checked ~ .checkbox-custom::after {
      content: '✓';
      color: white;
      font-size: 0.75rem;
      font-weight: 700;
    }

    .checkbox-text {
      font-size: 0.875rem;
      color: var(--text-secondary);
    }

    .forgot-link {
      font-size: 0.875rem;
      color: var(--primary-400);
      text-decoration: none;
      transition: color var(--transition-fast);
    }

    .forgot-link:hover {
      color: var(--primary-300);
    }

    /* Error Message */
    .error-message {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1rem;
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.3);
      border-radius: var(--radius-md);
      color: var(--error);
      font-size: 0.875rem;
      margin-bottom: 1rem;
    }

    /* Loading */
    .loading-content {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    /* Divider */
    .divider {
      position: relative;
      text-align: center;
      margin: 1.5rem 0;
    }

    .divider::before {
      content: '';
      position: absolute;
      left: 0;
      top: 50%;
      width: 100%;
      height: 1px;
      background: var(--bg-tertiary);
    }

    .divider span {
      position: relative;
      background: var(--bg-secondary);
      padding: 0 1rem;
      color: var(--text-muted);
      font-size: 0.875rem;
    }

    /* Register Section */
    .register-section {
      text-align: center;
    }

    .register-section p {
      color: var(--text-secondary);
      font-size: 0.875rem;
      margin: 0;
    }

    .register-link {
      color: var(--primary-400);
      font-weight: 600;
      text-decoration: none;
      transition: color var(--transition-fast);
    }

    .register-link:hover {
      color: var(--primary-300);
    }

    /* Decorative Elements */
    .decorative-circle {
      position: absolute;
      border-radius: 50%;
      opacity: 0.1;
      pointer-events: none;
      z-index: 0;
    }

    .circle-1 {
      width: 300px;
      height: 300px;
      background: var(--gradient-primary);
      top: -150px;
      right: -150px;
      animation: pulse 4s ease-in-out infinite;
    }

    .circle-2 {
      width: 200px;
      height: 200px;
      background: var(--gradient-secondary);
      bottom: -100px;
      left: -100px;
      animation: pulse 4s ease-in-out infinite 2s;
    }

    /* Responsive */
    @media (max-width: 480px) {
      .login-card {
        padding: 2rem 1.5rem;
      }

      .login-header h2 {
        font-size: 1.5rem;
      }
    }
  `]
})
export class LoginComponent {
  usernameOrEmail = '';
  password = '';
  rememberMe = false;
  showPassword = false;
  isLoading = false;
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) { }

  onSubmit() {
    this.errorMessage = '';
    this.isLoading = true;

    const loginRequest = {
      usernameOrEmail: this.usernameOrEmail,
      password: this.password
    };

    this.authService.login(loginRequest).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'Invalid username or password. Please try again.';
      }
    });
  }
}
