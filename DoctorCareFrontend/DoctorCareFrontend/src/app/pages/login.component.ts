import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  standalone: true, imports: [FormsModule, RouterLink],
  template: `
  <section class="auth-layout">
    <div class="auth-art"><div class="art-content"><span class="eyebrow">CARE THAT CONNECTS</span><h1>Healthcare made<br>simple and personal.</h1><p>Find trusted specialists, choose a time that works for you, and manage every visit in one place.</p><div class="art-stat"><strong>✚</strong><span>Appointments made easier</span></div></div></div>
    <div class="auth-panel"><div class="form-wrap"><span class="eyebrow teal">WELCOME BACK</span><h2>Sign in to DoctorCare</h2><p class="muted">Enter your details to access your account.</p>
      @if (error) { <div class="alert error">{{ error }}</div> }
      <form (ngSubmit)="submit()">
        <label>Email address</label><input type="email" name="email" [(ngModel)]="email" placeholder="you@example.com" required>
        <label>Password</label><input type="password" name="password" [(ngModel)]="password" placeholder="Enter your password" required>
        <button class="btn-primary full" [disabled]="loading">{{ loading ? 'Signing in…' : 'Sign in' }}</button>
      </form><p class="switch-auth">New to DoctorCare? <a routerLink="/register">Create an account</a></p>
    </div></div>
  </section>`
})
export class LoginComponent {
  private auth = inject(AuthService); private router = inject(Router);
  email = ''; password = ''; error = ''; loading = false;
  submit(): void {
    this.error = ''; this.loading = true;
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigate(['/']),
      error: e => { this.error = e.error?.message || 'Unable to sign in. Check your details and try again.'; this.loading = false; },
      complete: () => this.loading = false
    });
  }
}
