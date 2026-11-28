import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
  <header class="topbar">
    <a class="brand" routerLink="/"><span class="brand-icon">✚</span> DoctorCare</a>
    <nav>
      @if (auth.isLoggedIn()) {
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Dashboard</a>
        <a routerLink="/doctors" routerLinkActive="active">Doctors</a>
        <a routerLink="/availability" routerLinkActive="active">Availability</a>
        <a routerLink="/appointments" routerLinkActive="active">My appointments</a>
      } @else {
        <a routerLink="/doctors" routerLinkActive="active">Find doctors</a>
        <a routerLink="/login" routerLinkActive="active">Login</a>
        <a class="nav-cta" routerLink="/register">Create account</a>
      }
    </nav>
    @if (auth.isLoggedIn()) {
      <div class="user-menu"><span class="avatar">{{ initials }}</span><span class="user-name">{{ auth.getUser()?.fullName }}</span><button class="btn-ghost" (click)="logout()">Logout</button></div>
    }
  </header>
  <main><router-outlet /></main>
  <footer>© 2026 DoctorCare · Your health, our priority.</footer>
  `,
})
export class AppComponent {
  auth = inject(AuthService);
  private router = inject(Router);
  get initials(): string { return (this.auth.getUser()?.fullName ?? 'U').split(' ').map(x => x[0]).slice(0,2).join('').toUpperCase(); }
  logout(): void { this.auth.logout(); this.router.navigate(['/login']); }
}
