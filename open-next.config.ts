// Cloudflare Workers (free plan) adapter config for @opennextjs/cloudflare.
// Static-assets incremental cache: serves build-time prerendered pages from
// Workers Static Assets. No R2/KV needed (the site has no ISR).
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
