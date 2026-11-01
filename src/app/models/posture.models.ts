export interface PostureKpis {
  totalRequirements: number;
  passedRequirements: number;
  failedRequirements: number;
  notAssessedRequirements: number;
  globalCompliancePosture: number;
  totalAssets: number;
  averageRiskScore: number;
}

export interface SectionCompliance {
  sectionName: string;
  totalRequirements: number;
  passed: number;
  failed: number;
  notAssessed: number;
  compliancePosture: number;
}

export interface AssetCompliance {
  assetId: string;
  assetName: string;
  hostname: string;
  environment: string;
  publicIp: string;
  internetExposed: boolean;
  totalRequirements: number;
  passed: number;
  failed: number;
  notAssessed: number;
  compliancePosture: number;
  averageRiskScore: number;
}

export interface FailedRule {
  reportId: string;
  sectionName: string;
  ruleId: string;
  ruleName: string;
  ruleCategory: string;
  ruleSeverity: string;
  ruleDescription: string;
  assetName: string;
  hostname: string;
  environment: string;
  publicIp: string;
  internetExposed: boolean;
  riskScore: number;
  priorityLevel: string;
  remediationStatus: string;
  remediationSteps: string;
}

export interface RemediationAction {
  reportId: string;
  ruleName: string;
  ruleSeverity: string;
  assetName: string;
  hostname: string;
  environment: string;
  riskScore: number;
  priorityLevel: string;
  remediationStatus: string;
  remediationSteps: string;
}
export interface RuleDetails {
  reportId: string;

  cloudProvider: string;
  accountName: string;
  region: string;
  frameworkName: string;
  frameworkVersion: string;

  sectionName: string;
  ruleId: string;
  ruleName: string;
  ruleCategory: string;
  ruleSeverity: string;
  ruleDescription: string;
  ruleStatus: string;
  requirementResult: string;
  compliancePosture: string;

  assetId: string;
  assetName: string;
  hostname: string;
  assetType: string;
  role: string;
  environment: string;
  vnet: string;
  subnet: string;
  privateIp: string;
  publicIp: string;
  internetExposed: boolean;
  openPorts: string;
  dockerContainer: string;
  application: string;

  riskScore: number;
  priorityLevel: string;
  remediationStatus: string;
  remediationSteps: string;
  lastAssessedAt: string;

  cveId?: string;
  cvssScore?: string;
}

export interface AiRiskScoreResponse {
  predicted_risk_score: number;
  predicted_priority: string;
}

export interface AssetSecurityInventory {
  assetDbId: number;
  assetExternalId: string;
  hostname: string;
  assetType: string;
  environment: string;
  cloudProvider: string;

  totalVulnerabilities: number;
  openVulnerabilities: number;
  criticalVulnerabilities: number;
  highVulnerabilities: number;
  kevVulnerabilities: number;

  internetExposed: boolean;
  maxCvssScore: number | null;
  maxEpssScore: number | null;

  highestPriority: string;
  ownerTeams: string | null;
  earliestDueDate: string | null;
}

export interface PostureScope {
  cloudProviders: string[];
  accountNames: string[];
  regions: string[];
  frameworks: string[];
  totalRequirements: number;
  totalAssets: number;
  lastGeneratedAt: string | null;
}