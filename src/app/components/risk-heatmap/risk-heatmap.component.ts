import { Component, Input, OnChanges } from '@angular/core';

import {
  AssetCompliance,
  FailedRule
} from '../../models/posture.models';

interface HeatmapCell {
  category: string;
  score: number;
  level: string;
}

interface HeatmapRow {
  assetName: string;
  hostname: string;
  environment: string;
  internetExposed: boolean;
  cells: HeatmapCell[];
}

@Component({
  selector: 'app-risk-heatmap',
  standalone: true,
  imports: [],
  templateUrl: './risk-heatmap.component.html',
  styleUrl: './risk-heatmap.component.scss'
})
export class RiskHeatmapComponent implements OnChanges {
  @Input() assets: AssetCompliance[] = [];
  @Input() failedRules: FailedRule[] = [];

  categories = ['Network', 'IAM', 'Data', 'Compute', 'Container'];

  rows: HeatmapRow[] = [];

  ngOnChanges(): void {
    this.rows = this.assets.map(asset => ({
      assetName: asset.assetName,
      hostname: asset.hostname,
      environment: asset.environment,
      internetExposed: asset.internetExposed,
      cells: this.categories.map(category => {
        const score = this.getMaxRiskScore(asset, category);

        return {
          category,
          score,
          level: this.getRiskLevel(score)
        };
      })
    }));
  }

  private getMaxRiskScore(asset: AssetCompliance, category: string): number {
    const relatedRules = this.failedRules.filter(rule => {
      const sameAsset =
        rule.assetName === asset.assetName ||
        rule.hostname === asset.hostname;

      const sameCategory =
        this.mapToCategory(rule.sectionName) === category ||
        this.mapToCategory(rule.ruleCategory) === category;

      return sameAsset && sameCategory;
    });

    if (relatedRules.length === 0) {
      return 0;
    }

    return Math.max(...relatedRules.map(rule => rule.riskScore));
  }

  private mapToCategory(value: string): string {
    const text = value.toLowerCase();

    if (text.includes('network')) {
      return 'Network';
    }

    if (
      text.includes('identity') ||
      text.includes('access') ||
      text.includes('iam')
    ) {
      return 'IAM';
    }

    if (
      text.includes('data') ||
      text.includes('protection') ||
      text.includes('storage')
    ) {
      return 'Data';
    }

    if (
      text.includes('compute') ||
      text.includes('vm') ||
      text.includes('virtual')
    ) {
      return 'Compute';
    }

    if (
      text.includes('container') ||
      text.includes('docker') ||
      text.includes('kubernetes')
    ) {
      return 'Container';
    }

    return 'Network';
  }

  getRiskLevel(score: number): string {
    if (score >= 90) {
      return 'Critical';
    }

    if (score >= 70) {
      return 'High';
    }

    if (score >= 40) {
      return 'Medium';
    }

    if (score > 0) {
      return 'Low';
    }

    return 'Clean';
  }

  getLevelClass(level: string): string {
    return level.toLowerCase();
  }
}