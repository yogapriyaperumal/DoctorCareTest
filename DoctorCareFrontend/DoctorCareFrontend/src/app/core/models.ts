export interface AuthResponse { patientId: number; fullName: string; email: string; token: string; }
export interface Specialty { id: number; name: string; description?: string; doctors?: Doctor[]; }
export interface Doctor {
  id: number; fullName: string; email: string; phone?: string; qualification: string;
  experienceYears: number; consultationFee: number; isActive: boolean; specialtyId: number;
  specialty?: Specialty; specialtyName?: string;
}
export interface Slot { id: number; doctorId: number; slotStart: string; slotEnd: string; isBooked: boolean; }
export interface Appointment {
  id: number; patientId: number; patient?: { id: number; fullName: string; email?: string };
  doctorId: number; doctor?: Doctor; availabilityId: number; availability?: Slot;
  appointmentDate: string; status: number; mode: number; paymentStatus: number; notes?: string;
}
export interface DashboardSummary {
  patients: number; doctors: number; specialties: number; todayAppointments: number;
  upcomingAppointments: number; cancelledAppointments: number;
}
