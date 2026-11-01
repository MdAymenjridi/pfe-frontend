import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface AppUser {
  id: number;
  fullName: string;
  email: string;
  role: string;
  enabled: boolean;
}

export interface CreateUserRequest {
  fullName: string;
  email: string;
  password: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserManagementService {
  private readonly baseUrl = 'http://localhost:8080/api/users';

  constructor(
    private http: HttpClient,
    private authService: AuthService
    ) {}

  getUsers(): Observable<AppUser[]> {
    return this.http.get<AppUser[]>(this.baseUrl);
  }

  createUser(request: CreateUserRequest): Observable<AppUser> {
    return this.http.post<AppUser>(this.baseUrl, request);
  }

  updateRole(id: number, role: string): Observable<AppUser> {
  return this.http.patch<AppUser>(
    `${this.baseUrl}/${id}/role`,
    { role }
  );
}

updateStatus(id: number, enabled: boolean): Observable<AppUser> {
  return this.http.patch<AppUser>(
    `${this.baseUrl}/${id}/status`,
    { enabled }
  );
}

deleteUser(id: number): Observable<void> {
  return this.http.delete<void>(
    `${this.baseUrl}/${id}`
  );
}

}