import { describe, expect, it } from "vitest";
import { analyzeURL } from "./url-analysis.js";

describe("deterministic URL analysis", () => {
  it("returns an inconclusive result for empty, invalid, and oversized input", () => {
    expect(analyzeURL("  ").inputStatus).toBe("empty");
    expect(analyzeURL("https://").inputStatus).toBe("invalid");
    expect(
      analyzeURL(`https://example.com/${"x".repeat(2048)}`).inputStatus,
    ).toBe("too_long");
    expect(analyzeURL("https://").risk).toBe("inconclusive");
  });

  it("parses a URL without a scheme locally and marks the assumption", () => {
    const result = analyzeURL("example.com/account");

    expect(result.inputStatus).toBe("ready");
    expect(result.hostname).toBe("example.com");
    expect(result.risk).toBe("low");
    expect(result.indicators.map((item) => item.id)).toContain(
      "missing_scheme",
    );
  });

  it("identifies insecure HTTP and numeric IP hostnames", () => {
    const http = analyzeURL("http://example.com");
    const ip = analyzeURL("https://192.0.2.10/login");

    expect(http.indicators.map((item) => item.id)).toContain("insecure_http");
    expect(http.risk).toBe("low");
    expect(ip.indicators.map((item) => item.id)).toContain("ip_hostname");
    expect(ip.risk).toBe("medium");
  });

  it("flags familiar brand names in subdomains and near-match registered labels", () => {
    const subdomain = analyzeURL("https://paypal.example.org/login");
    const lookalike = analyzeURL("https://paypa1.com/secure");

    expect(subdomain.indicators.map((item) => item.id)).toContain(
      "deceptive_subdomain",
    );
    expect(lookalike.indicators.map((item) => item.id)).toContain(
      "lookalike_domain",
    );
    expect(lookalike.risk).toBe("medium");
  });

  it("detects Unicode hostnames and common URL shorteners", () => {
    const unicode = analyzeURL("https://пример.рф/");
    const shortener = analyzeURL("https://bit.ly/abc123");

    expect(unicode.indicators.map((item) => item.id)).toContain(
      "unicode_hostname",
    );
    expect(shortener.indicators.map((item) => item.id)).toContain("shortener");
    expect(shortener.risk).toBe("medium");
  });

  it("detects external redirect parameters without visiting their targets", () => {
    const result = analyzeURL(
      "https://example.com/continue?next=https%3A%2F%2Foutside.example%2F",
    );

    expect(result.indicators.map((item) => item.id)).toContain(
      "external_redirect",
    );
    expect(result.hostname).toBe("example.com");
  });

  it("identifies executable downloads, non-standard ports, and encoded delimiters", () => {
    const result = analyzeURL("https://download.example:8443/file.exe?x=%252f");
    const ids = result.indicators.map((item) => item.id);

    expect(ids).toContain("executable_file");
    expect(ids).toContain("suspicious_port");
    expect(ids).toContain("encoded_url");
  });

  it("flags embedded credentials without including their values in evidence", () => {
    const result = analyzeURL(
      "https://alice:private-secret@example.com/login?token=private-token",
    );
    const displayedEvidence = JSON.stringify(result.indicators);

    expect(result.risk).toBe("high");
    expect(result.indicators.map((item) => item.id)).toContain(
      "embedded_credentials",
    );
    expect(displayedEvidence).not.toContain("private-secret");
    expect(displayedEvidence).not.toContain("private-token");
  });

  it("treats active and unsupported schemes as untrusted without parsing or opening them", () => {
    const active = analyzeURL("javascript:alert(1)");
    const unsupported = analyzeURL("ftp://files.example/archive.zip");

    expect(active.inputStatus).toBe("unsupported_scheme");
    expect(active.risk).toBe("high");
    expect(active.indicators[0]?.id).toBe("unsupported_scheme");
    expect(unsupported.inputStatus).toBe("unsupported_scheme");
    expect(unsupported.risk).toBe("medium");
  });

  it("scores multiple low-severity patterns as medium and notes unqualified hosts", () => {
    const multiple = analyzeURL(
      `http://a.b.c.d.example.com/${"x".repeat(205)}`,
    );
    const localName = analyzeURL("https://intranet");

    expect(multiple.risk).toBe("medium");
    expect(multiple.indicators.map((item) => item.id)).toContain("long_url");
    expect(localName.indicators.map((item) => item.id)).toContain(
      "unqualified_hostname",
    );
    expect(localName.risk).toBe("medium");
  });
});
