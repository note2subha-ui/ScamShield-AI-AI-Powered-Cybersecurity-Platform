import { describe, expect, it } from "vitest";
import { analyzeEmail, parseEmailHeaders } from "./email-analysis.js";

describe("local email analysis", () => {
  it("parses folded supported headers and only reports declared auth results", () => {
    const parsed = parseEmailHeaders(
      [
        "From: Payroll <payroll@example.com>",
        "Reply-To: reply@outside.example",
        "Authentication-Results: mx.example; spf=pass; dkim=pass;",
        "  dmarc=fail",
        "Received-SPF: softfail (example.net)",
        "Received: from mail.example",
        "  by mx.example",
      ].join("\r\n"),
    );

    expect(parsed.from).toEqual(["Payroll <payroll@example.com>"]);
    expect(parsed.replyTo).toEqual(["reply@outside.example"]);
    expect(parsed.authenticationResults).toEqual([
      {
        protocol: "SPF",
        result: "pass",
        source: "Authentication-Results",
      },
      {
        protocol: "DKIM",
        result: "pass",
        source: "Authentication-Results",
      },
      {
        protocol: "DMARC",
        result: "fail",
        source: "Authentication-Results",
      },
      { protocol: "SPF", result: "softfail", source: "Received-SPF" },
    ]);
    expect(parsed.received).toEqual(["from mail.example by mx.example"]);
  });

  it("reuses local message and URL checks for email content", () => {
    const result = analyzeEmail({
      senderAddress: "alerts@example.com",
      subject: "Urgent account warning",
      body: "Share your OTP immediately. Open http://192.0.2.10/login and see attached invoice.exe",
      headers: "",
    });

    expect(result.risk).toBe("high");
    expect(result.indicators.map(({ id }) => id)).toEqual(
      expect.arrayContaining([
        "urgency",
        "sensitive_request",
        "attachment_reference",
        "suspicious_link",
      ]),
    );
    expect(result.links).toHaveLength(1);
    expect(result.links[0]?.hostname).toBe("192.0.2.10");
    expect(JSON.stringify(result)).not.toContain("/login");
  });

  it("flags sender and reply-to domain differences as unverified inconsistencies", () => {
    const result = analyzeEmail({
      senderAddress: "billing@example.com",
      subject: "Your receipt",
      body: "Please review your recent receipt.",
      headers: [
        "From: billing@other.example",
        "Reply-To: collect@outside.example",
        "Return-Path: <bounce@return.example>",
      ].join("\r\n"),
    });

    expect(result.inputStatus).toBe("ready");
    expect(result.indicators.map(({ id }) => id)).toEqual(
      expect.arrayContaining([
        "sender_domain_mismatch",
        "reply_to_mismatch",
        "return_path_mismatch",
      ]),
    );
    expect(result.risk).toBe("medium");
  });

  it("does not claim authentication results when none are in the pasted headers", () => {
    const result = analyzeEmail({
      senderAddress: "",
      subject: "Hello",
      body: "A short note with no authentication header.",
      headers: "From: sender@example.com\r\nReceived: from host.example",
    });

    expect(result.headers.authenticationResults).toEqual([]);
    expect(result.indicators.map(({ id }) => id)).not.toContain(
      "authentication_failure",
    );
  });

  it("reports invalid sender and oversized inputs without analyzing invalid payloads", () => {
    const invalid = analyzeEmail({
      senderAddress: "not-an-email",
      subject: "A subject",
      body: "A longer body that can still be checked locally.",
      headers: "",
    });
    const oversized = analyzeEmail({
      senderAddress: "",
      subject: "",
      body: "x".repeat(20_001),
      headers: "",
    });

    expect(invalid.inputStatus).toBe("invalid_sender");
    expect(invalid.risk).not.toBe("inconclusive");
    expect(oversized.inputStatus).toBe("too_long");
    expect(oversized.links).toEqual([]);
    expect(oversized.indicators).toEqual([]);
  });
});
