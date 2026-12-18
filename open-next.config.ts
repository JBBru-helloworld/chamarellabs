import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The site is static apart from the contact form, so prerendered pages are served straight from assets.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
