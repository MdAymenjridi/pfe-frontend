import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FailedRule } from '../../models/posture.models';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-failed-rules-table',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './failed-rules-table.component.html',
  styleUrl: './failed-rules-table.component.scss'
})
export class FailedRulesTableComponent {
  @Input() rules: FailedRule[] = [];

  searchTerm = '';
  selectedSeverity = 'All';
  selectedPriority = 'All';
  selectedStatus = 'All';

  get filteredRules(): FailedRule[] {
    return this.rules.filter(rule => {
      const search = this.searchTerm.toLowerCase();

      const matchesSearch =
        rule.ruleName.toLowerCase().includes(search) ||
        rule.assetName.toLowerCase().includes(search) ||
        rule.hostname.toLowerCase().includes(search) ||
        rule.sectionName.toLowerCase().includes(search);

      const matchesSeverity =
        this.selectedSeverity === 'All' || rule.ruleSeverity === this.selectedSeverity;

      const matchesPriority =
        this.selectedPriority === 'All' || rule.priorityLevel === this.selectedPriority;

      const matchesStatus =
        this.selectedStatus === 'All' || rule.remediationStatus === this.selectedStatus;

      return matchesSearch && matchesSeverity && matchesPriority && matchesStatus;
    });
  }
}