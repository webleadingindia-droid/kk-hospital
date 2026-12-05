import type { Speciality } from "@/types";

// Source: the 13 specialities listed on https://www.kk-hospital.com/ (authoritative list from the project brief).
// Slugs follow the SEO-friendly URL pattern /specialities/[slug] used in Phase 3.
export const specialities: Speciality[] = [
  {
    slug: "cancer-surgery-treatment",
    name: "Center for Cancer Surgery & Treatment",
    short: "Multidisciplinary surgical oncology, including head and neck cancer surgery.",
    icon: "ribbon",
    image: null,
    featured: true,
  },
  {
    slug: "ent-hearing",
    name: "ENT & Hearing",
    short: "Ear, nose and throat care led by Dr. A.K. Singh, with a dedicated operation theatre.",
    icon: "ear",
    image: null,
    featured: true,
  },
  {
    slug: "laparoscopy-surgery",
    name: "Laparoscopy Surgery",
    short: "Minimally invasive surgery, including laparoscopic stone surgery and urology.",
    icon: "scan",
    image: null,
    featured: true,
  },
  { slug: "neurology", name: "Neurology", short: "Evaluation and care for disorders of the brain, spine and nerves.", icon: "brain", image: null },
  { slug: "gynecology-obstetrics", name: "Gynecology & Obstetrics", short: "Women's health, pregnancy and maternity care.", icon: "baby", image: null, featured: true },
  { slug: "orthopedics", name: "Orthopedics", short: "Care for bones, joints and musculoskeletal conditions.", icon: "bone", image: null },
  { slug: "medicine", name: "Medicine", short: "General and internal medicine for adults.", icon: "stethoscope", image: null },
  { slug: "chest-physician", name: "Chest Physician", short: "Diagnosis and care for lung and breathing conditions.", icon: "wind", image: null },
  { slug: "skin-vd", name: "Skin & V.D.", short: "Dermatology and venereology consultations.", icon: "sparkles", image: null },
  { slug: "ophthalmology", name: "Ophthalmology", short: "Eye examinations and eye care.", icon: "eye", image: null },
  { slug: "dental-surgery", name: "Dental Surgery", short: "Dental care and oral surgery.", icon: "smile", image: null },
  { slug: "physiotherapy", name: "Physiotherapy", short: "Rehabilitation and movement therapy.", icon: "activity", image: null },
  { slug: "ultrasound", name: "Ultrasound", short: "Ultrasound imaging and diagnostics.", icon: "waves", image: null },
];

export const featuredSpecialities = specialities.filter((s) => s.featured);
