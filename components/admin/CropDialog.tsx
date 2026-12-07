"use client";

import { useEffect, useRef, useState } from "react";
import Cropper, { type Area, type Point } from "react-easy-crop";
import type { PixelArea } from "@/lib/crop-image";

type Labels = {
  cropTitle: string;
  cropHint: string;
  zoom: string;
  preview: string;
  cancel: string;
  confirm: string;
};

type Props = {
  /** 照片的 object URL */
  src: string;
  labels: Labels;
  onCancel: () => void;
  onConfirm: (area: PixelArea) => void;
};

/** 正方形裁切视窗：拖动调整位置、滑杆缩放、右边即时预览 */
export default function CropDialog({ src, labels, onCancel, onConfirm }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [areaPercent, setAreaPercent] = useState<Area | null>(null);
  const [areaPixels, setAreaPixels] = useState<Area | null>(null);

  // 用原生 <dialog>：会挡住后面的页面，按 Esc 也能关闭
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      aria-labelledby="crop-title"
      className="m-auto w-[min(56rem,calc(100vw-2rem))] rounded-3xl bg-white p-0 shadow-2xl backdrop:bg-forest-900/60"
    >
      <div className="p-5 sm:p-6">
        <h2 id="crop-title" className="text-lg font-bold text-forest-900">
          {labels.cropTitle}
        </h2>
        <p className="mt-1 text-sm text-gray-600">{labels.cropHint}</p>

        <div className="mt-4 grid gap-5 md:grid-cols-[1fr_12rem]">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gray-900 md:aspect-auto md:h-[26rem]">
            <Cropper
              image={src}
              crop={crop}
              zoom={zoom}
              minZoom={1}
              maxZoom={4}
              aspect={1}
              showGrid
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropAreaChange={(percent, pixels) => {
                setAreaPercent(percent);
                setAreaPixels(pixels);
              }}
            />
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <p className="text-sm font-medium text-forest-900">{labels.preview}</p>
              <CropPreview src={src} area={areaPercent} />
            </div>
            <label className="text-sm font-medium text-forest-900">
              {labels.zoom}
              <input
                type="range"
                min={1}
                max={4}
                step={0.01}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="mt-2 block w-full accent-forest-700"
              />
            </label>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full px-6 py-2.5 font-semibold text-forest-800 ring-1 ring-forest-900/20 hover:bg-forest-50"
          >
            {labels.cancel}
          </button>
          <button
            type="button"
            disabled={!areaPixels}
            onClick={() => areaPixels && onConfirm(areaPixels)}
            className="rounded-full bg-forest-800 px-6 py-2.5 font-semibold text-white transition hover:bg-forest-700 disabled:opacity-50"
          >
            {labels.confirm}
          </button>
        </div>
      </div>
    </dialog>
  );
}

/** 用 CSS 显示裁切后的样子（不用每次拖动都重画 canvas） */
function CropPreview({ src, area }: { src: string; area: Area | null }) {
  return (
    <div className="relative mt-2 aspect-square w-full overflow-hidden rounded-xl bg-forest-50 ring-1 ring-forest-900/10">
      {area && area.width > 0 && area.height > 0 && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={src}
          alt=""
          draggable={false}
          className="absolute max-w-none"
          style={{
            width: `${10000 / area.width}%`,
            height: `${10000 / area.height}%`,
            left: `${(-area.x * 100) / area.width}%`,
            top: `${(-area.y * 100) / area.height}%`,
          }}
        />
      )}
    </div>
  );
}
