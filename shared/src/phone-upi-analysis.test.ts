import { describe, expect, it } from "vitest";
import {
  analyzePhoneAndUPI,
  validatePhoneNumber,
  validateUPIIdentifier,
} from "./phone-upi-analysis.js";

describe("local phone and UPI format checks", () => {
  it("checks international phone notation without asserting number ownership", () => {
    expect(validatePhoneNumber("+91 (98765) 43210")).toBe("format_consistent");
    expect(validatePhoneNumber("9876543210")).toBe("country_code_missing");
    expect(validatePhoneNumber("09876543210")).toBe("country_code_missing");
    expect(validatePhoneNumber("+0123456789")).toBe("invalid_format");
    expect(validatePhoneNumber("call-me-please")).toBe("invalid_format");
  });

  it("checks basic UPI identifier syntax only", () => {
    expect(validateUPIIdentifier("customer.name@ybl")).toBe(
      "format_consistent",
    );
    expect(validateUPIIdentifier("name@@bank")).toBe("invalid_format");
    expect(validateUPIIdentifier("name@bad..handle")).toBe("invalid_format");
  });

  it("uses suspicious context rules locally and does not retain identifiers", () => {
    const result = analyzePhoneAndUPI({
      phoneNumber: "+919876543210",
      upiIdentifier: "person@ybl",
      context: "Share your OTP immediately to receive the refund.",
    });

    expect(result.risk).toBe("high");
    expect(result.contextIndicators.map(({ id }) => id)).toContain(
      "sensitive_request",
    );
    expect(JSON.stringify(result)).not.toContain("+919876543210");
    expect(JSON.stringify(result)).not.toContain("person@ybl");
  });

  it("does not echo URLs or their query values from optional context", () => {
    const result = analyzePhoneAndUPI({
      phoneNumber: "",
      upiIdentifier: "person@ybl",
      context: "Review https://example.com/?token=private-value",
    });

    expect(result.contextIndicators).toContainEqual(
      expect.objectContaining({
        id: "link_present",
        evidence: "URL-like text present",
      }),
    );
    expect(JSON.stringify(result)).not.toContain("private-value");
  });

  it("requires a phone or UPI identifier and rejects oversized input", () => {
    expect(
      analyzePhoneAndUPI({
        phoneNumber: "",
        upiIdentifier: "",
        context: "Urgent: share your OTP now.",
      }).inputStatus,
    ).toBe("empty");
    expect(
      analyzePhoneAndUPI({
        phoneNumber: "1".repeat(65),
        upiIdentifier: "",
        context: "",
      }).inputStatus,
    ).toBe("too_long");
  });
});
