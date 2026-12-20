import { ABES_CLOUD_RATES } from "@/config/cloudRates";
import { CostOption, WorkloadInput } from "@/types/workload";

function storageAndTransfer(input: WorkloadInput) {
  return {
    storage: input.storageGB * ABES_CLOUD_RATES.storageMonthlyPerGb,
    dataTransfer: input.dataTransferGB * ABES_CLOUD_RATES.transferMonthlyPerGb,
  };
}

export function calculateCostOptions(input: WorkloadInput): CostOption[] {
  const peak = Math.max(...(input.traffic.length ? input.traffic : [input.requestsPerSecond ?? 0]));
  const iaasSmall = ABES_CLOUD_RATES.iaas.small;
  const iaasMedium = ABES_CLOUD_RATES.iaas.medium;
  const iaasLarge = ABES_CLOUD_RATES.iaas.large;
  const useSmall = peak <= 100;
  const vm = useSmall ? iaasSmall : peak <= 200 ? iaasMedium : iaasLarge;
  const instances = Math.max(1, Math.ceil(peak / (vm.capacityRps * ABES_CLOUD_RATES.targetUtilization)));
  const extra = storageAndTransfer(input);

  const ondemandCompute = instances * vm.hourly * ABES_CLOUD_RATES.hoursPerMonth;
  const ondemand: CostOption = {
    name: "On-demand IaaS",
    feasible: true,
    instances,
    breakdown: { compute: ondemandCompute, ...extra, subscription: 0, maintenance: 0, total: ondemandCompute + extra.storage + extra.dataTransfer },
    assumptions: [`Uses ${vm.label} sized for peak traffic at 70% utilization.`, "Storage and transfer charges are added once."],
  };

  const reservedCompute = instances * vm.hourly * ABES_CLOUD_RATES.hoursPerMonth * (1 - ABES_CLOUD_RATES.iaas.reservedDiscount);
  const reserved: CostOption = {
    name: "Reserved IaaS",
    feasible: true,
    instances,
    breakdown: { compute: reservedCompute, ...extra, subscription: 0, maintenance: 0, total: reservedCompute + extra.storage + extra.dataTransfer },
    assumptions: ["40% discount applied to all 720 hours.", "Same instance sizing and 70% utilization assumption as on-demand IaaS."],
  };

  const paasInstances = Math.max(1, Math.ceil(peak / (ABES_CLOUD_RATES.paas.capacityRps * ABES_CLOUD_RATES.targetUtilization)));
  const paasCompute = paasInstances * ABES_CLOUD_RATES.paas.hourly * ABES_CLOUD_RATES.hoursPerMonth;
  const paas: CostOption = {
    name: "PaaS",
    feasible: true,
    instances: paasInstances,
    breakdown: { compute: paasCompute, ...extra, subscription: 0, maintenance: 0, total: paasCompute + extra.storage + extra.dataTransfer },
    assumptions: ["PaaS instances scale one at a time.", "Storage and transfer charges are added once."],
  };

  const saasSubscription = input.users * ABES_CLOUD_RATES.saas.monthlyPerUser;
  const saas: CostOption = {
    name: "SaaS",
    feasible: true,
    breakdown: { compute: 0, storage: extra.storage, dataTransfer: extra.dataTransfer, subscription: saasSubscription, maintenance: 0, total: saasSubscription + extra.storage + extra.dataTransfer },
    assumptions: ["Subscription pricing is based on number of users.", "Unlimited request capacity is assumed by the fictitious rate card."],
  };

  const amortized = ABES_CLOUD_RATES.onPremise.oneTimeCost / ABES_CLOUD_RATES.onPremise.amortizationMonths;
  const onPremise: CostOption = {
    name: "On-premise",
    feasible: peak <= iaasLarge.capacityRps,
    breakdown: { compute: 0, storage: extra.storage, dataTransfer: extra.dataTransfer, subscription: 0, maintenance: amortized + ABES_CLOUD_RATES.onPremise.monthlyMaintenance, total: amortized + ABES_CLOUD_RATES.onPremise.monthlyMaintenance + extra.storage + extra.dataTransfer },
    assumptions: ["Uses one IaaS Large-equivalent server.", "Amortizes the one-time server cost over 36 months.", "Not suitable above 400 RPS under this fictional capacity model."],
  };

  return [ondemand, reserved, paas, saas, onPremise];
}
