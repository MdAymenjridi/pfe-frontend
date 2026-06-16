import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  AssetCompliance,
  FailedRule,
  PostureKpis,
  RemediationAction,
  RuleDetails,
  SectionCompliance
} from '../models/posture.models';

@Injectable({
  providedIn: 'root'
})
export class PostureApiService {
  private readonly baseUrl = 'http://localhost:8080/api/posture';

  constructor(private http: HttpClient) {}

  getKpis(): Observable<PostureKpis> {
    return this.http.get<PostureKpis>(`${this.baseUrl}/kpis`);
  }

  getSections(): Observable<SectionCompliance[]> {
    return this.http.get<SectionCompliance[]>(`${this.baseUrl}/sections`);
  }

  getAssets(): Observable<AssetCompliance[]> {
    return this.http.get<AssetCompliance[]>(`${this.baseUrl}/assets`);
  }

  getFailedRules(): Observable<FailedRule[]> {
    return this.http.get<FailedRule[]>(`${this.baseUrl}/rules/failed`);
  }

  getRemediations(): Observable<RemediationAction[]> {
    return this.http.get<RemediationAction[]>(`${this.baseUrl}/remediations`);
  }

  getRuleDetails(reportId: string): Observable<RuleDetails> {
    return this.http.get<RuleDetails>(`${this.baseUrl}/rules/${reportId}`);
  }
} 