import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/images";
import { hospital } from "@/data/hospital";
import { cn } from "@/lib/utils";

/**
 * Original KK Hospital logo (532x120, white background).
 * On dark surfaces (`light`) it sits on a white rounded plate so the artwork keeps its true colours.
 */
export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  const src = images.logo;
  return (
    <Link href="/" aria-label={`${hospital.name} home`} className={cn("inline-flex items-center", className)}>
      {src ? (
        <span className={cn(light && "rounded-xl bg-white px-4 py-2.5 shadow-card")}>
          <Image
            src={src}
            alt={`${hospital.name} - Multi Super Speciality Hospital`}
            width={332}
            height={100}
            priority
            className={cn("w-auto", light ? "h-14" : "h-14 sm:h-16.5")}
          />
        </span>
      ) : (
        <span className="font-display text-xl font-bold text-brand-700">KK Hospital</span>
      )}
    </Link>
  );
}
