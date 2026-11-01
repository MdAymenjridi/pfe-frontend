import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';

import { PostureApiService } from '../../services/posture-api.service';
import {
  AssetCompliance,
  AssetSecurityInventory
} from '../../models/posture.models';
import { AssetsTableComponent } from '../../components/assets-table/assets-table.component';

type AssetView = 'inventory' | 'compliance';

@Component({
  selector: 'app-assets-page',
  standalone: true,
  imports: [AssetsTableComponent],
  templateUrl: './assets-page.component.html',
  styleUrl: './assets-page.component.scss'
})
export class AssetsPageComponent implements OnInit {
  activeView: AssetView = 'inventory';

  complianceAssets: AssetCompliance[] = [];
  securityInventory: AssetSecurityInventory[] = [];

  loading = true;
  errorMessage = '';

  constructor(private postureApi: PostureApiService) {}

  ngOnInit(): void {
    this.loadAssetsPage();
  }

  loadAssetsPage(): void {
    this.loading = true;
    this.errorMessage = '';

    forkJoin({
      complianceAssets: this.postureApi.getAssets(),
      securityInventory: this.postureApi.getAssetSecurityInventory()
    }).subscribe({
      next: (data) => {
        this.complianceAssets = data.complianceAssets;
        this.securityInventory = data.securityInventory;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load assets.';
        this.loading = false;
      }
    });
  }

  setView(view: AssetView): void {
    this.activeView = view;
  }

  get totalAssets(): number {
    return this.securityInventory.length;
  }

  get totalVulnerabilities(): number {
    return this.securityInventory.reduce(
      (sum, asset) => sum + asset.totalVulnerabilities,
      0
    );
  }

  get criticalAssets(): number {
    return this.securityInventory.filter(
      asset => asset.criticalVulnerabilities > 0
    ).length;
  }

  get exposedAssets(): number {
    return this.securityInventory.filter(
      asset => asset.internetExposed
    ).length;
  }

  get p1Assets(): number {
    return this.securityInventory.filter(
      asset => asset.highestPriority?.startsWith('P1')
    ).length;
  }

  formatScore(value: number | null): string {
    if (value === null || value === undefined) {
      return 'N/A';
    }

    return value.toFixed(1);
  }

  formatProbability(value: number | null): string {
    if (value === null || value === undefined) {
      return 'N/A';
    }

    return `${(value * 100).toFixed(2)}%`;
  }

  getPriorityClass(priority: string): string {
    if (!priority) {
      return 'p4';
    }

    if (priority.startsWith('P1')) {
      return 'p1';
    }

    if (priority.startsWith('P2')) {
      return 'p2';
    }

    if (priority.startsWith('P3')) {
      return 'p3';
    }

    return 'p4';
  }
}