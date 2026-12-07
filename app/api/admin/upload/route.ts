// 照片上传：浏览器先来这里拿一个短期的上传许可（client token），再直接把照片传到 Vercel Blob。
// 只有已登录的管理员拿得到许可。
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/admin";
import { MAX_UPLOAD_BYTES, UPLOAD_CONTENT_TYPES, UPLOAD_PATH } from "@/lib/blob";

export async function POST(request: Request): Promise<NextResponse> {
  let body: HandleUploadBody;
  try {
    body = (await request.json()) as HandleUploadBody;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // 我们没有使用「上传完成」回调，所以只接受「申请上传许可」
  if (body.type !== "blob.generate-client-token") {
    return NextResponse.json({ error: "Unsupported request" }, { status: 400 });
  }

  if (!(await getAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!UPLOAD_PATH.test(pathname)) throw new Error("Invalid upload path");
        return {
          allowedContentTypes: UPLOAD_CONTENT_TYPES,
          maximumSizeInBytes: MAX_UPLOAD_BYTES,
          addRandomSuffix: true, // 每次上传都是新网址，换照片后旧的缓存不会显示
          validUntil: Date.now() + 10 * 60 * 1000, // 许可 10 分钟内有效
        };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error("upload token failed", error);
    return NextResponse.json({ error: "Upload not allowed" }, { status: 400 });
  }
}
