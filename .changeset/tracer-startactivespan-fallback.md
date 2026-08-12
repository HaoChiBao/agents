---
"agents": patch
---

Fall back to the no-op span runtime when `cloudflare:workers` exports a truthy `tracing` object that lacks `startActiveSpan` (as on current workerd), instead of throwing `TypeError` on every traced span.
