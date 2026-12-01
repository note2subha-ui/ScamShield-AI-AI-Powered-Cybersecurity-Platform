import { analyzeURL, type URLAnalysis } from "./url-analysis.js";

export type QRContentType =
  "url" | "payment" | "text" | "contact" | "wifi" | "unsupported";

export type QRWifiDetails = {
  networkName: string | null;
  security: string | null;
  hidden: boolean;
  passwordIncluded: boolean;
};

export type QRPaymentDetails = {
  scheme: string;
  recipientAddress: string | null;
  recipientName: string | null;
  amount: string | null;
  currency: string | null;
};

export type QRContentInfo = {
  type: QRContentType;
  safeDisplay: string;
  urlAnalysis?: URLAnalysis;
  wifi?: QRWifiDetails;
  payment?: QRPaymentDetails;
};

const paymentSchemes = new Set(["upi", "paytmmp", "phonepe", "gpay", "bhim"]);
const sensitiveURLParameter =
  /(?:auth|credential|password|secret|session|token|key)/i;

export function inspectQRContent(rawContent: string): QRContentInfo {
  const content = rawContent.trim();
  if (/^WIFI:/i.test(content)) {
    const wifi = parseWifi(content.slice(content.indexOf(":") + 1));
    const safeDisplay = [
      `Network: ${wifi.networkName ?? "not provided"}`,
      `Security: ${wifi.security ?? "not specified"}`,
      `Password: ${wifi.passwordIncluded ? "present, hidden" : "not included"}`,
      `Hidden network: ${wifi.hidden ? "yes" : "no"}`,
    ].join("\n");
    return { type: "wifi", safeDisplay, wifi };
  }

  const schemeMatch = /^([a-z][a-z\d+.-]*):/i.exec(content);
  const scheme = schemeMatch?.[1]?.toLowerCase();
  if (scheme && paymentSchemes.has(scheme)) {
    return {
      type: "payment",
      safeDisplay: "Payment URI details are shown separately.",
      payment: parsePayment(content, scheme),
    };
  }
  if (scheme === "bitcoin" || scheme === "ethereum") {
    return {
      type: "payment",
      safeDisplay: "Payment URI details are shown separately.",
      payment: parsePayment(content, scheme),
    };
  }

  if (/^(?:BEGIN:VCARD|MECARD:|mailto:|tel:|MATMSG:)/i.test(content)) {
    return { type: "contact", safeDisplay: content };
  }

  if (looksLikeURL(content)) {
    return {
      type: "url",
      safeDisplay: redactURL(content),
      urlAnalysis: analyzeURL(content),
    };
  }

  if (schemeMatch) {
    return {
      type: "unsupported",
      safeDisplay: content,
    };
  }

  return { type: "text", safeDisplay: content };
}

function parseWifi(payload: string): QRWifiDetails {
  const fields: Record<string, string> = {};
  let key = "";
  let value = "";
  let readingValue = false;
  let escaped = false;

  const saveField = () => {
    if (key) fields[key.toUpperCase()] = value;
    key = "";
    value = "";
    readingValue = false;
  };

  for (const character of payload) {
    if (escaped) {
      if (readingValue) value += character;
      else key += character;
      escaped = false;
    } else if (character === "\\") {
      escaped = true;
    } else if (!readingValue && character === ":") {
      readingValue = true;
    } else if (character === ";") {
      saveField();
    } else if (readingValue) {
      value += character;
    } else {
      key += character;
    }
  }
  if (key || value) saveField();

  return {
    networkName: fields.S || null,
    security: fields.T || null,
    hidden: fields.H?.toLowerCase() === "true",
    passwordIncluded: Boolean(fields.P),
  };
}

function parsePayment(content: string, scheme: string): QRPaymentDetails {
  let parameters: URLSearchParams;
  let pathname = "";
  try {
    const parsed = new URL(content);
    parameters = parsed.searchParams;
    pathname = parsed.pathname;
  } catch {
    parameters = new URLSearchParams();
  }
  return {
    scheme,
    recipientAddress:
      parameters.get("pa") ??
      parameters.get("address") ??
      (scheme === "bitcoin" || scheme === "ethereum"
        ? pathname.replace(/^\/+/, "") || null
        : null),
    recipientName: parameters.get("pn") ?? parameters.get("name"),
    amount: parameters.get("am") ?? parameters.get("amount"),
    currency: parameters.get("cu") ?? parameters.get("currency"),
  };
}

function looksLikeURL(content: string): boolean {
  return (
    /^(?:https?|ftp|javascript|data|file|vbscript):/i.test(content) ||
    content.startsWith("//") ||
    /^www\./i.test(content) ||
    /^(?:[\p{L}\d](?:[\p{L}\d-]*[\p{L}\d])?\.)+[\p{L}\d-]{2,}(?::\d+)?(?:[/?#]|$)/u.test(
      content,
    ) ||
    /^\d{1,3}(?:\.\d{1,3}){3}(?::\d+)?(?:[/?#]|$)/.test(content)
  );
}

function redactURL(content: string): string {
  try {
    const candidate =
      /^https?:\/\//i.test(content) || /^[a-z][a-z\d+.-]*:/i.test(content)
        ? content
        : content.startsWith("//")
          ? `https:${content}`
          : `https://${content}`;
    const parsed = new URL(candidate);
    const hadCredentials = Boolean(parsed.username || parsed.password);
    if (hadCredentials) {
      parsed.username = "[hidden]";
      parsed.password = "";
    }
    const parameters = [...parsed.searchParams.entries()];
    for (const [name, value] of parameters) {
      if (sensitiveURLParameter.test(name)) {
        parsed.searchParams.set(name, "[hidden]");
      } else if (value.length > 200) {
        parsed.searchParams.set(name, "[long value hidden]");
      }
    }
    const display = parsed.toString();
    return hadCredentials
      ? display.replace("%5Bhidden%5D@", "[credentials hidden]@")
      : display;
  } catch {
    return content;
  }
}
