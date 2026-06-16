import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';

import { PostureApiService } from '../../services/posture-api.service';
import {
  AssetCompliance,
  FailedRule,
  PostureKpis,
  RemediationAction,
  SectionCompliance
} from '../../models/posture.models';

import { KpiCardsComponent } from '../../components/kpi-cards/kpi-cards.component';
import { SectionComplianceComponent } from '../../components/section-compliance/section-compliance.component';
import { AssetsTableComponent } from '../../components/assets-table/assets-table.component';
import { FailedRulesTableComponent } from '../../components/failed-rules-table/failed-rules-table.component';
import { RemediationActionsComponent } from '../../components/remediation-actions/remediation-actions.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    KpiCardsComponent,
    SectionComplianceComponent,
    AssetsTableComponent,
    FailedRulesTableComponent,
    RemediationActionsComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  kpis?: PostureKpis;
  sections: SectionCompliance[] = [];
  assets: AssetCompliance[] = [];
  failedRules: FailedRule[] = [];
  remediations: RemediationAction[] = [];

  loading = true;
  errorMessage = '';

  constructor(private postureApi: PostureApiService) {}

  ngOnInit(): void {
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
        this.errorMessage = 'Unable to load posture and compliance data.';
        this.loading = false;
      }
    });
  }
}