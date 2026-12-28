import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  // 本站为纯 SSG/静态页面，直接用 Workers Static Assets 提供构建期预渲染内容
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
