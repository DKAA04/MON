// Minimal declarations for the Cloudflare Worker globals this project references.
// Replace with `wrangler types` output if the Worker starts using more of these APIs.
declare module "cloudflare:workers" {
  export const env: { DB?: D1Database } & Record<string, unknown>;
}

interface Fetcher {
  fetch(input: Request | string, init?: RequestInit): Promise<Response>;
}

// Opaque on purpose: Drizzle supplies the typed query surface.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type D1Database = any;
