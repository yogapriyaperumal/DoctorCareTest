import { Component, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { AuthService } from '../core/auth.service';
import { DashboardSummary, Appointment } from '../core/models';

@Component({
  standalone: true, imports: [RouterLink, DatePipe],
  template: `
  <section class="page-container">
    <div class="welcome-row"><div><span class="eyebrow teal">PATIENT OVERVIEW</span><h1>Welcome back, {{ auth.getUser()?.fullName }}!</h1><p class="muted">Here's a quick look at your healthcare activity.</p></div><a routerLink="/doctors" class="btn-primary">＋ Book appointment</a></div>
    @if (error) { <div class="alert error">{{ error }}</div> }
    <div class="stats-grid">
      <div class="stat-card"><span class="stat-icon mint">♙</span><div><span class="stat-label">Registered patients</span><strong>{{ summary?.patients ?? '—' }}</strong></div></div>
      <div class="stat-card"><span class="stat-icon blue">✚</span><div><span class="stat-label">Available doctors</span><strong>{{ summary?.doctors ?? '—' }}</strong></div></div>
      <div class="stat-card"><span class="stat-icon violet">♡</span><div><span class="stat-label">Specialties</span><strong>{{ summary?.specialties ?? '—' }}</strong></div></div>
      <div class="stat-card"><span class="stat-icon peach">▣</span><div><span class="stat-label">Today's appointments</span><strong>{{ summary?.todayAppointments ?? '—' }}</strong></div></div>
    </div>
    <div class="dashboard-grid">
      <div class="surface-card"><div class="section-heading"><div><h2>Upcoming appointments</h2><p class="muted">Your next steps to better health</p></div><a routerLink="/appointments" class="text-link">View all →</a></div>
        @if (appointments.length) {
          @for (a of upcoming; track a.id) {
            <div class="appointment-row"><div class="date-tile"><strong>{{ a.appointmentDate | date:'dd' }}</strong><span>{{ a.appointmentDate | date:'MMM' }}</span></div><div class="appointment-info"><strong>Dr. {{ a.doctor?.fullName || 'Doctor' }}</strong><span>{{ a.doctor?.specialty?.name || 'Consultation' }} · {{ a.appointmentDate | date:'shortTime' }}</span></div><span class="status booked">Booked</span></div>
          }
          @if (!upcoming.length) { <div class="empty-state"><span>♡</span><strong>No upcoming visits</strong><p>When you book an appointment, it will appear here.</p></div> }
        } @else { <div class="empty-state"><span>♡</span><strong>No appointments yet</strong><p>Find a specialist and book your first visit.</p><a routerLink="/doctors" class="text-link">Explore doctors →</a></div> }
      </div>
      <div class="quick-card"><span class="eyebrow">QUICK ACTIONS</span><h2>How can we help?</h2><a routerLink="/doctors"><span class="quick-icon">⌕</span><span><b>Find a doctor</b><small>Browse specialists and profiles</small></span><i>→</i></a><a routerLink="/appointments"><span class="quick-icon">▣</span><span><b>My appointments</b><small>View or manage your visits</small></span><i>→</i></a><a routerLink="/availability"><span class="quick-icon">◷</span><span><b>Doctor availability</b><small>View open appointment slots</small></span><i>→</i></a></div>
    </div>
  </section>`
})
export class DashboardComponent implements OnInit {
  api = inject(ApiService); auth = inject(AuthService);
  summary: DashboardSummary | null = null; appointments: Appointment[] = []; error = '';
  get upcoming(): Appointment[] { return this.appointments.filter(a => a.status === 1 && new Date(a.appointmentDate) >= new Date()).slice(0,4); }
  ngOnInit(): void {
    this.api.getSummary().subscribe({ next: x => this.summary = x, error: () => this.error = 'Could not load dashboard summary.' });
    const id = this.auth.getUser()?.patientId;
    if (id) this.api.getPatientAppointments(id).subscribe({ next: x => this.appointments = x, error: () => this.error = 'Could not load appointments.' });
  }
}
