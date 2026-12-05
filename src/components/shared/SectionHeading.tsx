import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
  id,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
  id?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className={cn("text-sm font-semibold uppercase tracking-[0.16em]", light ? "text-teal-500" : "text-teal-600")}>{eyebrow}</p>
      <h2 id={id} className={cn("mt-3 text-3xl font-bold leading-tight sm:text-4xl", light ? "text-white" : "text-brand-900")}>{title}</h2>
      {intro && <p className={cn("mt-4 text-lg leading-relaxed", light ? "text-brand-100" : "text-ink-soft")}>{intro}</p>}
    </div>
  );
}
