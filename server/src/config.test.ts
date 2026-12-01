import { describe, expect, it } from "vitest";
import { loadConfig } from "./config.js";

describe("server configuration", () => {
  it("uses safe local defaults", () => {
    expect(loadConfig({})).toEqual({
      port: 3001,
      host: "127.0.0.1",
      clientOrigin: "http://127.0.0.1:5173",
      geminiApiKey: "",
      geminiModel: "gemini-2.5-flash",
      geminiTimeoutMs: 20000,
    });
  });

  it("rejects invalid ports without exposing environment values", () => {
    expect(() =>
      loadConfig({
        PORT: "not-a-port",
        CLIENT_ORIGIN: "http://127.0.0.1:5173",
      }),
    ).toThrow("Invalid server configuration: PORT");
  });
});
