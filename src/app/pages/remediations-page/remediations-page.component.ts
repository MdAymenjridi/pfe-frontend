import { Component, OnInit } from '@angular/core';

import { PostureApiService } from '../../services/posture-api.service';
import { RemediationAction } from '../../models/posture.models';
import { RemediationActionsComponent } from '../../components/remediation-actions/remediation-actions.component';

@Component({
  selector: 'app-remediations-page',
  standalone: true,
  imports: [RemediationActionsComponent],
  templateUrl: './remediations-page.component.html',
  styleUrl: './remediations-page.component.scss'
})
export class RemediationsPageComponent implements OnInit {
  remediations: RemediationAction[] = [];
  loading = true;
  errorMessage = '';

  constructor(private postureApi: PostureApiService) {}

  ngOnInit(): void {
    this.postureApi.getRemediations().subscribe({
      next: (remediations) => {
        this.remediations = remediations;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load remediation actions.';
        this.loading = false;
      }
    });
  }
}