import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  ChangePasswordRequest
} from '../models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly authUrl = 'http://localhost:8080/api/auth';
  private readonly tokenKey = 'pfe_auth_token';
  private readonly userKey = 'pfe_auth_user';

  constructor(private http: HttpClient) {}

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.authUrl}/login`, request).pipe(
      tap(response => this.saveSession(response))
    );
  }

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.authUrl}/register`, request).pipe(
      tap(response => this.saveSession(response))
    );
  }

  saveSession(response: AuthResponse): void {
    localStorage.setItem(this.tokenKey, response.token);
    localStorage.setItem(this.userKey, JSON.stringify({
      email: response.email,
      fullName: response.fullName,
      role: response.role
    }));
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getUser(): { email: string; fullName: string; role: string } | null {
    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }

  hasRole(role: string): boolean {
  return this.getUser()?.role === role;
}

isAdmin(): boolean {
  return this.hasRole('ADMIN');
}

isSecurityAnalyst(): boolean {
  return this.hasRole('SECURITY_ANALYST');
}

isExecutiveManager(): boolean {
  return this.hasRole('EXECUTIVE_MANAGER');
}

changePassword(request: ChangePasswordRequest) {
  return this.http.patch<void>(
    `${this.authUrl}/change-password`,
    request
  );
}
canAccessTechnicalPages(): boolean {
  return this.isAdmin() || this.isSecurityAnalyst();
}

canAccessExecutivePages(): boolean {
  return this.isAdmin() || this.isSecurityAnalyst() || this.isExecutiveManager();
}

canManageUsers(): boolean {
  return this.isAdmin();
}
}