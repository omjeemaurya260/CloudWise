import { Recommendation, WorkloadInput } from "@/types/workload";

export function recommendWorkload(input: WorkloadInput): Recommendation {
  const triggeredRules: string[] = [];
  let serviceModel: Recommendation["serviceModel"] = "PaaS";
  let deploymentModel: Recommendation["deploymentModel"] = "Public Cloud";

  if (input.osControl || input.customSoftware || input.infrastructureManagement) {
    serviceModel = "IaaS";
    triggeredRules.push("OS-level control, custom software, or infrastructure management indicates IaaS.");
  } else if (input.trafficPattern === "Custom Traffic" || input.infrastructureManagement === false) {
    serviceModel = "PaaS";
    triggeredRules.push("The workload benefits from managed infrastructure and application deployment.");
  }

  if (input.dataOnCampus) {
    deploymentModel = "Hybrid Cloud";
    triggeredRules.push("Campus-only data requirements indicate a hybrid deployment.");
  }

  if (input.industry?.toLowerCase().includes("education")) {
    deploymentModel = input.dataOnCampus ? "Hybrid Cloud" : "Community Cloud";
    triggeredRules.push("Education-focused sharing requirements may suit Community or Hybrid Cloud.");
  }

  if (!input.dataOnCampus && input.industry?.toLowerCase().includes("education") === false) {
    deploymentModel = "Public Cloud";
  }

  const advantages =
    serviceModel === "IaaS"
      ? ["Maximum OS and software control", "Flexible infrastructure sizing", "Broad workload compatibility"]
      : serviceModel === "PaaS"
        ? ["No server administration", "Fast application deployment", "Built-in scaling capabilities"]
        : ["No infrastructure maintenance", "Predictable per-user pricing", "Ready-to-use features"];

  const disadvantages =
    serviceModel === "IaaS"
      ? ["Requires infrastructure operations", "Higher administrative overhead", "Manual patching responsibility"]
      : serviceModel === "PaaS"
        ? ["Less OS control", "Runtime platform constraints", "Potential vendor lock-in"]
        : ["Limited customization", "User-based recurring cost", "Vendor feature constraints"];

  return {
    serviceModel,
    deploymentModel,
    reasons:
      serviceModel === "IaaS"
        ? ["You need infrastructure-level control or custom software."]
        : ["You prefer managed deployment and reduced infrastructure operations."],
    advantages,
    disadvantages,
    alternatives: ["IaaS", "PaaS", "SaaS"].filter((value) => value !== serviceModel),
    triggeredRules,
  };
}
