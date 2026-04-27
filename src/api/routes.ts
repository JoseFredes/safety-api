import { Hono } from "hono";
import { scan } from "../scanners";
import { redact, scoreFromFlags } from "../redactor";
import { ScanInputSchema, ScanBothSchema } from "./validators";
import type { ScanResult } from "../types";

const routes = new Hono();

function runScan(content: string, policies: ("pii" | "harmful")[]): ScanResult {
  const start = Date.now();
  const flags = scan(content, policies);
  const redacted = redact(content, flags);
  return {
    clean: flags.length === 0,
    redacted,
    flags,
    score: scoreFromFlags(flags),
    processingMs: Date.now() - start,
  };
}

routes.post("/v1/scan/input", async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = ScanInputSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: "Invalid request", details: parsed.error.flatten() }, 400);
  }
  return c.json(runScan(parsed.data.content, parsed.data.policies));
});

routes.post("/v1/scan/output", async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = ScanInputSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: "Invalid request", details: parsed.error.flatten() }, 400);
  }
  return c.json(runScan(parsed.data.content, parsed.data.policies));
});

routes.post("/v1/scan", async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = ScanBothSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: "Invalid request", details: parsed.error.flatten() }, 400);
  }
  return c.json({
    input: runScan(parsed.data.input, parsed.data.policies),
    output: runScan(parsed.data.output, parsed.data.policies),
  });
});

routes.get("/v1/health", (c) => c.json({ status: "ok", version: "0.1.0" }));

export default routes;
