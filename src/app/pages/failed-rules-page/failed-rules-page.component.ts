import { Component, OnInit } from '@angular/core';

import { PostureApiService } from '../../services/posture-api.service';
import { FailedRule } from '../../models/posture.models';
import { FailedRulesTableComponent } from '../../components/failed-rules-table/failed-rules-table.component';

@Component({
  selector: 'app-failed-rules-page',
  standalone: true,
  imports: [FailedRulesTableComponent],
  templateUrl: './failed-rules-page.component.html',
  styleUrl: './failed-rules-page.component.scss'
})
export class FailedRulesPageComponent implements OnInit {
  failedRules: FailedRule[] = [];
  loading = true;
  errorMessage = '';

  constructor(private postureApi: PostureApiService) {}

  ngOnInit(): void {
    this.postureApi.getFailedRules().subscribe({
      next: (rules) => {
        this.failedRules = rules;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load failed requirements.';
        this.loading = false;
      }
    });
  }
}