import { ABES_CLOUD_RATES } from "@/config/cloudRates";
import { HourlyScalingResult, ScalingResult } from "@/types/workload";

export function calculateRequiredInstances(rps: number, capacityRps = 400): number {
  if (!Number.isFinite(rps) || rps < 0) throw new Error("Traffic must be a non-negative number.");
  return Math.max(1, Math.ceil(rps / (capacityRps * ABES_CLOUD_RATES.targetUtilization)));
}

export function simulateScaling(traffic: number[], capacityRps = 400, hourlyCostPerInstance = 16): ScalingResult {
  if (traffic.length !== 24) throw new Error("Scaling simulation requires exactly 24 hourly traffic values.");
  const peakTraffic = Math.max(...traffic);
  const peakInstances = calculateRequiredInstances(peakTraffic, capacityRps);

  const fixed: HourlyScalingResult[] = traffic.map((trafficRps, hour) => {
    const requiredInstances = calculateRequiredInstances(trafficRps, capacityRps);
    const servedCapacity = peakInstances * capacityRps * ABES_CLOUD_RATES.targetUtilization;
    const unservedRequests = Math.max(0, trafficRps - servedCapacity);
    return {
      hour,
      trafficRps,
      requiredInstances,
      availableInstances: peakInstances,
      servedCapacity,
      unservedRequests,
      slaBreached: unservedRequests > 0,
      action: "Maintain",
      hourlyCost: peakInstances * hourlyCostPerInstance,
    };
  });

  const elastic: HourlyScalingResult[] = [];
  const slaBreaches: number[] = [];
  let availableInstances = 1;
  let pendingInstances: number | null = null;

  traffic.forEach((trafficRps, hour) => {
    if (pendingInstances !== null) {
      availableInstances = Math.max(ABES_CLOUD_RATES.minimumInstances, pendingInstances);
      pendingInstances = null;
    }
    const requiredInstances = calculateRequiredInstances(trafficRps, capacityRps);
    let action: HourlyScalingResult["action"] = "Maintain";

    if (requiredInstances > availableInstances) {
      action = "Scale up";
      pendingInstances = requiredInstances;
    } else if (requiredInstances < availableInstances) {
      availableInstances = requiredInstances;
      action = "Scale down";
    }

    const servedCapacity = availableInstances * capacityRps * ABES_CLOUD_RATES.targetUtilization;
    const unservedRequests = Math.max(0, trafficRps - servedCapacity);
    const slaBreached = unservedRequests > 0;
    if (slaBreached) slaBreaches.push(hour);

    elastic.push({
      hour,
      trafficRps,
      requiredInstances,
      availableInstances,
      servedCapacity,
      unservedRequests,
      slaBreached,
      action,
      hourlyCost: availableInstances * hourlyCostPerInstance,
    });
  });

  const fixedCost = fixed.reduce((sum, row) => sum + row.hourlyCost, 0);
  const elasticCost = elastic.reduce((sum, row) => sum + row.hourlyCost, 0);
  const usedCapacity = elastic.reduce((sum, row) => sum + row.trafficRps, 0);
  const elasticCapacity = elastic.reduce((sum, row) => sum + row.servedCapacity, 0);
  const overProvisioningWastePercent = elasticCapacity
    ? Math.max(0, ((elasticCapacity - usedCapacity) / elasticCapacity) * 100)
    : 0;

  return {
    fixed,
    elastic,
    fixedCost,
    elasticCost,
    savings: fixedCost - elasticCost,
    slaBreaches,
    overProvisioningWastePercent,
    peakTraffic,
    peakInstances,
  };
}
