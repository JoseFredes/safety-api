# safety-api

Open-source AI safety middleware. Drop it between your app and your LLM to detect and redact PII, harmful content, and policy violations — before they reach users.

```
App  →  POST /v1/scan/input   →  [clean input]   →  LLM
LLM  →  POST /v1/scan/output  →  [clean output]  →  User
```

Built with Cloudflare Workers + Hono. Spanish-first, model-agnostic, free to self-host.

---

## Why

Most teams shipping LLM features have no safety layer. Not because they don't care, but because nothing practical exists to reach for — especially for teams building in Spanish where English-first tools miss a lot of context.

---

## Quickstart

```bash
bun install
bun run dev
```

```bash
curl -X POST http://localhost:8787/v1/scan/input \
  -H 'Content-Type: application/json' \
  -d '{"content": "Mi RUT es 12.345.678-9 y mi email es juan@gmail.com"}'
```

```json
{
  "clean": false,
  "redacted": "Mi RUT es [RUT] y mi email es [EMAIL]",
  "flags": [
    { "type": "PII", "subtype": "rut", "value": "12.345.678-9", "start": 10, "end": 22 },
    { "type": "PII", "subtype": "email", "value": "juan@gmail.com", "start": 37, "end": 51 }
  ],
  "score": 0.7,
  "processingMs": 3
}
```

---

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/v1/scan/input` | Scan text before sending to model |
| POST | `/v1/scan/output` | Scan model response before sending to user |
| POST | `/v1/scan` | Scan input + output in one call |
| GET | `/v1/health` | Healthcheck |

### Request

```json
{
  "content": "string",
  "language": "es-CL",
  "policies": ["pii", "harmful"]
}
```

---

## PII Detection

| Type | Example |
|------|---------|
| Chilean RUT | `12.345.678-9` |
| Email | `user@example.com` |
| Chilean phone | `+56 9 8689 1528` |
| Credit card | `4111 1111 1111 1111` |
| Name (heuristic) | "me llamo Juan Pérez" |

---

## Deploy

```bash
bun run deploy
```

Deploys to Cloudflare Workers free tier. Requires `wrangler login`.

---

## Roadmap

### Phase 1 — Middleware (current)
- [x] PII detection: RUT, email, phone, credit card, names
- [x] Harmful content detection
- [x] `/v1/scan/input`, `/v1/scan/output`, `/v1/scan` endpoints
- [x] Redaction with position-aware replacement
- [ ] Tests
- [ ] Deploy to production

### Phase 2 — Smarter detection
- [ ] Cloudflare Workers AI for semantic NER (Spanish)
- [ ] Custom policy rules (`/v1/policy`)
- [ ] Rate limiting + API keys
- [ ] Request logging (foundation for observability)

### Phase 3 — Platform
- [ ] Observability dashboard (real-time model behavior in prod)
- [ ] Automated red-teaming endpoint
- [ ] Policy as code (version + deploy safety rules)
- [ ] npm SDK (`@safety-api/client`)
- [ ] Docs site

---

## License

MIT
