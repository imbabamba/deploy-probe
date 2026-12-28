import { readFile } from "node:fs/promises";
import express from "express";

const setting = process.env.REQUIRED_SETTING;
if (!setting) {
  console.error("REQUIRED_SETTING is not set");
  process.exit(1);
}

const startedAt = new Date().toISOString();
const page = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const port = Number(process.env.PORT ?? 3000);

const app = express();
app.get("/", (_req, res) => res.type("html").send(page));
app.get("/healthz", (_req, res) => res.json({ ok: true, startedAt }));

const server = app.listen(port, "0.0.0.0", (error) => {
  if (error) throw error;
  console.log(`listening on port ${port}`);
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down");
  server.close(() => process.exit(0));
});
