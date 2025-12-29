import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="register-container">
      <h2>Register</h2>
      <form (ngSubmit)="onSubmit()">
        <div>
          <label>Full Name</label>
          <input type="text" [(ngModel)]="name" name="name" required>
        </div>
        <div>
          <label>Username</label>
          <input type="text" [(ngModel)]="username" name="username" required>
        </div>
        <div>
          <label>Email</label>
          <input type="email" [(ngModel)]="email" name="email" required>
        </div>
        <div>
          <label>Password</label>
          <input type="password" [(ngModel)]="password" name="password" required>
        </div>
        <button type="submit">Sign Up</button>
      </form>
    </div>
  `,
    styles: [`
    .register-container { max-width: 400px; margin: 50px auto; padding: 20px; border: 1px solid #ccc; }
    div { margin-bottom: 15px; }
    label { display: block; margin-bottom: 5px; }
    input { width: 100%; padding: 8px; }
    button { width: 100%; padding: 10px; background-color: #28a745; color: white; border: none; cursor: pointer; }
  `]
})
export class RegisterComponent {
    name = '';
    username = '';
    email = '';
    password = '';

    constructor(private authService: AuthService, private router: Router) { }

    onSubmit() {
        const signUpRequest = {
            name: this.name,
            username: this.username,
            email: this.email,
            password: this.password
        };

        this.authService.register(signUpRequest).subscribe({
            next: () => {
                alert('Registration successful! Please login.');
                this.router.navigate(['/login']);
            },
            error: () => {
                alert('Registration failed');
            }
        });
    }
}
