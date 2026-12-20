export const ABES_CLOUD_RATES = {
  hoursPerMonth: 720,
  daysPerMonth: 30,
  targetUtilization: 0.7,
  scaleUpDelayHours: 1,
  minimumInstances: 1,
  iaas: {
    small: { hourly: 4, capacityRps: 100, label: "IaaS VM Small", vcpu: 2, ramGb: 4 },
    medium: { hourly: 8, capacityRps: 200, label: "IaaS VM Medium", vcpu: 4, ramGb: 8 },
    large: { hourly: 16, capacityRps: 400, label: "IaaS VM Large", vcpu: 8, ramGb: 16 },
    reservedDiscount: 0.4,
  },
  paas: { hourly: 6, capacityRps: 150, label: "PaaS Instance" },
  saas: { monthlyPerUser: 150, label: "SaaS Subscription" },
  onPremise: {
    oneTimeCost: 240000,
    amortizationMonths: 36,
    monthlyMaintenance: 3000,
  },
  storageMonthlyPerGb: 2,
  transferMonthlyPerGb: 5,
} as const;
