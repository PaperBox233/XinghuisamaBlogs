import { getCloudflareContext } from "@opennextjs/cloudflare";

export const dynamic = "force-dynamic";

type R2ObjectBodyLike = {
  body: ReadableStream | null;
  size?: number;
  httpEtag?: string;
  httpMetadata?: {
    contentType?: string;
    cacheControl?: string;
  };
  writeHttpMetadata?: (headers: Headers) => void;
};

type PicbedEnv = {
  PICBED_BUCKET?: {
    get(key: string): Promise<R2ObjectBodyLike | null>;
  };
};

// 通过博客 Worker 提供 R2 中的图片：GET /i/img/YYYY/MM/<uuid>.<ext>
export async function GET(
  req: Request,
  context: { params: Promise<{ key: string[] }> }
) {
  const { key: parts } = await context.params;
  if (!parts || parts.length === 0) {
    return new Response("Not Found", { status: 404 });
  }

  const key = parts.join("/");
  if (key.includes("..") || key.startsWith("/") || !key.startsWith("img/")) {
    return new Response("Not Found", { status: 404 });
  }

  const env = getCloudflareContext().env as unknown as PicbedEnv;
  const bucket = env.PICBED_BUCKET;
  if (!bucket) {
    return new Response("Not Found", { status: 404 });
  }

  const object = await bucket.get(key);
  if (!object) {
    return new Response("Not Found", { status: 404 });
  }

  const headers = new Headers();
  if (object.writeHttpMetadata) {
    object.writeHttpMetadata(headers);
  }
  if (!headers.get("content-type")) {
    headers.set(
      "content-type",
      object.httpMetadata?.contentType || "application/octet-stream"
    );
  }
  headers.set(
    "cache-control",
    object.httpMetadata?.cacheControl ||
      "public, max-age=31536000, immutable"
  );
  headers.set("x-content-type-options", "nosniff");
  if (object.httpEtag) {
    headers.set("etag", object.httpEtag);
  }
  if (object.size != null) {
    headers.set("content-length", String(object.size));
  }

  const ifNoneMatch = req.headers.get("if-none-match");
  if (ifNoneMatch && object.httpEtag && ifNoneMatch === object.httpEtag) {
    return new Response(null, { status: 304, headers });
  }

  return new Response(object.body, { status: 200, headers });
}
