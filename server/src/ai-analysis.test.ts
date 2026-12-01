import { describe, expect, it } from "vitest";
import { AIAnalysisSchema, createGeminiProvider } from "./ai-analysis.js";

const config = {
  port: 3001,
  host: "127.0.0.1",
  clientOrigin: "http://127.0.0.1:5173",
  geminiApiKey: "",
  geminiModel: "gemini-2.5-flash",
  geminiTimeoutMs: 20000,
};

describe("AI analysis provider", () => {
  it("does not construct a provider without a server-side API key", () => {
    expect(createGeminiProvider(config)).toBeNull();
  });

  it("accepts only bounded structured AI output", () => {
    expect(
      AIAnalysisSchema.safeParse({
        risk: "medium",
        explanation: "The message combines urgency with a link.",
        nextSteps: ["Verify through a known official channel."],
      }).success,
    ).toBe(true);

    expect(
      AIAnalysisSchema.safeParse({
        risk: "certainly-fraudulent",
        explanation: "x".repeat(601),
        nextSteps: [],
        evidence: "invented quote",
      }).success,
    ).toBe(false);
  });
});
