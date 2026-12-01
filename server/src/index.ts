import { config as loadEnvironment } from "dotenv";
import { fileURLToPath } from "node:url";
import { createApp } from "./app.js";
import { loadConfig } from "./config.js";

loadEnvironment({
  path: fileURLToPath(new URL("../../.env", import.meta.url)),
});
const config = loadConfig();
const app = createApp(config);
const server = app.listen(config.port, config.host, () => {
  console.info(
    `ScamShield API listening on http://${config.host}:${config.port}`,
  );
});

server.on("error", (error: NodeJS.ErrnoException) => {
  console.error("ScamShield API failed to start.", error.message);
  process.exitCode = 1;
});
