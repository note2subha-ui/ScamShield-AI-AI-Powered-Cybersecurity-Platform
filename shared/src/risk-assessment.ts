export type RiskLevel = "high" | "medium" | "low" | "inconclusive";
export type RiskSeverity = "high" | "medium" | "low";

export type RiskSignal = {
  severity: RiskSeverity;
};

export type RiskAssessmentOptions = {
  insufficientInformation?: boolean;
  highWhen?: () => boolean;
  mediumWhen?: () => boolean;
};

export function assessRisk(
  signals: readonly RiskSignal[],
  options: RiskAssessmentOptions = {},
): RiskLevel {
  if (options.insufficientInformation) {
    return "inconclusive";
  }
  if (
    signals.some((signal) => signal.severity === "high") ||
    options.highWhen?.()
  ) {
    return "high";
  }
  if (options.mediumWhen?.() ?? signals.length >= 2) {
    return "medium";
  }
  return "low";
}
