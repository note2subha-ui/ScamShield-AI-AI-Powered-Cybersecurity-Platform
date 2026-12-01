import { describe, expect, it } from "vitest";
import { inspectQRContent } from "./qr-content.js";

describe("QR content inspection", () => {
  it("analyzes web addresses locally and redacts sensitive display values", () => {
    const result = inspectQRContent(
      "https://user:password@example.com/?token=private&next=https%3A%2F%2Foutside.example",
    );

    expect(result.type).toBe("url");
    expect(result.urlAnalysis?.hostname).toBe("example.com");
    expect(result.urlAnalysis?.indicators.map(({ id }) => id)).toContain(
      "suspicious_query",
    );
    expect(result.safeDisplay).not.toContain("password");
    expect(result.safeDisplay).not.toContain("private");
    expect(result.safeDisplay).toContain("[credentials hidden]");
    expect(result.safeDisplay).toContain("%5Bhidden%5D");
  });

  it("extracts payment details without treating the QR as a payment action", () => {
    const result = inspectQRContent(
      "upi://pay?pa=merchant%40bank&pn=Trusted%20Shop&am=25.00&cu=INR",
    );

    expect(result.type).toBe("payment");
    expect(result.payment).toEqual({
      scheme: "upi",
      recipientAddress: "merchant@bank",
      recipientName: "Trusted Shop",
      amount: "25.00",
      currency: "INR",
    });
    expect(result.safeDisplay).not.toContain("merchant");
  });

  it("redacts Wi-Fi passwords while retaining safe network details", () => {
    const result = inspectQRContent(
      "WIFI:T:WPA;S:Cafe\\;Guest;P:s3cret;H:true;;",
    );

    expect(result.type).toBe("wifi");
    expect(result.wifi).toEqual({
      networkName: "Cafe;Guest",
      security: "WPA",
      hidden: true,
      passwordIncluded: true,
    });
    expect(result.safeDisplay).toContain("Cafe;Guest");
    expect(JSON.stringify(result)).not.toContain("s3cret");
  });

  it("distinguishes plain text, contact data, and unsupported app actions", () => {
    expect(inspectQRContent("A note for later").type).toBe("text");
    expect(inspectQRContent("mailto:help@example.com").type).toBe("contact");
    expect(inspectQRContent("intent://pay#Intent;scheme=upi;end").type).toBe(
      "unsupported",
    );
  });
});
