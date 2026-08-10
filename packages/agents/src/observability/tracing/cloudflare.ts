import * as cloudflareWorkers from "cloudflare:workers";
import { createTracer, resolveSpanRuntime } from "./tracer";
import type { AgentTracer } from "./tracer";

// Accessed via the namespace so runtimes that predate the `tracing` export
// degrade to a no-op tracer instead of failing at module-link time — this
// module loads with the main `agents` entry, not just for tracing users.
// Capability-check (not `??`): workerd's truthy `tracing` may lack
// `startActiveSpan` (see resolveSpanRuntime).
const runtime = resolveSpanRuntime(
  (cloudflareWorkers as { tracing?: unknown }).tracing
);

export const tracer: AgentTracer = createTracer(runtime);
