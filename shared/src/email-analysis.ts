import { analyzeMessage, type MessageIndicatorId } from "./message-analysis.js";
import {
  assessRisk,
  type RiskLevel,
  type RiskSeverity,
} from "./risk-assessment.js";
import { analyzeURL, type URLAnalysis } from "./url-analysis.js";

export type EmailIndicatorId =
  | MessageIndicatorId
  | "threat"
  | "social_engineering"
  | "attachment_reference"
  | "suspicious_link"
  | "sender_domain_mismatch"
  | "reply_to_mismatch"
  | "return_path_mismatch"
  | "authentication_failure"
  | "hidden_text_controls"
  | "unusual_language";

export type EmailIndicator = {
  id: EmailIndicatorId;
  severity: RiskSeverity;
  evidence: string;
};

export type EmailAuthenticationResult = {
  protocol: "SPF" | "DKIM" | "DMARC";
  result:
    | "pass"
    | "fail"
    | "softfail"
    | "neutral"
    | "none"
    | "temperror"
    | "permerror";
  source: "Authentication-Results" | "Received-SPF";
};

export type ParsedEmailHeaders = {
  status: "empty" | "ready" | "too_long";
  from: string[];
  replyTo: string[];
  returnPath: string[];
  authenticationResults: EmailAuthenticationResult[];
  received: string[];
  malformedLineCount: number;
};

export type EmailLinkAnalysis = {
  hostname: string | null;
  analysis: URLAnalysis;
};

export type EmailAnalysisStatus =
  "ready" | "empty" | "too_long" | "invalid_sender";

export type EmailAnalysis = {
  inputStatus: EmailAnalysisStatus;
  risk: RiskLevel;
  senderDomain: string | null;
  indicators: EmailIndicator[];
  links: EmailLinkAnalysis[];
  headers: ParsedEmailHeaders;
};

export type EmailAnalysisInput = {
  senderAddress: string;
  subject: string;
  body: string;
  headers: string;
};

const maximumSenderLength = 320;
const maximumSubjectLength = 512;
const maximumBodyLength = 20_000;
const maximumHeadersLength = 20_000;
const maximumHeaderValues = 10;
const maximumHeaderValueLength = 500;
const authenticationStatusPattern =
  /(?:^|;)\s*(spf|dkim|dmarc)\s*=\s*(pass|fail|softfail|neutral|none|temperror|permerror)\b/gi;
const authenticationStatuses = new Set([
  "pass",
  "fail",
  "softfail",
  "neutral",
  "none",
  "temperror",
  "permerror",
]);

export function analyzeEmail(input: EmailAnalysisInput): EmailAnalysis {
  const headers = parseEmailHeaders(input.headers);
  const tooLong =
    input.senderAddress.length > maximumSenderLength ||
    input.subject.length > maximumSubjectLength ||
    input.body.length > maximumBodyLength ||
    input.headers.length > maximumHeadersLength;
  if (tooLong || headers.status === "too_long") {
    return emptyEmailResult("too_long", headers);
  }

  const hasInput = Boolean(
    input.senderAddress.trim() ||
    input.subject.trim() ||
    input.body.trim() ||
    input.headers.trim(),
  );
  if (!hasInput) return emptyEmailResult("empty", headers);

  const sender = parseEmailAddress(input.senderAddress);
  const inputStatus =
    input.senderAddress.trim() && !sender ? "invalid_sender" : "ready";
  const fromAddresses = headers.from.flatMap(extractEmailAddresses);
  const replyToAddresses = headers.replyTo.flatMap(extractEmailAddresses);
  const headerFrom = fromAddresses[0] ?? null;
  const senderDomain = sender?.domain ?? headerFrom?.domain ?? null;
  const indicators: EmailIndicator[] = [];
  const content = `${input.subject}\n${input.body}`.trim();
  const messageAnalysis = analyzeMessage(content);

  for (const indicator of messageAnalysis.indicators) {
    if (indicator.id !== "link_present") {
      indicators.push({
        id: indicator.id,
        severity: indicator.severity,
        evidence: indicator.evidence,
      });
    }
  }

  addPatternIndicator(
    indicators,
    content,
    /\b(?:arrest|criminal charges|final warning|legal action|lawsuit|penalty|prosecution|account.{0,24}(?:closed|terminated|blocked|suspended))\b|गिरफ्तार|कानूनी कार्रवाई|अकाउंट.{0,20}(?:बंद|ब्लॉक)|আইনি ব্যবস্থা|গ্রেপ্তার|অ্যাকাউন্ট.{0,20}(?:বন্ধ|ব্লক)/i,
    "threat",
    "medium",
  );
  if (!indicators.some((indicator) => indicator.id === "sensitive_request")) {
    addPatternIndicator(
      indicators,
      content,
      /\b(?:send|share|provide|enter|reply with|confirm|verify).{0,35}(?:bank account(?: number)?|account number|card details|credit card|debit card|social security|national id|personal data|date of birth)\b|\b(?:bank account(?: number)?|account number|card details|credit card|debit card|social security|national id|personal data|date of birth).{0,35}(?:send|share|provide|enter|reply|confirm|verify)\b/i,
      "sensitive_request",
      "high",
    );
  }
  addPatternIndicator(
    indicators,
    content,
    /\b(?:do not tell anyone|keep.{0,20}secret|do not contact (?:your )?(?:bank|support)|avoid contacting.{0,20}(?:bank|support)|remote access|disable (?:your )?security)\b|किसी को न बताएं|बैंक को फोन न करें|কাউকে বলবেন না|ব্যাংকে ফোন করবেন না/i,
    "social_engineering",
    "medium",
  );

  const attachmentMatch =
    /\b(?:attachment|attached|enclosed|open the (?:file|document))\b|[\w.-]+\.(?:apk|bat|docm|dmg|exe|hta|iso|js|msi|ps1|scr|vbs|xlsm|zip)\b/i.exec(
      content,
    );
  if (attachmentMatch?.[0]) {
    indicators.push({
      id: "attachment_reference",
      severity: "medium",
      evidence: attachmentMatch[0].slice(0, 120),
    });
  }

  if (/[\u202a-\u202e\u2066-\u2069]/i.test(content)) {
    indicators.push({
      id: "hidden_text_controls",
      severity: "medium",
      evidence: "Unicode directional formatting controls",
    });
  }
  addPatternIndicator(
    indicators,
    content,
    /(?:!{3,}|\?{3,})/,
    "unusual_language",
    "low",
  );

  const links = extractEmailLinks(content);
  for (const link of links) {
    if (link.analysis.risk === "high" || link.analysis.risk === "medium") {
      indicators.push({
        id: "suspicious_link",
        severity: link.analysis.risk,
        evidence: link.hostname ?? "URL pattern with no parsed hostname",
      });
    }
  }

  if (
    sender &&
    headerFrom &&
    sender.domain.toLowerCase() !== headerFrom.domain.toLowerCase()
  ) {
    indicators.push({
      id: "sender_domain_mismatch",
      severity: "medium",
      evidence: `${sender.domain} differs from ${headerFrom.domain}`,
    });
  }

  if (
    headerFrom &&
    replyToAddresses.some(
      (address) =>
        address.domain.toLowerCase() !== headerFrom.domain.toLowerCase(),
    )
  ) {
    indicators.push({
      id: "reply_to_mismatch",
      severity: "medium",
      evidence: `Reply-To domain differs from ${headerFrom.domain}`,
    });
  }

  const returnPathAddresses = headers.returnPath.flatMap(extractEmailAddresses);
  if (
    headerFrom &&
    returnPathAddresses.some(
      (address) =>
        address.domain.toLowerCase() !== headerFrom.domain.toLowerCase(),
    )
  ) {
    indicators.push({
      id: "return_path_mismatch",
      severity: "low",
      evidence: `Return-Path domain differs from ${headerFrom.domain}`,
    });
  }

  for (const result of headers.authenticationResults) {
    if (["fail", "softfail", "permerror"].includes(result.result)) {
      indicators.push({
        id: "authentication_failure",
        severity: "medium",
        evidence: `${result.protocol}=${result.result}`,
      });
    }
  }

  const hasEnoughContent = content.length >= 8;
  const risk = assessRisk(indicators, {
    insufficientInformation: !hasEnoughContent && indicators.length === 0,
    highWhen: () =>
      indicators.some((indicator) => indicator.id === "sensitive_request"),
    mediumWhen: () =>
      indicators.some((indicator) => indicator.severity === "medium") ||
      indicators.filter((indicator) => indicator.severity === "low").length >=
        2,
  });

  return {
    inputStatus,
    risk,
    senderDomain,
    indicators,
    links,
    headers,
  };
}

export function parseEmailHeaders(rawHeaders: string): ParsedEmailHeaders {
  if (rawHeaders.length > maximumHeadersLength) {
    return emptyParsedHeaders("too_long");
  }
  if (!rawHeaders.trim()) return emptyParsedHeaders("empty");

  const fields = new Map<string, string[]>();
  const supportedFields = new Set([
    "from",
    "reply-to",
    "return-path",
    "authentication-results",
    "received",
    "received-spf",
  ]);
  let currentField: string | null = null;
  let malformedLineCount = 0;
  const lines = rawHeaders.replace(/\r\n?/g, "\n").split("\n");

  for (const line of lines) {
    if (!line.trim()) break;
    if (/^[ \t]/.test(line)) {
      if (currentField) {
        const values = fields.get(currentField);
        const lastIndex = values ? values.length - 1 : -1;
        if (values && lastIndex >= 0) {
          values[lastIndex] = `${values[lastIndex]} ${line.trim()}`.slice(
            0,
            maximumHeaderValueLength,
          );
        }
      } else {
        malformedLineCount += 1;
      }
      continue;
    }

    const match = /^([A-Za-z0-9][A-Za-z0-9-]*):[ \t]*(.*)$/.exec(line);
    if (!match?.[1]) {
      currentField = null;
      malformedLineCount += 1;
      continue;
    }

    currentField = match[1].toLowerCase();
    if (!supportedFields.has(currentField)) continue;
    const values = fields.get(currentField) ?? [];
    if (values.length < maximumHeaderValues) {
      values.push((match[2] ?? "").slice(0, maximumHeaderValueLength));
      fields.set(currentField, values);
    } else {
      currentField = null;
    }
  }

  const authenticationResults = parseAuthenticationResults(
    fields.get("authentication-results") ?? [],
    fields.get("received-spf") ?? [],
  );
  return {
    status: "ready",
    from: fields.get("from") ?? [],
    replyTo: fields.get("reply-to") ?? [],
    returnPath: fields.get("return-path") ?? [],
    authenticationResults,
    received: (fields.get("received") ?? []).map((value) =>
      value.slice(0, maximumHeaderValueLength),
    ),
    malformedLineCount,
  };
}

function parseAuthenticationResults(
  authenticationHeaders: string[],
  receivedSPFHeaders: string[],
): EmailAuthenticationResult[] {
  const results: EmailAuthenticationResult[] = [];
  for (const value of authenticationHeaders) {
    for (const match of value.matchAll(authenticationStatusPattern)) {
      const protocol = match[1]?.toUpperCase();
      const status = match[2]?.toLowerCase();
      if (
        (protocol === "SPF" || protocol === "DKIM" || protocol === "DMARC") &&
        status &&
        authenticationStatuses.has(status)
      ) {
        results.push({
          protocol,
          result: status as EmailAuthenticationResult["result"],
          source: "Authentication-Results",
        });
      }
    }
  }
  for (const value of receivedSPFHeaders) {
    const status =
      /^\s*(pass|fail|softfail|neutral|none|temperror|permerror)\b/i
        .exec(value)?.[1]
        ?.toLowerCase();
    if (status && authenticationStatuses.has(status)) {
      results.push({
        protocol: "SPF",
        result: status as EmailAuthenticationResult["result"],
        source: "Received-SPF",
      });
    }
  }
  return results;
}

function parseEmailAddress(input: string): { domain: string } | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const angleAddress = /<([^<>]+)>/.exec(trimmed)?.[1]?.trim();
  const address = angleAddress ?? trimmed;
  const atIndex = address.lastIndexOf("@");
  if (
    atIndex <= 0 ||
    atIndex === address.length - 1 ||
    address.includes(" ", 0)
  ) {
    return null;
  }
  const localPart = address.slice(0, atIndex);
  const domain = address.slice(atIndex + 1);
  if (
    localPart.length > 64 ||
    domain.length > 253 ||
    !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(localPart) ||
    localPart.startsWith(".") ||
    localPart.endsWith(".") ||
    localPart.includes("..")
  ) {
    return null;
  }
  const labels = domain.split(".");
  if (
    labels.length < 2 ||
    labels.some(
      (label) =>
        label.length > 63 ||
        !/^[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?$/u.test(label),
    ) ||
    (labels[labels.length - 1]?.length ?? 0) < 2
  ) {
    return null;
  }
  return { domain };
}

function extractEmailAddresses(value: string): Array<{ domain: string }> {
  const candidates =
    value.match(/[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9.-]+/gi) ?? [];
  return candidates.flatMap((candidate) => {
    const parsed = parseEmailAddress(candidate.replace(/[.,;:]+$/, ""));
    return parsed ? [parsed] : [];
  });
}

function extractEmailLinks(content: string): EmailLinkAnalysis[] {
  const candidates = new Set<string>();
  const explicitLinkPattern = /(?:https?:\/\/|www\.)[^\s<>"'`]+/gi;
  const bareDomainPattern =
    /(?:^|[\s([{])((?:[A-Z0-9-]+\.)+[A-Z]{2,}(?:\/[^\s<>"'`]*)?)/gi;

  for (const match of content.matchAll(explicitLinkPattern)) {
    addURLCandidate(candidates, match[0]);
  }
  for (const match of content.matchAll(bareDomainPattern)) {
    if (match[1] && !isLikelyAttachmentName(match[1])) {
      addURLCandidate(candidates, match[1]);
    }
  }

  return [...candidates].slice(0, 12).map((candidate) => {
    const analysis = analyzeURL(candidate);
    return { hostname: analysis.hostname, analysis };
  });
}

function addURLCandidate(candidates: Set<string>, value: string): void {
  const candidate = value.replace(/[),.;!?}\]]+$/, "");
  if (candidate) candidates.add(candidate);
}

function isLikelyAttachmentName(value: string): boolean {
  return (
    !/[/?#]/.test(value) &&
    /\.(?:apk|bat|dmg|docm|docx|exe|hta|iso|js|msi|pdf|pptx|ps1|rar|scr|vbs|xlsm|xlsx|zip)$/i.test(
      value,
    )
  );
}

function addPatternIndicator(
  indicators: EmailIndicator[],
  content: string,
  pattern: RegExp,
  id: EmailIndicatorId,
  severity: RiskSeverity,
): void {
  const match = pattern.exec(content);
  if (match?.[0]) {
    indicators.push({
      id,
      severity,
      evidence: match[0].slice(0, 120),
    });
  }
}

function emptyEmailResult(
  inputStatus: "empty" | "too_long",
  headers: ParsedEmailHeaders,
): EmailAnalysis {
  return {
    inputStatus,
    risk: "inconclusive",
    senderDomain: null,
    indicators: [],
    links: [],
    headers,
  };
}

function emptyParsedHeaders(
  status: ParsedEmailHeaders["status"],
): ParsedEmailHeaders {
  return {
    status,
    from: [],
    replyTo: [],
    returnPath: [],
    authenticationResults: [],
    received: [],
    malformedLineCount: 0,
  };
}
