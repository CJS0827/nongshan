// Vercel Blob 照片存储（只在服务器执行）。需要 .env.local 的 BLOB_READ_WRITE_TOKEN。
import "server-only";
import { del } from "@vercel/blob";
import { isBlobUrl } from "@/lib/products";

/** 上传的照片：最多这么大（浏览器已经缩小成最大 1200×1200 的 WebP，一般只有几百 KB） */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
export const UPLOAD_CONTENT_TYPES = ["image/webp", "image/jpeg"];
/** 上传路径必须像 products/organic-durian-25kg.webp */
export const UPLOAD_PATH = /^products\/[a-z0-9-]{1,80}\.(webp|jpg)$/;

/** 删除我们 Blob 里的旧照片（换照片、移除照片或删除产品时）。不是 Blob 网址就什么都不做。 */
export async function deleteBlobPhoto(url: string | null | undefined) {
  if (!url || !isBlobUrl(url)) return;
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    console.warn("BLOB_READ_WRITE_TOKEN 没有设定，旧照片没有删除：", url);
    return;
  }
  try {
    await del(url);
  } catch (error) {
    // 删除失败不影响保存产品，只是 Blob 里会多一张没用到的照片
    console.error("删除旧照片失败", url, error);
  }
}
