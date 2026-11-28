import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login.component';
import { RegisterComponent } from './pages/register.component';
import { DashboardComponent } from './pages/dashboard.component';
import { DoctorsComponent } from './pages/doctors.component';
import { AppointmentsComponent } from './pages/appointments.component';
import { AvailabilityComponent } from './pages/availability.component';
import { authGuard } from './core/guards';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'doctors', component: DoctorsComponent },
  { path: 'appointments', component: AppointmentsComponent, canActivate: [authGuard] },
  { path: 'availability', component: AvailabilityComponent },
  { path: '**', redirectTo: '' }
];
