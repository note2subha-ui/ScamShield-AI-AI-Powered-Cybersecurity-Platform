import { z } from "zod";

const EnvironmentSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3001),
  HOST: z.string().min(1).default("127.0.0.1"),
  CLIENT_ORIGIN: z.string().url().default("http://127.0.0.1:5173"),
  GEMINI_API_KEY: z.string().default(""),
  GEMINI_MODEL: z.string().min(1).default("gemini-2.5-flash"),
  GEMINI_TIMEOUT_MS: z.coerce
    .number()
    .int()
    .min(3000)
    .max(60000)
    .default(20000),
});

export type AppConfig = {
  port: number;
  host: string;
  clientOrigin: string;
  geminiApiKey: string;
  geminiModel: string;
  geminiTimeoutMs: number;
};

export function loadConfig(
  environment: NodeJS.ProcessEnv = process.env,
): AppConfig {
  const result = EnvironmentSchema.safeParse(environment);
  if (!result.success) {
    const invalidFields = result.error.issues
      .map((issue) => issue.path.join("."))
      .join(", ");
    throw new Error(`Invalid server configuration: ${invalidFields}`);
  }

  return {
    port: result.data.PORT,
    host: result.data.HOST,
    clientOrigin: result.data.CLIENT_ORIGIN,
    geminiApiKey: result.data.GEMINI_API_KEY,
    geminiModel: result.data.GEMINI_MODEL,
    geminiTimeoutMs: result.data.GEMINI_TIMEOUT_MS,
  };
}
