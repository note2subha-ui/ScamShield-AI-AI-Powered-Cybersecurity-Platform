import type {
  EmailIndicatorId,
  MessageIndicatorId,
  QRContentType,
  URLIndicatorId,
} from "@scamshield/shared";

export type HistoryModule = "message" | "url" | "qr" | "email" | "phone";
export type HistoryRisk =
  "high" | "medium" | "low" | "inconclusive" | "reviewed";
export type HistoryFinding =
  | MessageIndicatorId
  | URLIndicatorId
  | EmailIndicatorId
  | QRContentType;

export type AnalysisHistoryRecord = {
  id: string;
  module: HistoryModule;
  risk: HistoryRisk;
  createdAt: string;
  findings: HistoryFinding[];
};

type StoredHistoryRecord = Omit<AnalysisHistoryRecord, "findings"> & {
  findings?: HistoryFinding[];
};

const storageKey = "scamshield-analysis-history-v1";
const maximumRecords = 100;
const maximumFindings = 32;

const messageFindings = new Set<string>([
  "urgency",
  "sensitive_request",
  "payment_request",
  "reward_offer",
  "link_present",
  "impersonation",
]);
const urlFindings = new Set<string>([
  "unsupported_scheme",
  "missing_scheme",
  "insecure_http",
  "ip_hostname",
  "long_url",
  "many_subdomains",
  "deceptive_subdomain",
  "lookalike_domain",
  "unicode_hostname",
  "encoded_url",
  "shortener",
  "suspicious_query",
  "external_redirect",
  "executable_file",
  "embedded_credentials",
  "unusual_hostname",
  "suspicious_port",
  "unqualified_hostname",
  "backslash_syntax",
]);
const emailFindings = new Set<string>([
  ...messageFindings,
  "threat",
  "social_engineering",
  "attachment_reference",
  "suspicious_link",
  "sender_domain_mismatch",
  "reply_to_mismatch",
  "return_path_mismatch",
  "authentication_failure",
  "hidden_text_controls",
  "unusual_language",
]);
const qrFindings = new Set<string>([
  "url",
  "payment",
  "text",
  "contact",
  "wifi",
  "unsupported",
]);

export function getHistoryRecords(): AnalysisHistoryRecord[] {
  const stored = window.localStorage.getItem(storageKey);
  if (stored === null) return [];

  const parsed: unknown = JSON.parse(stored);
  if (!Array.isArray(parsed)) {
    throw new Error("Stored analysis history is invalid.");
  }
  const records: AnalysisHistoryRecord[] = [];
  for (const entry of parsed) {
    if (!isHistoryRecord(entry)) {
      throw new Error("Stored analysis history is invalid.");
    }
    records.push({
      id: entry.id,
      module: entry.module,
      risk: entry.risk,
      createdAt: entry.createdAt,
      findings: entry.findings ?? [],
    });
  }
  return records.slice(0, maximumRecords);
}

export function saveHistoryRecord(
  module: HistoryModule,
  risk: HistoryRisk,
  findings: HistoryFinding[] = [],
): AnalysisHistoryRecord {
  const record: AnalysisHistoryRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    module,
    risk,
    createdAt: new Date().toISOString(),
    findings: [...new Set(findings.filter((finding) =>
      isHistoryFinding(module, finding),
    ))].slice(0, maximumFindings),
  };
  const records = [record, ...getHistoryRecords()].slice(0, maximumRecords);
  window.localStorage.setItem(storageKey, JSON.stringify(records));
  return record;
}

export function deleteHistoryRecord(id: string): void {
  const records = getHistoryRecords().filter((record) => record.id !== id);
  window.localStorage.setItem(storageKey, JSON.stringify(records));
}

export function clearHistoryRecords(): void {
  window.localStorage.removeItem(storageKey);
}

function isHistoryRecord(value: unknown): value is StoredHistoryRecord {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const findings = "findings" in value ? value.findings : undefined;
  return (
    "id" in value &&
    "module" in value &&
    "risk" in value &&
    "createdAt" in value &&
    typeof value.id === "string" &&
    value.id.length > 0 &&
    isHistoryModule(value.module) &&
    isHistoryRisk(value.risk) &&
    typeof value.createdAt === "string" &&
    Number.isFinite(Date.parse(value.createdAt)) &&
    isHistoryFindings(findings, value.module)
  );
}

function isHistoryFindings(
  value: unknown,
  module: HistoryModule,
): value is HistoryFinding[] | undefined {
  if (value === undefined) return true;
  return (
    Array.isArray(value) &&
    value.length <= maximumFindings &&
    value.every((finding) => isHistoryFinding(module, finding))
  );
}

function isHistoryFinding(
  module: HistoryModule,
  value: unknown,
): value is HistoryFinding {
  if (typeof value !== "string") return false;
  if (module === "message" || module === "phone") {
    return messageFindings.has(value);
  }
  if (module === "url") return urlFindings.has(value);
  if (module === "email") return emailFindings.has(value);
  return qrFindings.has(value);
}

function isHistoryModule(value: unknown): value is HistoryModule {
  return (
    value === "message" ||
    value === "url" ||
    value === "qr" ||
    value === "email" ||
    value === "phone"
  );
}

function isHistoryRisk(value: unknown): value is HistoryRisk {
  return (
    value === "high" ||
    value === "medium" ||
    value === "low" ||
    value === "inconclusive" ||
    value === "reviewed"
  );
}
