import cors from "cors";
import express from "express";
import type { ErrorRequestHandler } from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import { z } from "zod";
import { createGeminiProvider, type AnalysisProvider } from "./ai-analysis.js";
import type { AppConfig } from "./config.js";

type AppOptions = {
  rateLimitMax?: number;
  rateLimitWindowMs?: number;
  analysisProvider?: AnalysisProvider | null;
};

export function createApp(config: AppConfig, options: AppOptions = {}) {
  const app = express();
  const analysisProvider =
    options.analysisProvider === undefined
      ? createGeminiProvider(config)
      : options.analysisProvider;
  const analysisRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Too many analysis requests. Please try again later." },
  });
  app.disable("x-powered-by");
  app.use(helmet());
  app.use(
    cors({
      origin: config.clientOrigin,
      methods: ["GET", "POST"],
      allowedHeaders: ["Content-Type", "X-Analysis-Consent"],
    }),
  );
  app.use(express.json({ limit: "10kb", strict: true }));
  app.use(
    "/api",
    rateLimit({
      windowMs: options.rateLimitWindowMs ?? 15 * 60 * 1000,
      limit: options.rateLimitMax ?? 100,
      standardHeaders: "draft-8",
      legacyHeaders: false,
    }),
  );

  app.get("/api/health", (_request, response) => {
    response.status(200).json({ status: "ok", service: "scamshield-api" });
  });

  app.post(
    "/api/analyze/message",
    analysisRateLimit,
    async (request, response) => {
      const parsed = MessageRequestSchema.safeParse(request.body);
      if (!parsed.success) {
        response
          .status(400)
          .json({ error: "Provide a message and explicit consent." });
        return;
      }
      if (!analysisProvider) {
        response.status(503).json({
          code: "AI_UNAVAILABLE",
          error:
            "AI analysis is not configured. Local findings are still available.",
        });
        return;
      }
      try {
        const ai = await analysisProvider.analyzeText(parsed.data.message);
        response.status(200).json({ ai });
      } catch {
        response.status(502).json({
          code: "AI_FAILED",
          error:
            "AI analysis could not be completed. Your local findings are unchanged.",
        });
      }
    },
  );

  app.post(
    "/api/analyze/screenshot",
    analysisRateLimit,
    express.raw({ type: () => true, limit: "5mb" }),
    async (request, response) => {
      if (request.get("X-Analysis-Consent") !== "true") {
        response.status(400).json({ error: "Explicit consent is required." });
        return;
      }
      const mimeType = request.get("Content-Type")?.split(";")[0]?.trim() ?? "";
      if (
        !isScreenshot(request.body) ||
        !matchesImageSignature(request.body, mimeType)
      ) {
        response.status(415).json({
          error:
            "Upload a valid PNG, JPEG, WebP, or GIF screenshot (maximum 5 MB).",
        });
        return;
      }
      if (!analysisProvider) {
        response.status(503).json({
          code: "AI_UNAVAILABLE",
          error: "AI analysis is not configured. No screenshot was retained.",
        });
        return;
      }
      try {
        const ai = await analysisProvider.analyzeImage(request.body, mimeType);
        response.status(200).json({ ai });
      } catch {
        response.status(502).json({
          code: "AI_FAILED",
          error:
            "AI analysis could not be completed. The screenshot was not retained.",
        });
      }
    },
  );

  app.use((_request, response) => {
    response.status(404).json({ error: "Not found." });
  });

  const errorHandler: ErrorRequestHandler = (
    error: unknown,
    _request,
    response,
    next,
  ) => {
    if (response.headersSent) {
      next(error);
      return;
    }

    if (isRequestBodyError(error)) {
      response.status(error.status).json({
        error:
          error.status === 413
            ? "Request body is too large."
            : "Invalid JSON request.",
      });
      return;
    }

    response.status(500).json({ error: "The request could not be completed." });
  };
  app.use(errorHandler);

  return app;
}

const MessageRequestSchema = z
  .object({
    message: z.string().trim().min(1).max(2000),
    consent: z.literal(true),
  })
  .strict();

function isScreenshot(body: unknown): body is Buffer {
  return Buffer.isBuffer(body) && body.length > 0;
}

function matchesImageSignature(buffer: Buffer, mimeType: string): boolean {
  switch (mimeType) {
    case "image/png":
      return (
        buffer.length >= 8 &&
        buffer
          .subarray(0, 8)
          .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
      );
    case "image/jpeg":
      return (
        buffer.length >= 3 &&
        buffer[0] === 0xff &&
        buffer[1] === 0xd8 &&
        buffer[2] === 0xff
      );
    case "image/webp":
      return (
        buffer.length >= 12 &&
        buffer.toString("ascii", 0, 4) === "RIFF" &&
        buffer.toString("ascii", 8, 12) === "WEBP"
      );
    case "image/gif":
      return (
        buffer.length >= 6 &&
        ["GIF87a", "GIF89a"].includes(buffer.toString("ascii", 0, 6))
      );
    default:
      return false;
  }
}

type RequestBodyError = {
  status: number;
  type: string;
};

function isRequestBodyError(error: unknown): error is RequestBodyError {
  if (
    typeof error !== "object" ||
    error === null ||
    !("status" in error) ||
    !("type" in error)
  ) {
    return false;
  }

  const status = error.status;
  const type = error.type;
  return (
    typeof status === "number" &&
    (type === "entity.too.large" || type === "entity.parse.failed")
  );
}
