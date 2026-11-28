import { Component, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../core/api.service';
import { AuthService } from '../core/auth.service';
import { Doctor, Slot } from '../core/models';

@Component({
  standalone: true, imports: [FormsModule, DatePipe],
  template: `
  <section class="page-container"><div class="page-heading"><div><span class="eyebrow teal">PLAN YOUR VISIT</span><h1>Doctor availability</h1><p class="muted">Choose a doctor and find a time that suits you.</p></div></div>
    <div class="surface-card availability-panel"><div class="form-grid"><div><label>Select doctor</label><select [(ngModel)]="doctorId" (change)="loadSlots()"><option [ngValue]="0">Choose a doctor</option>@for (d of doctors; track d.id) { <option [ngValue]="d.id">Dr. {{ d.fullName }}</option> }</select></div><div><label>Filter by date</label><input type="date" [(ngModel)]="date" (change)="loadSlots()"></div><div class="align-end"><button class="btn-secondary" (click)="loadSlots()" [disabled]="!doctorId">Load slots</button></div></div>
      @if (error) { <div class="alert error">{{ error }}</div> }
      @if (doctorId) {
        <div class="section-heading slot-heading"><div><h2>Available time slots</h2><p class="muted">Select an open slot to book your appointment.</p></div><span class="count-pill">{{ slots.length }} available</span></div>
        <div class="slots-grid">@for (s of slots; track s.id) { <div class="slot-card"><div><strong>{{ s.slotStart | date:'EEE, MMM d' }}</strong><span>{{ s.slotStart | date:'shortTime' }} – {{ s.slotEnd | date:'shortTime' }}</span></div><button class="btn-primary" (click)="book(s)">Book slot</button></div> } @empty { <div class="empty-state wide"><span>◷</span><strong>No open slots</strong><p>Please choose another date or doctor.</p></div> }</div>
      }
    </div>
    @if (message) { <div class="alert success">{{ message }}</div> }
  </section>`
})
export class AvailabilityComponent implements OnInit {
  private api = inject(ApiService); private auth = inject(AuthService); private route = inject(ActivatedRoute);
  doctors: Doctor[] = []; slots: Slot[] = []; doctorId = 0; date = ''; error = ''; message = '';
  ngOnInit(): void {
    this.api.getDoctors().subscribe(x => { this.doctors = x; const id = Number(this.route.snapshot.queryParamMap.get('doctorId')); if (id) { this.doctorId = id; this.loadSlots(); } });
  }
  loadSlots(): void {
    if (!this.doctorId) return;
    this.error = ''; this.message = '';
    this.api.getSlots(this.doctorId, this.date || undefined).subscribe({ next: x => this.slots = x, error: e => this.error = e.error?.message || 'Unable to load availability.' });
  }
  book(slot: Slot): void {
    const user = this.auth.getUser();
    if (!user) { this.error = 'Please sign in before booking an appointment.'; return; }
    this.api.bookAppointment(user.patientId, { doctorId: this.doctorId, availabilityId: slot.id, mode: 1, notes: '' }).subscribe({
      next: () => { this.message = 'Your appointment has been booked successfully.'; this.loadSlots(); },
      error: e => this.error = e.error?.message || 'Booking failed. This slot may no longer be available.'
    });
  }
}
