import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Appointment, DashboardSummary, Doctor, Slot, Specialty } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private base = environment.apiUrl;

  getDoctors(specialtyId?: number): Observable<Doctor[]> {
    let params = new HttpParams();
    if (specialtyId) params = params.set('specialtyId', specialtyId);
    return this.http.get<Doctor[]>(`${this.base}/doctors`, { params });
  }
  getDoctor(id: number): Observable<Doctor> { return this.http.get<Doctor>(`${this.base}/doctors/${id}`); }
  createDoctor(data: Partial<Doctor>): Observable<Doctor> { return this.http.post<Doctor>(`${this.base}/doctors`, data); }
  updateDoctor(id: number, data: Partial<Doctor>): Observable<Doctor> { return this.http.put<Doctor>(`${this.base}/doctors/${id}`, data); }
  deleteDoctor(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/doctors/${id}`); }

  getSpecialties(): Observable<Specialty[]> { return this.http.get<Specialty[]>(`${this.base}/specialties`); }
  createSpecialty(data: { name: string; description: string }): Observable<Specialty> { return this.http.post<Specialty>(`${this.base}/specialties`, data); }
  updateSpecialty(id: number, data: { name: string; description: string }): Observable<Specialty> { return this.http.put<Specialty>(`${this.base}/specialties/${id}`, data); }
  deleteSpecialty(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/specialties/${id}`); }

  getSlots(doctorId: number, date?: string): Observable<Slot[]> {
    let params = new HttpParams();
    if (date) params = params.set('date', date);
    return this.http.get<Slot[]>(`${this.base}/doctors/${doctorId}/availability`, { params });
  }
  createSlot(doctorId: number, data: { slotStart: string; slotEnd: string }): Observable<Slot> {
    return this.http.post<Slot>(`${this.base}/doctors/${doctorId}/availability`, data);
  }
  deleteSlot(doctorId: number, slotId: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/doctors/${doctorId}/availability/${slotId}`);
  }

  bookAppointment(patientId: number, data: { doctorId: number; availabilityId: number; mode: number; notes: string }): Observable<Appointment> {
    return this.http.post<Appointment>(`${this.base}/appointments?patientId=${patientId}`, data);
  }
  getPatientAppointments(patientId: number): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.base}/appointments/patient/${patientId}`);
  }
  cancelAppointment(id: number): Observable<Appointment> { return this.http.patch<Appointment>(`${this.base}/appointments/${id}/cancel`, {}); }
  completeAppointment(id: number): Observable<Appointment> { return this.http.patch<Appointment>(`${this.base}/appointments/${id}/complete`, {}); }
  getSummary(): Observable<DashboardSummary> { return this.http.get<DashboardSummary>(`${this.base}/dashboard/summary`); }
  getPatient(id: number): Observable<unknown> { return this.http.get(`${this.base}/patients/${id}`); }
}
