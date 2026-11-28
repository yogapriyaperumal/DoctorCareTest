import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthResponse } from './models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private readonly key = 'doctorcare_user';
  private readonly url = `${environment.apiUrl}/auth`;

  login(data: { email: string; password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.url}/login`, data).pipe(tap(user => this.save(user)));
  }
  register(data: { fullName: string; email: string; password: string; phone: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.url}/register`, data).pipe(tap(user => this.save(user)));
  }
  private save(user: AuthResponse): void { localStorage.setItem(this.key, JSON.stringify(user)); }
  getUser(): AuthResponse | null {
    const raw = localStorage.getItem(this.key);
    if (!raw) return null;
    try { return JSON.parse(raw) as AuthResponse; } catch { return null; }
  }
  getToken(): string | null { return this.getUser()?.token ?? null; }
  logout(): void { localStorage.removeItem(this.key); }
  isLoggedIn(): boolean { return !!this.getToken(); }
}
