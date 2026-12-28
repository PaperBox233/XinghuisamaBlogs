import { getCloudflareContext } from "@opennextjs/cloudflare";

export const dynamic = "force-dynamic";

type R2PutOptionsLike = {
  httpMetadata?: {
    contentType?: string;
    cacheControl?: string;
  };
};

type R2BucketLike = {
  put(
    key: string,
    value: ArrayBuffer,
    options?: R2PutOptionsLike
  ): Promise<unknown>;
};

type PicbedEnv = {
  PICBED_TOKEN?: string;
  PICBED_BUCKET?: R2BucketLike;
  PICBED_MAX_MB?: string;
};

const MIME_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
  "image/webp": "webp",
  "image/avif": "avif",
};

function getBearerToken(req: Request): string {
  const auth = (req.headers.get("authorization") || "").trim();
  const match = auth.match(/^Bearer\s+(.+)$/i);
  return (match ? match[1] : auth).trim();
}

// Lsky Pro 兼容：POST /api/v1/upload
// 接收 multipart/form-data 中的 file 字段，存入 R2，返回 { status: true, data: { links: { url } } }
export async function POST(req: Request) {
  const env = getCloudflareContext().env as unknown as PicbedEnv;
  const expected = (env.PICBED_TOKEN || "").trim();

  if (!expected) {
    return Response.json(
      { status: false, message: "PICBED_TOKEN is not configured on the Worker" },
      { status: 500 }
    );
  }

  if (getBearerToken(req) !== expected) {
    return Response.json(
      { status: false, message: "Unauthorized: invalid token" },
      { status: 401 }
    );
  }

  const bucket = env.PICBED_BUCKET;
  if (!bucket) {
    return Response.json(
      { status: false, message: "R2 bucket binding PICBED_BUCKET is not configured" },
      { status: 500 }
    );
  }

  try {
    const form = await req.formData();
    const file = form.get("file");

    if (!(file instanceof File)) {
      return Response.json(
        { status: false, message: "Missing file field" },
        { status: 400 }
      );
    }

    if (file.size === 0) {
      return Response.json(
        { status: false, message: "Empty file" },
        { status: 400 }
      );
    }

    const maxMb = Math.min(
      Math.max(parseInt(env.PICBED_MAX_MB || "10", 10) || 10, 1),
      25
    );
    if (file.size > maxMb * 1024 * 1024) {
      return Response.json(
        { status: false, message: `File too large (max ${maxMb} MB)` },
        { status: 413 }
      );
    }

    const contentType = (file.type || "").toLowerCase();
    const ext = MIME_EXT[contentType];
    if (!ext) {
      return Response.json(
        {
          status: false,
          message:
            "Unsupported file type. Allowed: JPEG, PNG, GIF, WebP, AVIF",
        },
        { status: 415 }
      );
    }

    const now = new Date();
    const yyyy = String(now.getUTCFullYear());
    const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
    const key = `img/${yyyy}/${mm}/${crypto.randomUUID()}.${ext}`;

    await bucket.put(key, await file.arrayBuffer(), {
      httpMetadata: {
        contentType,
        cacheControl: "public, max-age=31536000, immutable",
      },
    });

    const origin = new URL(req.url).origin;
    const url = `${origin}/i/${key}`;

    return Response.json({
      status: true,
      message: "上传成功",
      data: {
        key,
        links: {
          url,
        },
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return Response.json(
      { status: false, message: `Upload failed: ${message}` },
      { status: 500 }
    );
  }
}
