import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PostureFilters } from './posture-filter.service';

import {
  AssetCompliance,
  FailedRule,
  PostureKpis,
  RemediationAction,
  RuleDetails,
  SectionCompliance,
  PostureScope,
  AssetSecurityInventory,
  AiRiskScoreResponse
} from '../models/posture.models';

@Injectable({
  providedIn: 'root'
})
export class PostureApiService {
  private readonly baseUrl = 'http://localhost:8080/api/posture';
  private readonly assetsBaseUrl = 'http://localhost:8080/api/assets';
  private readonly aiBaseUrl = 'http://localhost:8080/api/ai';
  constructor(private http: HttpClient) {}

  getKpis(filters?: PostureFilters): Observable<PostureKpis> {
  return this.http.get<PostureKpis>(
    `${this.baseUrl}/kpis`,
    { params: this.buildFilterParams(filters) }
  );
}

getSections(filters?: PostureFilters): Observable<SectionCompliance[]> {
  return this.http.get<SectionCompliance[]>(
    `${this.baseUrl}/sections`,
    { params: this.buildFilterParams(filters) }
  );
}

getAssets(filters?: PostureFilters): Observable<AssetCompliance[]> {
  return this.http.get<AssetCompliance[]>(
    `${this.baseUrl}/assets`,
    { params: this.buildFilterParams(filters) }
  );
}

getFailedRules(filters?: PostureFilters): Observable<FailedRule[]> {
  return this.http.get<FailedRule[]>(
    `${this.baseUrl}/rules/failed`,
    { params: this.buildFilterParams(filters) }
  );
}

getRemediations(filters?: PostureFilters): Observable<RemediationAction[]> {
  return this.http.get<RemediationAction[]>(
    `${this.baseUrl}/remediations`,
    { params: this.buildFilterParams(filters) }
  );
}
  getRuleDetails(reportId: string): Observable<RuleDetails> {
    return this.http.get<RuleDetails>(`${this.baseUrl}/rules/${reportId}`);
  }

  getPostureScope(): Observable<PostureScope> {
    return this.http.get<PostureScope>(`${this.baseUrl}/scope`);
  }

  generateAiRemediation(rule: any) {
  const body = {
    ruleName: rule.ruleName,
    ruleDescription: rule.ruleDescription,
    ruleSeverity: rule.ruleSeverity,
    ruleCategory: rule.ruleCategory,
    cloudProvider: rule.cloudProvider,
    frameworkName: rule.frameworkName,
    assetName: rule.assetName,
    hostname: rule.hostname,
    environment: rule.environment,
    internetExposed: rule.internetExposed,
    publicIp: rule.publicIp,
    privateIp: rule.privateIp,
    openPorts: rule.openPorts,
    dockerContainer: rule.dockerContainer,
    application: rule.application,
    riskScore: rule.riskScore,
    priorityLevel: rule.priorityLevel
  };

  return this.http.post<{ generatedRemediation: string }>(
    'http://localhost:8080/api/ai/remediation',
    body
  );
}

predictAiRiskScore(rule: RuleDetails): Observable<AiRiskScoreResponse> {
  const body = {
    rule_severity: rule.ruleSeverity,
    rule_category: rule.ruleCategory,
    requirement_result: rule.requirementResult,
    asset_type: rule.assetType,
    environment: rule.environment,
    internet_exposed: String(rule.internetExposed),
    open_ports: rule.openPorts || 'none',
    application: rule.application || 'unknown',
    remediation_status: rule.remediationStatus || 'unknown'
  };

  return this.http.post<AiRiskScoreResponse>(
    `${this.aiBaseUrl}/risk-score`,
    body
  );
}

getAssetSecurityInventory(): Observable<AssetSecurityInventory[]> {
  return this.http.get<AssetSecurityInventory[]>(
    `${this.assetsBaseUrl}/security-inventory`
  );
}

private buildFilterParams(filters?: PostureFilters): HttpParams {
  let params = new HttpParams();

  if (!filters) {
    return params;
  }

  if (filters.cloudProvider) {
    params = params.set('cloudProvider', filters.cloudProvider);
  }

  if (filters.accountName) {
    params = params.set('accountName', filters.accountName);
  }

  if (filters.region) {
    params = params.set('region', filters.region);
  }

  if (filters.frameworkName) {
    params = params.set('frameworkName', filters.frameworkName);
  }

  return params;
}
} 