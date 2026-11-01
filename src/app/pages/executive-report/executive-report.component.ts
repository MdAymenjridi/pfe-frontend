import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';

import { AuthService } from '../../services/auth.service';
import { PostureApiService } from '../../services/posture-api.service';

import {
  AssetCompliance,
  FailedRule,
  PostureKpis,
  RemediationAction,
  SectionCompliance
} from '../../models/posture.models';

@Component({
  selector: 'app-executive-report',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './executive-report.component.html',
  styleUrl: './executive-report.component.scss'
})
export class ExecutiveReportComponent implements OnInit {
  kpis?: PostureKpis;

  sections: SectionCompliance[] = [];
  assets: AssetCompliance[] = [];
  failedRules: FailedRule[] = [];
  remediations: RemediationAction[] = [];

  generatedAt = new Date().toLocaleString();
  loading = true;
  errorMessage = '';

  constructor(
    private postureApi: PostureApiService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadReportData();
  }

  loadReportData(): void {
    this.loading = true;
    this.errorMessage = '';

    /*
     * EXECUTIVE_MANAGER can only access high-level compliance data.
     * Do not call technical endpoints such as assets, failed rules, or remediations.
     */
    if (this.authService.isExecutiveManager()) {
      forkJoin({
        kpis: this.postureApi.getKpis(),
        sections: this.postureApi.getSections()
      }).subscribe({
        next: (data) => {
          this.kpis = data.kpis;
          this.sections = data.sections;

          this.assets = [];
          this.failedRules = [];
          this.remediations = [];

          this.loading = false;
        },
        error: () => {
          this.errorMessage = 'Unable to generate executive report.';
          this.loading = false;
        }
      });

      return;
    }

    /*
     * ADMIN and SECURITY_ANALYST can access the full technical report.
     */
    forkJoin({
      kpis: this.postureApi.getKpis(),
      sections: this.postureApi.getSections(),
      assets: this.postureApi.getAssets(),
      failedRules: this.postureApi.getFailedRules(),
      remediations: this.postureApi.getRemediations()
    }).subscribe({
      next: (data) => {
        this.kpis = data.kpis;
        this.sections = data.sections;
        this.assets = data.assets;
        this.failedRules = data.failedRules;
        this.remediations = data.remediations;

        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to generate executive report.';
        this.loading = false;
      }
    });
  }

  get topRiskyAssets(): AssetCompliance[] {
    return [...this.assets]
      .sort((a, b) => b.averageRiskScore - a.averageRiskScore)
      .slice(0, 3);
  }

  get topFailedRules(): FailedRule[] {
    return [...this.failedRules]
      .sort((a, b) => b.riskScore - a.riskScore)
      .slice(0, 5);
  }

  get topRemediations(): RemediationAction[] {
    return [...this.remediations]
      .sort((a, b) => b.riskScore - a.riskScore)
      .slice(0, 5);
  }

  get postureStatus(): string {
    const posture = this.kpis?.globalCompliancePosture ?? 0;

    if (posture >= 80) {
      return 'Controlled';
    }

    if (posture >= 60) {
      return 'Moderate Risk';
    }

    return 'High Risk';
  }

  get executiveSummary(): string {
    const posture = this.kpis?.globalCompliancePosture ?? 0;
    const failed = this.kpis?.failedRequirements ?? 0;

    if (this.authService.isExecutiveManager()) {
      return `The current cloud compliance posture is ${posture}%. ${failed} requirements are currently failing. This executive report is limited to high-level compliance indicators, while technical asset-level details and remediation actions are restricted to security teams.`;
    }

    const exposedAssets = this.assets.filter(asset => asset.internetExposed).length;

    return `The current cloud compliance posture is ${posture}%. ${failed} requirements are currently failing, with ${exposedAssets} internet-exposed assets requiring special attention. Priority should be given to critical and high-risk findings affecting exposed or production workloads.`;
  }

  printReport(): void {
    setTimeout(() => {
      window.print();
    }, 300);
  }
}