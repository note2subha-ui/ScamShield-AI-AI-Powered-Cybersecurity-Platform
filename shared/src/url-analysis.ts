import {
  assessRisk,
  type RiskLevel,
  type RiskSeverity,
} from "./risk-assessment.js";

export type URLIndicatorId =
  | "unsupported_scheme"
  | "missing_scheme"
  | "insecure_http"
  | "ip_hostname"
  | "long_url"
  | "many_subdomains"
  | "deceptive_subdomain"
  | "lookalike_domain"
  | "unicode_hostname"
  | "encoded_url"
  | "shortener"
  | "suspicious_query"
  | "external_redirect"
  | "executable_file"
  | "embedded_credentials"
  | "unusual_hostname"
  | "suspicious_port"
  | "unqualified_hostname"
  | "backslash_syntax";

export type URLIndicator = {
  id: URLIndicatorId;
  severity: RiskSeverity;
  evidence: string;
  description: string;
  explanation: string;
  recommendation: string;
};

export type URLInputStatus =
  "ready" | "empty" | "too_long" | "invalid" | "unsupported_scheme";

export type URLAnalysis = {
  risk: RiskLevel;
  hostname: string | null;
  inputStatus: URLInputStatus;
  indicators: URLIndicator[];
};

type Scheme = "http" | "https";

const maximumURLLength = 2048;
const unusualURLLength = 200;
const shortenerHosts = new Set([
  "bit.ly",
  "buff.ly",
  "cutt.ly",
  "goo.gl",
  "is.gd",
  "lnkd.in",
  "ow.ly",
  "rebrand.ly",
  "s.id",
  "t.co",
  "tinyurl.com",
]);
const knownBrandLabels = [
  "amazon",
  "apple",
  "facebook",
  "google",
  "instagram",
  "microsoft",
  "netflix",
  "paypal",
  "whatsapp",
];
const commonMultiLabelSuffixes = new Set([
  "co.in",
  "co.jp",
  "co.nz",
  "co.uk",
  "com.au",
  "com.br",
  "com.cn",
  "com.sg",
  "org.uk",
]);
const redirectParameterNames = new Set([
  "callback",
  "continue",
  "dest",
  "destination",
  "forward",
  "goto",
  "next",
  "redirect",
  "redirect_uri",
  "return",
  "return_to",
  "target",
  "to",
  "url",
]);
const sensitiveParameterPattern =
  /^(?:auth|credential|password|secret|session|token)$/i;
const executableExtensions = new Set([
  ".apk",
  ".bat",
  ".cmd",
  ".com",
  ".dmg",
  ".exe",
  ".hta",
  ".js",
  ".msi",
  ".ps1",
  ".scr",
  ".vbs",
  ".zip",
]);

export function analyzeURL(input: string): URLAnalysis {
  const raw = input.trim();
  if (!raw) {
    return emptyResult("empty");
  }
  if (raw.length > maximumURLLength) {
    return emptyResult("too_long");
  }

  const explicitScheme = getExplicitScheme(raw);
  if (
    explicitScheme &&
    explicitScheme !== "http" &&
    explicitScheme !== "https"
  ) {
    const activeScheme = ["data", "file", "javascript", "vbscript"].includes(
      explicitScheme,
    );
    const indicator = createIndicator(
      "unsupported_scheme",
      activeScheme ? "high" : "medium",
      `${explicitScheme}:`,
      "Unsupported URL scheme",
      "This input uses a protocol outside HTTP and HTTPS and may trigger behavior beyond opening a web page.",
      "Do not open it. Only inspect links using HTTP or HTTPS, and verify the destination through a trusted source.",
    );
    return {
      risk: assessRisk([indicator], {
        mediumWhen: () => indicator.severity === "medium",
      }),
      hostname: null,
      inputStatus: "unsupported_scheme",
      indicators: [indicator],
    };
  }

  let parsed: URL;
  try {
    const candidate = toParseableURL(raw, explicitScheme);
    parsed = new URL(candidate);
  } catch {
    return emptyResult("invalid");
  }

  const scheme = parsed.protocol.slice(0, -1);
  if ((scheme !== "http" && scheme !== "https") || !parsed.hostname) {
    return emptyResult("invalid");
  }

  const normalizedScheme = scheme as Scheme;
  const hostname = parsed.hostname.toLowerCase();
  const rawHostname = extractRawHostname(raw, explicitScheme);
  const indicators: URLIndicator[] = [];

  if (!explicitScheme) {
    indicators.push(
      createIndicator(
        "missing_scheme",
        "low",
        "No explicit HTTP or HTTPS scheme",
        "Scheme omitted",
        "No scheme was supplied. HTTPS is assumed only to parse the hostname; it does not confirm the protocol used by the original link.",
        "Use the full address as received and verify the destination through a trusted source.",
      ),
    );
  }

  if (normalizedScheme === "http") {
    indicators.push(
      createIndicator(
        "insecure_http",
        "low",
        "http://",
        "Unencrypted HTTP",
        "The connection scheme does not provide HTTPS transport encryption. HTTPS would not, by itself, prove a site is trustworthy.",
        "Do not enter sensitive information unless you confirm the correct official address and a secure connection.",
      ),
    );
  }

  if (isIPAddress(hostname)) {
    indicators.push(
      createIndicator(
        "ip_hostname",
        "medium",
        hostname,
        "IP address used as hostname",
        "The destination uses a numeric IP address instead of a conventional domain name.",
        "Verify the destination independently before opening it; an IP address alone does not identify a trusted organization.",
      ),
    );
  }

  if (raw.length > unusualURLLength) {
    indicators.push(
      createIndicator(
        "long_url",
        "low",
        `URL length: ${raw.length} characters`,
        "Unusually long URL",
        "Long links can make the actual destination and parameters harder to review.",
        "Inspect the hostname and avoid opening the link if you cannot independently verify its purpose.",
      ),
    );
  }

  const labels = hostname.replace(/\.$/, "").split(".");
  if (!hostname.startsWith("[") && labels.length >= 5) {
    indicators.push(
      createIndicator(
        "many_subdomains",
        "low",
        hostname,
        "Many hostname labels",
        "Several subdomain labels can obscure which domain is actually registered.",
        "Read the hostname from right to left and verify the registered domain rather than trusting a familiar-looking subdomain.",
      ),
    );
  }

  const domainLabelIndex = getDomainLabelIndex(labels);
  if (domainLabelIndex >= 0) {
    const registeredLabel = labels[domainLabelIndex] ?? "";
    const subdomains = labels.slice(0, domainLabelIndex);
    const trustedBrandInSubdomain = subdomains.find((label) =>
      knownBrandLabels.some((brand) => label.split("-").includes(brand)),
    );
    if (trustedBrandInSubdomain) {
      indicators.push(
        createIndicator(
          "deceptive_subdomain",
          "medium",
          `${trustedBrandInSubdomain}.${labels.slice(domainLabelIndex).join(".")}`,
          "Brand name appears in a subdomain",
          "A familiar brand-like name appears before the registered domain, which can make a different site look affiliated.",
          "Check the registered domain carefully and navigate to the organization using an address you already trust.",
        ),
      );
    }

    const nearMatch = knownBrandLabels.find(
      (brand) =>
        registeredLabel !== brand &&
        editDistanceAtMostOne(registeredLabel, brand),
    );
    if (nearMatch) {
      indicators.push(
        createIndicator(
          "lookalike_domain",
          "medium",
          registeredLabel,
          "Possible lookalike domain",
          `The registered hostname label resembles the familiar name "${nearMatch}". This heuristic can produce false positives.`,
          "Check the spelling against the organization's independently verified domain; do not rely on the display name or page design.",
        ),
      );
    }
  }

  if (containsNonASCII(rawHostname)) {
    indicators.push(
      createIndicator(
        "unicode_hostname",
        "medium",
        rawHostname.slice(0, 120),
        "Non-ASCII characters in hostname",
        "Unicode characters in domain names can resemble characters from another alphabet.",
        "Compare the normalized hostname with the organization's known domain. Do not assume a translated or familiar-looking name is authentic.",
      ),
    );
  }

  const encodedParts = raw.match(/%(?:25|2e|2f|5c|40)|%[0-9a-f]{2}/gi) ?? [];
  if (
    /%(?:25(?:2e|2f|5c|40)|2e|2f|5c|40)/i.test(raw) ||
    encodedParts.length >= 4
  ) {
    indicators.push(
      createIndicator(
        "encoded_url",
        "low",
        encodedParts.slice(0, 4).join(" "),
        "Encoded URL delimiters",
        "The URL contains repeated or delimiter-like percent encoding that can make its structure less obvious.",
        "Avoid decoding and opening the link automatically. Review the destination using a trusted security tool or source.",
      ),
    );
  }

  if (
    [...shortenerHosts].some(
      (shortener) =>
        hostname === shortener || hostname.endsWith(`.${shortener}`),
    )
  ) {
    indicators.push(
      createIndicator(
        "shortener",
        "medium",
        hostname,
        "URL-shortening service",
        "The short link hides its final destination. This alone does not mean it is malicious.",
        "Only follow it if you trust the sender and can verify the final destination without opening the link.",
      ),
    );
  }

  const queryNames = [...parsed.searchParams.keys()];
  const sensitiveNames = queryNames.filter((name) =>
    sensitiveParameterPattern.test(name),
  );
  if (sensitiveNames.length > 0) {
    indicators.push(
      createIndicator(
        "suspicious_query",
        "low",
        `Sensitive parameter name: ${sensitiveNames.slice(0, 3).join(", ")}`,
        "Sensitive-looking query parameter",
        "The URL includes a parameter name commonly associated with credentials, tokens, or session data. Values are not displayed.",
        "Do not share this URL publicly. If it contains a live credential or token, use the service's official process to revoke or replace it.",
      ),
    );
  }

  const externalRedirect = [...parsed.searchParams.entries()].find(
    ([name, value]) =>
      redirectParameterNames.has(name.toLowerCase()) &&
      isExternalRedirect(value, parsed),
  );
  if (externalRedirect) {
    indicators.push(
      createIndicator(
        "external_redirect",
        "medium",
        `Redirect parameter: ${externalRedirect[0]}`,
        "External redirect parameter",
        "A redirect-style parameter points to a different hostname. Such parameters can conceal the eventual destination.",
        "Do not follow the redirect. Verify the final destination with the organization through a separate trusted channel.",
      ),
    );
  }

  const path = parsed.pathname.toLowerCase();
  const extension = [...executableExtensions].find((item) =>
    path.endsWith(item),
  );
  if (extension) {
    indicators.push(
      createIndicator(
        "executable_file",
        "medium",
        extension,
        "Potentially executable download",
        `The URL path ends in the file extension "${extension}", which can represent software or an executable script.`,
        "Do not download or run unexpected files. Obtain software only from its verified publisher.",
      ),
    );
  }

  if (parsed.username || parsed.password) {
    indicators.push(
      createIndicator(
        "embedded_credentials",
        "high",
        "User information appears before @ in the URL",
        "Credentials embedded in URL",
        "The URL contains a username or password field before the hostname, a pattern that can make the true destination deceptive.",
        "Do not open or share this URL. Remove the embedded information and verify the hostname independently.",
      ),
    );
  }

  if (
    labels.some(
      (label) =>
        label.length > 30 ||
        label.startsWith("-") ||
        label.endsWith("-") ||
        label.includes("--"),
    )
  ) {
    indicators.push(
      createIndicator(
        "unusual_hostname",
        "low",
        hostname,
        "Unusual hostname pattern",
        "A hostname label is unusually long or uses atypical hyphen placement.",
        "Check the exact hostname against an independently trusted address before proceeding.",
      ),
    );
  }

  const expectedPort = normalizedScheme === "https" ? "443" : "80";
  if (parsed.port && parsed.port !== expectedPort) {
    indicators.push(
      createIndicator(
        "suspicious_port",
        "low",
        `Port ${parsed.port}`,
        "Non-standard web port",
        "The URL specifies a port other than the default port for its scheme.",
        "A non-standard port is not proof of harm, but verify why it is required before connecting.",
      ),
    );
  }

  if (!hostname.startsWith("[") && labels.length === 1) {
    indicators.push(
      createIndicator(
        "unqualified_hostname",
        "medium",
        hostname,
        "Unqualified hostname",
        "The hostname has no dot-separated public domain suffix and may refer to a local or internal destination.",
        "Do not enter credentials. Confirm the full public hostname with the service through a trusted source.",
      ),
    );
  }

  if (raw.includes("\\")) {
    indicators.push(
      createIndicator(
        "backslash_syntax",
        "medium",
        "\\",
        "Backslash in URL",
        "Browsers and URL parsers can treat backslashes as separators, making the apparent and parsed destination differ.",
        "Do not open the link. Copy only a clean HTTP or HTTPS address and verify its hostname separately.",
      ),
    );
  }

  const risk = assessRisk(indicators, {
    mediumWhen: () =>
      indicators.some((indicator) => indicator.severity === "medium") ||
      indicators.length >= 2,
  });
  return { risk, hostname, inputStatus: "ready", indicators };
}

function emptyResult(
  inputStatus: Exclude<URLInputStatus, "ready" | "unsupported_scheme">,
): URLAnalysis {
  return {
    risk: "inconclusive",
    hostname: null,
    inputStatus,
    indicators: [],
  };
}

function getExplicitScheme(input: string): string | null {
  const match = /^([a-z][a-z\d+.-]*):/i.exec(input);
  if (!match?.[1]) return null;
  if (/^[^:/?#]+:\d+(?:[/?#]|$)/.test(input)) return null;
  const scheme = match[1].toLowerCase();
  if (input.slice(match[0].length).startsWith("//")) return scheme;
  if (
    ["http", "https", "data", "file", "ftp", "javascript", "vbscript"].includes(
      scheme,
    )
  ) {
    return scheme;
  }
  return null;
}

function toParseableURL(input: string, explicitScheme: string | null): string {
  if (input.startsWith("//")) return `https:${input}`;
  if (explicitScheme === "http" || explicitScheme === "https") {
    const remainder = input.slice(input.indexOf(":") + 1);
    return `${explicitScheme}://${remainder.replace(/^\/+/, "")}`;
  }
  return `https://${input}`;
}

function extractRawHostname(
  input: string,
  explicitScheme: string | null,
): string {
  let authority = input;
  if (explicitScheme) {
    authority = authority.slice(input.indexOf(":") + 1).replace(/^\/+/, "");
  } else if (authority.startsWith("//")) {
    authority = authority.slice(2);
  }
  authority = authority.split(/[/?#]/, 1)[0] ?? "";
  authority = authority.slice(authority.lastIndexOf("@") + 1);
  if (authority.startsWith("[")) {
    const closingBracket = authority.indexOf("]");
    return closingBracket >= 0
      ? authority.slice(0, closingBracket + 1)
      : authority;
  }
  return authority.replace(/:\d+$/, "");
}

function isIPAddress(hostname: string): boolean {
  if (hostname.startsWith("[") && hostname.endsWith("]")) return true;
  const parts = hostname.split(".");
  return (
    parts.length === 4 &&
    parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255)
  );
}

function containsNonASCII(value: string): boolean {
  return value.split("").some((character) => character.charCodeAt(0) > 0x7f);
}

function getDomainLabelIndex(labels: string[]): number {
  if (labels.length < 2) return -1;
  const suffix = labels.slice(-2).join(".");
  return labels.length - (commonMultiLabelSuffixes.has(suffix) ? 3 : 2);
}

function editDistanceAtMostOne(left: string, right: string): boolean {
  if (left === right || Math.abs(left.length - right.length) > 1)
    return left === right;
  let leftIndex = 0;
  let rightIndex = 0;
  let differences = 0;
  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] === right[rightIndex]) {
      leftIndex += 1;
      rightIndex += 1;
      continue;
    }
    differences += 1;
    if (differences > 1) return false;
    if (left.length > right.length) leftIndex += 1;
    else if (right.length > left.length) rightIndex += 1;
    else {
      leftIndex += 1;
      rightIndex += 1;
    }
  }
  return (
    differences +
      Number(leftIndex < left.length || rightIndex < right.length) <=
    1
  );
}

function isExternalRedirect(value: string, source: URL): boolean {
  try {
    const target = new URL(value, source.origin);
    return target.hostname.toLowerCase() !== source.hostname.toLowerCase();
  } catch {
    return false;
  }
}

function createIndicator(
  id: URLIndicatorId,
  severity: RiskSeverity,
  evidence: string,
  description: string,
  explanation: string,
  recommendation: string,
): URLIndicator {
  return { id, severity, evidence, description, explanation, recommendation };
}
