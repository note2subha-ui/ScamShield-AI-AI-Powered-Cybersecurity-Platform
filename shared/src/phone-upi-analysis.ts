import { analyzeMessage, type MessageIndicator } from "./message-analysis.js";
import { type RiskLevel } from "./risk-assessment.js";

export type PhoneFormatStatus =
  "format_consistent" | "country_code_missing" | "invalid_format";

export type UPIFormatStatus = "format_consistent" | "invalid_format";

export type PhoneUPIInputStatus = "ready" | "empty" | "too_long";

export type PhoneUPIAnalysis = {
  inputStatus: PhoneUPIInputStatus;
  risk: RiskLevel;
  phoneStatus: PhoneFormatStatus | null;
  upiStatus: UPIFormatStatus | null;
  contextIndicators: MessageIndicator[];
};

export type PhoneUPIAnalysisInput = {
  phoneNumber: string;
  upiIdentifier: string;
  context: string;
};

const maximumPhoneLength = 64;
const maximumUPILength = 320;
const maximumContextLength = 5_000;

export function analyzePhoneAndUPI(
  input: PhoneUPIAnalysisInput,
): PhoneUPIAnalysis {
  const phone = input.phoneNumber.trim();
  const upi = input.upiIdentifier.trim();
  const context = input.context.trim();

  if (
    input.phoneNumber.length > maximumPhoneLength ||
    input.upiIdentifier.length > maximumUPILength ||
    input.context.length > maximumContextLength
  ) {
    return {
      inputStatus: "too_long",
      risk: "inconclusive",
      phoneStatus: phone ? "invalid_format" : null,
      upiStatus: upi ? "invalid_format" : null,
      contextIndicators: [],
    };
  }

  if (!phone && !upi) {
    return {
      inputStatus: "empty",
      risk: "inconclusive",
      phoneStatus: null,
      upiStatus: null,
      contextIndicators: [],
    };
  }

  const contextAnalysis = analyzeMessage(context);
  const contextIndicators = contextAnalysis.indicators.map((indicator) =>
    indicator.id === "link_present"
      ? { ...indicator, evidence: "URL-like text present" }
      : indicator,
  );
  return {
    inputStatus: "ready",
    risk: contextAnalysis.risk,
    phoneStatus: phone ? validatePhoneNumber(phone) : null,
    upiStatus: upi ? validateUPIIdentifier(upi) : null,
    contextIndicators,
  };
}

export function validatePhoneNumber(input: string): PhoneFormatStatus {
  const phone = input.trim();
  if (!phone || !/^\+?[\d\s().-]+$/.test(phone)) return "invalid_format";

  const hasInternationalPrefix = phone.startsWith("+");
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return "invalid_format";
  }
  if (!hasInternationalPrefix) return "country_code_missing";
  return digits.startsWith("0") ? "invalid_format" : "format_consistent";
}

export function validateUPIIdentifier(input: string): UPIFormatStatus {
  const identifier = input.trim();
  const parts = identifier.split("@");
  if (parts.length !== 2) return "invalid_format";

  const [account, handle] = parts;
  if (
    !account ||
    account.length > 256 ||
    !handle ||
    handle.length > 64 ||
    !/^[A-Za-z0-9](?:[A-Za-z0-9._-]{0,254}[A-Za-z0-9])?$/.test(account) ||
    !/^[A-Za-z0-9](?:[A-Za-z0-9.-]{0,62}[A-Za-z0-9])?$/.test(handle) ||
    handle.includes("..") ||
    handle.includes(".-") ||
    handle.includes("-.")
  ) {
    return "invalid_format";
  }
  return "format_consistent";
}
