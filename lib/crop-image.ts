// 在浏览器里处理照片：裁切成正方形 → 缩小到最大 1200×1200 → 转成 WebP（品质 0.85）。
// 这样上传的文件通常只有几百 KB，网站加载也快。

export type PixelArea = { x: number; y: number; width: number; height: number };

export const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_ORIGINAL_BYTES = 10 * 1024 * 1024; // 原图最大 10MB
const MAX_OUTPUT_SIZE = 1200;
const QUALITY = 0.85;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not load image"));
    img.src = src;
  });
}

function toBlob(canvas: HTMLCanvasElement, type: string): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, QUALITY));
}

/**
 * src：照片的 object URL；area：react-easy-crop 给的裁切范围（原图像素）。
 * 回传 WebP；如果浏览器不支持输出 WebP（旧版 Safari），改用 JPEG。
 */
export async function cropAndCompress(src: string, area: PixelArea): Promise<{ blob: Blob; ext: "webp" | "jpg" }> {
  const img = await loadImage(src);
  const size = Math.max(1, Math.min(MAX_OUTPUT_SIZE, Math.round(area.width)));

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  // 透明背景（PNG）改成白色，产品照片看起来比较干净，也兼容 JPEG
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, area.x, area.y, area.width, area.height, 0, 0, size, size);

  const webp = await toBlob(canvas, "image/webp");
  if (webp && webp.type === "image/webp") return { blob: webp, ext: "webp" };

  const jpeg = await toBlob(canvas, "image/jpeg");
  if (!jpeg) throw new Error("Could not encode image");
  return { blob: jpeg, ext: "jpg" };
}
