"use client";

import { useEffect, useRef, useState } from "react";
import CropDialog from "@/components/admin/CropDialog";
import { ACCEPTED_TYPES, cropAndCompress, MAX_ORIGINAL_BYTES, type PixelArea } from "@/lib/crop-image";
import type { Dictionary } from "@/lib/i18n";
import { inputClass } from "./LoginForm";

type Props = {
  labels: Dictionary["admin"]["form"];
  defaultValue: string;
  invalid: boolean;
  /** 产品 ID，用来给上传的文件命名，例如 products/organic-durian-25kg-xxxx.webp */
  productId: string;
  /** 处理或上传中时为 true（表单会暂时不能保存） */
  onBusyChange: (busy: boolean) => void;
};

type Status =
  | { kind: "idle" }
  | { kind: "processing" }
  | { kind: "uploading"; percent: number }
  | { kind: "uploaded" }
  | { kind: "error"; message: string };

export default function PhotoField({ labels, defaultValue, invalid, productId, onBusyChange }: Props) {
  const t = labels.photo;
  const [value, setValue] = useState(defaultValue); // 存进数据库的 image 栏位
  const [cropSrc, setCropSrc] = useState<string | null>(null); // 正在裁切的照片
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [showPath, setShowPath] = useState(() => defaultValue.startsWith("/"));
  const fileRef = useRef<HTMLInputElement>(null);
  const uploadRef = useRef(0); // 每次上传的编号，用来忽略旧上传送来的进度

  const busy = status.kind === "processing" || status.kind === "uploading";
  useEffect(() => onBusyChange(busy), [busy, onBusyChange]);

  // 关闭裁切视窗后释放照片占用的内存
  useEffect(() => {
    if (!cropSrc) return;
    return () => URL.revokeObjectURL(cropSrc);
  }, [cropSrc]);

  function pickFile(file: File | undefined) {
    if (fileRef.current) fileRef.current.value = ""; // 同一张照片可以再选一次
    if (!file) return;
    if (!ACCEPTED_TYPES.includes(file.type)) return setStatus({ kind: "error", message: t.wrongType });
    if (file.size > MAX_ORIGINAL_BYTES) return setStatus({ kind: "error", message: t.tooLarge });
    setStatus({ kind: "idle" });
    setCropSrc(URL.createObjectURL(file));
  }

  async function uploadCropped(area: PixelArea) {
    const src = cropSrc;
    if (!src) return;
    setStatus({ kind: "processing" });

    let photo: Awaited<ReturnType<typeof cropAndCompress>>;
    try {
      photo = await cropAndCompress(src, area);
    } catch {
      setCropSrc(null);
      return setStatus({ kind: "error", message: t.readFailed });
    }
    setCropSrc(null);

    const uploadId = ++uploadRef.current;
    let finished = false;
    try {
      setStatus({ kind: "uploading", percent: 0 });
      const { upload } = await import("@vercel/blob/client");
      const slug = /^[a-z0-9-]{1,80}$/.test(productId) ? productId : "product";
      const result = await upload(`products/${slug}.${photo.ext}`, photo.blob, {
        access: "public",
        handleUploadUrl: "/api/admin/upload",
        contentType: photo.blob.type,
        onUploadProgress: ({ percentage }) => {
          // @vercel/blob 有时在上传完成之后才送来最后一次 100% 进度，要忽略，否则会一直显示「上传中」
          if (uploadRef.current === uploadId && !finished) {
            setStatus({ kind: "uploading", percent: Math.round(percentage) });
          }
        },
      });
      finished = true;
      if (uploadRef.current !== uploadId) return;
      setValue(result.url);
      setShowPath(false);
      setStatus({ kind: "uploaded" });
    } catch (error) {
      finished = true;
      if (uploadRef.current !== uploadId) return;
      console.error("photo upload failed", error);
      setStatus({ kind: "error", message: t.uploadFailed });
    }
  }

  const btn =
    "rounded-full px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className={`sm:col-span-2 ${invalid ? "text-red-700" : ""}`}>
      <p className="text-sm font-medium text-forest-900">{labels.image}</p>
      <input type="hidden" name="image" value={value} />

      <div className="mt-2 flex flex-wrap items-start gap-4">
        <div
          className={`relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl bg-forest-50 ring-1 ${
            invalid ? "ring-red-500" : "ring-forest-900/10"
          }`}
        >
          {value ? (
            /* 预览用一般的 <img>：网址可能是管理员刚输入的任何路径 */
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="grid h-full place-items-center px-2 text-center text-xs text-gray-500">{t.none}</span>
          )}
          {busy && (
            <span className="absolute inset-0 grid place-items-center bg-white/80 text-xs font-semibold text-forest-800">
              {status.kind === "uploading" ? `${status.percent}%` : "…"}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => fileRef.current?.click()}
              className={`${btn} bg-gold-500 text-forest-900 hover:bg-gold-400`}
            >
              {value ? t.replace : t.upload}
            </button>
            {value && (
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setValue("");
                  setStatus({ kind: "idle" });
                }}
                className={`${btn} text-red-700 ring-1 ring-red-200 hover:bg-red-50`}
              >
                {t.remove}
              </button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept={ACCEPTED_TYPES.join(",")}
            className="hidden"
            onChange={(e) => pickFile(e.target.files?.[0])}
          />

          <p className="text-xs text-gray-500">{t.hint}</p>
          <StatusLine status={status} t={t} />

          {showPath ? (
            <label className="block text-xs text-gray-600">
              {labels.imageHint}
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                disabled={busy}
                placeholder="/products/foliar.png"
                className={`${inputClass} font-mono text-sm`}
              />
            </label>
          ) : (
            <button
              type="button"
              onClick={() => setShowPath(true)}
              className="text-xs font-semibold text-forest-700 underline"
            >
              {t.usePath}
            </button>
          )}
        </div>
      </div>

      {cropSrc && (
        <CropDialog
          src={cropSrc}
          labels={t}
          onCancel={() => setCropSrc(null)}
          onConfirm={uploadCropped}
        />
      )}
    </div>
  );
}

function StatusLine({ status, t }: { status: Status; t: Dictionary["admin"]["form"]["photo"] }) {
  switch (status.kind) {
    case "processing":
      return <p className="text-sm text-forest-700">{t.processing}</p>;
    case "uploading":
      return (
        <div className="max-w-xs" role="status">
          <p className="text-sm text-forest-700">{t.uploading(status.percent)}</p>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-forest-100">
            <div className="h-full bg-forest-600 transition-all" style={{ width: `${status.percent}%` }} />
          </div>
        </div>
      );
    case "uploaded":
      return <p className="text-sm font-medium text-forest-700">✓ {t.uploaded}</p>;
    case "error":
      return (
        <p role="alert" className="text-sm font-medium text-red-700">
          {status.message}
        </p>
      );
    default:
      return null;
  }
}
