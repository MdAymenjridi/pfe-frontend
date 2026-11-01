import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { forkJoin, Subscription } from 'rxjs';

import { PostureApiService } from '../../services/posture-api.service';
import { AuthService } from '../../services/auth.service';
import {
  PostureFilters,
  PostureFilterService
} from '../../services/posture-filter.service';

import {
  AssetCompliance,
  FailedRule,
  PostureKpis,
  PostureScope,
  SectionCompliance
} from '../../models/posture.models';

import { KpiCardsComponent } from '../../components/kpi-cards/kpi-cards.component';
import { SectionComplianceComponent } from '../../components/section-compliance/section-compliance.component';
import { AiSecurityInsightsComponent } from '../../components/ai-security-insights/ai-security-insights.component';
import { RiskHeatmapComponent } from '../../components/risk-heatmap/risk-heatmap.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    RouterLink,
    FormsModule,
    KpiCardsComponent,
    SectionComplianceComponent,
    AiSecurityInsightsComponent,
    RiskHeatmapComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, OnDestroy {
  kpis?: PostureKpis;
  scopeOptions?: PostureScope;

  sections: SectionCompliance[] = [];
  assets: AssetCompliance[] = [];
  failedRules: FailedRule[] = [];

  selectedFilters: PostureFilters = {};

  loading = true;
  errorMessage = '';

  private filterSubscription?: Subscription;

  constructor(
    private postureApi: PostureApiService,
    public authService: AuthService,
    public postureFilterService: PostureFilterService
  ) {}

  ngOnInit(): void {
    this.loadScopeOptions();

    this.filterSubscription = this.postureFilterService.filters$.subscribe(filters => {
      this.selectedFilters = filters;
      this.loadDashboardData(filters);
    });
  }

  ngOnDestroy(): void {
    this.filterSubscription?.unsubscribe();
  }

  loadScopeOptions(): void {
    this.postureApi.getPostureScope().subscribe({
      next: (scope) => {
        this.scopeOptions = scope;
      },
      error: () => {
        this.errorMessage = 'Unable to load assessment scope options.';
      }
    });
  }

  loadDashboardData(filters: PostureFilters): void {
    this.loading = true;
    this.errorMessage = '';

    if (this.authService.isExecutiveManager()) {
      forkJoin({
        kpis: this.postureApi.getKpis(filters),
        sections: this.postureApi.getSections(filters)
      }).subscribe({
        next: (data) => {
          this.kpis = data.kpis;
          this.sections = data.sections;
          this.assets = [];
          this.failedRules = [];
          this.loading = false;
        },
        error: () => {
          this.errorMessage = 'Unable to load executive dashboard data.';
          this.loading = false;
        }
      });

      return;
    }

    forkJoin({
      kpis: this.postureApi.getKpis(filters),
      sections: this.postureApi.getSections(filters),
      assets: this.postureApi.getAssets(filters),
      failedRules: this.postureApi.getFailedRules(filters)
    }).subscribe({
      next: (data) => {
        this.kpis = data.kpis;
        this.sections = data.sections;
        this.assets = data.assets;
        this.failedRules = data.failedRules;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load dashboard overview data.';
        this.loading = false;
      }
    });
  }

  updateFilter(key: keyof PostureFilters, value: string): void {
    this.postureFilterService.updateFilter(key, value);
  }

  clearFilters(): void {
    this.postureFilterService.clearFilters();
  }

  getActiveFrameworkLabel(): string {
    return this.selectedFilters.frameworkName ||
      this.scopeOptions?.frameworks?.[0] ||
      'All frameworks';
  }

  formatDate(value: string | null | undefined): string {
    if (!value) {
      return 'N/A';
    }

    return new Date(value).toLocaleString();
  }
}