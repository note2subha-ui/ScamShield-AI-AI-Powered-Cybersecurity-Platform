import { describe, expect, it } from "vitest";
import { analyzeMessage } from "./message-analysis.js";

describe("local message analysis", () => {
  it("returns an inconclusive assessment for empty input", () => {
    expect(analyzeMessage(" \n\t")).toEqual({
      risk: "inconclusive",
      indicators: [],
    });
  });

  it("returns exact evidence for explicit credential requests", () => {
    const result = analyzeMessage(
      "Please share your OTP to keep your account active.",
    );

    expect(result.risk).toBe("high");
    expect(result.indicators).toContainEqual({
      id: "sensitive_request",
      severity: "high",
      evidence: "share your OTP",
    });
  });

  it("does not classify a message as high risk for a standalone keyword", () => {
    const result = analyzeMessage("The OTP expired yesterday.");

    expect(result.risk).toBe("low");
    expect(
      result.indicators.some(
        (indicator) => indicator.id === "sensitive_request",
      ),
    ).toBe(false);
  });

  it("detects non-English urgency and credential requests", () => {
    const result = analyzeMessage("आपका खाता तुरंत बंद होगा, ओटीपी साझा करें");

    expect(result.risk).toBe("high");
    expect(result.indicators.map((indicator) => indicator.id)).toEqual([
      "urgency",
      "sensitive_request",
    ]);
  });

  it("detects Bengali credential requests that use Latin OTP", () => {
    const result = analyzeMessage("অনুগ্রহ করে আপনার OTP পাঠান এখনই।");

    expect(result.risk).toBe("high");
    expect(result.indicators.map((indicator) => indicator.id)).toEqual([
      "urgency",
      "sensitive_request",
    ]);
  });

  it("captures a visible link as evidence without visiting it", () => {
    const result = analyzeMessage("Check this: https://example.invalid/verify");

    expect(
      result.indicators.find((indicator) => indicator.id === "link_present")
        ?.evidence,
    ).toBe("https://example.invalid/verify");
  });
});
