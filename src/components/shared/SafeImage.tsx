import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders a local image when a path is supplied, otherwise a designed fallback panel.
 * Never produces a broken image. Parent must be `relative` with a defined size when `fill` is used.
 */
export function SafeImage({
  src,
  alt,
  className,
  sizes = "100vw",
  priority,
  fallback,
}: {
  src: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallback?: ReactNode;
}) {
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", className)} />;
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-100 via-brand-50 to-white", className)}
    >
      {fallback}
    </div>
  );
}
