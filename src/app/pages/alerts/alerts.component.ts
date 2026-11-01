import { Component, OnInit } from '@angular/core';

import { AlertResponse } from '../../models/alert.models';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [],
  templateUrl: './alerts.component.html',
  styleUrl: './alerts.component.scss'
})
export class AlertsComponent implements OnInit {
  alerts: AlertResponse[] = [];

  loading = true;
  errorMessage = '';
  successMessage = '';

  constructor(private alertService: AlertService) {}

  ngOnInit(): void {
    this.loadAlerts();
  }

  loadAlerts(): void {
    this.loading = true;
    this.errorMessage = '';

    this.alertService.getAlerts().subscribe({
      next: (alerts) => {
        this.alerts = alerts;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load alerts.';
        this.loading = false;
      }
    });
  }

  acknowledgeAlert(alert: AlertResponse): void {
    this.alertService.acknowledgeAlert(alert.id).subscribe({
      next: () => {
        this.successMessage = 'Alert acknowledged successfully.';
        this.loadAlerts();
      },
      error: () => {
        this.errorMessage = 'Unable to acknowledge alert.';
      }
    });
  }

  get totalAlerts(): number {
    return this.alerts.length;
  }

  get newAlerts(): number {
    return this.alerts.filter(alert => alert.status === 'NEW').length;
  }

  get sentAlerts(): number {
    return this.alerts.filter(alert => alert.notificationSent).length;
  }

  get acknowledgedAlerts(): number {
    return this.alerts.filter(alert => alert.acknowledged).length;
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

  getStatusClass(status: string): string {
    if (status === 'NEW') {
      return 'new';
    }

    if (status === 'ACKNOWLEDGED') {
      return 'acknowledged';
    }

    return 'default';
  }

  formatDate(value: string | null): string {
    if (!value) {
      return 'N/A';
    }

    return new Date(value).toLocaleString();
  }
}