export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // Same DoH/Windows DNS issue as lib/mongodb.ts, but that fix doesn't
    // reliably run before every route in dev (Next.js can compile route
    // handlers as separate module graphs). This hook is guaranteed by
    // Next.js to run once at server startup, before any request is handled.
    const dns = await import("node:dns");
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
  }
}
