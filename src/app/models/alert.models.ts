export interface AlertResponse {
  id: number;
  alertType: string;
  severity: string;
  status: string;
  sourceModule: string;
  sourceId: string;
  title: string;
  message: string;
  assetName: string;
  hostname: string;
  environment: string;
  cloudProvider: string;
  region: string;
  priorityLevel: string;
  riskScore: number;
  notificationSent: boolean;
  notificationSentAt: string | null;
  acknowledged: boolean;
  acknowledgedBy: string | null;
  acknowledgedAt: string | null;
  createdAt: string;
}

export interface AlertScanResponse {
  urgentItemsDetected: number;
  newAlertsCreated: number;
  emailSent: boolean;
  message: string;
}