export type ServiceModel = "IaaS" | "PaaS" | "SaaS";
export type DeploymentModel = "Public Cloud" | "Private Cloud" | "Hybrid Cloud" | "Community Cloud";

export interface WorkloadInput {
  applicationName: string;
  applicationDescription?: string;
  industry?: string;
  users: number;
  requestsPerSecond?: number;
  storageGB: number;
  dataTransferGB: number;
  osControl: boolean;
  dataOnCampus: boolean;
  customSoftware: boolean;
  infrastructureManagement: boolean;
  trafficPattern?: "College ERP" | "Food Delivery" | "E-commerce" | "Social Media" | "Custom Traffic";
  traffic: number[];
}

export interface Recommendation {
  serviceModel: ServiceModel;
  deploymentModel: DeploymentModel;
  reasons: string[];
  advantages: string[];
  disadvantages: string[];
  alternatives: string[];
  triggeredRules: string[];
}

export interface CostBreakdown {
  compute: number;
  storage: number;
  dataTransfer: number;
  subscription: number;
  maintenance: number;
  total: number;
}

export interface CostOption {
  name: string;
  breakdown: CostBreakdown;
  feasible: boolean;
  instances?: number;
  assumptions: string[];
}

export interface HourlyScalingResult {
  hour: number;
  trafficRps: number;
  requiredInstances: number;
  availableInstances: number;
  servedCapacity: number;
  unservedRequests: number;
  slaBreached: boolean;
  action: "Scale up" | "Scale down" | "Maintain";
  hourlyCost: number;
}

export interface ScalingResult {
  fixed: HourlyScalingResult[];
  elastic: HourlyScalingResult[];
  fixedCost: number;
  elasticCost: number;
  savings: number;
  slaBreaches: number[];
  overProvisioningWastePercent: number;
  peakTraffic: number;
  peakInstances: number;
}
