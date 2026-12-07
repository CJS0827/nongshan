import Image from "next/image";
import { isUnoptimizedImage } from "@/lib/products";

type Props = {
  src: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** 产品照片（填满外层容器，外层要有 relative 和尺寸）。没有照片时显示占位图。 */
export default function ProductImage({ src, alt, sizes, priority, className = "" }: Props) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 grid place-items-center bg-forest-50 text-forest-600/40"
      >
        <svg viewBox="0 0 24 24" className="h-1/3 max-h-24 w-1/3 max-w-24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path
            d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14Zm0 0 7-7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={isUnoptimizedImage(src)}
      className={`object-cover ${className}`}
    />
  );
}
