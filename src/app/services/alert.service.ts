import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  AlertResponse,
  AlertScanResponse
} from '../models/alert.models';

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private readonly baseUrl = 'http://localhost:8080/api/alerts';

  constructor(private http: HttpClient) {}

  getAlerts(): Observable<AlertResponse[]> {
    return this.http.get<AlertResponse[]>(this.baseUrl);
  }

  scanUrgentAlerts(): Observable<AlertScanResponse> {
    return this.http.post<AlertScanResponse>(
      `${this.baseUrl}/scan`,
      {}
    );
  }

  acknowledgeAlert(id: number): Observable<void> {
    return this.http.patch<void>(
      `${this.baseUrl}/${id}/acknowledge`,
      {}
    );
  }
}