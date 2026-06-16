import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { PostureApiService } from '../../services/posture-api.service';
import { RuleDetails } from '../../models/posture.models';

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
}