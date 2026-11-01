import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { PostureApiService } from '../../services/posture-api.service';
import { RuleDetails } from '../../models/posture.models';
import { AiRiskScoreResponse } from '../../models/posture.models';

@Component({
  selector: 'app-rule-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './rule-details.component.html',
  styleUrl: './rule-details.component.scss'
})
export class RuleDetailsComponent implements OnInit {
  rule?: RuleDetails;
  loading = true;
  errorMessage = '';
  aiRemediation = '';
  aiLoading = false;
  aiErrorMessage = '';
  aiRiskScore?: AiRiskScoreResponse;
  aiRiskLoading = false;
  aiRiskErrorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private postureApi: PostureApiService
  ) {}

  ngOnInit(): void {
    const reportId = this.route.snapshot.paramMap.get('reportId');

    if (!reportId) {
      this.errorMessage = 'Missing report ID.';
      this.loading = false;
      return;
    }

    this.postureApi.getRuleDetails(reportId).subscribe({
      next: (rule) => {
        this.rule = rule;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load rule details.';
        this.loading = false;
      }
    });
  }
  generateAiRemediation(): void {
    if (!this.rule) {
      return;
    }

    this.aiLoading = true;
    this.aiErrorMessage = '';

    this.postureApi.generateAiRemediation(this.rule).subscribe({
      next: (response) => {
        this.aiRemediation = response.generatedRemediation;
        this.aiLoading = false;
      },
      error: () => {
        this.aiErrorMessage = 'Unable to generate AI remediation.';
        this.aiLoading = false;
      }
    });
  }

  predictAiRiskScore(): void {
    if (!this.rule) {
      return;
    }

    this.aiRiskLoading = true;
    this.aiRiskErrorMessage = '';

    this.postureApi.predictAiRiskScore(this.rule).subscribe({
      next: (response) => {
        this.aiRiskScore = response;
        this.aiRiskLoading = false;
      },
      error: () => {
        this.aiRiskErrorMessage = 'Unable to predict AI risk score.';
        this.aiRiskLoading = false;
      }
    });
  }

  getScoreDelta(): number {
  if (!this.rule || !this.aiRiskScore) {
    return 0;
  }

  return Number((this.aiRiskScore.predicted_risk_score - this.rule.riskScore).toFixed(2));
}

getDeltaLabel(): string {
  const delta = this.getScoreDelta();

  if (delta > 0) {
    return `+${delta}`;
  }

  return `${delta}`;
}

getDeltaClass(): string {
  const delta = this.getScoreDelta();

  if (delta > 0) {
    return 'increase';
  }

  if (delta < 0) {
    return 'decrease';
  }

  return 'same';
}

getPriorityRank(priority: string): number {
  if (!priority) {
    return 0;
  }

  if (priority.startsWith('P1')) {
    return 4;
  }

  if (priority.startsWith('P2')) {
    return 3;
  }

  if (priority.startsWith('P3')) {
    return 2;
  }

  if (priority.startsWith('P4')) {
    return 1;
  }

  return 0;
}

getPriorityChangeLabel(): string {
  if (!this.rule || !this.aiRiskScore) {
    return 'Not calculated yet';
  }

  const baseRank = this.getPriorityRank(this.rule.priorityLevel);
  const aiRank = this.getPriorityRank(this.aiRiskScore.predicted_priority);

  if (aiRank > baseRank) {
    return `Priority increased: ${this.rule.priorityLevel} → ${this.aiRiskScore.predicted_priority}`;
  }

  if (aiRank < baseRank) {
    return `Priority decreased: ${this.rule.priorityLevel} → ${this.aiRiskScore.predicted_priority}`;
  }

  return `Priority unchanged: ${this.aiRiskScore.predicted_priority}`;
}

getContextualReasons(): string[] {
  if (!this.rule) {
    return [];
  }

  const reasons: string[] = [];

  if (this.rule.environment === 'PROD') {
    reasons.push('Production workload increases business impact.');
  }

  if (this.rule.internetExposed) {
    reasons.push('Internet exposure increases external attack surface.');
  }

  if (this.rule.openPorts && this.rule.openPorts !== 'none') {
    reasons.push(`Open ports detected: ${this.rule.openPorts}.`);
  }

  if (this.rule.ruleSeverity === 'Critical' || this.rule.ruleSeverity === 'High') {
    reasons.push(`${this.rule.ruleSeverity} severity increases remediation urgency.`);
  }

  if (this.rule.remediationStatus === 'Open' || this.rule.remediationStatus === 'In Progress') {
    reasons.push(`Remediation is still ${this.rule.remediationStatus}.`);
  }

  if (this.rule.assetType) {
    reasons.push(`Asset type considered by the model: ${this.rule.assetType}.`);
  }

  return reasons;
}
}