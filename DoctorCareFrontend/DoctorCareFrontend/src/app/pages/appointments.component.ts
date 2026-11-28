import { Component, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ApiService } from '../core/api.service';
import { AuthService } from '../core/auth.service';
import { Appointment } from '../core/models';

@Component({
  standalone: true, imports: [DatePipe],
  template: `
  <section class="page-container"><div class="page-heading"><div><span class="eyebrow teal">YOUR CARE HISTORY</span><h1>My appointments</h1><p class="muted">Keep track of your upcoming and previous consultations.</p></div></div>
    @if (error) { <div class="alert error">{{ error }}</div> }
    <div class="surface-card">
      <div class="section-heading"><div><h2>Appointment history</h2><p class="muted">All your bookings in one place</p></div><span class="count-pill">{{ appointments.length }} total</span></div>
      @for (a of appointments; track a.id) {
        <div class="history-row"><div class="date-tile"><strong>{{ a.appointmentDate | date:'dd' }}</strong><span>{{ a.appointmentDate | date:'MMM' }}</span></div><div class="appointment-info"><strong>Dr. {{ a.doctor?.fullName || 'Doctor' }}</strong><span>{{ a.doctor?.specialty?.name || 'Consultation' }} · {{ a.appointmentDate | date:'medium' }}</span><small>{{ a.mode === 2 ? 'Online consultation' : 'In-person consultation' }}</small></div><span class="status" [class.booked]="a.status===1" [class.completed]="a.status===2" [class.cancelled]="a.status===3">{{ status(a.status) }}</span><div class="row-actions">@if (a.status === 1) { <button class="btn-small danger" (click)="cancel(a.id)">Cancel</button> }</div></div>
      } @empty { <div class="empty-state"><span>▣</span><strong>No appointments yet</strong><p>Your booked appointments will show here.</p></div> }
    </div>
  </section>`
})
export class AppointmentsComponent implements OnInit {
  private api = inject(ApiService); private auth = inject(AuthService);
  appointments: Appointment[] = []; error = '';
  ngOnInit(): void { this.load(); }
  load(): void { const id = this.auth.getUser()?.patientId; if (id) this.api.getPatientAppointments(id).subscribe({ next: x => this.appointments = x, error: () => this.error = 'Could not load appointment history.' }); }
  cancel(id: number): void { if (!confirm('Are you sure you want to cancel this appointment?')) return; this.api.cancelAppointment(id).subscribe({ next: () => this.load(), error: e => this.error = e.error?.message || 'Unable to cancel appointment.' }); }
  status(value: number): string { return value === 1 ? 'Booked' : value === 2 ? 'Completed' : 'Cancelled'; }
}
