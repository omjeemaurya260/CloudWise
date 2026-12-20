import { z } from "zod";

export const workloadSchema = z.object({
  applicationName: z.string().trim().min(2).max(120),
  applicationDescription: z.string().trim().max(1000).optional(),
  industry: z.string().trim().max(100).optional(),
  users: z.number().int().min(1).max(10000000),
  requestsPerSecond: z.number().nonnegative().optional(),
  storageGB: z.number().nonnegative().max(10000000),
  dataTransferGB: z.number().nonnegative().max(10000000),
  osControl: z.boolean(),
  dataOnCampus: z.boolean(),
  customSoftware: z.boolean(),
  infrastructureManagement: z.boolean(),
  trafficPattern: z.enum(["College ERP", "Food Delivery", "E-commerce", "Social Media", "Custom Traffic"]).optional(),
  traffic: z.array(z.number().nonnegative().max(1000000)).length(24),
});
