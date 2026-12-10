"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Remote or local photo with a designed fallback. If the image fails to load
 * the fallback panel is shown instead of a broken image.
 * Parent must be `relative` with a defined size.
 */
export function PhotoImage({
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
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn("absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-100 via-brand-50 to-white text-brand-500", className)}
      >
        {fallback}
      </div>
    );
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} onError={() => setFailed(true)} className={cn("object-cover", className)} />;
}
