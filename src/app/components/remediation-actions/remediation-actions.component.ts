import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RemediationAction } from '../../models/posture.models';

@Component({
  selector: 'app-remediation-actions',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './remediation-actions.component.html',
  styleUrl: './remediation-actions.component.scss'
})
export class RemediationActionsComponent {
  @Input() actions: RemediationAction[] = [];
}