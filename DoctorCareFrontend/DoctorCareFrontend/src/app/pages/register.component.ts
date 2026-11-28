import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  standalone: true, imports: [FormsModule, RouterLink],
  template: `
  <section class="auth-layout">
    <div class="auth-art"><div class="art-content"><span class="eyebrow">YOUR WELLNESS JOURNEY</span><h1>A healthier you<br>starts here.</h1><p>Create your free account to discover doctors and book appointments with confidence.</p><div class="art-stat"><strong>♡</strong><span>Care at every step</span></div></div></div>
    <div class="auth-panel"><div class="form-wrap"><span class="eyebrow teal">GET STARTED</span><h2>Create your account</h2><p class="muted">A few details and you're ready to go.</p>
      @if (error) { <div class="alert error">{{ error }}</div> }
      <form (ngSubmit)="submit()">
        <label>Full name</label><input name="fullName" [(ngModel)]="fullName" placeholder="Your full name" required>
        <label>Email address</label><input type="email" name="email" [(ngModel)]="email" placeholder="you@example.com" required>
        <label>Phone number</label><input name="phone" [(ngModel)]="phone" placeholder="Your phone number">
        <label>Password</label><input type="password" name="password" [(ngModel)]="password" placeholder="At least 8 characters" minlength="8" required>
        <button class="btn-primary full" [disabled]="loading">{{ loading ? 'Creating account…' : 'Create account' }}</button>
      </form><p class="switch-auth">Already registered? <a routerLink="/login">Sign in</a></p>
    </div></div>
  </section>`
})
export class RegisterComponent {
  private auth = inject(AuthService); private router = inject(Router);
  fullName = ''; email = ''; phone = ''; password = ''; error = ''; loading = false;
  submit(): void {
    this.error = ''; this.loading = true;
    this.auth.register({ fullName: this.fullName, email: this.email, phone: this.phone, password: this.password }).subscribe({
      next: () => this.router.navigate(['/']),
      error: e => { this.error = e.error?.message || 'Unable to create account. Please try again.'; this.loading = false; },
      complete: () => this.loading = false
    });
  }
}
