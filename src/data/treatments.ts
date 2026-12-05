import type { Treatment } from "@/types";
import { treatmentsPart1 } from "./treatment-parts/part1";
import { treatmentsPart2 } from "./treatment-parts/part2";
import { treatmentsPart3 } from "./treatment-parts/part3";
import { treatmentsPart4 } from "./treatment-parts/part4";

/** Central treatment list. Each treatment maps to a speciality via `speciality` (slug). */
export const treatments: Treatment[] = [
  ...treatmentsPart1,
  ...treatmentsPart2,
  ...treatmentsPart3,
  ...treatmentsPart4,
];

export const getTreatment = (slug: string) => treatments.find((t) => t.slug === slug);
export const treatmentsFor = (specialitySlug: string) => treatments.filter((t) => t.speciality === specialitySlug);
