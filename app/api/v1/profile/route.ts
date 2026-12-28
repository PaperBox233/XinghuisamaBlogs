import { getCloudflareContext } from "@opennextjs/cloudflare";

export const dynamic = "force-dynamic";

type PicbedEnv = {
  PICBED_TOKEN?: string;
  PICBED_EMAIL?: string;
};

function getBearerToken(req: Request): string {
  const auth = (req.headers.get("authorization") || "").trim();
  const match = auth.match(/^Bearer\s+(.+)$/i);
  return (match ? match[1] : auth).trim();
}

// Lsky Pro 兼容：GET /api/v1/profile
// 控制台“发送探针测试 Token”会请求此接口，需要返回 { status: true, data: { email } }
export async function GET(req: Request) {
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

  return Response.json({
    status: true,
    data: {
      email: env.PICBED_EMAIL || "paperbox@paperbox.ren",
      name: "XHBlogs R2 PicBed",
    },
  });
}
