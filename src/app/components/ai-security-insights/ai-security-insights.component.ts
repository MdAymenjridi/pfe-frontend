import { Component, Input } from '@angular/core';

import {
  AssetCompliance,
  FailedRule,
  PostureKpis
} from '../../models/posture.models';

@Component({
  selector: 'app-ai-security-insights',
  standalone: true,
  imports: [],
  templateUrl: './ai-security-insights.component.html',
  styleUrl: './ai-security-insights.component.scss'
})
export class AiSecurityInsightsComponent {
  @Input() kpis?: PostureKpis;
  @Input() assets: AssetCompliance[] = [];
  @Input() failedRules: FailedRule[] = [];

  get internetExposedAssets(): AssetCompliance[] {
    return this.assets.filter(asset => asset.internetExposed);
  }

  get criticalRules(): FailedRule[] {
    return this.failedRules.filter(rule => rule.ruleSeverity === 'Critical');
  }

  get p1Rules(): FailedRule[] {
    return this.failedRules.filter(rule => rule.priorityLevel?.startsWith('P1'));
  }

  get productionCriticalRules(): FailedRule[] {
    return this.failedRules.filter(rule =>
      rule.environment === 'PROD' &&
      (rule.ruleSeverity === 'Critical' || rule.priorityLevel?.startsWith('P1'))
    );
  }

  get topRiskRule(): FailedRule | undefined {
    return [...this.failedRules].sort((a, b) => b.riskScore - a.riskScore)[0];
  }

  get postureLevel(): string {
    const posture = this.kpis?.globalCompliancePosture ?? 0;

    if (posture >= 80) {
      return 'Controlled';
    }

    if (posture >= 60) {
      return 'Moderate risk';
    }

    return 'High risk';
  }

  get mainRecommendation(): string {
    if (this.productionCriticalRules.length > 0) {
      return 'Prioritize Critical and P1 rules affecting production workloads.';
    }

    if (this.internetExposedAssets.length > 0) {
      return 'Review internet-exposed assets before expanding remediation to internal workloads.';
    }

    return 'Continue monitoring failed requirements and validate remediation progress.';
  }
}