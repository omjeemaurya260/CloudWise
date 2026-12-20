import { describe,it,expect } from "vitest";
import { calculateRequiredInstances,simulateScaling } from "../lib/scalingSimulator";
import { calculateCostOptions } from "../lib/costCalculator";
import { ABES_CLOUD_RATES } from "../config/cloudRates";
import { WorkloadInput } from "../types/workload";

const workload: WorkloadInput = {
  applicationName:"Test",
  users:800,
  storageGB:100,
  dataTransferGB:500,
  osControl:false,
  dataOnCampus:false,
  customSoftware:false,
  infrastructureManagement:false,
  traffic:Array(24).fill(240),
};

describe("scaling simulator",()=>{
 it("never uses fewer than one instance",()=>{
  expect(calculateRequiredInstances(0)).toBe(1);
 });
 it("uses 70 percent target utilization",()=>{
  expect(calculateRequiredInstances(281,400)).toBe(2);
 });
 it("uses ceiling for partial instances",()=>{
  expect(calculateRequiredInstances(281,400)).toBe(2);
  expect(calculateRequiredInstances(560,400)).toBe(2);
 });
 it("applies one-hour scale-up delay",()=>{
  const traffic=[400,...Array(23).fill(400)];
  const result=simulateScaling(traffic);
  expect(result.elastic[0].availableInstances).toBe(1);
  expect(result.elastic[0].slaBreached).toBe(true);
  expect(result.elastic[1].availableInstances).toBe(2);
 });
});

describe("cost calculator",()=>{
 it("applies reserved IaaS 40 percent discount",()=>{
  const options=calculateCostOptions(workload);
  const onDemand=options.find(o=>o.name==="On-demand IaaS")!;
  const reserved=options.find(o=>o.name==="Reserved IaaS")!;
  expect(reserved.breakdown.compute).toBe(onDemand.breakdown.compute*(1-ABES_CLOUD_RATES.iaas.reservedDiscount));
 });
 it("calculates PaaS at 6 rupees for 720 hours",()=>{
  const peak=240;
  const instances=Math.max(1,Math.ceil(peak/(150*0.7)));
  const options=calculateCostOptions(workload);
  const paas=options.find(o=>o.name==="PaaS")!;
  expect(paas.instances).toBe(instances);
  expect(paas.breakdown.compute).toBe(instances*6*720);
 });
 it("calculates SaaS by users",()=>{
  const options=calculateCostOptions(workload);
  const saas=options.find(o=>o.name==="SaaS")!;
  expect(saas.breakdown.subscription).toBe(800*150);
 });
 it("calculates on-premise amortization and maintenance",()=>{
  const options=calculateCostOptions(workload);
  const onPremise=options.find(o=>o.name==="On-premise")!;
  expect(onPremise.breakdown.maintenance).toBe(240000/36+3000);
 });
 it("calculates storage and transfer once",()=>{
  const options=calculateCostOptions(workload);
  options.forEach(option=>{
   expect(option.breakdown.storage).toBe(200);
   expect(option.breakdown.dataTransfer).toBe(2500);
  });
 });
});
