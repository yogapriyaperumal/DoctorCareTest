import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Doctor, Specialty } from '../core/models';

@Component({
  standalone: true, imports: [FormsModule, RouterLink],
  template: `
  <section class="page-container"><div class="page-heading"><div><span class="eyebrow teal">OUR MEDICAL TEAM</span><h1>Find your doctor</h1><p class="muted">Experienced specialists, here to help you feel your best.</p></div></div>
    <div class="filter-bar"><div class="search-box">⌕ <input [(ngModel)]="search" placeholder="Search by doctor name or qualification"></div><select [(ngModel)]="specialtyId" (change)="load()"><option [ngValue]="0">All specialties</option>@for (s of specialties; track s.id) { <option [ngValue]="s.id">{{ s.name }}</option> }</select></div>
    @if (error) { <div class="alert error">{{ error }}</div> }
    <div class="doctor-grid">
      @for (d of filtered; track d.id) {
        <article class="doctor-card"><div class="doctor-top"><div class="doctor-avatar">{{ initials(d.fullName) }}</div><span class="available-dot">Available</span></div><h3>Dr. {{ d.fullName }}</h3><p class="doctor-specialty">{{ d.specialty?.name || d.specialtyName || 'Medical specialist' }}</p><p class="doctor-qualification">{{ d.qualification }}</p><div class="doctor-meta"><span>⌁ {{ d.experienceYears }} years experience</span><strong>₹{{ d.consultationFee }}</strong></div><a class="btn-primary full" [routerLink]="['/availability']" [queryParams]="{doctorId:d.id}">View availability</a></article>
      } @empty { <div class="empty-state wide"><span>⌕</span><strong>No doctors found</strong><p>Try another name or specialty.</p></div> }
    </div>
  </section>`
})
export class DoctorsComponent implements OnInit {
  private api = inject(ApiService);
  doctors: Doctor[] = []; specialties: Specialty[] = []; search = ''; specialtyId = 0; error = '';
  get filtered(): Doctor[] { const q = this.search.toLowerCase(); return this.doctors.filter(d => `${d.fullName} ${d.qualification} ${d.specialty?.name ?? ''}`.toLowerCase().includes(q)); }
  ngOnInit(): void { this.api.getSpecialties().subscribe(x => this.specialties = x); this.load(); }
  load(): void { this.api.getDoctors(this.specialtyId || undefined).subscribe({ next: x => this.doctors = x, error: () => this.error = 'Could not load doctors. Check that the API is running.' }); }
  initials(name: string): string { return name.split(' ').map(x => x[0]).slice(0,2).join('').toUpperCase(); }
}
