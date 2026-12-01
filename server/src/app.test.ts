import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "./app.js";

const config = {
  port: 3001,
  host: "127.0.0.1",
  clientOrigin: "http://127.0.0.1:5173",
  geminiApiKey: "",
  geminiModel: "gemini-2.5-flash",
  geminiTimeoutMs: 20000,
};

describe("API foundation", () => {
  it("returns a minimal health response with secure headers", async () => {
    const response = await request(createApp(config)).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok", service: "scamshield-api" });
    expect(response.headers["x-content-type-options"]).toBe("nosniff");
    expect(response.headers["x-powered-by"]).toBeUndefined();
  });

  it("limits oversized request bodies", async () => {
    const response = await request(createApp(config))
      .post("/api/health")
      .send({ content: "x".repeat(12_000) });

    expect(response.status).toBe(413);
    expect(response.body).toEqual({ error: "Request body is too large." });
  });

  it("applies an explicit API rate limit", async () => {
    const app = createApp(config, {
      rateLimitMax: 1,
      rateLimitWindowMs: 60_000,
    });
    await request(app).get("/api/health");
    const limited = await request(app).get("/api/health");

    expect(limited.status).toBe(429);
  });

  it("does not grant browser CORS access to unconfigured origins", async () => {
    const response = await request(createApp(config))
      .get("/api/health")
      .set("Origin", "https://untrusted.example");

    expect(response.headers["access-control-allow-origin"]).not.toBe(
      "https://untrusted.example",
    );
  });

  it("requires explicit consent and reports an unconfigured AI provider", async () => {
    const invalid = await request(createApp(config))
      .post("/api/analyze/message")
      .send({ message: "Please share your OTP now." });
    const unavailable = await request(createApp(config))
      .post("/api/analyze/message")
      .send({ message: "Please share your OTP now.", consent: true });

    expect(invalid.status).toBe(400);
    expect(unavailable.status).toBe(503);
    expect(unavailable.body).toEqual({
      code: "AI_UNAVAILABLE",
      error:
        "AI analysis is not configured. Local findings are still available.",
    });
  });

  it("returns validated structured analysis from the provider", async () => {
    const app = createApp(config, {
      analysisProvider: {
        analyzeText: async () => ({
          risk: "high",
          explanation: "The message requests an authentication code.",
          nextSteps: ["Do not share the code."],
        }),
        analyzeImage: async () => ({
          risk: "medium",
          explanation: "The screenshot contains a link.",
          nextSteps: ["Verify through an official channel."],
        }),
      },
    });
    const response = await request(app)
      .post("/api/analyze/message")
      .send({ message: "Please share your OTP now.", consent: true });

    expect(response.status).toBe(200);
    expect(response.body.ai.risk).toBe("high");
    expect(response.body.ai.nextSteps).toEqual(["Do not share the code."]);
  });

  it("validates screenshot signatures and sends valid bytes only in memory", async () => {
    let receivedImage: Buffer | undefined;
    const app = createApp(config, {
      analysisProvider: {
        analyzeText: async () => ({
          risk: "low",
          explanation: "No clear indicators.",
          nextSteps: [],
        }),
        analyzeImage: async (image) => {
          receivedImage = image;
          return {
            risk: "low",
            explanation: "No clear indicators.",
            nextSteps: [],
          };
        },
      },
    });
    const png = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 0]);
    const invalid = await request(app)
      .post("/api/analyze/screenshot")
      .set("Content-Type", "image/png")
      .set("X-Analysis-Consent", "true")
      .send(Buffer.from("not actually a png"));
    const valid = await request(app)
      .post("/api/analyze/screenshot")
      .set("Content-Type", "image/png")
      .set("X-Analysis-Consent", "true")
      .send(png);

    expect(invalid.status).toBe(415);
    expect(valid.status).toBe(200);
    expect(receivedImage?.equals(png)).toBe(true);
  });

  it("rejects screenshot bodies larger than 5 MB", async () => {
    const response = await request(createApp(config))
      .post("/api/analyze/screenshot")
      .set("Content-Type", "image/png")
      .set("X-Analysis-Consent", "true")
      .send(Buffer.alloc(5 * 1024 * 1024 + 1));

    expect(response.status).toBe(413);
    expect(response.body).toEqual({ error: "Request body is too large." });
  });

  it("returns a generic failure when the AI provider rejects a request", async () => {
    const app = createApp(config, {
      analysisProvider: {
        analyzeText: async () => {
          throw new Error("provider internals and content");
        },
        analyzeImage: async () => {
          throw new Error("provider internals and content");
        },
      },
    });
    const response = await request(app)
      .post("/api/analyze/message")
      .send({ message: "A suspicious message", consent: true });

    expect(response.status).toBe(502);
    expect(response.body).toEqual({
      code: "AI_FAILED",
      error:
        "AI analysis could not be completed. Your local findings are unchanged.",
    });
  });
});
